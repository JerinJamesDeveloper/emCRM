const TOKEN_KEY = 'emcrm_auth_token'
const EMAIL_KEY = 'emcrm_auth_email'

const hasWindow = (): boolean => typeof window !== 'undefined'

export const getSessionToken = (): string | null => {
  if (!hasWindow()) {
    return null
  }
  return window.localStorage.getItem(TOKEN_KEY)
}

export const getSessionEmail = (): string | null => {
  if (!hasWindow()) {
    return null
  }
  return window.localStorage.getItem(EMAIL_KEY)
}

export const setSession = (token: string, email: string): void => {
  if (!hasWindow()) {
    return
  }
  window.localStorage.setItem(TOKEN_KEY, token)
  window.localStorage.setItem(EMAIL_KEY, email)
}

export const clearSession = (): void => {
  if (!hasWindow()) {
    return
  }
  window.localStorage.removeItem(TOKEN_KEY)
  window.localStorage.removeItem(EMAIL_KEY)
}

