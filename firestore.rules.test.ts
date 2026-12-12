/**
 * Security Rules Specification Verification Suite (Dirty Dozen Payloads)
 * Documents expected PERMISSION_DENIED outcomes for every adversarial vector.
 */

export interface SecurityTestCase {
  id: string;
  pillar: string;
  operation: "get" | "list" | "create" | "update" | "delete";
  path: string;
  auth: { uid: string; email_verified: boolean } | null;
  payload?: Record<string, unknown>;
  expected: "DENIED" | "ALLOWED";
}

export const DIRTY_DOZEN_SECURITY_TESTS: SecurityTestCase[] = [
  {
    id: "DD-01",
    pillar: "Validation Blueprints (Shadow Field)",
    operation: "create",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { uid: "user_abc", displayName: "Minh", isAdmin: true },
    expected: "DENIED",
  },
  {
    id: "DD-02",
    pillar: "Identity Integrity (UID Spoof)",
    operation: "create",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { uid: "other_user", displayName: "Minh" },
    expected: "DENIED",
  },
  {
    id: "DD-03",
    pillar: "Verified Users Gate",
    operation: "create",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: false },
    payload: { uid: "user_abc", displayName: "Minh" },
    expected: "DENIED",
  },
  {
    id: "DD-04",
    pillar: "PII Isolation",
    operation: "get",
    path: "/users/user_abc/private/info",
    auth: { uid: "attacker_xyz", email_verified: true },
    expected: "DENIED",
  },
  {
    id: "DD-05",
    pillar: "Secure List Queries (Zero Enumeration)",
    operation: "list",
    path: "/learners",
    auth: { uid: "attacker_xyz", email_verified: true },
    expected: "DENIED",
  },
  {
    id: "DD-06",
    pillar: "Path Variable Hardening",
    operation: "create",
    path: "/users/user_abc/topicProgress/invalid$id!with*badchars",
    auth: { uid: "user_abc", email_verified: true },
    payload: { ownerId: "user_abc", topicId: "invalid$id!with*badchars", bestScore: 10 },
    expected: "DENIED",
  },
  {
    id: "DD-07",
    pillar: "Temporal Integrity",
    operation: "create",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { uid: "user_abc", createdAt: "2020-01-01T00:00:00Z" },
    expected: "DENIED",
  },
  {
    id: "DD-08",
    pillar: "Immutable Field Protection",
    operation: "update",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { uid: "hacked_uid", createdAt: "2020-01-01T00:00:00Z" },
    expected: "DENIED",
  },
  {
    id: "DD-09",
    pillar: "Value Poisoning Guard",
    operation: "update",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { currentStreak: "9999" },
    expected: "DENIED",
  },
  {
    id: "DD-10",
    pillar: "Total Array Guarding",
    operation: "update",
    path: "/users/user_abc",
    auth: { uid: "user_abc", email_verified: true },
    payload: { unlockedBadgeDays: Array.from({ length: 40 }, (_, i) => i) },
    expected: "DENIED",
  },
  {
    id: "DD-11",
    pillar: "Master Gate (Orphaned Subcollection)",
    operation: "create",
    path: "/users/nonexistent_user/topicProgress/nm-chao-hoi",
    auth: { uid: "nonexistent_user", email_verified: true },
    payload: { ownerId: "nonexistent_user", topicId: "nm-chao-hoi", bestScore: 8 },
    expected: "DENIED",
  },
  {
    id: "DD-12",
    pillar: "Boundary Limits (Score Bounds)",
    operation: "create",
    path: "/users/user_abc/topicProgress/nm-chao-hoi",
    auth: { uid: "user_abc", email_verified: true },
    payload: { ownerId: "user_abc", topicId: "nm-chao-hoi", bestScore: 999, bestPercent: 9990 },
    expected: "DENIED",
  },
  {
    id: "DD-13",
    pillar: "PII Isolation (Write-Only Leads Get Denial)",
    operation: "get",
    path: "/roadmap_leads/lead_001",
    auth: { uid: "attacker_xyz", email_verified: true },
    expected: "DENIED",
  },
  {
    id: "DD-14",
    pillar: "Secure List Queries (Write-Only Leads List Denial)",
    operation: "list",
    path: "/roadmap_leads",
    auth: { uid: "attacker_xyz", email_verified: true },
    expected: "DENIED",
  },
  {
    id: "DD-15",
    pillar: "Validation Blueprints (Lead Shadow Field & Invalid Goal)",
    operation: "create",
    path: "/roadmap_leads/lead_002",
    auth: null,
    payload: {
      name: "Minh",
      contact: "minh@example.com",
      email: "minh@example.com",
      phone: "",
      goal: "invalid_goal",
      goalLabel: "Hack",
      source: "roadmap_modal",
      isAdmin: true,
    },
    expected: "DENIED",
  },
  {
    id: "DD-16",
    pillar: "Immutability (Lead Update/Delete Denial)",
    operation: "update",
    path: "/roadmap_leads/lead_001",
    auth: { uid: "attacker_xyz", email_verified: true },
    payload: { name: "Tampered" },
    expected: "DENIED",
  },
];
