import { useMemo, useState, type FormEvent } from 'react'
import { setSession } from '../../../../core/auth/authSession'
import { AuthRemoteDataSource } from '../../data/datasources/AuthRemoteDataSource'
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl'
import { LoginWithEmailPassword } from '../../domain/usecases/LoginWithEmailPassword'

interface LoginPageProps {
  onLoginSuccess: () => void
}

export const LoginPage = ({ onLoginSuccess }: LoginPageProps) => {
  const loginUseCase = useMemo(() => {
    const dataSource = new AuthRemoteDataSource()
    const repository = new AuthRepositoryImpl(dataSource)
    return new LoginWithEmailPassword(repository)
  }, [])

  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setLoading(true)
    setError(null)

    try {
      const user = await loginUseCase.execute(email.trim(), password)
      setSession(user.idToken, user.email)
      onLoginSuccess()
    } catch (submitError) {
      setError(
        submitError instanceof Error ? submitError.message : 'Could not sign in.',
      )
      setLoading(false)
    }
  }

  return (
    <section className="login-page">
      <article className="login-card">
        <h2>Login</h2>
        <p>Sign in with Firebase email and password.</p>
        <form onSubmit={onSubmit} className="login-form">
          <label>
            <span>Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </label>
          <label>
            <span>Password</span>
            <input
              type="password"
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
            />
          </label>
          {error ? <p className="form-error">{error}</p> : null}
          <button type="submit" className="primary-btn" disabled={loading}>
            {loading ? 'Signing in...' : 'Sign In'}
          </button>
        </form>
      </article>
    </section>
  )
}
