import { useEffect, useState, type ReactNode } from 'react'
import '../styles/pages/Auth.css'
import { fetchSession, postLogin, postLogout, postRegister, type AuthUser } from '../api/auth'
import { ApiError, setUnauthorizedHandler } from '../api/client'
import { AuthContext, type AuthStatus } from './AuthContext'

export default function AuthProvider({ children }: { children: ReactNode }) {
    const [status, setStatus] = useState<AuthStatus>('loading')
    const [user, setUser] = useState<AuthUser | null>(null)
    const [attempt, setAttempt] = useState(0)

    // Beim Start prüfen, ob es schon eine gültige Session gibt (Cookie)
    useEffect(() => {
        let cancelled = false

        fetchSession()
            .then((result) => {
                if (cancelled) return
                setUser(result.user)
                setStatus('authenticated')
            })
            .catch((error: unknown) => {
                if (cancelled) return
                if (error instanceof ApiError && error.status === 401) {
                    setUser(null)
                    setStatus('unauthenticated')
                } else {
                    // Server nicht erreichbar o. Ä.: nicht fälschlich "ausgeloggt" anzeigen
                    setStatus('error')
                }
            })

        return () => {
            cancelled = true
        }
    }, [attempt])

    // Wenn später irgendein API-Aufruf 401 liefert (Session abgelaufen), zurück zum Login
    useEffect(() => {
        setUnauthorizedHandler(() => {
            setUser(null)
            setStatus('unauthenticated')
        })
        return () => setUnauthorizedHandler(null)
    }, [])

    async function login(username: string, password: string, stayLoggedIn: boolean) {
        await postLogin(username, password, stayLoggedIn)
        const result = await fetchSession()
        setUser(result.user)
        setStatus('authenticated')
    }

    async function register(username: string, email: string, password: string) {
        await postRegister(username, email, password)
        // Nach erfolgreicher Registrierung direkt anmelden (ohne "angemeldet bleiben")
        await login(username, password, false)
    }

    async function logout() {
        try {
            await postLogout()
        } catch {
            // Auch wenn der Server nicht antwortet, wird die Oberfläche abgemeldet
        }
        setUser(null)
        setStatus('unauthenticated')
    }

    function retry() {
        setStatus('loading')
        setAttempt((value) => value + 1)
    }

    if (status === 'loading') {
        return <div className="auth-status">Lade …</div>
    }

    if (status === 'error') {
        return (
            <div className="auth-status">
                <p>Der Server ist gerade nicht erreichbar.</p>
                <button type="button" className="auth-submit" onClick={retry}>
                    Erneut versuchen
                </button>
            </div>
        )
    }

    return (
        <AuthContext.Provider value={{ status, user, login, register, logout, retry }}>
            {children}
        </AuthContext.Provider>
    )
}
