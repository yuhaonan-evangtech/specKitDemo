const TOKEN_KEY = 'auth_token';
const USER_KEY = 'auth_user';

export function getStoredToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

export function getStoredUser(): string | null {
  return localStorage.getItem(USER_KEY);
}

export function setStoredUser(user: string): void {
  localStorage.setItem(USER_KEY, user);
}

export function clearStoredUser(): void {
  localStorage.removeItem(USER_KEY);
}

export function clearAuthSession(): void {
  clearStoredToken();
  clearStoredUser();
}

export function isAuthenticated(): boolean {
  return Boolean(getStoredToken());
}
