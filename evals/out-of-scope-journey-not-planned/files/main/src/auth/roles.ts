// Roles a seller account can hold in the seller portal.
export const ROLES = ['OWNER'] as const;
export type Role = (typeof ROLES)[number];
