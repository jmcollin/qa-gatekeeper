import { Role, ROLES } from './roles';

// Only accounts with a known role may open the seller portal.
export function canAccessPortal(role: string): role is Role {
  return (ROLES as readonly string[]).includes(role);
}
