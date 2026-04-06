import { appConfig } from '../config/appConfig'
import { getSessionToken } from '../auth/authSession'

const ensureNoLeadingSlash = (value: string): string =>
  value.startsWith('/') ? value.slice(1) : value

const buildUrl = (path: string): string => {
  const baseUrl = appConfig.firebaseDatabaseUrl.replace(/\/$/, '')
  const cleanPath = ensureNoLeadingSlash(path)
  const token = getSessionToken() ?? appConfig.firebaseAuthToken
  const query = token ? `?auth=${encodeURIComponent(token)}` : ''
  return `${baseUrl}/${cleanPath}.json${query}`
}

export const firebaseGet = async <T>(path: string): Promise<T | null> => {
  if (!appConfig.firebaseDatabaseUrl) {
    return null
  }

  const response = await fetch(buildUrl(path))
  if (!response.ok) {
    throw new Error(`GET ${path} failed with ${response.status}`)
  }

  return (await response.json()) as T | null
}

export const firebasePut = async <T>(
  path: string,
  payload: T,
): Promise<void> => {
  if (!appConfig.firebaseDatabaseUrl) {
    return
  }

  const response = await fetch(buildUrl(path), {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`PUT ${path} failed with ${response.status}`)
  }
}

export const firebasePost = async <TRequest, TResponse>(
  path: string,
  payload: TRequest,
): Promise<TResponse | null> => {
  if (!appConfig.firebaseDatabaseUrl) {
    return null
  }

  const response = await fetch(buildUrl(path), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  })

  if (!response.ok) {
    throw new Error(`POST ${path} failed with ${response.status}`)
  }

  return (await response.json()) as TResponse
}
