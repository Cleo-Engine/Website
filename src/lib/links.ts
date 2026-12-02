/**
 * Spread on a link that should open in a new tab: every link button, and every link that leaves the page,
 * except the top bar's own navigation, in-page anchors and installer downloads.
 */
export const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const
