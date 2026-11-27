/**
 * Phase 0 Payload-First Security TDD specification for BRUT Bar Firestore Rules.
 * Verifies that all "Dirty Dozen" adversarial payloads are rejected with PERMISSION_DENIED.
 */

export interface SecurityTestCase {
  id: number;
  name: string;
  actor: 'anonymous' | 'nonAdmin' | 'spoofedAdminUnverified' | 'verifiedAdmin';
  operation: 'get' | 'list' | 'create' | 'update' | 'delete';
  path: string;
  payload?: Record<string, unknown>;
  expected: 'PERMISSION_DENIED' | 'ALLOW';
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: 1,
    name: 'Unauthenticated visitor cannot create/update wines',
    actor: 'anonymous',
    operation: 'create',
    path: '/wines/cordero-piel-lobo',
    payload: { id: 'cordero-piel-lobo', price: 1, hidden: false, isSoloHoy: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 2,
    name: 'Authenticated non-admin cannot modify food prices',
    actor: 'nonAdmin',
    operation: 'update',
    path: '/foods/set-brut',
    payload: { id: 'set-brut', price: 0, hidden: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 3,
    name: 'Unverified email spoofing bootstrap admin is rejected',
    actor: 'spoofedAdminUnverified',
    operation: 'update',
    path: '/wines/veuve-clicquot-yellow-label',
    payload: { id: 'veuve-clicquot-yellow-label', price: 100, hidden: false, isSoloHoy: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 4,
    name: 'Shadow / ghost field injection is rejected by hasOnly gate',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/wines/cordero-piel-lobo',
    payload: { id: 'cordero-piel-lobo', hidden: false, isSoloHoy: false, isGold: false, isPublic: true, shadowFlag: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 5,
    name: 'Invalid or oversized document ID is rejected by isValidId',
    actor: 'verifiedAdmin',
    operation: 'create',
    path: `/wines/${'a'.repeat(140)}`,
    payload: { id: 'a'.repeat(140), hidden: false, isSoloHoy: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 6,
    name: 'Immutable id field cannot be changed on update',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/wines/cordero-piel-lobo',
    payload: { id: 'different-id', hidden: false, isSoloHoy: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 7,
    name: 'Client-forged updatedAt timestamp is rejected',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/foods/duo-brusquetas',
    payload: { id: 'duo-brusquetas', price: 13000, hidden: false, isGold: false, isPublic: true, updatedAt: '2020-01-01T00:00:00Z' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 8,
    name: 'Spoofed updatedBy UID is rejected',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/foods/duo-brusquetas',
    payload: { id: 'duo-brusquetas', price: 13000, hidden: false, isGold: false, isPublic: true, updatedBy: 'someone-else' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 9,
    name: 'Invalid negative or non-numeric price is rejected',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/foods/duo-brusquetas',
    payload: { id: 'duo-brusquetas', price: -500, hidden: false, isGold: false, isPublic: true },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 10,
    name: 'Oversized imageUrl (>1024 chars / base64 bloat) is rejected',
    actor: 'verifiedAdmin',
    operation: 'update',
    path: '/wines/cordero-piel-lobo',
    payload: { id: 'cordero-piel-lobo', hidden: false, isSoloHoy: false, isGold: false, isPublic: true, imageUrl: 'data:image/png;base64,' + 'A'.repeat(2000) },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 11,
    name: 'Non-admin cannot self-assign admin role',
    actor: 'nonAdmin',
    operation: 'create',
    path: '/admins/attacker-uid',
    payload: { uid: 'attacker-uid', role: 'admin', grantedBy: 'attacker-uid' },
    expected: 'PERMISSION_DENIED',
  },
  {
    id: 12,
    name: 'Non-admin cannot read another admin record or list admins',
    actor: 'nonAdmin',
    operation: 'get',
    path: '/admins/bootstrap-admin-uid',
    expected: 'PERMISSION_DENIED',
  },
];
