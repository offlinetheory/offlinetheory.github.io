// Share-image metadata for articles that have a unique cover (not a reused list thumb).
// filePrefix is the un-hashed Vite asset basename, used at build time to find the
// emitted file in dist/assets for Open Graph / Twitter / JSON-LD tags.

export const SEO_COVERS = {
  passwordManagers: {
    filePrefix: 'cover-password-managers-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Black-and-white flash photograph: a smartphone stands upright on white, its screen showing a password vault with Social, Email, Banking and Work entries, each with a lock icon and masked dots. Below, PASSWORD MANAGERS in oversized serif, with the line FOUR VAULTS, COMPARED · 2026.',
  },
  msOutage: {
    filePrefix: 'cover-microsoft-outage-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Illustration: a beige retro CRT computer on a desk shows a Microsoft \u201cWe\u2019re having trouble connecting right now\u201d screen with a loading spinner, a yellow sticky note on the monitor reads \u201cAgain?\u201d, and a big red sun sets behind the Detroit skyline across the river. A Michigan map is pinned to the wall, and books labeled Cybersecurity, Technology and Internet Culture sit beside a coffee mug, a potted plant and headphones.',
  },
  securityBriefsEp001: {
    filePrefix: 'cover-security-briefs-ep001-1320',
    width: 1320,
    height: 743,
    type: 'image/webp',
    alt: 'Black-and-white title card: a fish hook tears through an envelope beside a letter. EP. 001, PHISHING. The hook that steals your data.',
  },
  securityBriefsEp002: {
    filePrefix: 'cover-security-briefs-ep002-1320',
    width: 1320,
    height: 743,
    type: 'image/webp',
    alt: 'Black-and-white title card: a vintage telephone handset hangs by its coiled cord. EP. 002, SOCIAL ENGINEERING. The voice on the other end.',
  },
  securityBriefsEp003: {
    filePrefix: 'cover-security-briefs-ep003-1320',
    width: 1320,
    height: 743,
    type: 'image/webp',
    alt: 'Black-and-white title card: a key stands upright among padlocks and chains. EP. 003, PASSWORD REUSE. One password. Everything.',
  },
  michiganStateSystems: {
    filePrefix: 'cover-michigan-state-systems-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Black-and-white photograph of the Michigan State Capitol in Lansing, its dome and wings set on white, with MICHIGAN in huge serif type across the bottom and the line SIGMA OFFLINE, UNEMPLOYMENT ATTACKS, DEC 2026.',
  },
}

export function getSeoCover(thumbKey) {
  return (thumbKey && SEO_COVERS[thumbKey]) || null
}
