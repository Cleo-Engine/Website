/**
 * Spread on a link that should open in a new tab: every link button, and every link that leaves the page,
 * except the top bar's own navigation, in-page anchors, installer downloads and mailto: links.
 */
export const newTab = { target: '_blank', rel: 'noopener noreferrer' } as const
