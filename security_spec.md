# RoboForge Firestore Security Specification

## 1. Data Invariants
1. **Owner-Only Profile & PII Isolation**: A student's `/users/{userId}` document contains PII (`email`). Only the authenticated verified owner (`request.auth.uid == userId`) can read, create, update, or delete their profile. Collection `list` on `/users` is denied.
2. **Immutable Ownership & Timestamps**: `uid` and `createdAt` cannot change after document creation. `createdAt` on create and `updatedAt` on create/update must equal `request.time`.
3. **Bounded Progress Arrays**: To prevent resource-exhaustion writes, `completedLessons` ≤ 40, `completedProjects` ≤ 20, `savedProjects` ≤ 20, `completedSteps` ≤ 150.
4. **Master Gate on Subcollection**: Every `/users/{userId}/quizAttempts/{attemptId}` record requires an existing parent `/users/{userId}` document, matching `uid == userId`, bounded scores (`0–100`), and owner-only read/list (`resource.data.uid == request.auth.uid`).

## 2. Adversarial "Dirty Dozen" Payloads (Expected: PERMISSION_DENIED)
1. **Cross-user profile read**: User B requests `get /users/userA`.
2. **Blanket user directory scrape**: Any user requests `list /users`.
3. **Unverified email write**: User with `email_verified: false` attempts `create /users/{uid}`.
4. **Shadow field injection**: Profile create includes unexpected field `isAdmin: true`.
5. **Identity spoofing**: User A creates `/users/userA` with body `uid: "userB"`.
6. **ID poisoning**: Request targets `/users/invalid$id!with/symbols`.
7. **Timestamp forgery**: Profile create sets `createdAt` to client date instead of `request.time`.
8. **Immutable field overwrite**: Update tries to modify `uid` or `createdAt` or `email`.
9. **Oversized bio**: Update writes a 1,000-character `bio` string (limit 240).
10. **Unbounded array injection**: Update sends 200 items in `completedLessons` (limit 40).
11. **Out-of-range quiz score**: Quiz attempt creates `score: 500` (limit 100).
12. **Orphaned quiz attempt**: User creates quiz attempt under non-existent `/users/missingUser/quizAttempts/a1`.

## 3. Red Team Audit Summary
- **Identity Spoofing**: Blocked by `data.uid == userId && request.auth.uid == userId`.
- **Shadow Update / Value Poisoning**: Blocked by `isValidUserProfile` on both create and update plus `affectedKeys().hasOnly(...)` action branches.
- **PII Blanket Leak**: Blocked by denying `list /users` and restricting `get` to `isOwner(userId)`.
- **Query Trust**: `list` on `quizAttempts` explicitly checks `resource.data.uid == request.auth.uid`.
