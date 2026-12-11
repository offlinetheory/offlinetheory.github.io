// Michigan coverage hub (plan item 15): one page linking every Michigan story.
// Add a slug here when a new Michigan story is published and approved.

export const MICHIGAN_PAGE = {
  route: 'michigan',
  title: 'Michigan',
  seoTitle: 'Michigan Cybersecurity News and Breaches',
  kicker: 'Coverage',
  description: 'Breaches, outages and ransomware attacks that reach Michigan residents, workers and public agencies, reported from Flint, with what is confirmed and what to do.',
  seoDescription: 'Michigan data breaches, ransomware and outages, from Flint and Genesee County to state systems, reported plainly by OFFLINE THEORY.',
}

// Stories about Michigan, newest first on the page.
export const MICHIGAN_STORIES = [
  'state-unemployment-cgi-payment-outage-december-2026',
  'lg-energy-solution-cyberattack-december-2026',
  'mclaren-ransomware-attacks-flint-analysis',
  'genesee-county-2019-ransomware-attack-analysis',
]

// Wider stories with a section written for Michigan readers.
export const MICHIGAN_ANGLES = [
  'lifestance-health-data-leak-ransomware-claim-december-2026',
  'college-board-data-breach-css-profile-november-2026',
  'fbi-ncic-crime-database-breach-november-2026',
  'data-removal-services-guide-2026',
]

export const isMichiganStory = (slug) => MICHIGAN_STORIES.includes(slug)
