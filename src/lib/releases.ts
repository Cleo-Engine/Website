import { useEffect, useState } from 'react'
import { site } from '../content/site'

/**
 * The desktop installers, read from GitHub Releases at view time (api.github.com sends CORS headers;
 * the asset downloads themselves are plain links). Studio's installers are on the latest release
 * (Engine: release.yml, `installers` + `publish-latest`), named by electron-builder
 * (app-kit/desktop/package.json): Cleo-Studio-Setup-<version>.exe and Cleo-Studio-<version>-x86_64.AppImage.
 * The Companion's are on the rolling `companion` release.
 */

export type ReleaseAsset = { name: string; url: string; size: number }
export type Release = { tag: string; name: string; url: string; publishedAt: string; assets: ReleaseAsset[] }
export type ReleaseState =
  | { status: 'loading' }
  | { status: 'ready'; release: Release }
  /** No such release yet (404), or GitHub could not be asked (offline, rate-limited). */
  | { status: 'unavailable'; reason: 'none' | 'error' }

export const assetPatterns = {
  studioWindows: /^Cleo-Studio-Setup-.*\.exe$/i,
  studioLinux: /^Cleo-Studio-.*\.AppImage$/i,
  companionWindows: /^Cleo-Companion-Setup-.*\.exe$/i,
  companionLinux: /^Cleo-Companion-.*\.AppImage$/i,
}

const api = `https://api.github.com/repos/${site.github.owner}/${site.github.repo}`
export const releasePaths = {
  latest: `${api}/releases/latest`,
  companion: `${api}/releases/tags/${site.github.companionTag}`,
}

/** Fifteen minutes: GitHub allows 60 unauthenticated requests an hour per visitor. */
const CACHE_MS = 15 * 60 * 1000

type GithubRelease = {
  tag_name: string
  name: string | null
  html_url: string
  published_at: string
  assets: { name: string; browser_download_url: string; size: number }[]
}

async function fetchRelease(url: string): Promise<Release | null> {
  const key = `cleo-release:${url}`
  try {
    const cached = JSON.parse(sessionStorage.getItem(key) ?? 'null') as { at: number; release: Release | null } | null
    if (cached && Date.now() - cached.at < CACHE_MS) return cached.release
  } catch { /* no storage: ask GitHub */ }

  const response = await fetch(url, { headers: { Accept: 'application/vnd.github+json' } })
  if (response.status === 404) {
    cache(key, null)
    return null
  }
  if (!response.ok) throw new Error(`GitHub answered ${response.status}`)
  const json = (await response.json()) as GithubRelease
  const release: Release = {
    tag: json.tag_name,
    name: json.name || json.tag_name,
    url: json.html_url,
    publishedAt: json.published_at,
    assets: json.assets.map(a => ({ name: a.name, url: a.browser_download_url, size: a.size })),
  }
  cache(key, release)
  return release
}

function cache(key: string, release: Release | null) {
  try { sessionStorage.setItem(key, JSON.stringify({ at: Date.now(), release })) } catch { /* full or blocked */ }
}

export function useRelease(url: string): ReleaseState {
  const [state, setState] = useState<ReleaseState>({ status: 'loading' })
  useEffect(() => {
    let live = true
    fetchRelease(url).then(
      release => { if (live) setState(release ? { status: 'ready', release } : { status: 'unavailable', reason: 'none' }) },
      () => { if (live) setState({ status: 'unavailable', reason: 'error' }) },
    )
    return () => { live = false }
  }, [url])
  return state
}

export function findAsset(state: ReleaseState, pattern: RegExp): ReleaseAsset | undefined {
  return state.status === 'ready' ? state.release.assets.find(a => pattern.test(a.name)) : undefined
}

export function formatSize(bytes: number): string {
  return bytes >= 1024 ** 3 ? `${(bytes / 1024 ** 3).toFixed(1)} GB` : `${Math.round(bytes / 1024 ** 2)} MB`
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en', { dateStyle: 'medium' }).format(new Date(iso))
}
