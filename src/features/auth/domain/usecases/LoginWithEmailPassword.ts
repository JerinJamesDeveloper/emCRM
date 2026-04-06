import type { AuthUser } from '../entities/AuthUser'
import type { AuthRepository } from '../repositories/AuthRepository'

export class LoginWithEmailPassword {
  private readonly repository: AuthRepository

  constructor(repository: AuthRepository) {
    this.repository = repository
  }

  execute(email: string, password: string): Promise<AuthUser> {
    return this.repository.loginWithEmailPassword(email, password)
  }
}

