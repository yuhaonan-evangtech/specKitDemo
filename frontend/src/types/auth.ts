export interface LoginRequest {
  username: string;
  password: string;
}

export interface LoginUserProfile {
  id: number;
  username: string;
  displayName: string;
}

export interface LoginResult {
  token: string;
  user: LoginUserProfile;
}
