import { site } from '../content/site'

export type Pitch = {
  name: string
  organization: string
  game: string
  genre: string
  description: string
  contact: string
}

export const emptyPitch: Pitch = { name: '', organization: '', game: '', genre: '', description: '', contact: '' }

const looksLikeEmail = (s: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s.trim())

const subject = (p: Pitch) => `Game pitch: ${p.game.trim() || 'untitled'}${p.genre.trim() ? ` (${p.genre.trim()})` : ''}`

/** The pitch as rows, in the order they read in the email. */
function rows(p: Pitch): [string, string][] {
  return [
    ['Name', p.name.trim()],
    ['Organization', p.organization.trim() || '(none given)'],
    ['Game name', p.game.trim()],
    ['Genre', p.genre.trim()],
    ['Description', p.description.trim()],
    ['Contact', p.contact.trim()],
  ]
}

export class PitchError extends Error {}

/**
 * Sends the pitch to site.pitchEmail through FormSubmit's AJAX endpoint (no server of our own). The
 * honeypot travels too: FormSubmit drops any submission where it is filled.
 */
export async function sendPitch(p: Pitch, honeypot: string): Promise<void> {
  const body: Record<string, string> = Object.fromEntries(rows(p))
  body._subject = subject(p)
  body._template = 'table'
  body._honey = honeypot
  if (looksLikeEmail(p.contact)) body._replyto = p.contact.trim()

  let response: Response
  try {
    response = await fetch(site.pitchEndpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(body),
    })
  } catch {
    throw new PitchError('The form service could not be reached.')
  }
  const json = (await response.json().catch(() => null)) as { success?: string | boolean; message?: string } | null
  const ok = response.ok && (json?.success === true || json?.success === 'true')
  if (!ok) throw new PitchError(json?.message || `The form service answered ${response.status}.`)
}

/** The same pitch as a mailto: link, for when the form service fails. */
export function pitchMailto(p: Pitch): string {
  const text = rows(p).map(([k, v]) => `${k}: ${v}`).join('\n\n')
  return `mailto:${site.pitchEmail}?subject=${encodeURIComponent(subject(p))}&body=${encodeURIComponent(text)}`
}
