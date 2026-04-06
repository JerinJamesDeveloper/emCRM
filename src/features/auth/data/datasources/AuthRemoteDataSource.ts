import { appConfig } from '../../../../core/config/appConfig'
import type { AuthUser } from '../../domain/entities/AuthUser'

interface LoginResponse {
  idToken: string
  email: string
}

export class AuthRemoteDataSource {
  async loginWithEmailPassword(email: string, password: string): Promise<AuthUser> {
    if (!appConfig.firebaseApiKey) {
      throw new Error('Firebase API key is missing. Set VITE_FIREBASE_API_KEY.')
    }

    const response = await fetch(
      `https://identitytoolkit.googleapis.com/v1/accounts:signInWithPassword?key=${appConfig.firebaseApiKey}`,
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          email,
          password,
          returnSecureToken: true,
        }),
      },
    )

    if (!response.ok) {
      throw new Error('Invalid email/password or Firebase Auth not configured.')
    }

    const payload = (await response.json()) as LoginResponse
    return {
      email: payload.email,
      idToken: payload.idToken,
    }
  }
}

