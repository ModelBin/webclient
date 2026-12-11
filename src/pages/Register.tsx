import { useState, type FormEvent } from 'react'
import { Link } from 'react-router-dom'
import '../styles/pages/Auth.css'
import { useAuth } from '../auth/AuthContext'
import { registerErrorMessage } from '../auth/authErrors'
import { useSetupStatus } from '../auth/useSetupStatus'

export default function Register() {
    const { register } = useAuth()
    // true = es gibt noch keinen Benutzer, dieses Konto wird der Admin
    const isFirstSetup = useSetupStatus() === true

    const [user, setUser] = useState('')
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [passwordRepeat, setPasswordRepeat] = useState('')
    const [error, setError] = useState<string | null>(null)
    const [submitting, setSubmitting] = useState(false)

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault()
        setError(null)

        if (password.length < 8) {
            setError('Das Passwort muss mindestens 8 Zeichen lang sein.')
            return
        }
        if (password !== passwordRepeat) {
            setError('Die Passwörter stimmen nicht überein.')
            return
        }

        setSubmitting(true)
        try {
            // Registriert und meldet direkt an, danach leitet GuestOnly automatisch weiter
            await register(user.trim(), email.trim(), password)
        } catch (err) {
            setError(registerErrorMessage(err))
            setSubmitting(false)
        }
    }

    return (
        <div className="auth-screen">
            <div className="auth-card">
                {isFirstSetup ? (
                    <>
                        <span className="auth-badge">Ersteinrichtung</span>
                        <h1>Admin-Konto erstellen</h1>
                        <p className="auth-notice">
                            Es existiert noch kein Benutzer. Das Konto, das du jetzt erstellst, wird automatisch
                            zum <strong>Administrator</strong> von ModelBin.
                        </p>
                    </>
                ) : (
                    <>
                        <h1>Registrieren</h1>
                        <p className="auth-subtitle">Erstelle ein Konto für ModelBin.</p>
                    </>
                )}

                <form className="auth-form" onSubmit={handleSubmit}>
                    <label className="auth-field">
                        Benutzername
                        <input
                            type="text"
                            autoComplete="username"
                            value={user}
                            onChange={(event) => setUser(event.target.value)}
                            maxLength={64}
                            required
                            autoFocus
                        />
                    </label>

                    <label className="auth-field">
                        E-Mail
                        <input
                            type="email"
                            autoComplete="email"
                            value={email}
                            onChange={(event) => setEmail(event.target.value)}
                            required
                        />
                    </label>

                    <label className="auth-field">
                        Passwort (mindestens 8 Zeichen)
                        <input
                            type="password"
                            autoComplete="new-password"
                            value={password}
                            onChange={(event) => setPassword(event.target.value)}
                            maxLength={128}
                            required
                        />
                    </label>

                    <label className="auth-field">
                        Passwort wiederholen
                        <input
                            type="password"
                            autoComplete="new-password"
                            value={passwordRepeat}
                            onChange={(event) => setPasswordRepeat(event.target.value)}
                            maxLength={128}
                            required
                        />
                    </label>

                    {error && (
                        <p className="auth-error" role="alert">
                            {error}
                        </p>
                    )}

                    <button type="submit" className="auth-submit" disabled={submitting}>
                        {submitting
                            ? isFirstSetup ? 'Wird erstellt …' : 'Registrieren …'
                            : isFirstSetup ? 'Admin-Konto erstellen' : 'Registrieren'}
                    </button>
                </form>

                {!isFirstSetup && (
                    <p className="auth-switch">
                        Schon ein Konto? <Link to="/login">Anmelden</Link>
                    </p>
                )}
            </div>
        </div>
    )
}
