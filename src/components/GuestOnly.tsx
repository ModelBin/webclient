import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

function getRedirectTarget(state: unknown): string {
    if (typeof state === 'object' && state !== null && 'from' in state) {
        const from = state.from
        // Nur interne Pfade erlauben
        if (typeof from === 'string' && from.startsWith('/') && !from.startsWith('//')) {
            return from
        }
    }
    return '/'
}

/** Login/Registrierung: nur für Nicht-Angemeldete, Angemeldete werden weitergeleitet */
export default function GuestOnly() {
    const { status } = useAuth()
    const location = useLocation()

    if (status === 'authenticated') {
        return <Navigate to={getRedirectTarget(location.state)} replace />
    }

    return <Outlet />
}
