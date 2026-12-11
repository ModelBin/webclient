import { apiFetch } from './client'

export interface AuthUser {
    id: string
    username: string
    isAdmin: boolean
}

export function fetchSession() {
    return apiFetch<{ success: true; user: AuthUser }>('/api/auth/session/check', {
        skipUnauthorizedHandler: true,
    })
}

export function fetchSetupStatus() {
    return apiFetch<{ success: true; needsSetup: boolean }>('/api/auth/setup-status', {
        skipUnauthorizedHandler: true,
    })
}

export function postLogin(user: string, password: string, stayLoggedIn: boolean) {
    return apiFetch<{ success: true }>('/api/auth/login', {
        method: 'POST',
        body: { user, password, stayLoggedIn },
        skipUnauthorizedHandler: true,
    })
}

export function postRegister(user: string, email: string, password: string) {
    return apiFetch<{ success: true }>('/api/auth/register', {
        method: 'POST',
        body: { user, email, password },
    })
}

export function postLogout() {
    return apiFetch<{ success: true }>('/api/auth/logout', {
        method: 'POST',
        skipUnauthorizedHandler: true,
    })
}
