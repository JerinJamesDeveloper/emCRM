import type { AuthUser } from '../../domain/entities/AuthUser'
import type { AuthRepository } from '../../domain/repositories/AuthRepository'
import { AuthRemoteDataSource } from '../datasources/AuthRemoteDataSource'

export class AuthRepositoryImpl implements AuthRepository {
  private readonly remoteDataSource: AuthRemoteDataSource

  constructor(remoteDataSource: AuthRemoteDataSource) {
    this.remoteDataSource = remoteDataSource
  }

  loginWithEmailPassword(email: string, password: string): Promise<AuthUser> {
    return this.remoteDataSource.loginWithEmailPassword(email, password)
  }
}

