import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

import type { LoginUserProfile } from '../types/auth';
import {
  clearAuthSession,
  getStoredToken,
  getStoredUser,
  setStoredToken,
  setStoredUser,
} from './auth-session';

function parseStoredUser(): LoginUserProfile | null {
  const raw = getStoredUser();
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as LoginUserProfile;
  } catch {
    clearAuthSession();
    return null;
  }
}

export const useAuthStore = defineStore('auth', () => {
  const token = ref<string | null>(null);
  const user = ref<LoginUserProfile | null>(null);

  function hydrate(): void {
    token.value = getStoredToken();
    user.value = parseStoredUser();
  }

  function setSession(nextToken: string, nextUser: LoginUserProfile): void {
    token.value = nextToken;
    user.value = nextUser;
    setStoredToken(nextToken);
    setStoredUser(JSON.stringify(nextUser));
  }

  function clearSession(): void {
    token.value = null;
    user.value = null;
    clearAuthSession();
  }

  const isLoggedIn = computed(() => Boolean(token.value));

  return { token, user, isLoggedIn, hydrate, setSession, clearSession };
});
