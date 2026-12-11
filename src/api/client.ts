// Kleiner fetch-Wrapper für alle Backend-Aufrufe.
// Die Vite-Dev-Proxy-Regel leitet /api an das Backend weiter, dadurch sind Frontend und API
// aus Sicht des Browsers dieselbe Origin und das Session-Cookie funktioniert ohne CORS-Probleme.

export class ApiError extends Error {
    status: number

    constructor(status: number, message: string) {
        super(message)
        this.name = 'ApiError'
        this.status = status
    }
}

let unauthorizedHandler: (() => void) | null = null

/** Wird aufgerufen, wenn irgendein Request 401 liefert (z. B. Session abgelaufen) */
export function setUnauthorizedHandler(handler: (() => void) | null) {
    unauthorizedHandler = handler
}

interface ApiFetchOptions {
    method?: 'GET' | 'POST'
    body?: unknown
    /** Für Login/Session-Check: ein 401 ist dort ein normales Ergebnis und kein "Session abgelaufen" */
    skipUnauthorizedHandler?: boolean
}

export async function apiFetch<T>(path: string, options: ApiFetchOptions = {}): Promise<T> {
    const { method = 'GET', body, skipUnauthorizedHandler = false } = options

    let response: Response
    try {
        response = await fetch(path, {
            method,
            credentials: 'include',
            // Content-Type nur mit Body setzen, sonst lehnt Fastify leere JSON-Bodies ab
            headers: body !== undefined ? { 'Content-Type': 'application/json' } : undefined,
            body: body !== undefined ? JSON.stringify(body) : undefined,
        })
    } catch {
        throw new ApiError(0, 'Server nicht erreichbar.')
    }

    let data: unknown = null
    try {
        data = await response.json()
    } catch {
        // Antwort ohne JSON-Body
    }

    if (!response.ok) {
        if (response.status === 401 && !skipUnauthorizedHandler) {
            unauthorizedHandler?.()
        }

        const message =
            typeof data === 'object' && data !== null && 'error' in data && typeof data.error === 'string'
                ? data.error
                : response.statusText
        throw new ApiError(response.status, message)
    }

    return data as T
}
