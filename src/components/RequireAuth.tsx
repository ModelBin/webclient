import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../auth/AuthContext'

/** Schützt alle Kind-Routen: ohne Login geht es immer zur Anmelden-Seite */
export default function RequireAuth() {
    const { status } = useAuth()
    const location = useLocation()

    if (status !== 'authenticated') {
        // Ursprüngliches Ziel merken, damit man nach dem Login dort landet
        return <Navigate to="/login" replace state={{ from: location.pathname + location.search }} />
    }

    return <Outlet />
}
