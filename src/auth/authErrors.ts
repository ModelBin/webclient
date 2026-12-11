import { ApiError } from '../api/client'

const GENERIC = 'Etwas ist schiefgelaufen. Bitte versuche es erneut.'

export function loginErrorMessage(error: unknown): string {
    if (!(error instanceof ApiError)) return GENERIC

    switch (error.status) {
        case 0:
            return 'Server nicht erreichbar.'
        case 400:
            return 'Bitte Benutzername und Passwort eingeben.'
        case 401:
            return 'Benutzername oder Passwort falsch.'
        case 429:
            return 'Zu viele Versuche. Bitte warte eine Minute.'
        default:
            return GENERIC
    }
}

export function registerErrorMessage(error: unknown): string {
    if (!(error instanceof ApiError)) return GENERIC

    switch (error.status) {
        case 0:
            return 'Server nicht erreichbar.'
        case 400:
            if (/password/i.test(error.message)) return 'Das Passwort muss mindestens 8 Zeichen lang sein.'
            if (/email/i.test(error.message)) return 'Bitte eine gültige E-Mail-Adresse eingeben.'
            return 'Bitte alle Felder korrekt ausfüllen.'
        case 409:
            return /^username/i.test(error.message)
                ? 'Dieser Benutzername ist bereits vergeben.'
                : 'Diese E-Mail-Adresse ist bereits registriert.'
        case 429:
            return 'Zu viele Anfragen. Bitte warte eine Minute.'
        default:
            return GENERIC
    }
}
