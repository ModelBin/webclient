import { useEffect, useState } from 'react'
import { fetchSetupStatus } from '../api/auth'

/**
 * true  = es gibt noch keinen Benutzer (Ersteinrichtung, der erste Account wird Admin)
 * false = es gibt schon Benutzer
 * null  = noch unbekannt (lädt oder Server nicht erreichbar)
 */
export function useSetupStatus(): boolean | null {
    const [needsSetup, setNeedsSetup] = useState<boolean | null>(null)

    useEffect(() => {
        let cancelled = false

        fetchSetupStatus()
            .then((result) => {
                if (!cancelled) setNeedsSetup(result.needsSetup)
            })
            .catch(() => {
                // Unbekannt lassen: das Backend entscheidet bei der Registrierung ohnehin selbst
            })

        return () => {
            cancelled = true
        }
    }, [])

    return needsSetup
}
