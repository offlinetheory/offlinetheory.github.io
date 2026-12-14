// Catalog of tracked services. Shared by the API (status-api/) and the
// Offline Theory frontend (src/data/statusServices.js imports this file),
// so slugs, names and official feed addresses live in exactly one place.
// Names are plain text only: no logos or brand artwork anywhere.

export const STATUS_SERVICES = [
  {
    slug: 'bitwarden', name: 'Bitwarden', category: 'Password managers',
    statusUrl: 'https://status.bitwarden.com/',
    feed: { kind: 'hund', url: 'https://status.bitwarden.com/', atom: 'https://status.bitwarden.com/state_feed/feed' },
    about: 'Bitwarden is an open-source password manager with cloud vaults in the US and EU.',
    whatToDo: [
      'Your vault is encrypted and cached on your devices, so desktop, mobile and browser apps usually keep working offline. Avoid logging out while the service is down, or you may not be able to log back in until it returns.',
      'If only logins fail, try another network: a shared VPN, proxy or Tor exit can trigger access-denied errors that look like an outage.',
      'Do not reset your master password or two-step login during an outage. Wait for the official status to return to normal.',
    ],
  },
  {
    slug: '1password', name: '1Password', category: 'Password managers',
    statusUrl: 'https://status.1password.com/',
    feed: { kind: 'statuspage', base: 'https://status.1password.com' },
    about: '1Password is a commercial password manager for individuals, families and businesses.',
    whatToDo: [
      'The 1Password apps keep an encrypted copy of your vaults, so saved items usually stay readable while sync is down. Stay signed in.',
      'Changes you make while sync is down are saved locally and sync when the service returns. Avoid editing the same item on two devices.',
      'Never enter your Secret Key or account password on a site that claims to "fix" an outage.',
    ],
  },
  {
    slug: 'lastpass', name: 'LastPass', category: 'Password managers',
    statusUrl: 'https://status.lastpass.com/',
    feed: { kind: 'statuspage', base: 'https://status.lastpass.com' },
    about: 'LastPass is a cloud password manager for consumers and businesses.',
    whatToDo: [
      'If the browser extension cannot reach LastPass, check whether offline access is enabled for your account and try the desktop or mobile app.',
      'Be wary of emails about an outage that ask you to sign in or "verify" your vault. Go to the official status page yourself.',
      'Wait for the official status to recover before changing your master password or multi-factor settings.',
    ],
  },
  {
    slug: 'keeper', name: 'Keeper', category: 'Password managers',
    statusUrl: 'https://statuspage.keeper.io/',
    feed: { kind: 'statuspage', base: 'https://statuspage.keeper.io' },
    about: 'Keeper is a password manager and secrets vault used by individuals and businesses.',
    whatToDo: [
      'Keeper apps can use offline mode to open a cached copy of the vault if it was enabled before the outage.',
      'Avoid reinstalling apps during an outage: that can remove the cached vault you would otherwise rely on.',
      'Check the official status page for which data center region is affected.',
    ],
  },
  {
    slug: 'proton', name: 'Proton', category: 'Privacy and VPN',
    statusUrl: 'https://status.proton.me/',
    feed: { kind: 'statuspage', base: 'https://status.proton.me' },
    about: 'Proton runs encrypted email, VPN, drive, calendar and password manager services.',
    whatToDo: [
      'If Proton VPN will not connect, try another server or protocol before assuming a full outage.',
      'Proton Mail messages already downloaded in the desktop or mobile app stay readable; sending may queue until service returns.',
      'If you rely on the VPN for safety, stop sensitive activity until you are connected again. Check that the kill switch is on.',
    ],
  },
  {
    slug: 'nordvpn', name: 'NordVPN', category: 'Privacy and VPN',
    statusUrl: 'https://status.nordvpn.com/',
    feed: { kind: 'betterstack', url: 'https://status.nordvpn.com/index.json' },
    about: 'NordVPN is a commercial VPN service.',
    whatToDo: [
      'Try a different server or country first: a single server can be down while the service is fine.',
      'Switch protocol (for example from NordLynx to OpenVPN) if connections hang.',
      'Turn on the kill switch so traffic does not leak while the VPN reconnects.',
    ],
  },
  {
    slug: 'tailscale', name: 'Tailscale', category: 'Privacy and VPN',
    statusUrl: 'https://status.tailscale.com/',
    feed: { kind: 'statuspage', base: 'https://status.tailscale.com' },
    about: 'Tailscale is a mesh VPN built on WireGuard for connecting devices and servers.',
    whatToDo: [
      'Existing connections between devices often keep working during a coordination server outage; new logins and key changes may fail.',
      'Avoid restarting tailscaled or logging devices out while the control plane is down.',
      'If you run critical access through Tailscale, keep a documented break-glass path (for example a bastion host).',
    ],
  },
  {
    slug: 'duo', name: 'Duo', category: 'Identity and access',
    statusUrl: 'https://status.duo.com/',
    feed: { kind: 'statuspage', base: 'https://status.duo.com' },
    about: 'Duo provides multi-factor authentication and device trust, now part of Cisco.',
    whatToDo: [
      'Find your Duo deployment ID (shown as DUO followed by a number) in the Duo Admin Panel; incidents are usually limited to specific deployments.',
      'Administrators: check your fail mode (open or closed) so you know what happens to logins while Duo is unreachable.',
      'Expect push prompts you did not start to be an attack, not an outage. Deny them.',
    ],
  },
  {
    slug: 'cloudflare', name: 'Cloudflare', category: 'Cloud and infrastructure',
    statusUrl: 'https://www.cloudflarestatus.com/',
    feed: { kind: 'statuspage', base: 'https://www.cloudflarestatus.com', groupsOnly: true },
    about: 'Cloudflare runs a CDN, DNS, DDoS protection and Zero Trust network.',
    whatToDo: [
      'A Cloudflare problem can make many unrelated websites fail at once. If several sites show 5xx errors, check here first.',
      'Cloudflare often runs maintenance in single data centers; that usually reroutes traffic rather than causing an outage.',
      'If you use 1.1.1.1 as your DNS resolver and lookups fail, temporarily switch to your ISP or another resolver.',
    ],
  },
  {
    slug: 'github', name: 'GitHub', category: 'Developer platforms',
    statusUrl: 'https://www.githubstatus.com/',
    feed: { kind: 'statuspage', base: 'https://www.githubstatus.com' },
    about: 'GitHub hosts source code, Actions CI/CD, Packages and Codespaces.',
    whatToDo: [
      'Check which component is affected: Git operations, Actions, Pages and Packages fail independently.',
      'Pause deploys that depend on Actions until it recovers, rather than re-running failed jobs repeatedly.',
      'Do not rotate tokens or SSH keys just because pushes fail during an outage.',
    ],
  },
  {
    slug: 'npm', name: 'npm', category: 'Developer platforms',
    statusUrl: 'https://status.npmjs.org/',
    feed: { kind: 'statuspage', base: 'https://status.npmjs.org' },
    about: 'npm is the public JavaScript package registry.',
    whatToDo: [
      'Installs from a lockfile and a local cache (npm ci with a warm cache) are the most likely to succeed during registry problems.',
      'Do not switch to an unofficial mirror you have not vetted; that is a common supply-chain attack path.',
      'Pause publishing packages until the registry is healthy.',
    ],
  },
  {
    slug: 'microsoft-365', name: 'Microsoft 365 (consumer)', category: 'Productivity and collaboration',
    statusUrl: 'https://status.cloud.microsoft/',
    feed: { kind: 'm365', url: 'https://status.cloud.microsoft/api/posts/m365Consumer' },
    about: 'This page covers the consumer Microsoft 365 services, such as Outlook.com, OneDrive and Teams free. Work and school accounts get their status in the Microsoft 365 admin center.',
    whatToDo: [
      'Work or school account? Ask your IT team or check Service health in the Microsoft 365 admin center, which this public feed does not cover.',
      'Outlook and OneDrive desktop apps keep working with cached mail and files; changes sync when the service returns.',
      'Phishing emails often pretend to be Microsoft outage or "account suspended" notices. Do not sign in through email links.',
    ],
  },
  {
    slug: 'azure', name: 'Microsoft Azure', category: 'Cloud and infrastructure',
    statusUrl: 'https://azure.status.microsoft/en-us/status',
    feed: { kind: 'azure', url: 'https://azure.status.microsoft/en-us/status/feed/' },
    about: 'Microsoft Azure is a public cloud platform. Its public status page lists broad, multi-region incidents.',
    whatToDo: [
      'Azure only lists widespread incidents publicly. Check Azure Service Health in the portal for issues limited to your subscriptions.',
      'Note which regions are listed; a failover to an unaffected region may be your fastest fix.',
      'Microsoft Entra ID sign-in problems can look like an Azure outage across many apps.',
    ],
  },
  {
    slug: 'google-workspace', name: 'Google Workspace', category: 'Productivity and collaboration',
    statusUrl: 'https://www.google.com/appsstatus/dashboard/',
    feed: { kind: 'google', url: 'https://www.google.com/appsstatus/dashboard/incidents.json' },
    about: 'Google Workspace includes Gmail, Drive, Docs, Meet and the Google admin console.',
    whatToDo: [
      'Check which product is affected: Gmail, Drive and Meet can fail independently.',
      'Enable offline mode in Gmail and Docs ahead of time so you can keep working through short outages.',
      'Administrators: the admin console has a more detailed status view for your domain.',
    ],
  },
  {
    slug: 'google-cloud', name: 'Google Cloud', category: 'Cloud and infrastructure',
    statusUrl: 'https://status.cloud.google.com/',
    feed: { kind: 'google', url: 'https://status.cloud.google.com/incidents.json' },
    about: 'Google Cloud is a public cloud platform for compute, storage, data and identity services.',
    whatToDo: [
      'Check the listed products and locations; many incidents affect one region only.',
      'Use the Personalized Service Health view in the console for issues affecting your own projects.',
      'Hold risky changes (IAM, networking, key rotation) until the incident is resolved.',
    ],
  },
  {
    slug: 'zoom', name: 'Zoom', category: 'Productivity and collaboration',
    statusUrl: 'https://www.zoomstatus.com/',
    feed: { kind: 'statuspage', base: 'https://www.zoomstatus.com', groupsOnly: true },
    about: 'Zoom provides video meetings, phone, chat and webinars.',
    whatToDo: [
      'If you cannot join a meeting, try the web client or dial in by phone.',
      'Watch for fake "Zoom update" downloads pushed during outages. Only update from inside the app or the official site.',
      'Hosts: share a backup dial-in or alternate meeting link with attendees.',
    ],
  },
  {
    slug: 'slack', name: 'Slack', category: 'Productivity and collaboration',
    statusUrl: 'https://slack-status.com/',
    feed: { kind: 'slack', current: 'https://slack-status.com/api/v2.0.0/current', history: 'https://slack-status.com/api/v2.0.0/history' },
    about: 'Slack is a workplace messaging platform.',
    whatToDo: [
      'Messages you send while Slack is degraded may queue and post later. Check for duplicates afterward.',
      'Agree on a backup channel with your team (email, phone or another chat) for urgent incidents.',
      'Be careful with links shared in "Slack is down" messages outside Slack. They are a common phishing lure.',
    ],
  },
]

export const STATUS_SLUGS = STATUS_SERVICES.map((s) => s.slug)

export function getStatusService(slug) {
  return STATUS_SERVICES.find((s) => s.slug === slug) || null
}

/** Categories a visitor can pick when reporting a problem. */
export const REPORT_CATEGORIES = [
  { id: 'login', label: 'Login or sign-in' },
  { id: 'sync', label: 'Sync or loading data' },
  { id: 'app', label: 'App or website not loading' },
  { id: 'connection', label: 'Connection or network' },
  { id: 'slow', label: 'Very slow' },
  { id: 'other', label: 'Something else' },
]
export const REPORT_CATEGORY_IDS = REPORT_CATEGORIES.map((c) => c.id)
