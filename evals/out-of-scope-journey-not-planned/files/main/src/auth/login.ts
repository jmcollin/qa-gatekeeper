import { canAccessPortal } from './guard';

export async function login(session: { role: string }): Promise<'dashboard' | 'forbidden'> {
  return canAccessPortal(session.role) ? 'dashboard' : 'forbidden';
}
