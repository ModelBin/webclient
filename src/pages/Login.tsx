import { useState, type FormEvent } from 'react'
import { Link, Navigate } from 'react-router-dom'
import '../styles/pages/Auth.css'
import { useAuth } from '../auth/AuthContext'
import { loginErrorMessage } from '../auth/authErrors'
import { useSetupStatus } from '../auth/useSetupStatus'

export default function Login() {
    const { login } = useAuth()
    const needsSetup = useSetupStatus()

    const [user, setUser] = useState('')
    const [password, setPassword] = useState('')
    const [stayLoggedIn, setStayLoggedIn] = useState(false)
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)
        setSubmitting(true)

        try {
            // Bei Erfolg wechselt der Auth-Status und GuestOnly leitet automatisch weiter
            await login(user, password, stayLoggedIn)
        } catch (err) {
            setError(loginErrorMessage(err))
            setSubmitting(false)
        }
    }

    // Noch kein Benutzer vorhanden: direkt zur Ersteinrichtung
    if (needsSetup) {
        return <Navigate to="/register" replace />
    }

    return (
        <div className="auth-screen">
            <div className="auth-card">
                <h1>Anmelden</h1>
                <p className="auth-subtitle">Melde dich bei ModelBin an.</p>

                <form className="auth-form" onSubmit={handleSubmit}>
                    <label className="auth-field">
                        Benutzername oder E-Mail
                        <input
                            type="text"
                            autoComplete="username"
                            value={user}
                            onChange={(event) => setUser(event.target.value)}
                            required
                            autoFocus
                        />
                    </label>

                    <label className="auth-field">
                        Passwort
                        <input
                            type="password"
                            autoComplete="current-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            required
                        />
                    </label>

                    <label className="auth-checkbox">
                        <input
                            type="checkbox"
                            checked={stayLoggedIn}
                            onChange={(event) => setStayLoggedIn(event.target.checked)}
                        />
                        Angemeldet bleiben
                    </label>

                    {error && (
                        <p className="auth-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit" className="auth-submit" disabled={submitting}>
                        {submitting ? 'Anmelden …' : 'Anmelden'}
                    </button>
                </form>

                <p className="auth-switch">
                    Noch kein Konto? <Link to="/register">Registrieren</Link>
                </p>
            </div>
        </div>
    )
}
