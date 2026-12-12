# Security Specification — Ghiền tiếng Nhật

## 1. Data Invariants
1. **Default Deny**: Any unmatched path under `/databases/{database}/documents` is unconditionally denied (`allow read, write: if false`).
2. **PII Isolation (Split Collection)**: Raw email addresses are ONLY stored in `/users/{userId}/private/info` and strictly readable/writable by the verified authenticated owner (`request.auth.uid == userId && request.auth.token.email_verified == true`). No raw email or PII is ever stored in `/learners/{learnerKey}`.
3. **Opaque Capability Hash & Zero Enumeration**: Email+CAPTCHA profiles under `/learners/{learnerKey}` use a 64-character lowercase SHA-256 hex digest as the document ID, prohibit collection listing (`allow list: if false`), prohibit deletion (`allow delete: if false`), and enforce strict schema validation + monotonic progress invariants.
4. **Master Gate Relational Sync**: All subcollection writes under `/users/{userId}/topicProgress/{topicId}` and `/learners/{learnerKey}/topicProgress/{topicId}` verify parent existence via `exists(...)` and validate `ownerId` matches the parent path variable.
5. **Temporal Integrity & Immutability**: `createdAt` must equal `request.time` on creation and remain immutable on update. `updatedAt` must equal `request.time` on every write.
6. **Strict Schema & Size Guards**: Every string field has explicit `.size()` bounds; every array (`unlockedBadgeDays`) is bounded to `<= 15` items with element type validation; all path IDs are validated via `isValidId()` / `isValidHashId()`.
7. **Action-Based Updates**: Every `allow update` begins with `isValid[Entity](incoming())` and splits updates into explicit named action branches guarded by `incoming().diff(existing()).affectedKeys().hasOnly(...)`.
8. **Write-Only Lead Drop-Box (`/roadmap_leads/{leadId}`)**: Public learners can only `create` validated roadmap lead documents (`isValidId(leadId) && isValidRoadmapLead(incoming()) && incoming().createdAt == request.time`). All client `get`, `list`, `update`, and `delete` operations are unconditionally denied (`if false`) so no user can ever read, scrape, modify, or erase another learner's name, email, or phone number.

## 2. The "Dirty Dozen" Adversarial Payloads
1. **Shadow Field Injection on UserProfile**: Create `/users/u1` with an extra ghost key `isAdmin: true` -> **DENIED** (`hasOnly` check).
2. **Identity Spoofing on UserProfile**: Authenticated user `u1` attempts to create `/users/u1` with `uid: "u2"` -> **DENIED** (`data.uid == request.auth.uid`).
3. **Unverified Email Bypass**: User with `email_verified: false` attempts to write `/users/u1` -> **DENIED** (`isVerifiedUser()`).
4. **Cross-User PII Leak**: Authenticated user `u2` attempts `get` on `/users/u1/private/info` -> **DENIED** (`isOwner(userId)`).
5. **Blanket Collection Enumeration**: User attempts `list` on `/users`, `/learners`, or `/roadmap_leads` -> **DENIED** (`allow list: if false`).
6. **ID Poisoning Attack**: Attempt to write `/users/u1/topicProgress/../../evil$id` or 200-char ID -> **DENIED** (`isValidId(topicId)`).
7. **Client Timestamp Forgery**: Create profile or `/roadmap_leads/{leadId}` with client-forged `createdAt` not equal to `request.time` -> **DENIED** (`data.createdAt == request.time`).
8. **Immutable Field Tampering**: Update `/users/u1` trying to alter `createdAt` or `uid`, or attempt `update`/`delete` on `/roadmap_leads/{leadId}` -> **DENIED** (`allow update, delete: if false` on `roadmap_leads`).
9. **Value Poisoning on Update**: Update `currentStreak` with a string `"999"` or negative number `-5` -> **DENIED** (`isValidUserProfile` runs first on update).
10. **Array Bomb Attack**: Update `unlockedBadgeDays` with 50 elements or non-integer elements -> **DENIED** (`size() <= 15` + type check).
11. **Orphaned Subcollection Write**: Create `/users/u1/topicProgress/n5-cafe` when parent `/users/u1` does not exist -> **DENIED** (Master Gate `exists(...)`).
12. **Score Tampering & Lead Schema Poisoning**: Create `topicProgress` with `bestScore: 999` or create `/roadmap_leads/{leadId}` with invalid `goal`, ghost key, or oversized `contact` (>120 chars) -> **DENIED** (`isValidTopicProgress` / `isValidRoadmapLead`).
13. **Lead PII Read / Scraping Attempt**: Any user attempts `get` or `list` on `/roadmap_leads/{leadId}` -> **DENIED** (`allow get, list: if false`).
