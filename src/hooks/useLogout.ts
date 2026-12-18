/**
 * @file /hooks/useLogout.ts
 * @description Hook partagé pour la déconnexion, utilisé par le menu desktop et le drawer mobile.
 */

import { useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';

interface UseLogoutOptions {
  redirectTo?: string;
}

export function useLogout() {
  const { logout } = useAuth();
  const router = useRouter();

  const handleLogout = useCallback(
    async (options: UseLogoutOptions = {}) => {
      const { redirectTo = '/' } = options;
      await logout();
      router.replace(redirectTo);
    },
    [logout, router],
  );

  return handleLogout;
}
