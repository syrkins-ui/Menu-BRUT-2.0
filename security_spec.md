# BRUT Bar Menu — Firestore Security Specification (Phase 0 TDD)

## 1. Data Invariants

1. **Public Menu, Zero PII**: `/wines/{wineId}` and `/foods/{foodId}` contain strictly public menu attributes (`id`, `price`, `glassPrice`, `hidden`, `isSoloHoy`, `isGold`, `imageUrl`, `badgeText`, `isPublic`, `updatedAt`, `updatedBy`). No guest or staff PII (emails, phones, addresses) is ever stored in public menu documents.
2. **Admin-Only Writes**: Only verified administrators (`request.auth != null && request.auth.token.email_verified == true` and either matching the bootstrapped owner email `syrkins@gmail.com` or existing in `/admins/{uid}`) may create, update, or delete menu items.
3. **Document ID Integrity**: Every wine/food document ID must match `^[a-zA-Z0-9_\-]+$` (length 1..128) and `data.id == documentId` must remain immutable after creation.
4. **Temporal & Author Integrity**: Every write must set `updatedAt == request.time` and `updatedBy == request.auth.uid`.
5. **Bounded Values & Anti-Shadow-Fields**: Every write must pass `hasAll` + `hasOnly` key checks, numeric price bounds (`0 <= value <= 10000000`), and string length limits (`imageUrl <= 1024`, badge strings <= 80).
6. **Privilege Escalation Prevention**: Non-bootstrap users can never create, modify, or delete `/admins/{userId}` documents or read other users' admin records.

## 2. The "Dirty Dozen" Attack Payloads (All Must Return `PERMISSION_DENIED`)

1. **Unauthenticated Wine Write**: Anonymous visitor attempts `setDoc('/wines/cordero-piel-lobo', { price: 1, ... })`.
2. **Non-Admin Signed-In User Write**: Authenticated non-admin Google user attempts to update `/foods/set-brut` price to `0`.
3. **Unverified Admin Email Spoof**: Attacker token has `email: 'SyrkinS@gmail.com'` with `email_verified: false` attempting to update `/wines/veuve-clicquot-yellow-label`.
4. **Shadow / Ghost Field Injection**: Verified admin attempts to write `/wines/cordero-piel-lobo` with an unexpected field `isVerified: true`.
5. **ID Poisoning (Oversized / Invalid Document ID)**: Verified admin attempts to create `/wines/../../../etc/passwd` or a 200-character ID.
6. **Immutable ID Mutation**: Verified admin attempts to update `/wines/cordero-piel-lobo` changing `id` to `'hacked-id'`.
7. **Forged Client Timestamp**: Verified admin attempts to write `updatedAt: Timestamp.fromMillis(0)` instead of `serverTimestamp()` (`request.time`).
8. **Author Identity Spoofing**: Verified admin attempts to write `updatedBy: 'some-other-uid'` instead of `request.auth.uid`.
9. **Value Poisoning (Negative or Extreme Price)**: Verified admin attempts to set `price: -500` or `price: 999999999999` or `price: "free"`.
10. **Base64 / Payload Bloat in `imageUrl`**: Verified admin attempts to store a 20KB base64 string in `imageUrl` (exceeding 1024 chars).
11. **Self-Assigned Admin Escalation**: Non-admin signed-in user attempts to create `/admins/{theirUid}` with `{ uid: theirUid, role: 'admin' }`.
12. **Unscoped Private Admin Read**: Non-admin user attempts `get` on `/admins/other-admin-uid` or `list` on `/admins`.
