import { initializeApp } from 'firebase/app';
import { getAuth, GoogleAuthProvider } from 'firebase/auth';
import {
  getFirestore,
  doc,
  getDocFromServer,
  serverTimestamp,
  FieldValue,
} from 'firebase/firestore';
import firebaseConfig from '../firebase-applet-config.json';
import { Wine, Food, Language } from './types';

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app, firebaseConfig.firestoreDatabaseId);
export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
googleProvider.setCustomParameters({ prompt: 'select_account' });

export const BOOTSTRAP_ADMIN_EMAIL = 'syrkins@gmail.com';

// Valid ID pattern synchronized verbatim with firebase-blueprint.json & firestore.rules
const VALID_ID_REGEX = /^[a-zA-Z0-9_\-]+$/;
const MAX_ID_LENGTH = 128;
const MAX_IMAGE_URL_LENGTH = 1024;
const MAX_BADGE_TEXT_LENGTH = 80;
const MAX_PRICE_VALUE = 10000000;

export enum OperationType {
  CREATE = 'create',
  UPDATE = 'update',
  DELETE = 'delete',
  LIST = 'list',
  GET = 'get',
  WRITE = 'write',
}

export interface FirestoreErrorInfo {
  error: string;
  operationType: OperationType;
  path: string | null;
  authInfo: {
    userId?: string | null;
    email?: string | null;
    emailVerified?: boolean | null;
    isAnonymous?: boolean | null;
    tenantId?: string | null;
    providerInfo?: {
      providerId?: string | null;
      email?: string | null;
    }[];
  };
}

export function handleFirestoreError(
  error: unknown,
  operationType: OperationType,
  path: string | null
): never {
  const errInfo: FirestoreErrorInfo = {
    error: error instanceof Error ? error.message : String(error),
    authInfo: {
      userId: auth.currentUser?.uid,
      email: auth.currentUser?.email,
      emailVerified: auth.currentUser?.emailVerified,
      isAnonymous: auth.currentUser?.isAnonymous,
      tenantId: auth.currentUser?.tenantId,
      providerInfo:
        auth.currentUser?.providerData?.map((provider) => ({
          providerId: provider.providerId,
          email: provider.email,
        })) || [],
    },
    operationType,
    path,
  };
  console.error('Firestore Error: ', JSON.stringify(errInfo));
  throw new Error(JSON.stringify(errInfo));
}

// Startup connectivity validation required by Firebase integration guidelines
async function testConnection() {
  try {
    await getDocFromServer(doc(db, 'test', 'connection'));
  } catch (error) {
    if (error instanceof Error && error.message.includes('the client is offline')) {
      console.error('Please check your Firebase configuration.');
    }
  }
}
testConnection();

function sanitizePrice(val: unknown): number | null {
  if (val === undefined || val === null || val === '') return null;
  const num = Number(val);
  if (!Number.isFinite(num) || num < 0) return 0;
  return Math.min(Math.round(num), MAX_PRICE_VALUE);
}

function sanitizeImageUrl(url: unknown): string | null {
  if (typeof url !== 'string') return null;
  const trimmed = url.trim();
  if (!trimmed) return null;
  // Never store base64 data URIs in Firestore documents (1MB document limit + rule maxLength 1024)
  if (trimmed.startsWith('data:')) return null;
  if (trimmed.length > MAX_IMAGE_URL_LENGTH) return null;
  return trimmed;
}

function sanitizeBadgeText(
  badge: unknown
): Partial<Record<Language, string>> | null {
  if (!badge) return null;
  if (typeof badge === 'string') {
    const trimmed = badge.trim().slice(0, MAX_BADGE_TEXT_LENGTH);
    return trimmed ? { ES: trimmed, PT: trimmed, EN: trimmed, RU: trimmed } : null;
  }
  if (typeof badge !== 'object') return null;
  const allowedKeys: Language[] = ['ES', 'PT', 'EN', 'RU'];
  const cleaned: Partial<Record<Language, string>> = {};
  let hasAny = false;
  for (const key of allowedKeys) {
    const v = (badge as Record<string, unknown>)[key];
    if (typeof v === 'string' && v.trim().length > 0) {
      cleaned[key] = v.trim().slice(0, MAX_BADGE_TEXT_LENGTH);
      hasAny = true;
    }
  }
  return hasAny ? cleaned : null;
}

export interface WineFirestorePayload {
  id: string;
  price: number | null;
  glassPrice: number | null;
  hidden: boolean;
  isSoloHoy: boolean;
  isGold: boolean;
  imageUrl: string | null;
  badgeText: Partial<Record<Language, string>> | null;
  isPublic: true;
  updatedAt: FieldValue;
  updatedBy: string;
}

export interface FoodFirestorePayload {
  id: string;
  price: number;
  hidden: boolean;
  isGold: boolean;
  imageUrl: string | null;
  badgeText: Partial<Record<Language, string>> | null;
  isPublic: true;
  updatedAt: FieldValue;
  updatedBy: string;
}

export function buildWineFirestorePayload(
  wine: Wine,
  uid: string
): WineFirestorePayload {
  const id = (wine.id || '').trim();
  if (!id || id.length > MAX_ID_LENGTH || !VALID_ID_REGEX.test(id)) {
    throw new Error(`Invalid wine ID for Firestore: ${id}`);
  }
  return {
    id,
    price: sanitizePrice(wine.price),
    glassPrice: sanitizePrice(wine.glassPrice),
    hidden: Boolean(wine.hidden || wine.disabled),
    isSoloHoy: Boolean(wine.isSoloHoy),
    isGold: Boolean(wine.isGold),
    imageUrl: sanitizeImageUrl(wine.imageUrl),
    badgeText: sanitizeBadgeText(wine.badgeText),
    isPublic: true,
    updatedAt: serverTimestamp(),
    updatedBy: uid.slice(0, MAX_ID_LENGTH),
  };
}

export function buildFoodFirestorePayload(
  food: Food,
  uid: string
): FoodFirestorePayload {
  const id = (food.id || '').trim();
  if (!id || id.length > MAX_ID_LENGTH || !VALID_ID_REGEX.test(id)) {
    throw new Error(`Invalid food ID for Firestore: ${id}`);
  }
  return {
    id,
    price: sanitizePrice(food.price) ?? 0,
    hidden: Boolean(food.hidden || food.disabled),
    isGold: Boolean(food.isGold),
    imageUrl: sanitizeImageUrl(food.imageUrl),
    badgeText: sanitizeBadgeText(food.badgeText),
    isPublic: true,
    updatedAt: serverTimestamp(),
    updatedBy: uid.slice(0, MAX_ID_LENGTH),
  };
}
