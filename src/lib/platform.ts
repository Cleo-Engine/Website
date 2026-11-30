export type Platform = 'windows' | 'linux' | 'mac' | 'mobile' | 'other'

type UAData = { platform?: string; mobile?: boolean }

/** The visitor's operating system, as well as the browser will say. */
export function detectPlatform(): Platform {
  if (typeof navigator === 'undefined') return 'other'
  const data = (navigator as Navigator & { userAgentData?: UAData }).userAgentData
  const ua = navigator.userAgent
  if (data?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(ua)) return 'mobile'
  const p = `${data?.platform ?? ''} ${ua}`
  if (/Windows|Win64|Win32/i.test(p)) return 'windows'
  if (/Mac/i.test(p)) return 'mac'
  if (/CrOS|Chrome OS/i.test(p)) return 'other'
  if (/Linux|X11/i.test(p)) return 'linux'
  return 'other'
}
