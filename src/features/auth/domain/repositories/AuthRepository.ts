import type { AuthUser } from '../entities/AuthUser'

export interface AuthRepository {
  loginWithEmailPassword(email: string, password: string): Promise<AuthUser>
}

