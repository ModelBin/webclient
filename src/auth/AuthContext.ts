import { createContext, useContext } from 'react'
import type { AuthUser } from '../api/auth'

export type AuthStatus = 'loading' | 'authenticated' | 'unauthenticated' | 'error'

export interface AuthContextValue {
    status: AuthStatus
    user: AuthUser | null
    login: (user: string, password: string, stayLoggedIn: boolean) => Promise<void>
    register: (user: string, email: string, password: string) => Promise<void>
    logout: () => Promise<void>
    /** Session-Check erneut versuchen (wenn der Server nicht erreichbar war) */
    retry: () => void
}

export const AuthContext = createContext<AuthContextValue | null>(null)

export function useAuth(): AuthContextValue {
    const context = useContext(AuthContext)
    if (!context) {
        throw new Error('useAuth muss innerhalb von <AuthProvider> verwendet werden')
    }
    return context
}
