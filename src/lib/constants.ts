/** Roles a visitor may pick when registering. */
export const SIGNUP_ROLES = ["INVESTOR", "OWNER"] as const;
export type SignupRole = (typeof SIGNUP_ROLES)[number];

/** Every role a user can have. ADMIN accounts are never created through registration. */
export const USER_ROLES = [...SIGNUP_ROLES, "ADMIN"] as const;
export type UserRole = (typeof USER_ROLES)[number];

export const ROLE_LABELS: Record<UserRole, string> = {
  INVESTOR: "Investor",
  OWNER: "Project Owner",
  ADMIN: "Administrator",
};

export const PROJECT_STATUSES = ["PENDING", "APPROVED", "REJECTED","REMOVED"] as const;
export type ProjectStatus = (typeof PROJECT_STATUSES)[number];

/** The statuses an administrator can give a pending project. `satisfies` fails to compile if one is not a real status. */
export const REVIEW_DECISIONS = ["APPROVED", "REJECTED"] as const satisfies readonly ProjectStatus[];
export type ReviewDecision = (typeof REVIEW_DECISIONS)[number];

export const PROPOSAL_STATUSES = ["PENDING", "ACCEPTED", "REJECTED"] as const;
export type ProposalStatus = (typeof PROPOSAL_STATUSES)[number];

/** The statuses a project owner can give a pending proposal. */
export const PROPOSAL_DECISIONS = ["ACCEPTED", "REJECTED"] as const satisfies readonly ProposalStatus[];
export type ProposalDecision = (typeof PROPOSAL_DECISIONS)[number];

/** How investors can order the project list. The first one is the default. */
export const PROJECT_SORTS = ["newest", "return", "amount-asc", "amount-desc"] as const;
export type ProjectSort = (typeof PROJECT_SORTS)[number];

export const PROJECT_SORT_LABELS: Record<ProjectSort, string> = {
  newest: "Newest first",
  return: "Highest return",
  "amount-asc": "Lowest amount",
  "amount-desc": "Highest amount",
};

/** Turns a value from the URL into a known sort, falling back to newest first. */
export function parseProjectSort(value: string | undefined): ProjectSort {
  return PROJECT_SORTS.find((s) => s === value) ?? "newest";
}
