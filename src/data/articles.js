// Most editorial content is fictional placeholder copy written for this build.
// Articles with placeholder: false are real editorial copy.

export const ARTICLES = [
  // ── The Digital Security Journal (homepage left column) ──────────────
  {
    slug: 'the-invisible-infrastructure-we-trust',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'The Invisible Infrastructure We Trust',
    seoTitle: 'DNS and Certificate Authorities, Explained',
    section: 'analysis',
    volume: 'VOL. 001',
    thumb: 'infrastructure',
    journal: true,
    author: 'Mara Ellison',
    date: '2026-01-12',
    readTime: 12,
    dek: 'DNS, certificate authorities, undersea cables and package registries: the quiet systems underneath everything, and the handful of people who keep them standing.',
    seoDescription: 'How DNS, certificate authorities, undersea cables and package registries quietly keep the internet running, and who keeps them standing.',
    tags: ['infrastructure', 'dns', 'supply chain', 'pki'],
    body: [
      { type: 'p', text: 'Every time you load a page, you extend trust to dozens of parties you will never meet. A resolver answers a question about a name. A certificate authority vouches for a key. A registry serves a package that a stranger published at two in the morning. None of it is visible, and that is precisely the point.' },
      { type: 'p', text: 'Infrastructure is designed to disappear. When it works, nobody writes about it. When it fails, it fails all at once, and suddenly the abstractions that let us ignore it become the only thing anyone can talk about.' },
      { type: 'h2', text: 'A chain of strangers' },
      { type: 'p', text: 'Consider the path of a single HTTPS request. Before any content arrives, your machine has consulted a recursive resolver, walked a delegation chain from the root zone downward, validated a certificate against a trust store shipped by a browser vendor, and negotiated keys with a server that may be operated by a third-party CDN. Each step is a promise made by someone else.' },
      { type: 'quote', text: 'We do not trust the internet. We trust a long list of people who mostly do their jobs well.' },
      { type: 'p', text: 'The uncomfortable truth is that much of this work rests on remarkably small teams. Open-source maintainers, volunteer operators and under-funded standards bodies carry an outsized share of the load.' },
      { type: 'h2', text: 'What resilience actually looks like' },
      { type: 'list', items: ['Diversity of providers, so that one outage is not everyone\u2019s outage.', 'Transparency logs that make misissued certificates discoverable.', 'Funding models for the maintainers whose code ends up in everything.', 'Boring, well-rehearsed incident response.'] },
      { type: 'p', text: 'None of these are glamorous. All of them are cheaper than the alternative.' },
    ],
  },
  {
    slug: 'why-patching-still-matters',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'Why Patching Still Matters',
    seoTitle: 'Why Software Patching Still Matters',
    section: 'guides',
    volume: 'VOL. 002',
    thumb: 'patch',
    journal: true,
    author: 'Theo Barrow',
    date: '2026-02-09',
    readTime: 9,
    dek: 'The least exciting security control is still the most effective one. A field guide to keeping old machines, and old habits, up to date.',
    seoDescription: 'Why installing updates is still the most effective security control, and a simple routine for keeping machines and habits up to date.',
    tags: ['patching', 'updates', 'vulnerability management'],
    body: [
      { type: 'p', text: 'Most breaches do not begin with a brilliant exploit. They begin with a known vulnerability, a published fix, and a machine that never received it.' },
      { type: 'h2', text: 'The gap between disclosure and exploitation' },
      { type: 'p', text: 'The window between a public advisory and working exploit code keeps shrinking. For widely deployed software it can now be measured in days. Attackers read changelogs too.' },
      { type: 'code', text: '# Debian / Ubuntu: see what is pending, then apply\nsudo apt update && apt list --upgradable\nsudo apt upgrade\n\n# macOS\nsoftwareupdate --list' },
      { type: 'h2', text: 'A sensible routine' },
      { type: 'list', items: ['Turn on automatic updates for your operating system and browser.', 'Keep an inventory, even a rough one, of what you run.', 'Retire devices that no longer receive security updates.', 'Reboot. Many patches do nothing until you do.'] },
      { type: 'p', text: 'Patching is maintenance, not heroics. Treat it like brushing your teeth: small, routine, and non-negotiable.' },
    ],
  },
  {
    slug: 'privacy-in-a-hyper-connected-world',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'Privacy in a Hyper-Connected World',
    seoTitle: 'Privacy in a Hyper-Connected World',
    section: 'analysis',
    volume: 'VOL. 003',
    thumb: 'privacy',
    journal: true,
    author: 'Ines Okafor',
    date: '2026-03-16',
    readTime: 14,
    dek: 'When every object has a network connection, privacy stops being a setting and becomes a design decision made long before you open the box.',
    seoDescription: 'When every object has a network connection, privacy stops being a setting and becomes a design decision made before you open the box.',
    tags: ['privacy', 'iot', 'data brokers'],
    body: [
      { type: 'p', text: 'The thermostat knows when you are home. The television knows what you watch. The car knows where you went, how fast, and with which phone paired to it. Individually, each disclosure seems trivial. Together, they form a detailed biography.' },
      { type: 'h2', text: 'Consent at scale' },
      { type: 'p', text: 'Privacy policies were written for a world of a few websites. They do not scale to a household of thirty connected devices, each with its own terms, its own cloud and its own list of partners.' },
      { type: 'quote', text: 'You cannot meaningfully consent to a data flow you cannot see.' },
      { type: 'p', text: 'Regulation helps at the margins. The more durable fix is architectural: devices that process locally by default, and that keep working when the network does not.' },
    ],
  },
  {
    slug: 'the-rise-of-everyday-surveillance',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'The Rise of Everyday Surveillance',
    seoTitle: 'The Rise of Everyday Surveillance',
    section: 'analysis',
    volume: 'VOL. 004',
    thumb: 'surveillance',
    journal: true,
    author: 'Mara Ellison',
    date: '2026-04-20',
    readTime: 11,
    dek: 'Doorbell cameras, license plate readers and loyalty cards: surveillance did not arrive with a bang. It arrived as a convenience.',
    seoDescription: 'Doorbell cameras, license plate readers and loyalty cards: how surveillance arrived as a convenience, not a single dramatic turn.',
    tags: ['surveillance', 'privacy', 'policy'],
    body: [
      { type: 'p', text: 'Surveillance used to require an institution. Now it requires a subscription. The infrastructure of observation has been distributed into doorbells, dashboards and point-of-sale terminals, and most of it is owned by people who would never describe themselves as watching anyone.' },
      { type: 'h2', text: 'From exception to default' },
      { type: 'p', text: 'What changed was not capability but cost. Storage became cheap, recognition became accurate, and retention became the default setting on products sold as safety features.' },
      { type: 'p', text: 'The question is no longer whether we are recorded, but who can ask for the footage, how long it is kept, and whether anyone ever says no.' },
    ],
  },

  // ── Latest (homepage right column) ──────────────────────────────────
  {
    slug: 'a-closer-look-at-the-latest-zero-day',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'A Closer Look at the Latest Zero-Day',
    seoTitle: 'Image Parser Zero-Day: What to Do',
    section: 'news',
    category: 'Security',
    author: 'Theo Barrow',
    date: '2026-11-10',
    readTime: 8,
    dek: 'A memory-safety flaw in a widely used image parser was exploited before a fix existed. Here is what happened, who is affected, and what to do now.',
    seoDescription: 'A memory-safety flaw in a widely used image parser was exploited before a fix existed. What happened, who is affected, and what to do now.',
    tags: ['zero-day', 'vulnerability', 'incident', 'browser'],
    body: [
      { type: 'p', text: 'A zero-day is a vulnerability that defenders learn about at the same moment as everyone else: after it has already been used. This week\u2019s example, a heap overflow in a common image decoding library, followed a familiar pattern. A crafted file, a parser that trusted its input, and a payload delivered through a message preview that required no click at all.' },
      { type: 'h2', text: 'What we know' },
      { type: 'list', items: ['The flaw sits in a decoding routine shared by several browsers and messaging apps.', 'Exploitation was limited and targeted, according to the vendors\u2019 advisories.', 'Patches shipped within 72 hours of the first report.'] },
      { type: 'h2', text: 'What to do' },
      { type: 'p', text: 'Update your browser and messaging apps, then restart them. That is genuinely the whole list for most people. Organisations should check managed devices for lagging versions.' },
      { type: 'code', text: 'chrome://settings/help      # check and apply browser updates\nabout:preferences#general   # Firefox' },
      { type: 'p', text: 'The broader lesson is older than this bug: parsers are attack surface, and the industry\u2019s slow migration to memory-safe languages is not a style preference.' },
    ],
  },
  {
    slug: 'open-source-security-tools-worth-using',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'Open-Source Security Tools Worth Using',
    seoTitle: 'Open-Source Security Tools Worth Using',
    section: 'tools',
    category: 'Tools',
    author: 'Ines Okafor',
    date: '2026-11-06',
    readTime: 6,
    dek: 'A short, opinionated list of free tools that earn their place on a working machine, from password managers to network inspectors.',
    seoDescription: 'A short, opinionated list of free security tools that earn a place on a working machine, from password managers to network inspectors.',
    tags: ['open source', 'tools', 'password manager', 'review'],
    body: [
      { type: 'p', text: 'Good security tooling should be boring to use and easy to verify. Open-source software is not automatically safer, but it is inspectable, and the best projects have years of public scrutiny behind them.' },
      { type: 'h2', text: 'The shortlist' },
      { type: 'list', items: ['KeePassXC \u2014 an offline password manager with a simple, auditable file format.', 'Wireshark \u2014 the standard for seeing what is actually on your network.', 'age \u2014 small, modern file encryption with no configuration knobs to get wrong.', 'Nmap \u2014 for understanding what your own devices expose.'] },
      { type: 'code', text: '# encrypt a file to a recipient with age\nage -r age1example... -o notes.txt.age notes.txt' },
      { type: 'p', text: 'Pick fewer tools and learn them well. A tool you understand beats three you installed once.' },
    ],
  },
  {
    slug: 'the-real-cost-of-convenience',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'The Real Cost of Convenience',
    seoTitle: 'The Real Cost of Convenience',
    section: 'analysis',
    category: 'Analysis',
    author: 'Mara Ellison',
    date: '2026-11-02',
    readTime: 10,
    dek: 'Single sign-on, smart homes and one-tap payments save seconds. What they cost is harder to see, and it is usually paid later.',
    seoDescription: 'Single sign-on, smart homes and one-tap payments save seconds. What they cost is harder to see, and it is usually paid later.',
    tags: ['convenience', 'privacy', 'identity', 'design'],
    body: [
      { type: 'p', text: 'Convenience is the most persuasive product feature ever invented. It is also, reliably, where security budgets go to die. Every removed step is a removed check.' },
      { type: 'h2', text: 'Concentration risk' },
      { type: 'p', text: 'Signing in with one account everywhere is efficient right up until that account is lost. The same consolidation that makes life easier makes failure total.' },
      { type: 'quote', text: 'The friction you remove for yourself, you also remove for whoever is pretending to be you.' },
      { type: 'p', text: 'None of this is an argument for inconvenience as a virtue. It is an argument for choosing friction deliberately: hardware keys over SMS codes, local control over cloud dependency, and recovery plans written down before they are needed.' },
    ],
  },


  // ── Real editorial copy (Tools) ─────────────────────────────────────
  // Proton Pass links use the approved Proton Partners tracked URL
  // (aff_id=21992, offer 38). NordPass is a plain factual mention.
  {
    slug: 'password-managers-compared-2026',
    title: 'Password Managers, Compared Without the Hype',
    seoTitle: 'Password Managers Compared, 2026',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'passwordManagers',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-14',
    readTime: 8,
    dek: 'Four popular vaults, lined up on encryption, audits, price, and whether the free plan is actually usable. A researched comparison, not a lab test.',
    seoDescription: 'A researched comparison of Bitwarden, Proton Pass, NordPass and 1Password on encryption, audits, price and whether the free plan is actually usable.',
    tags: ['password manager', 'passkeys', 'tools', 'privacy', 'bitwarden', 'proton pass'],
    body: [
      { type: 'disclosure', text: 'OFFLINE THEORY may earn a commission if you buy through links in this article. It doesn’t affect our recommendations.' },
      { type: 'p', text: 'Most people still reuse a handful of passwords, or keep them in a notes app. That habit is what credential stuffing actually feeds on. A password manager is the least dramatic fix in security, and the one that does the most work: one strong master password, a unique password for every site, and a place to keep passkeys when a site finally offers them.' },
      { type: 'p', text: 'This comparison looks at four managers a beginner or a security-conscious reader is likely to consider in late 2026: Proton Pass, which we may earn a commission on if you subscribe through our links, and NordPass, Bitwarden and 1Password, which we do not. The order of appearance is not a ranking. None of these four has a LastPass-style vault-theft incident on the public record. We did not lab-test the apps ourselves. What follows is drawn from each company’s official pricing, security, and feature pages, and from published audit summaries, as of mid-November 2026. Prices, especially introductory ones, change. Check the live plans page before you pay.' },
      { type: 'h2', text: 'What actually matters' },
      { type: 'p', text: 'You are trusting a vault with the keys to the rest of your life. The boring questions are the right ones.' },
      { type: 'list', items: [
        'Can the vendor read your vault? You want end-to-end encryption, often called zero-knowledge: data is encrypted on your device before it is sent to the server.',
        'Has anyone independent looked at the code? An audit is not a guarantee. It is better than a claim with no paperwork.',
        'Is the source code public? Open source does not make software safe by itself. It does let other people check the claim.',
        'Does the free plan work on a phone and a computer at the same time? If it does not, you will stop using it.',
        'Can it store and use passkeys? Passwords are not gone, but they are no longer the only option.',
      ] },
      { type: 'h2', text: 'Bitwarden' },
      { type: 'p', text: 'Bitwarden is the default I would hand most people. It is open source, end-to-end encrypted, and independently audited every year. Vault data is encrypted with AES-256; keys are derived with PBKDF2 or Argon2id on your device. Bitwarden cannot read your vault or reset your master password.' },
      { type: 'p', text: 'The free plan is unusually complete: unlimited logins, notes, and cards, on unlimited devices, plus passkey storage and a two-person sharing organisation. Premium is $19.80 a year, about $1.65 a month when billed annually, and adds a built-in authenticator, emergency access, security reports, and file attachments. Families is $47.88 a year for up to six people. You can also self-host, which matters if you want the data on a machine you control.' },
      { type: 'p', text: 'The trade-off is polish. The apps do the job, but they are plainer than 1Password’s. That is not a reason to skip it.' },
      { type: 'h2', text: 'Proton Pass' },
      { type: 'p', text: 'Proton Pass sits inside Proton’s Swiss privacy suite, next to Mail, Calendar, VPN, and Drive. It is end-to-end encrypted and open source. Recurity Labs audited it between January and April 2026 and reported no remote exploits and no encryption bypasses; Proton says the memory-handling issues found in that review were fixed on retest.' },
      { type: 'p', text: 'The free plan is also generous: unlimited logins, notes, cards, and devices, passkeys, and alerts for weak or reused passwords, with ten hide-my-email aliases and a cap of three built-in two-factor items. Pass Plus is the paid tier. As of mid-November 2026, Proton listed it at $1.99 a month for the first year when billed annually, or $23.88, then $35.88 a year. Plus lifts the alias and two-factor limits, and adds vault sharing, dark web monitoring, file attachments, emergency access, and a command-line tool. A Family plan covers up to six people; an Unlimited bundle layers Pass on top of Proton’s other apps.' },
      { type: 'p', text: [
        'Passkeys work in the browser extension and on current Android and iOS apps. You still cannot sign into Proton’s own apps with a passkey. If you already live in Proton Mail, this is the vault that fits. You can start with ',
        { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' },
        '. If you do not, Bitwarden’s free plan is the closer match for most people.',
      ] },
      { type: 'h2', text: 'NordPass' },
      { type: 'p', text: 'NordPass is a product of Nord Security, the company behind NordVPN. It uses end-to-end, zero-knowledge encryption, with XChaCha20 and Argon2id, and has been independently audited by Cure53. It is not open source. That is the main caveat, and it is a real one if you want to verify the cryptography yourself rather than trust an audit report.' },
      { type: 'p', text: 'The free plan stores an unlimited number of logins, but only one device can be active at a time. That is a hard limit for anyone who uses a phone and a laptop. Premium unlocks multiple devices, password health, a data-breach scanner, item sharing, file attachments, email masking, and emergency access. Family covers six separate Premium vaults. Paid plans carry a 30-day money-back guarantee. Introductory annual prices change often; as of mid-November 2026, NordPass advertised Premium at $1.99 a month for the first year when billed annually. Confirm the current figure on the official plans page.' },
      { type: 'p', text: [
        'NordPass also supports passkeys, and it is a reasonable paid choice if you already pay for NordVPN and want the vault in the same account. You can look at ',
        { href: 'https://nordpass.com/', text: 'NordPass' },
        ' if that is already your stack. It is not the free-plan winner.',
      ] },
      { type: 'h2', text: '1Password' },
      { type: 'p', text: '1Password is the most finished of the four, and the only one here without a lasting free plan. New customers typically get a short trial, then pay. As of mid-November 2026, Individual was listed at $2.99 a month for the first year with annual billing, then $3.99 a month, or $47.88 a year. Families is $4.49 a month introductory, then $5.99, and includes five people plus guest accounts.' },
      { type: 'p', text: 'The security model is well documented: end-to-end AES-256-GCM, PBKDF2 key derivation, and a 128-bit Secret Key that lives on your devices and is combined with your account password. That extra secret is a genuine advantage if someone later learns only your master password. The company publishes third-party assessments and holds ISO and SOC 2 certifications. The clients are not fully open source. 1Password has not disclosed a breach of customer vaults. In August 2024 it published fixes for local vulnerabilities that required an already-compromised device.' },
      { type: 'p', text: 'Passkeys, Watchtower alerts, travel mode, and consistently good apps across macOS, Windows, Linux, iOS, and Android are the reasons people pay. If you will use those apps every day and can afford the subscription, 1Password is easy to recommend. It is not the value pick, and there is no free on-ramp once the trial ends.' },
      { type: 'h2', text: 'Side by side' },
      { type: 'p', text: 'Figures are from official pricing and security pages as of mid-November 2026. Introductory prices are for new annual subscriptions and expire; taxes vary by region.' },
      {
        type: 'table',
        caption: 'Password manager comparison, mid-November 2026. Introductory prices change; confirm the live plans page before you buy.',
        headers: ['', 'Bitwarden', 'Proton Pass', 'NordPass', '1Password'],
        rows: [
          ['Free plan', 'Unlimited logins and devices; two-person sharing', 'Unlimited logins and devices; 10 email aliases; three built-in 2FA items', 'Unlimited storage; one active device', 'No lasting free plan; short trial'],
          ['Paid individual', '$19.80/year (Premium)', 'Pass Plus: $23.88 first year, then $35.88/year', 'Premium: advertised at $1.99/mo first year, billed annually; confirm live price', 'Individual: $2.99/mo first year, then $3.99/mo billed annually'],
          ['Family', '$47.88/year, up to six people', 'Family plan, up to six people', 'Six separate Premium vaults', 'Families: $4.49/mo first year, then $5.99/mo; five people'],
          ['Encryption', 'E2EE, AES-256, PBKDF2 or Argon2id', 'E2EE, open-source clients', 'E2EE, XChaCha20, Argon2id', 'E2EE, AES-256-GCM, PBKDF2, Secret Key'],
          ['Open source', 'Yes', 'Yes', 'No', 'Not fully'],
          ['Independent audit', 'Annual third-party audits', 'Recurity Labs, Jan–Apr 2026', 'Cure53', 'Periodic third-party assessments; ISO, SOC 2'],
          ['Passkeys', 'Yes', 'Yes, in the extension and on Android and iOS; not for Proton app sign-in', 'Yes', 'Yes'],
          ['Platforms', 'Windows, macOS, Linux, iOS, Android, browsers; self-host option', 'Windows, macOS, Linux, iOS, Android, browsers; CLI on Plus', 'Windows, macOS, Linux, iOS, Android, browsers', 'Windows, macOS, Linux, iOS, Android, browsers'],
          ['Notable incidents', 'No public vault-theft incident comparable to LastPass 2022', 'No vault-theft incident; 2026 audit found no encryption bypass', 'No public vault-theft incident comparable to LastPass 2022', 'No disclosed vault breach; 2024 local-device fixes'],
        ],
      },
      { type: 'h2', text: 'Who should pick which' },
      { type: 'p', text: 'If you want the best free plan, or you want software you can inspect and, if you choose, host yourself: Bitwarden. Pay for Premium if you want a built-in authenticator and emergency access. At $19.80 a year, that upgrade is still the cheapest paid option in this group.' },
      { type: 'p', text: [
        'If you already use Proton Mail or Proton VPN, and you want the vault under the same account: ',
        { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' },
        '. The free tier is strong enough to start. Plus is worth it when you need unlimited aliases, sharing, or emergency access.',
      ] },
      { type: 'p', text: [
        'If you already subscribe to NordVPN and you are willing to pay for a simple, multi-device vault: ',
        { href: 'https://nordpass.com/', text: 'NordPass' },
        '. Skip the free plan if you need a phone and a computer at the same time.',
      ] },
      { type: 'p', text: 'If you want the most polished apps, a Secret Key on top of your master password, and you will pay for it: 1Password, especially on the Families plan.' },
      { type: 'p', text: 'Commission does not change that list. Bitwarden is still the recommendation I would make first, and we do not earn anything if you choose it.' },
      { type: 'p', text: 'If you already use one of these four and it is working, stay. Switching for a slightly nicer feature is rarely worth the risk of a sloppy export.' },
      { type: 'h2', text: 'How to switch safely' },
      { type: 'p', text: 'Moving a vault is a short, careful job, not an afternoon of heroics.' },
      { type: 'list', items: [
        'Create the new account and write down the master password, plus any recovery kit or Secret Key, on paper you actually keep.',
        'Turn on two-factor authentication for the new manager itself, preferably a hardware key or an authenticator app, not SMS.',
        'Export from the old manager in its official format. 1Password, Bitwarden, Proton Pass, and NordPass all document this. Prefer an encrypted export when the tool offers one. If you have to use a CSV, do it on a trusted computer, never email it, and delete the file after the import succeeds.',
        'Import into the new vault and spot-check a dozen important logins, including email, banking, and your Apple or Google account.',
        'Keep the old vault read-only for a few weeks. Sign into sites from the new manager as you go. When you are sure everything works, change the passwords that still feel important, then delete the old account and any leftover export files.',
      ] },
      { type: 'p', text: [
        'A password manager only works if you use it. Pick one, put your real logins in it, and stop repeating the same password. If you also want addresses that keep your real inbox off signup forms, see our guide to ',
        { href: '/article/email-aliases-guide-2026/', text: 'email aliases' },
        '.',
      ] },
    ],
  },
  {
    slug: 'microsoft-365-outage-november-2026',
    title: 'What the Microsoft 365 Outage Actually Broke, and What to Do Now',
    seoTitle: 'Microsoft 365 Outage of November 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'msOutage',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Resolved',
      title: 'Microsoft 365',
      subtitle: 'Global service disruption',
      facts: [
        { label: 'Began', value: 'November 12, 2026' },
        { label: 'Restoration', value: 'November 14, 2026' },
        { label: 'Scope', value: 'Worldwide' },
        { label: 'Classification', value: 'Technical outage' },
      ],
      services: ['Outlook', 'Microsoft Teams', 'Exchange Online', 'SharePoint', 'Copilot'],
      note: 'Based on published incident reporting. Not every service was necessarily affected for every customer.',
    },
    timeline: [
      { date: 'November 12', title: 'Disruption begins', text: 'Users begin reporting widespread problems accessing Outlook and Microsoft 365 services.' },
      { date: 'November 13', title: 'Recovery efforts', text: 'Microsoft implements mitigation measures, works through infrastructure issues, and monitors delayed email delivery.' },
      { date: 'November 14', title: 'Services restored', text: 'Microsoft reports full restoration following a prolonged global disruption.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-14',
    readTime: 6,
    dek: 'Outlook, Teams and Copilot went dark for more than a day across dozens of countries. Microsoft says it was a botched network change, not an attack. Here is what is confirmed, what is not, and what to check before Monday.',
    seoDescription: 'Outlook, Teams and Copilot went dark for more than a day. Microsoft says a botched network change, not an attack, caused it. What to check now.',
    tags: ['microsoft', 'outage', 'outlook', 'microsoft 365', 'phishing', 'resilience', 'incident'],
    body: [
      { type: 'p', text: 'On Thursday afternoon, people across the Americas found they could not open their Outlook mailboxes. Within hours the problem had spread around the world. By the time Microsoft said it was finished early Saturday morning, the outage had run for well over 24 hours and reached governments, courts, hospitals, airlines, banks and anyone whose day runs through Microsoft 365.' },
      { type: 'p', text: 'This was not a breach. Microsoft says no attacker was involved, and nothing reported so far suggests otherwise. It is still a security story, because outages are when people take shortcuts, and when scammers go looking for them.' },
      { type: 'h2', text: 'What happened' },
      { type: 'p', text: 'Network testing company Ookla puts the start at about 12:25 p.m. Eastern on Thursday, Nov. 12. Microsoft first acknowledged reports at 12:54 p.m. that users in the Americas could not reach Exchange Online mailboxes, and within about 15 minutes warned that Microsoft 365 connectivity could be affected globally.' },
      { type: 'p', text: 'Microsoft\u2019s early updates said a number of servers had become \u201cunexpectedly unavailable,\u201d failing automated health checks and pushing extra load onto the rest of its infrastructure. Around 4 p.m. Eastern it said it had validated an alternative health-check method that brought some servers back. That evening it warned that servers returned to service could become unresponsive again once traffic hit them.' },
      { type: 'p', text: 'Recovery came region by region on Friday, with Asia Pacific among the first to stabilize. Around 10:30 a.m. Eastern, Microsoft reported \u201cencouraging recovery progress.\u201d At about 1 a.m. Eastern on Saturday, Nov. 14, it posted on X that it had restored service to the remaining affected customers and regions.' },
      { type: 'h2', text: 'Who was affected' },
      { type: 'list', items: [
        'Services: Outlook and Exchange Online email and calendars, Teams, SharePoint and the Copilot assistant, plus outside services that connect to Microsoft 365. OpenAI said some of its tools that connect to Microsoft services were affected too.',
        'Reach: users in more than 70 countries and territories reported problems, according to Downdetector. DW reports Downdetector logged more than 7.4 million problem reports worldwide.',
        'Organisations: the UK\u2019s NHS, courts in the UK and US, government offices in Japan, Singapore and the US, hospitals and rail passengers in Canada, and businesses that had to delay earnings releases.',
        'Email after recovery: Microsoft extended its delivery timeout to 48 hours to keep delayed messages from bouncing. That means some mail arrived hours late, and out of order.',
      ] },
      { type: 'h2', text: 'What Microsoft says caused it' },
      { type: 'quote', text: '\u201cThis was a technical issue not related to cyber or AI/agents. The incident was introduced by an issue during an earlier network capacity upgrade that surfaced following a recent network change.\u201d \u2014 Microsoft statement, Nov. 13' },
      { type: 'p', text: 'Microsoft has also said it is \u201cnot aware of any malicious activity\u201d behind the incident, and apologised, saying it is \u201cdeeply sorry for the disruption.\u201d It has promised a full post-incident report once its review is complete.' },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'The exact root cause. \u201cAn issue during an earlier network capacity upgrade\u201d is a summary, not an explanation. The post-incident report has not been published yet.',
        'Why recovery took so long, and why restored servers kept falling over again on Thursday night.',
        'How many people and organisations were actually affected. Downdetector counts reports, not users.',
        'Whether any email was lost, rather than delayed, and whether business customers will be offered service credits.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'list', items: [
        ['Treat outage-themed email with suspicion. A security expert warned the BBC during the outage that fake support messages about it could be used to \u201cextract passwords from people and install malware.\u201d Do not sign in through a link in any email or text about the outage. Type the address yourself, or open the app you already use. For a fuller checklist, see ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' }, '.'],
        'Check your status page, not your inbox. Microsoft posts consumer and business updates at status.cloud.microsoft, and admins can see incident details in the Microsoft 365 admin center under Service health.',
        'Chase anything time-sensitive you sent on Thursday or Friday. Invoices, contracts and calendar invites may have arrived late or not at all. Confirm with the other person.',
        'Look for Friday\u2019s mail among Saturday\u2019s. Delayed messages are stamped when they arrived, so sort by sender or search for what you were expecting.',
        'Clean up after any workarounds. If you moved work to a personal email account, a messaging app or a USB stick to get through the day, move it back and delete the copies.',
        'Keep an offline copy of what you cannot work without. Contact numbers, the next week\u2019s calendar and key documents saved locally or on paper turn an outage into an annoyance instead of a lost day.',
        'If you run a small business, write down a plan B for email now: who you call, which backup channel you use, and how you tell customers. Then test it once.',
      ] },
      { type: 'p', text: 'The lesson is the same one every big outage teaches. When one provider sits underneath everything, its bad day becomes everyone\u2019s bad day. You cannot fix Microsoft\u2019s network. You can decide in advance what you will do the next time it goes quiet.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://apnews.com/article/microsoft-outage-outlook-email-365-recover-ca395c0f1e51af784b6d70afb6554f6a', text: 'AP: Microsoft says services fully restored after hourslong global outage' }],
        [{ href: 'https://www.cnbc.com/2026/11/12/microsoft-outage-outlook-aws-google.html', text: 'CNBC: Microsoft apologizes for massive outage that took down Outlook and other 365 services' }],
        [{ href: 'https://www.bbc.com/news/live/cq5y10ge3dp3t', text: 'BBC News live: Microsoft says it is \u2018deeply sorry\u2019 for global outage, including a timeline of Microsoft\u2019s updates' }],
        [{ href: 'https://www.bbc.co.uk/news/articles/c5gm3g9ldz8xo', text: 'BBC News: Global Microsoft outage affecting tens of thousands of users' }],
        [{ href: 'https://www.dw.com/en/microsoft-says-all-services-working-again/a-79946887', text: 'DW: Microsoft says all services working again' }],
        [{ href: 'https://www.theverge.com/tech/1033864/microsoft-has-finished-restoring-service-after-its-massive-outlook-outage', text: 'The Verge: Microsoft has finished restoring service after its massive Outlook outage' }],
        [{ href: 'https://status.cloud.microsoft/', text: 'Microsoft 365 Service Status' }],
      ] },
    ],
  },
  {
    slug: 'genesee-county-2019-ransomware-attack-analysis',
    title: 'When County Government Goes Dark',
    seoTitle: 'Genesee County 2019 Ransomware Attack',
    section: 'analysis',
    category: 'Analysis',
    placeholder: false,
    thumb: 'genesee',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-22',
    readTime: 6,
    dek: 'Inside Genesee County\u2019s 2019 ransomware attack, and the cybersecurity investments shaping its defenses today.',
    seoDescription: 'What happened when ransomware hit Genesee County\'s computers in April 2019, and the cybersecurity investments in the public record since then.',
    tags: ['ransomware', 'local government', 'genesee county', 'flint', 'public records', 'backups', 'analysis'],
    body: [
      { type: 'p', text: 'On Tuesday, April 2, 2019, Genesee County government lost most of its computer network to ransomware. County offices put signs on their doors saying they could not take payments. Email went down. For days, the only way to reach the county was by phone. Seven years later it is easy to forget, but it remains one of the clearest local examples of what happens when a government that runs on computers suddenly cannot use them.' },
      { type: 'p', text: 'This piece reconstructs what happened from news reports and the county\u2019s own public statements, then looks at what the public record shows about how the county has invested in security since.' },
      { type: 'h2', text: 'What happened in April 2019' },
      { type: 'p', text: 'The county announced the attack the night it happened. Its statement said the attack \u201cheld hostage our files and demanded payment for their release.\u201d Josh Freeman, then the county\u2019s board and capital projects coordinator, told MLive that files, including some tied to the financial system, had been locked, but that an assessment showed none were taken. The county said it paid nothing and did not respond to the demand.' },
      { type: 'p', text: 'Freeman said staff were restoring from a snapshot taken around midnight the night before. \u201cNearly all networks were impacted. Notably, our payroll system was not,\u201d he said. The county said its IT department had isolated the attack and stopped further encryption, and it consulted the Michigan State Police and the FBI.' },
      { type: 'p', text: 'The first estimate was that systems would be back by the end of the next business day. That proved optimistic. On April 4 the county posted that \u201cthe scope of the attack on Genesee County has turned out to be more extensive than initially thought,\u201d while adding that the evidence continued to show no data had been released. BleepingComputer reported that the strain of ransomware was not known.' },
      { type: 'h2', text: 'Which services went down' },
      { type: 'p', text: 'The disruption reached the services residents use most. According to reporting at the time:' },
      { type: 'list', items: [
        'County email was down until after business hours on Friday, April 5, and residents were told to call instead.',
        'Offices posted signs saying they could not process payments or do work that needed a computer. Residents could not pay taxes at the treasurer\u2019s office for a few days.',
        'The treasurer\u2019s office and equalization department were expected back to regular operations on April 9, a week after the attack, while staff verified that restored data was accurate.',
        'The county clerk\u2019s system, which holds vital records such as birth and death records, was still shut down as of April 11, according to the Genesee County View.',
        'Some online services kept working, including court records and property information on the county\u2019s gc4me.com site. The Register of Deeds system, which had new software, was unaffected.',
      ] },
      { type: 'p', text: 'On April 8 the county described the attack as \u201cwidespread and complex\u201d and asked residents to call ahead before visiting any office.' },
      { type: 'h2', text: 'What was disclosed, and what was not' },
      { type: 'p', text: 'The county\u2019s public line was consistent: files were encrypted, no ransom was paid, and no personal information was believed to have been taken. The county clerk at the time, John Gleason, told the Genesee County View the attackers demanded $4 million. That figure was his account, and the reporting I found did not show the county confirming it.' },
      { type: 'p', text: 'What never became public was how the attackers got in, which ransomware they used, or who was behind it. That is common for local governments, and it limits what anyone outside can learn from an incident.' },
      { type: 'p', text: 'The cost did become public. In May 2019, Freeman told MLive that restoring the system had cost an estimated $200,000, not counting employee overtime. He said the county carried cyber insurance with a $15,000 deductible and up to $3 million in coverage.' },
      { type: 'h2', text: 'What followed in 2019' },
      { type: 'p', text: 'The board moved quickly on staffing. On May 8, 2019, commissioners changed the IT department\u2019s \u201clead technical position\u201d to a \u201ccyber security and technical architect\u201d responsible for the county\u2019s cybersecurity program, including backup and recovery policy. A new chief information officer, Carl Wilson, was hired the same month.' },
      { type: 'p', text: 'In August 2019, the board gave preliminary approval to about $1.8 million in upgrades to the county\u2019s network, data center, IT security, phone system and audio-visual equipment, paid from reserves. In a memo to the board, Wilson wrote that nearly all of the county\u2019s technology infrastructure \u201chas reached the end of its useful life and is no longer supported by the manufacturers.\u201d' },
      { type: 'h2', text: 'What the public record shows in 2026' },
      { type: 'p', text: 'Seven years later, Board of Commissioners records on the county\u2019s public Legistar site show several security-related approvals this year. These are routine, documented purchases and renewals. They are not evidence of another incident.' },
      { type: 'list', items: [
        'April 15, 2026 (RES-2026-0279): renewal of the CrowdStrike Falcon platform through SHI International, not to exceed $233,338.73, for April 2026 through April 2027. The memo describes endpoint detection and response and calls the coverage \u201ca key layer of defense against modern threats such as ransomware.\u201d',
        'April 15, 2026 (RES-2026-0282): a one-year renewal of Barracuda email security through Preferred Data Systems, not to exceed $61,290, to protect county email from spam, phishing and malware. The memo notes the renewal is especially important while the chief information security officer role is vacant after a resignation.',
        'July 22, 2026 (RES-2026-0715): a one-year managed network support agreement with Sentinel Technologies, the lowest bidder, not to exceed $26,760.96, covering engineering support and monitoring for the core network.',
        'September 23, 2026 (RES-2026-1016): renewal of Rubrik backup and cyber-recovery software through SHI International, not to exceed $18,985.80. The memo describes air-gapped, immutable backups designed so attackers cannot alter, delete or encrypt them.',
      ] },
      { type: 'p', text: 'Together, those four approvals total about $340,000 in not-to-exceed amounts. They map onto the layers a 2019-style attack tests: catching intruders on devices, filtering the email that often carries the first payload, watching the network, and keeping backups attackers cannot touch. The county\u2019s 2019 recovery depended on a snapshot from the night before. The 2026 backup memo describes the kind of protected copy that is meant to survive an attacker who goes after backups first.' },
      { type: 'h2', text: 'Not the same attack: the City of Flint, 2024' },
      { type: 'p', text: [
        'Genesee County government and the City of Flint, the county\u2019s largest city, are different organizations. The City of Flint suffered its own ransomware attack beginning August 14, 2024, which knocked out online bill payments and phones at City Hall. That was a separate government with separate systems. It happened the same month McLaren Health Care was hit, which we covered in ',
        { href: '/article/mclaren-ransomware-attacks-flint-analysis/', text: 'our McLaren analysis' },
        '.',
      ] },
      { type: 'h2', text: 'What modern local-government security requires' },
      { type: 'p', text: 'Local governments are attractive targets because they hold sensitive records and run services people cannot do without. The federal government recognizes the gap. Congress created the State and Local Cybersecurity Grant Program with $1 billion over four years, and CISA says the program is designed to send money to \u201cthe most vulnerable and least mature cyber entities: local governments.\u201d The best practices CISA lists for grant recipients read like a checklist drawn from incidents like Genesee County\u2019s:' },
      { type: 'list', items: [
        'Implement multifactor authentication.',
        'Enable enhanced logging.',
        'Encrypt data at rest and in transit.',
        'End the use of unsupported or end-of-life software and hardware that is reachable from the internet.',
        'Prohibit known, fixed or default passwords.',
        'Make sure systems can be rebuilt from backups.',
        'Share threat information quickly with CISA, and move to a .gov domain.',
      ] },
      { type: 'p', text: [
        'Two more lessons from 2019 apply to any organization. First, the plan has to cover the office, not just the server room. Residents felt this attack at the treasurer\u2019s counter and the clerk\u2019s window, so paper procedures and clear public updates matter as much as the restore. Second, disclosure builds trust. The county\u2019s frequent public updates in 2019 are a large part of why this history can be reconstructed at all. For the defenses in more detail, see our guide ',
        { href: '/article/ransomware-how-it-gets-in-and-how-to-stay-recoverable/', text: 'Ransomware: How It Gets In and How to Stay Recoverable' },
        '.',
      ] },
      { type: 'p', text: 'County government rarely makes headlines when its systems work. April 2019 showed what it looks like when they don\u2019t, and the public record since shows a county that has kept paying for the layers meant to keep it from happening again.' },
      { type: 'p', text: 'Disclosure: The author works in Genesee County\u2019s Information Technology department. This article is based solely on public records, official statements and published news reports, and the views expressed are her own.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.mlive.com/news/flint/2019/04/virus-attacks-genesee-countys-computer-networks.html', text: 'MLive: Virus attacks Genesee County\u2019s computer networks (Apr. 2, 2019)' }],
        [{ href: 'https://www.scworld.com/news/genesee-county-ransomware-attack-more-severe-than-originally-thought', text: 'SC Media: Genesee County ransomware attack more severe than originally thought (Apr. 5, 2019)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/genesee-county-michigan-recovering-from-ransomware-attack/', text: 'BleepingComputer: Genesee County, Michigan Recovering from Ransomware Attack (Apr. 5, 2019)' }],
        [{ href: 'https://www.mlive.com/news/flint/2019/04/virus-continues-to-impact-genesee-countys-computer-networks.html', text: 'MLive: Virus continues to impact Genesee County\u2019s computer networks (Apr. 7, 2019)' }],
        [{ href: 'https://geneseecountyview.com/articles/flinttownshipview/county-attacked-by-ransomware/', text: 'Genesee County View: County attacked by ransomware (Apr. 11, 2019)' }],
        [{ href: 'https://www.mlive.com/news/flint/2019/05/after-it-attack-genesee-county-upgrades-position-to-include-cyber-security.html', text: 'MLive: After IT attack, Genesee County upgrades position to include cyber security (May 9, 2019)' }],
        [{ href: 'https://www.mlive.com/news/flint/2019/08/after-cyber-attack-genesee-county-could-pay-18-million-to-avoid-a-repeat.html', text: 'MLive: After cyber attack, Genesee County could pay $1.8 million to avoid a repeat (Aug. 19, 2019)' }],
        [{ href: 'https://geneseecountymi.legistar.com/gateway.aspx?M=L&ID=6075', text: 'Genesee County Board of Commissioners: RES-2026-0279, CrowdStrike Falcon renewal (Apr. 15, 2026)' }],
        [{ href: 'https://geneseecountymi.legistar.com/gateway.aspx?M=L&ID=6078', text: 'Genesee County Board of Commissioners: RES-2026-0282, email security renewal (Apr. 15, 2026)' }],
        [{ href: 'https://geneseecountymi.legistar.com/gateway.aspx?M=L&ID=6508', text: 'Genesee County Board of Commissioners: RES-2026-0715, managed network support (July 22, 2026)' }],
        [{ href: 'https://geneseecountymi.legistar.com/gateway.aspx?M=L&ID=6811', text: 'Genesee County Board of Commissioners: RES-2026-1016, backup and cyber-recovery renewal (Sept. 23, 2026)' }],
        [{ href: 'https://statescoop.com/flint-michigan-ransomware-attack/', text: 'StateScoop: Flint, Michigan, latest city to suffer ransomware attack (Aug. 19, 2024)' }],
        [{ href: 'https://www.cityofflint.com/internal-network-and-internet-outage-causes-disruptions-to-city-of-flint-online-services/', text: 'City of Flint: Online bill pay restored / Cyber attack recovery updates (2024)' }],
        [{ href: 'https://www.cisa.gov/cybergrants/slcgp', text: 'CISA: State and Local Cybersecurity Grant Program' }],
        [{ href: 'https://www.cisa.gov/stopransomware/ransomware-guide', text: 'CISA, FBI, NSA and MS-ISAC: #StopRansomware Guide' }],
      ] },
    ],
  },
  {
    slug: 'mclaren-ransomware-attacks-flint-analysis',
    title: 'Two Ransomware Attacks in a Year: What McLaren\u2019s Breaches Mean for Flint',
    seoTitle: 'McLaren Ransomware Attacks, 2023 and 2024',
    section: 'analysis',
    category: 'Analysis',
    placeholder: false,
    thumb: 'mclaren',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-22',
    readTime: 6,
    dek: 'McLaren Health Care, the Grand Blanc health system behind McLaren Flint, was hit by ransomware in 2023 and again in 2024. Together the two attacks exposed data on more than 2.8 million people and sent hospitals back to paper charts. Here is what happened, what it cost, and what it should teach every organization that holds our health data.',
    seoDescription: 'McLaren Health Care was hit by ransomware in 2023 and 2024, exposing data on more than 2.8 million people, including patients at McLaren Flint.',
    tags: ['ransomware', 'healthcare', 'mclaren', 'flint', 'genesee county', 'data breach', 'alphv', 'blackcat', 'inc ransom', 'analysis'],
    body: [
      { type: 'p', text: 'McLaren Health Care is headquartered in Grand Blanc, a few miles from McLaren Flint. If you live in Genesee County, there is a good chance you, a parent or a neighbor have been a McLaren patient. Over twelve months in 2023 and 2024, the health system was hit by ransomware twice. The first attack exposed data on about 2.1 million people. The second shut down systems at all 13 of its hospitals for about three weeks and exposed data on 743,131 more.' },
      { type: 'h2', text: 'The 2023 attack: ALPHV/BlackCat' },
      { type: 'p', text: 'According to McLaren\u2019s own notification letter, it noticed suspicious activity on or about August 22, 2023. Investigators found that someone had been inside its network from July 28 to August 23, 2023, nearly four weeks, and on August 31 McLaren learned the intruder could have taken files. A review of those files ended October 10. The exposed information varied by person but included names, Social Security numbers, health insurance information, dates of birth and medical information such as diagnoses, medications, treatment details and Medicare or Medicaid information.' },
      { type: 'p', text: 'Michigan Attorney General Dana Nessel said McLaren took its network offline during the investigation, which disrupted its facilities, though care continued at all locations. In late September, the ransomware group ALPHV, also called BlackCat, claimed the attack on its leak site. It said it had stolen 6 terabytes of data on 2.5 million patients and still had a backdoor into the network. McLaren said its specialists found no evidence of continued access.' },
      { type: 'p', text: 'The official counts came in below the group\u2019s claim. McLaren told the Maine Attorney General that 2,192,515 people were affected, and its report to the HHS Office for Civil Rights shows 2,103,881, according to The HIPAA Journal. Nessel\u2019s office later said about 2,148,749 Michigan residents were sent breach letters. Letters went out on November 9, 2023.' },
      { type: 'h2', text: 'The 2024 attack: back to paper' },
      { type: 'p', text: 'On August 5, 2024, McLaren\u2019s IT and phone systems went down. McLaren called it a criminal cyberattack and later confirmed ransomware. Employees at McLaren Bay Region in Bay City shared ransom notes printed by the hospital\u2019s own printers, warning that systems had been encrypted and data would be leaked by the INC Ransom group, BleepingComputer reported. McLaren\u2019s letters to patients never named the group.' },
      { type: 'p', text: 'This time the damage reached patient care directly. With limited system access, hospitals ran on downtime procedures and charted on paper. Patients were asked to bring medication lists or empty pill bottles, printed orders, recent lab results and allergy lists to appointments. Some locations diverted ambulances for certain conditions. Some surgeries and procedures were canceled, and non-emergency appointments, tests and treatments were rescheduled. Patients told the Detroit Free Press the attack canceled cardiac tests and radiation treatments for cancer, Michigan Public reported.' },
      { type: 'p', text: 'McLaren restored its systems in late August, ahead of its own estimate, then faced weeks of typing paper records back into the electronic health record. It took until May 5, 2025 to finish reviewing the stolen files. Letters went out around June 20, 2025, telling 743,131 people that their names, Social Security numbers, driver\u2019s license numbers, medical information and health insurance information may have been involved. Attackers had been inside from July 17 to August 3, 2024. McLaren has not said whether it paid a ransom.' },
      { type: 'p', text: 'Flint had a second reason to pay attention that month. The City of Flint was dealing with its own, separate ransomware attack at the same time.' },
      { type: 'h2', text: 'The lawsuits' },
      { type: 'p', text: 'At least eight class actions followed the first breach and two more followed the second. They were combined in Genesee County\u2019s 7th Judicial Circuit Court in Flint as Womack-Devereaux v. McLaren Health Care Corporation. The plaintiffs alleged McLaren\u2019s security fell short of industry standards and that it failed to make the upgrades that would have prevented a second attack. McLaren disputes those claims and admitted no wrongdoing.' },
      { type: 'p', text: 'The case settled for $14 million. Class members could claim up to $5,000 in documented losses, a share of the remaining fund, and a year of credit monitoring, and McLaren agreed to take remedial steps to improve its security. A Genesee County judge granted final approval in April 2026, awarding class counsel $4.67 million in fees and each of the 11 named plaintiffs $1,500.' },
      { type: 'h2', text: 'Why hospitals keep getting hit' },
      { type: 'p', text: 'Hospitals hold exactly the data criminals want, names with Social Security numbers and medical histories, and they cannot afford to be down. Experts told Healthcare Dive that the serious consequences of an attack, and healthcare\u2019s status as critical infrastructure, make it an attractive target. The FBI\u2019s 2025 Internet Crime Report lists healthcare among the sectors most affected by the top ransomware variants.' },
      { type: 'p', text: 'The stakes are clinical, not just financial. Dr. Jeff Tully of UC San Diego\u2019s Center for Healthcare Cybersecurity told Michigan Public that the patients he worries most about during a ransomware attack are those with time-sensitive conditions such as strokes, heart attacks and sepsis, where care depends on lab results and network-connected imaging.' },
      { type: 'h2', text: 'What it meant for Flint patients' },
      { type: 'p', text: 'For patients here it meant two separate letters about two breaches, years of watching credit reports and insurance statements, and, in August 2024, appointments that were moved or canceled while staff worked from paper. Nessel\u2019s office noted something else worth knowing: Michigan is not among the more than 30 states that require companies to notify the state of significant breaches, so her office often learns of attacks from the news.' },
      { type: 'h2', text: 'Lessons, from a patch-management desk' },
      { type: 'p', text: 'McLaren\u2019s public notices do not say how either group got in, so nobody outside the investigation can say which control failed. What we know is how these groups generally operate. The HIPAA Journal reported that INC Ransom has been seen getting into healthcare networks through spear phishing, compromised credentials and vulnerable services. Those are the same entry points I deal with in vulnerability and patch management, and they map onto what the FBI and CISA tell every organization to do:' },
      { type: 'list', items: [
        'Patch internet-facing systems first, starting with vulnerabilities CISA lists as known to be exploited.',
        'Require phishing-resistant MFA, especially on email, VPN and remote access.',
        'Segment the network, so a foothold in one system cannot reach every hospital at once.',
        'Keep offline, immutable backups and practice restoring them.',
        'Rehearse downtime procedures before you need them. McLaren\u2019s staff kept hospitals open on paper for three weeks, and that kind of resilience is built ahead of time.',
        'Watch for attackers who are already inside. In both incidents, McLaren\u2019s own timeline shows intruders in the network for more than two weeks before they were detected or stopped.',
      ] },
      { type: 'p', text: [
        'For individuals, the practical steps are the same ones Nessel\u2019s office recommends: change patient-portal passwords, read every Explanation of Benefits, consider a free credit freeze, and treat any call or email about the breach as a possible scam. Our guide ',
        { href: '/article/ransomware-how-it-gets-in-and-how-to-stay-recoverable/', text: 'Ransomware: How It Gets In and How to Stay Recoverable' },
        ' covers the defenses in more detail.',
      ] },
      { type: 'p', text: 'McLaren kept its doors open both times, and that matters. But a second attack within a year is a pattern, not bad luck. For a community that relies on one health system as much as Flint does, the security of that system is part of public health.' },
      { type: 'p', text: [
        'For the messages a health-care breach often invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://oag.ca.gov/system/files/McLaren%20-%20Notice%20of%20Data%20Breach%20-%20CA_0.pdf', text: 'McLaren Health Care: Notice of Data Breach, 2023 incident (filed with the California Attorney General)' }],
        [{ href: 'https://www.michigan.gov/ag/news/press-releases/2023/10/06/ag-nessel-notifies-michigan-residents-of-mclaren-ransomware-attack', text: 'Michigan Attorney General: AG Nessel Notifies Michigan Residents of McLaren Ransomware Attack (Oct. 6, 2023)' }],
        [{ href: 'https://www.michigan.gov/ag/news/press-releases/2024/08/09/ag-nessel-alerts-consumers-of-ways-to-protect-their-data-after-mclaren-cyber-attack', text: 'Michigan Attorney General: AG Nessel Alerts Consumers After McLaren Cyber Attack (Aug. 9, 2024)' }],
        [{ href: 'https://www.hipaajournal.com/mclaren-health-care-ransomware-attack-may-affect-up-to-2-5-million-patients/', text: 'The HIPAA Journal: McLaren Health Care Ransomware Attack Affects 2.1 Million Patients (updated Nov. 10, 2023)' }],
        [{ href: 'https://www.hipaajournal.com/mclaren-health-care-investigating-potential-cyberattack/', text: 'The HIPAA Journal: McLaren Health Care Notifies Almost 750,000 Individuals About August 2024 Ransomware Attack (June 23, 2025)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/mclaren-hospitals-disruption-linked-to-inc-ransomware-attack/', text: 'BleepingComputer: McLaren hospitals disruption linked to INC ransomware attack (Aug. 7, 2024)' }],
        [{ href: 'https://therecord.media/mclaren-health-care-data-breach-notification-ransomware', text: 'The Record: Data of more than 740,000 stolen in ransomware attack on Michigan hospital network (June 23, 2025)' }],
        [{ href: 'https://www.healthcaredive.com/news/mclaren-health-care-recovers-ransomware-attack/725438/', text: 'Healthcare Dive: McLaren Health Care restores network weeks after ransomware attack (Aug. 28, 2024)' }],
        [{ href: 'https://www.abc12.com/news/health/mclaren-health-care-says-it-systems-restored-after-cyberattack/article_7cd9151c-63e2-11ef-a473-0799daa7b1e5.html', text: 'ABC12: McLaren Health Care says IT systems restored after cyberattack (Aug. 2024)' }],
        [{ href: 'https://www.michiganpublic.org/health/2024-08-29/mclaren-health-care-systems-restored-experts-warn-of-hospital-cyberattacks', text: 'Michigan Public: McLaren Health Care systems restored, experts warn of hospital cyberattacks (Aug. 29, 2024)' }],
        [{ href: 'https://www.michigannewssource.com/2024/08/mclaren-and-the-city-of-flint-back-online-after-separate-ransomware-attacks/', text: 'Michigan News Source: McLaren and the City of Flint Back Online After Separate Ransomware Attacks (Aug. 27, 2024)' }],
        [{ href: 'https://www.hipaajournal.com/mclaren-health-care-data-breach-settlement/', text: 'The HIPAA Journal: McLaren Health Care Pays $14 Million to Settle Litigation Over Ransomware Attacks (Feb. 10, 2026)' }],
        [{ href: 'https://www.mhccsettlement.com/', text: 'MHCC Class Action Settlement: Womack-Devereaux v. McLaren Health Care Corporation (official settlement website)' }],
        [{ href: 'https://www.mealeys.com/mealeys/articles/2471850/14m-settlement-approved-in-medical-patient-data-breach-class-action', text: 'Mealey\u2019s: $14M Settlement Approved In Medical Patient Data Breach Class Action (Apr. 30, 2026)' }],
        [{ href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf', text: 'FBI Internet Crime Complaint Center: 2025 Internet Crime Report' }],
        [{ href: 'https://www.cisa.gov/stopransomware/ransomware-guide', text: 'CISA, FBI, NSA and MS-ISAC: #StopRansomware Guide' }],
      ] },
    ],
  },
  {
    slug: 'jonathan-james-c0mrade-nasa-pentagon-hacker',
    title: 'c0mrade: The Teenager Who Broke Into NASA and the Pentagon',
    seoTitle: 'c0mrade: NASA and Pentagon Hacker',
    section: 'analysis',
    category: 'History',
    placeholder: false,
    thumb: 'jonathanJames',
    caption: 'Cover / OFFLINE THEORY',
    incident: {
      eyebrow: 'The case',
      status: 'Closed',
      title: 'United States v. a juvenile',
      subtitle: 'Jonathan James, known online as \u201cc0mrade\u201d',
      facts: [
        { label: 'Intrusions', value: 'June\u2013October 1999' },
        { label: 'Age at the time', value: '15' },
        { label: 'Sentenced', value: 'September 21, 2000' },
        { label: 'Charges', value: 'Two acts of juvenile delinquency' },
      ],
      services: ['NASA Marshall Space Flight Center', 'Defense Threat Reduction Agency'],
      servicesLabel: 'Systems accessed',
      note: 'Figures are from the Justice Department\u2019s September 21, 2000 announcement of the case.',
    },
    timelineLabel: 'Timeline, 1999\u20132008',
    timeline: [
      { date: 'June 1999', title: 'NASA Marshall', text: 'On June 29 and 30, he gets into 13 NASA computers in Huntsville and downloads ISS environmental-control software. NASA shuts systems for 21 days.' },
      { date: 'Aug.\u2013Oct. 1999', title: 'Inside DTRA', text: 'A backdoor on a router in Dulles, Virginia, copies 3,300+ DTRA staff messages and at least 19 logins.' },
      { date: 'Jan. 26, 2000', title: 'The raid', text: 'Federal agents and Pinecrest police search the family home and take his computers.' },
      { date: 'Sept. 21, 2000', title: 'Guilty plea', text: 'At 16, he pleads guilty to two acts of juvenile delinquency and is sentenced to six months.' },
      { date: 'May 2008', title: 'TJX search', text: 'On May 7, agents search his home in the TJX investigation. He is never charged. He dies on May 18, at 24.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-16',
    readTime: 8,
    dek: 'In 1999, a 15-year-old in suburban Miami got inside NASA and a Pentagon agency. He became the first juvenile hacker in the U.S. sentenced to serve time. His story ended nine years later, in the shadow of a breach he said he had nothing to do with.',
    seoDescription: 'The story of Jonathan James, known as c0mrade, the teenager who broke into NASA and Pentagon systems, and what the public record shows.',
    tags: ['jonathan james', 'c0mrade', 'nasa', 'dtra', 'hacking history', 'tjx', 'juvenile justice'],
    body: [
      { type: 'p', text: 'In the summer of 1999, a 15-year-old in Pinecrest, a leafy suburb south of Miami, was spending his nights inside other people\u2019s computers. Some belonged to NASA. Others carried email for a Defense Department agency that tracks nuclear, biological and chemical threats. Online he went by \u201cc0mrade.\u201d His name was Jonathan James.' },
      { type: 'p', text: 'His story gets retold online every few years, usually as a highlight reel: the kid who hacked the space station. The real record, from the Justice Department, the people who covered the case and James himself, is less cinematic and more useful. It is a story about unpatched, poorly watched systems, about how the law decided to treat a teenage intruder, and about a young man whose life did not get easier after the headlines moved on.' },
      { type: 'h2', text: 'The NASA intrusion' },
      { type: 'p', text: 'On June 29 and 30, 1999, James got into 13 computers at NASA\u2019s Marshall Space Flight Center in Huntsville, Alabama, routing his connections through two different internet providers. From them he downloaded proprietary software that NASA valued at about $1.7 million. According to the Justice Department, it supported the International Space Station\u2019s physical environment, including temperature and humidity in the crew\u2019s living space.' },
      { type: 'p', text: 'NASA shut the affected systems down for 21 days in July 1999 to check and rebuild them. The government put the cost at roughly $41,000 in contractor labor and replacement equipment, plus a delay in delivering the program\u2019s software.' },
      { type: 'p', text: 'James later dismissed the value of what he took. In an interview with PBS Frontline, recorded while his identity was still protected because of his age, he said he downloaded the code to study C programming, called it poorly written, and said it was \u201ccertainly not worth $1.7 million like they claimed.\u201d Both things can be true. A teenager with no plan to use the code still walked off with software that a government agency considered proprietary, and still forced a three-week shutdown to make sure nothing had been altered.' },
      { type: 'h2', text: 'Inside a Pentagon agency' },
      { type: 'p', text: 'The intrusion that drew the most attention came next. Between August 23 and October 27, 1999, James got into a network used by the Defense Threat Reduction Agency, or DTRA, the part of the Defense Department responsible for countering weapons of mass destruction.' },
      { type: 'p', text: 'He did it by taking over a router, a machine that passes network traffic from one place to another, located in Dulles, Virginia. On it he installed a backdoor, a hidden way back in that did not depend on the hole he had first used. The program he left behind also quietly copied what passed through: more than 3,300 messages to and from DTRA staff, and at least 19 usernames and passwords for DTRA employees\u2019 accounts, at least 10 of them on military computers.' },
      { type: 'p', text: 'Security people call that kind of program a sniffer. Its power came from where it sat. A router sees everything that crosses it, and in 1999 much of that traffic, including logins, still crossed networks unencrypted. Owning one well-placed machine meant reading other people\u2019s mail and collecting the passwords that opened more machines.' },
      { type: 'quote', text: '\u201cThe government didn\u2019t take too many measures for security on most of their computers. \u2026 But the hard part isn\u2019t getting in. It\u2019s learning to know what it is that you\u2019re doing.\u201d \u2014 Jonathan James, speaking anonymously to PBS Frontline' },
      { type: 'p', text: 'In the same interview he said he sometimes emailed system administrators to tell them how he had gotten in and how to fix it, and found the same holes open weeks later. That is his account, not a verified one. The broader point, that these systems were reachable and nobody noticed for months, is on the government\u2019s own record.' },
      { type: 'h2', text: 'The raid and the plea' },
      { type: 'p', text: 'Investigators traced the intrusions back to Pinecrest. On the morning of January 26, 2000, federal agents, with local police, searched the family\u2019s home and took his computers. James told Frontline he had not tried to hide his tracks. He said he answered their questions and admitted what he had done.' },
      { type: 'p', text: 'On September 21, 2000, at 16, he pleaded guilty in U.S. District Court in Miami to two acts of juvenile delinquency. As an adult, the Justice Department said, the same conduct would have been violations of federal wiretap and computer abuse laws; a federal prosecutor told The New York Times an adult could have faced 10 years or more. As conditions of the plea, he agreed to write letters of apology to the Defense Department and NASA, and to let the details of the case be made public. His father, a computer systems analyst, then named him publicly, saying he wanted people to have an accurate picture of his son.' },
      { type: 'p', text: 'Attorney General Janet Reno announced the case as \u201cthe first time a juvenile hacker will serve time in a detention facility.\u201d The U.S. attorney in Miami called it a turning point in how his office would treat young intruders. For a decade, teenage hacking had often been handled as a prank. This case was meant to send a different message.' },
      { type: 'h2', text: 'What the sentence actually was' },
      { type: 'p', text: 'Here the accounts split, and retellings often blur them. The Justice Department and contemporary coverage described a six-month sentence in a detention facility. Later reporting, including Wired in 2009 and Broward Palm Beach New Times in 2010, describes six months served at home under house arrest, followed by probation. After probation violations involving drugs, those accounts say, he was sent to a juvenile facility in Alabama in 2002 and served six months there. The most faithful summary is that he was sentenced to six months of confinement in 2000, and that he ended up serving time in a facility after breaking the terms of his probation.' },
      { type: 'h2', text: 'The years in between' },
      { type: 'p', text: 'The years after the conviction were hard ones. His mother died of breast cancer in 2002, when he was 18. His father later told reporters that his son was prone to depression, and that he showed little interest in college or a career after the publicity faded. He stayed in the family home in Pinecrest and stayed in touch with friends from Miami\u2019s hacking scene.' },
      { type: 'h2', text: 'TJX and 2008' },
      { type: 'p', text: 'In early 2007, TJX, the company behind T.J. Maxx and Marshalls, disclosed that hackers had been inside its payment systems. The investigation led to a ring centered on Albert Gonzalez, another Miami hacker, who had been working as a Secret Service informant while running the thefts. The ring broke into retailers\u2019 wireless networks and installed sniffers that captured card numbers as they moved through payment systems. The Justice Department later called it the largest hacking and identity theft case it had ever prosecuted, with more than 40 million card numbers stolen.' },
      { type: 'p', text: 'James knew some of the people involved. One of them, Christopher Scott, was a close friend. On May 7, 2008, Secret Service agents searched James\u2019s home, his girlfriend\u2019s apartment and the homes of others in the case. Gonzalez and Scott were arrested; James was not. Charging papers in the case later described an unindicted co-conspirator identified only as \u201cJ.J.,\u201d who allegedly helped Scott capture card data from an OfficeMax store\u2019s Wi-Fi in 2004. James\u2019s father believed J.J. was his son. Prosecutors never said so publicly, and James was never charged with anything in connection with TJX.' },
      { type: 'p', text: 'James maintained that he had no part in the TJX breach. On May 18, 2008, eleven days after the search, he died by suicide at 24. Suicide is rarely the result of any single event. His father has described him as prone to depression, and Wired reported that he feared being blamed for crimes he had not committed. Gonzalez was indicted that August and sentenced in 2010 to 20 years in prison.' },
      { type: 'h2', text: 'What it still teaches' },
      { type: 'p', text: 'Strip away the legend and the James case is a set of security failures that still show up in breach reports today.' },
      { type: 'list', items: [
        'Network gear is a computer too. A compromised router or firewall sees everything that passes through it. Update it, restrict who can log in to it, and check it for accounts and services you did not set up.',
        'Encrypt traffic, not just storage. Passwords sent in plain text can be read by anyone who controls a machine in the path. Modern equivalents are HTTPS everywhere, SSH instead of Telnet, and VPNs for remote access.',
        'Watch for the quiet stuff. The DTRA intrusion ran for two months. Logging, alerting on new admin accounts and unexpected outbound connections, and someone actually reading the alerts shorten that window.',
        'Act on reports. If someone tells you a system is exposed, whether a researcher, a customer or an anonymous email, treat it as an incident until you have checked.',
        'Assume stolen passwords will be reused. Unique passwords, multi-factor authentication and quick resets after any exposure limit how far one captured login can go.',
        'Remember who the intruder can be. In 1999 it was a curious 15-year-old. The same weaknesses are what profit-driven crews like the TJX ring went on to exploit at scale.',
      ] },
      { type: 'p', text: 'If you or someone you know is struggling, help is available. In the U.S., call or text 988 to reach the 988 Suicide & Crisis Lifeline, available 24 hours a day.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.justice.gov/archive/opa/pr/2000/September/555crm.htm', text: 'U.S. Department of Justice: Juvenile computer hacker sentenced to six months in detention facility (Sept. 21, 2000)' }],
        [{ href: 'https://www.nytimes.com/2000/09/23/us/youth-sentenced-in-government-hacking-case.html', text: 'The New York Times: Youth Sentenced in Government Hacking Case (Sept. 23, 2000)' }],
        [{ href: 'https://www.computerworld.com/article/1362255/teen-hacker-pleads-guilty-sentenced-to-serve-time.html', text: 'Computerworld / IDG News Service: Teen hacker pleads guilty, sentenced to serve time (Sept. 22, 2000)' }],
        [{ href: 'https://www.theregister.com/2000/09/22/bedroom_nasa_hacker_set', text: 'The Register: report on the sentencing, citing The Miami Herald (Sept. 22, 2000)' }],
        [{ href: 'https://www.pbs.org/wgbh/pages/frontline/shows/hackers/interviews/anon.html', text: 'PBS Frontline, \u201cHackers\u201d: interview with the young hacker who broke into NASA\u2019s computers (identity protected)' }],
        [{ href: 'https://www.wired.com/2009/07/hacker-3/', text: 'Wired: Former Teen Hacker\u2019s Suicide Linked to TJX Probe, by Kevin Poulsen (July 9, 2009)' }],
        [{ href: 'https://www.browardpalmbeach.com/news/four-kids-from-south-florida-led-the-worlds-biggest-online-identity-heist-6334337/', text: 'Broward Palm Beach New Times: Four Kids From South Florida Led the World\u2019s Biggest Online Identity Heist, by Tim Elfrink (May 20, 2010)' }],
        [{ href: 'https://www.nytimes.com/2008/08/06/business/06theft.html', text: 'The New York Times: 11 Charged in Theft of 41 Million Card Numbers (Aug. 6, 2008)' }],
        [{ href: 'https://www.justice.gov/archive/opa/pr/2008/August/08-ag-689.html', text: 'U.S. Department of Justice: Retail hacking ring charged for stealing and distributing credit and debit card numbers (Aug. 5, 2008)' }],
        [{ href: 'https://reportingonsuicide.org/', text: 'Reporting on Suicide: recommendations for covering suicide responsibly' }],
        [{ href: 'https://988lifeline.org/', text: '988 Suicide & Crisis Lifeline' }],
      ] },
    ],
  },
  {
    slug: 'chase-visa-mastercard-vendor-data-leak-november-2026',
    title: 'Chase, Visa and Mastercard Data Leaked Through Their Vendors',
    seoTitle: 'Chase, Visa and Mastercard Vendor Leak',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'vendorBreach',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'JPMorgan Chase, Visa and Mastercard',
      subtitle: 'Customer contact data exposed through third-party marketing vendors',
      facts: [
        { label: 'Leak claimed', value: 'November 16, 2026 (by n0n)' },
        { label: 'Companies confirmed', value: 'November 19, 2026' },
        { label: 'Confirmed data', value: 'Names and email addresses (JPMorgan); email addresses (Mastercard)' },
        { label: 'Payment data', value: 'Not affected, Visa and Mastercard say' },
      ],
      servicesLabel: 'Companies named',
      services: ['JPMorgan Chase', 'Visa', 'Mastercard'],
      note: 'Confirmed details come from the companies\u2019 own statements. Record counts come from journalists who reviewed the leaked files, not from the companies. None of the three has named its vendor or said how many customers were affected.',
    },
    timelineLabel: 'Timeline, November 2026',
    timeline: [
      { date: 'By Nov. 14', title: 'Vendors breached', text: 'BankInfoSecurity reports the vendor hack likely happened sometime before early Saturday morning, Eastern time. The companies have not said when.' },
      { date: 'Nov. 16', title: 'Claims posted', text: 'The extortion group n0n claims it has JPMorgan, Visa and Mastercard customer data, according to Reuters. Chase\u2019s outage that day is unrelated, the bank says.' },
      { date: 'By Nov. 19', title: 'Files published', text: 'After a 48-hour payment deadline passes, n0n publishes files it says are linked to the three companies on its leak site.' },
      { date: 'Nov. 19', title: 'Companies respond', text: 'JPMorgan, Visa and Mastercard each attribute the exposure to outside service providers, not their own systems.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-20',
    readTime: 6,
    dek: 'A new extortion group says it hacked marketing vendors working for JPMorgan Chase, Visa and Mastercard, and has published the files. All three confirm vendor incidents. Here is what is confirmed, what is only claimed, and what to watch for if you hold one of their premium cards.',
    seoDescription: 'A vendor used by Chase, Visa and Mastercard leaked customer data. What is confirmed about the November 2026 incident, and what cardholders should do.',
    tags: ['data breach', 'jpmorgan chase', 'visa', 'mastercard', 'n0n', 'third-party risk', 'phishing', 'incident'],
    body: [
      { type: 'p', text: 'On Thursday, Nov. 19, JPMorgan Chase, Visa and Mastercard each acknowledged a security incident at an outside company they work with. The admissions came after an extortion group calling itself n0n published files it says it stole from marketing vendors serving all three.' },
      { type: 'p', text: 'Visa and Mastercard say no card numbers or payment data were involved, and JPMorgan describes what was taken as marketing data. What leaked is contact details and marketing records, much of it tied to premium card programmes. That sounds minor. It is still worth your attention, because this is exactly the kind of information that makes a scam message look real.' },
      { type: 'h2', text: 'What happened' },
      { type: 'p', text: 'On Nov. 16, n0n claimed it had obtained JPMorgan-related engagement data spanning \u201chundreds of thousands of campaign interactions for tens of thousands of distinct cardmember email addresses,\u201d Reuters reported. It made comparable claims about Visa and Mastercard the same day. The group gave the companies a 48-hour deadline to pay. When it passed, n0n published the files on its leak site. SecurityWeek says the site marks all three companies as not having paid.' },
      { type: 'p', text: 'It is not yet clear when the vendors were actually breached. BankInfoSecurity reports the hack likely happened sometime before early Saturday morning, Nov. 14, Eastern time. None of the companies has given a date.' },
      { type: 'p', text: 'The same week, on Monday, Nov. 16, Chase customers had trouble with online banking. JPMorgan says that outage has nothing to do with the leak. Hackread reports the bank blamed it on a software bug affecting its internal hardware systems.' },
      { type: 'h2', text: 'What the companies confirmed' },
      { type: 'quote', text: '\u201cBased on our investigation so far, we believe the attackers accessed certain marketing data held by those vendors, which may include some customer names and email addresses.\u201d \u2014 JPMorgan Chase, Nov. 19' },
      { type: 'list', items: [
        'JPMorgan Chase said third parties that provide services to the bank were the target of a cyberattack. It said there has been no disruption to its services. Where appropriate, it will contact affected customers directly and offer free credit monitoring.',
        'Visa said the claims are \u201cassociated with an incident involving a third-party service provider in Asia Pacific,\u201d and that neither its own systems nor payment data such as card numbers were affected. Hackread notes Visa did not confirm that customer records were exposed.',
        'Mastercard told Reuters an incident \u201cat a third-party provider\u201d exposed a limited number of email addresses, which it described as non-payments information, from a small subset of cardholders enrolled in a specific benefit program. It said its payment network was not affected, cards still work, and the exposure has been contained.',
      ] },
      { type: 'p', text: 'None of the three has named the vendor or vendors involved, or said how many customers were affected.' },
      { type: 'h2', text: 'What the leaked files appear to contain' },
      { type: 'p', text: 'Several newsrooms have looked at the published files. Their counts are not identical, and they are counts of what was posted, not confirmed numbers of affected customers.' },
      { type: 'list', items: [
        'Chase: Reuters found more than 16,000 customer email addresses, some with phone numbers and postal codes, plus what appear to be 124 bank employee email addresses. Hackread counted 16,541 unique addresses. Cybernews and BankInfoSecurity report the data centres on Chase\u2019s invitation-only Reserve card programme for very wealthy clients.',
        'Visa: Hackread counted 7,815 unique email addresses, with entries for Hong Kong, Taiwan, South Korea, Japan, the Philippines, Singapore, Malaysia, Australia and Macau. Cybernews and BankInfoSecurity describe more than 6,000 fuller records, including names, phone numbers, preferred messaging apps and booking details for restaurants, hotels and travel.',
        'Mastercard: Hackread counted 3,210 unique email addresses from marketing records in North America, the Middle East and Africa. BankInfoSecurity says almost 2,000 of the records, from the Middle East and Africa programmes, include fuller personal and contact details.',
      ] },
      { type: 'p', text: 'The group claims to hold more than it has released. Those larger figures are n0n\u2019s own, and BankInfoSecurity notes the published datasets do not show that many records. Treat them as claims.' },
      { type: 'h2', text: 'Who n0n is' },
      { type: 'p', text: 'n0n is new. It surfaced in September 2026 and, according to SecurityWeek, now lists roughly 200 alleged victims on its leak site. Hackread, citing The Wall Street Journal and Recorded Future, reports that the group steals corporate data for extortion and recruits other hackers to get into company networks. Its listings are claims until a victim confirms them.' },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'Which vendors were breached, and whether one vendor or several are involved. Hackread notes it is unclear whether there was a common supplier.',
        'How many customers were actually affected. None of the companies has given a number.',
        'When the intrusion began, and how the attackers got in.',
        'Whether n0n holds more data than it has published, as it claims.',
        'Which Chase customers will be contacted, and when.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'list', items: [
        'You probably do not need to replace your card over this. Visa and Mastercard say payment data such as card numbers was not affected, and JPMorgan describes what was taken as marketing data that may include names and email addresses. If your bank tells you otherwise, follow its advice.',
        'Expect better-targeted phishing. A message that knows your name, your card programme, or a restaurant or hotel you booked can still be fake. Do not click links or call numbers in emails, texts or messaging apps about this leak, your benefits or a \u201cfraud alert.\u201d Open your bank\u2019s app or website yourself, or call the number on the back of your card.',
        'Be wary of \u201cyour data was exposed\u201d messages. JPMorgan says it will contact affected customers and offer free credit monitoring. Scammers know that too. Confirm any such offer through the Chase app or chase.com before you share anything.',
        'Never give out one-time codes, passwords or full card numbers to someone who contacted you first. Treat any request for a one-time code as a red flag, and hang up and call back on a number you already trust.',
        'Turn on transaction alerts and keep multi-factor authentication on for your bank and email accounts.',
        'If you run a business, list the marketing, CRM and email vendors that hold your customers\u2019 details, and ask each one how they protect it. Your own systems can be locked down and your customers can still be exposed through a supplier.',
      ] },
      { type: 'p', text: 'This leak does not appear to put anyone\u2019s money directly at risk. What it gives criminals is context: who has a premium card, what they book, and where to reach them. The best defence is a habit, not a product. When a message about your money arrives, go to the source yourself.' },
      { type: 'p', text: [
        'For spotting the messages this kind of leak invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' },
        ' and ',
        { href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/', text: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.securityweek.com/jpmorgan-visa-mastercard-cite-third-party-incidents-amid-data-leak/', text: 'SecurityWeek: JPMorgan, Visa, Mastercard Cite Third-Party Incidents Amid Data Leak (Nov. 20, 2026)' }],
        [{ href: 'https://hackread.com/jpmorgan-chase-visa-mastercard-vendor-incidents-n0n-leak/', text: 'Hackread: JPMorgan Chase, Visa and Mastercard confirm vendor incidents after n0n leak claims (Nov. 20, 2026)' }],
        [{ href: 'https://www.bankinfosecurity.com/jpmorgans-elite-cardholders-exposed-in-vendor-hack-a-33456', text: 'BankInfoSecurity: JPMorgan\u2019s Elite Cardholders Exposed in Vendor Hack (Nov. 19, 2026)' }],
        [{ href: 'https://cybernews.com/security/jpmorgan-chase-data-leak-non-ransomware-gang/', text: 'Cybernews: Hackers leak stolen JPMorgan data about rich people (Nov. 19, 2026)' }],
        [{ href: 'https://cybernews.com/security/visa-card-data-breach/', text: 'Cybernews: Hackers leak Visa cardholders\u2019 data after company confirms cyber incident (Nov. 19, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'fbi-ncic-crime-database-breach-november-2026',
    title: 'The FBI Is Investigating a Reported Breach of Its National Crime Database',
    seoTitle: 'FBI NCIC Crime Database Breach, 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'fbiNcic',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'FBI National Crime Information Center (NCIC)',
      subtitle: 'Apparent breach of the nationwide criminal justice database, reported by CNN and NBC News',
      facts: [
        { label: 'First reported', value: 'November 20, 2026, evening ET (CNN)' },
        { label: 'Reported by', value: 'CNN and NBC News, each citing two people briefed' },
        { label: 'FBI confirmation', value: 'None. No public comment as of Saturday morning, Nov. 21' },
        { label: 'Data affected', value: 'Not disclosed' },
        { label: 'Responsible', value: 'Unknown' },
      ],
      servicesLabel: 'Who relies on NCIC',
      services: ['Federal law enforcement', 'State law enforcement', 'Local law enforcement'],
      note: 'Everything here rests on anonymous sources who spoke to CNN and NBC News. The FBI has not confirmed a breach, said what was accessed, or said who was behind it.',
    },
    timelineLabel: 'Timeline, 2026',
    timeline: [
      { date: 'September', title: 'Earlier FBI breach', text: 'The FBI says it is investigating an apparent breach by the group ShinyHunters, which claimed it took data on bureau staff through an FBI jobs website.' },
      { date: 'Nov. 19', title: 'Bureau learns of incident', text: 'According to CNN, bureau officials had learned of the NCIC intrusion by Thursday. The same day, USDA employees are told a farm payment system was targeted, NBC reports.' },
      { date: 'Nov. 20, evening', title: 'CNN reports', text: 'CNN reports the FBI is investigating an apparent breach of NCIC, citing two people briefed on the investigation.' },
      { date: 'Nov. 20, 11:19 p.m. ET', title: 'NBC News confirms', text: 'NBC News reports the same, from two people briefed on the matter. The FBI has no comment.' },
      { date: 'Nov. 21', title: 'Still unconfirmed', text: 'Reuters, the BBC and AFP say they asked the FBI for comment. None reports a response.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-21',
    readTime: 6,
    dek: 'Two outlets say the FBI is investigating an apparent breach of NCIC, the database police across the country use to check warrants and criminal histories. The FBI has not confirmed it. Here is what is reported, what is unknown, and what readers and agencies should do now.',
    seoDescription: 'What is confirmed, and what is still unconfirmed, about a reported breach of the FBI\'s NCIC crime database in November 2026.',
    tags: ['data breach', 'fbi', 'ncic', 'cjis', 'law enforcement', 'government', 'phishing', 'incident'],
    body: [
      { type: 'p', text: 'On Friday evening, Nov. 20, CNN reported that the FBI is investigating an apparent breach of the National Crime Information Center, the nationwide database that links federal, state and local law enforcement. CNN cited two people briefed on the investigation. Later that night, NBC News reported the same thing from two people briefed on the matter.' },
      { type: 'p', text: 'The FBI has not confirmed it. The bureau had no comment on Friday night, according to NBC, and did not respond to Reuters. So this is a reported breach, not a confirmed one, and nothing public yet says what, if anything, was taken. It is still worth paying attention to, because of what NCIC is and who depends on it.' },
      { type: 'h2', text: 'What was reported' },
      { type: 'p', text: 'CNN says apparent hackers got into NCIC and that the intrusion was discovered \u201cin recent days.\u201d It describes the incident as the second breach involving an FBI system in recent months. CNN also reports that bureau officials had learned of the incident by Thursday, Nov. 19, the day FBI Director Kash Patel appeared on Fox News to talk up the bureau\u2019s cybersecurity work.' },
      { type: 'p', text: 'NBC News published its own report at 11:19 p.m. Eastern on Friday, noting that CNN reported it first. NBC says the FBI has not addressed who may have breached the system. By Saturday, the BBC, CNBC (carrying Reuters) and France 24 (carrying AFP) had all picked up the story. Each had asked the FBI for comment.' },
      { type: 'h2', text: 'What NCIC is' },
      { type: 'p', text: 'NCIC is how a police officer finds out, instantly, whether the driver they just pulled over is wanted or the car is stolen. The FBI\u2019s own description calls it \u201cthe lifeline of law enforcement.\u201d Criminal justice agencies enter the records, and the FBI\u2019s Criminal Justice Information Services (CJIS) Division looks after them. As of 2023, the FBI says, NCIC held more than 18 million active records across 22 files and served more than 100,000 criminal justice and law enforcement partners.' },
      { type: 'p', text: 'News reports describe it as the system agencies use to share information on warrants, criminal histories and background checks. A former FBI official who led investigations into cybercriminal groups told CNN why that matters:' },
      { type: 'quote', text: '\u201cMy concern isn\u2019t simply whether hackers gained access to sensitive information, although that is an issue, but whether they could compromise the accuracy of the information that officers rely on.\u201d \u2014 Former FBI official, to CNN' },
      { type: 'p', text: 'That is the right worry. A leak of records is one kind of problem. Records that cannot be trusted is a different one. Nothing reported so far says any record was changed. It is simply the question investigators will need to answer.' },
      { type: 'h2', text: 'Why this matters in Michigan' },
      { type: 'p', text: 'Under Michigan\u2019s rules, the Michigan State Police is the state\u2019s CJIS Systems Agency: the agency that provides access to FBI-managed CJIS systems and runs the security programme for the agencies that use them. Michigan criminal justice agencies also use the state\u2019s Law Enforcement Information Network, LEIN. MSP says the LEIN extracts it supplies for mobile devices and license plate readers combine the NCIC file, including wanted persons, missing persons and stolen vehicles, with Michigan\u2019s own LEIN records, and that hits from those extracts must be confirmed through LEIN or NCIC.' },
      { type: 'p', text: 'There is no report that LEIN, the Michigan State Police or any Michigan agency was affected. The point is simpler. NCIC data reaches Michigan patrol cars through state systems, so county and city agencies, and the IT staff who support them, have a stake in what the FBI finds.' },
      { type: 'h2', text: 'What else is going on' },
      { type: 'list', items: [
        'The earlier FBI breach. In September, the FBI said it was investigating an apparent breach by the cybercrime group ShinyHunters, which claimed to have stolen sensitive information on all bureau staff, about 38,000 people, through an FBI jobs website, according to the BBC. CNN reports a Canadian cybersecurity researcher has been arrested and charged in connection with it.',
        'USDA. NBC News reports that Department of Agriculture employees were told on Thursday that a system used to pay farmers had been targeted in a cyberattack. USDA officials told NBC no other systems had been hit as of Friday. The USDA has not commented publicly, the BBC says. It is not clear whether the USDA and FBI incidents are related, or who is responsible, AFP reports.',
        'The outages are a separate story. Recent outages hit Microsoft, banks, the FAA\u2019s air traffic control and an internal NSA network. Officials, including Sen. Mark Warner, have said they were not caused by cyberattacks. The FBI and USDA incidents are being described as hacks.',
        'Leadership. The White House national cyber director, Sean Cairncross, is out. NBC says a White House official confirmed on Thursday he was leaving. The BBC and AFP report he was fired.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'Whether the FBI will confirm the breach, and when.',
        'How the attackers got in, and whether they reached NCIC itself or something connected to it.',
        'What data, if any, was viewed or taken, and whether any records were changed.',
        'Who is responsible. No group has been publicly linked to the intrusion.',
        'Whether this is connected to the USDA incident or to the September breach.',
        'Whether any state or local agency will need to take action.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'list', items: [
        'If you are a member of the public, there is nothing to reset yet. Nobody has said what was accessed or whose records were involved. Wait for official notices from the FBI or your state, and be sceptical of anyone who says they know more.',
        'Expect scams that use the headline. Be wary of calls, texts or emails claiming your criminal record, a warrant or a background check was \u201cexposed\u201d and asking for payment, ID or a link click to \u201cfix\u201d it. Treat that as a scam until proven otherwise. If you are worried, look up the agency\u2019s number yourself and call it.',
        'If you work for an agency with CJIS access, follow official channels, not news reports. Watch for notices from your CJIS Systems Agency and its Information Security Officer. In Michigan, that is the Michigan State Police, which lists a CJIS ISO contact on its Criminal Justice Information Center page. Watch for any FBI CJIS guidance too. Report anything unusual through those channels.',
        'Keep up the basics while you wait: multi-factor authentication, reviewing access and audit logs, removing accounts people no longer need, and keeping terminals and mobile devices patched. None of that needs a confirmed breach to be worth doing.',
        'Confirm hits, as always. The FBI already requires agencies to confirm an NCIC hit with the entering agency before acting on it, because a hit alone is not probable cause. That rule matters more while questions about the data are open.',
      ] },
      { type: 'p', text: 'Until the FBI says something, this is a story built on two anonymous sources per outlet. That is enough to take seriously and not enough to panic over. The question worth watching is not only what was seen, but whether the records officers rely on can still be trusted.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://krdo.com/news/2026/11/20/the-fbi-was-hacked-again-this-time-the-breach-targeted-its-crime-database/', text: 'CNN (via CNN Newsource, KRDO): The FBI was hacked again, this time the breach targeted its crime database (Nov. 20, 2026)' }],
        [{ href: 'https://cnnespanol.cnn.com/2026/11/20/eeuu/fbi-nuevo-hackeo-base-datos-delitos-trax', text: 'CNN en Espa\u00f1ol: El FBI sufri\u00f3 un nuevo hackeo (Nov. 20, 2026)' }],
        [{ href: 'https://www.nbcnews.com/politics/justice-department/fbi-investigating-potential-breach-crime-database-rcna610536', text: 'NBC News: FBI investigating potential breach of its crime database (Nov. 20, 2026)' }],
        [{ href: 'https://www.bbc.com/news/articles/cvze7de86pk3o', text: 'BBC News: FBI reportedly investigating apparent hack of its criminal database (Nov. 21, 2026)' }],
        [{ href: 'https://www.cnbc.com/2026/11/21/fbis-criminal-information-database-hacked-cnn-reports.html', text: 'CNBC (Reuters): FBI\u2019s criminal information database hacked, CNN reports (Nov. 21, 2026)' }],
        [{ href: 'https://www.france24.com/en/americas/20261121-us-agriculture-department-fbi-hit-by-cyberattacks-media-report', text: 'France 24 (AFP): US Agriculture Department and FBI hit by cyberattacks, media report (Nov. 21, 2026)' }],
        [{ href: 'https://le.fbi.gov/informational-tools/ncic', text: 'FBI: National Crime Information Center (NCIC)' }],
        [{ href: 'https://www.michigan.gov/msp/le/lein/info/access-to-the-lein', text: 'Michigan State Police: Access to the LEIN' }],
        [{ href: 'https://www.michigan.gov/msp/divisions/cjic', text: 'Michigan State Police: Criminal Justice Information Center' }],
        [{ href: 'https://www.law.cornell.edu/regulations/michigan/Mich-Admin-Code-R-28-5101', text: 'Mich. Admin. Code R. 28.5101: Definitions (CJIS Systems Agency)' }],
      ] },
    ],
  },
  {
    slug: 'microsoft-entra-connect-health-breach-november-2026',
    title: 'Microsoft Says an Entra Connect Health Flaw Exposed Admin Emails and Tenant Data',
    seoTitle: 'Microsoft Entra Connect Health Breach',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'entraHealth',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Fixed',
      title: 'Microsoft Entra Connect Health',
      subtitle: 'Unauthorized read-only access to tenant contact and configuration metadata',
      facts: [
        { label: 'Flaw introduced', value: 'July 23, 2026' },
        { label: 'Discovered', value: 'November 9, 2026' },
        { label: 'Fix deployed', value: 'November 19, 2026 (server-side, no customer patch needed)' },
        { label: 'Not exposed', value: 'Passwords, password hashes, authentication tokens, valid keys, Azure subscription details, per Microsoft' },
        { label: 'Organizations affected', value: 'Not disclosed' },
      ],
      servicesLabel: 'Data exposed, per Microsoft',
      services: ['Admin email addresses', 'Technical contact emails', 'Tenant IDs and display names', 'Initial domain names', 'Country and region', 'Entra license tier', 'Directory sync status and last sync time', 'Connect Health onboarding status', 'An expired, unused certificate'],
      note: 'Dates come from Microsoft\u2019s customer notification as reported by BleepingComputer and from a Microsoft spokesperson. Microsoft has not said how many organizations were affected, who exploited the flaw, or when the access began.',
    },
    timelineLabel: 'Timeline, 2026',
    timeline: [
      { date: 'July 23', title: 'Flaw introduced', text: 'A vulnerability enters the Entra Connect Health API, according to Microsoft\u2019s notification. Microsoft has not said when it was first exploited.' },
      { date: 'Nov. 9', title: 'Microsoft finds it', text: 'Microsoft discovers the vulnerability in the Connect Health API.' },
      { date: 'Nov. 19', title: 'Fix deployed', text: 'Microsoft deploys a server-side fix to stop further exploitation, then reviews its telemetry for unauthorized API calls.' },
      { date: 'Nov. 20', title: 'Customers notified', text: 'Microsoft concludes its investigation, confirms unauthorized read-only access to tenant-level metadata, and starts notifying affected organizations through Azure Service Health. Admins share the notice on Reddit.' },
      { date: 'Nov. 21, 1:01 p.m. ET', title: 'Made public', text: 'BleepingComputer reports the breach. Microsoft confirms it fixed the flaw and notified impacted customers, and declines to give more details.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-22',
    readTime: 6,
    dek: 'A bug that sat for almost four months in the cloud service that watches over companies\u2019 identity systems let someone read administrator email addresses and tenant details. Microsoft has fixed it and says no passwords or tokens were exposed. Here is what is confirmed, what is not, and what admins should do now.',
    seoDescription: 'What Microsoft has said about a November 2026 incident involving Entra Connect Health, who is affected, and what administrators should do.',
    tags: ['data breach', 'microsoft', 'entra id', 'entra connect health', 'identity', 'azure', 'phishing', 'incident'],
    body: [
      { type: 'p', text: 'On Friday, Nov. 20, Microsoft began telling some customers that a flaw in Microsoft Entra Connect Health had been used to read information about their organizations. The notice, which administrators shared on Reddit and BleepingComputer reported on Saturday, says the exposed data includes the email addresses of tenant administrators and technical contacts, plus a set of details describing how each tenant is set up.' },
      { type: 'p', text: 'Microsoft says no passwords, password hashes, authentication tokens or valid cryptographic keys were exposed, and that it found no unauthorized changes. That is the good news. The less good news is that a list of who runs a company\u2019s Microsoft identity setup, and how that setup is configured, is exactly what someone would want before sending a convincing phishing email.' },
      { type: 'h2', text: 'What Entra Connect Health is' },
      { type: 'p', text: 'Many organizations still run Active Directory on their own servers and sync it to Microsoft Entra ID, the cloud identity service behind Microsoft 365 and Azure sign-ins. Entra Connect Health is the cloud service that monitors that setup. It lets administrators see the health, performance and alerts of their on-premises identity infrastructure from the Microsoft Entra admin center. The flaw was in the service\u2019s API, the interface its tools use to read and write that monitoring data.' },
      { type: 'h2', text: 'What happened' },
      { type: 'p', text: 'According to Microsoft\u2019s notification, as quoted by BleepingComputer, the vulnerability was introduced on July 23, 2026, and Microsoft discovered it on Nov. 9. The flaw allowed unauthorized parties to read tenant and service-monitoring metadata, and could potentially have let them change Connect Health monitoring settings.' },
      { type: 'p', text: 'Microsoft deployed a server-side fix on Nov. 19 and reviewed its telemetry for unauthorized calls to the API. The notification says: \u201cOn 20 November 2026, we concluded our investigation and determined that unauthorized read-only access to tenant-level metadata associated with your organization had occurred. We did not identify any unauthorized configuration changes.\u201d' },
      { type: 'p', text: 'Microsoft did not give times of day for any of these steps. BleepingComputer published its report at 1:01 p.m. Eastern on Saturday, Nov. 21.' },
      { type: 'h2', text: 'What was exposed' },
      { type: 'p', text: 'Microsoft lists the following as exposed for affected tenants:' },
      { type: 'list', items: [
        'Email addresses of tenant technical contacts and administrator accounts.',
        'Tenant IDs, display names, initial domain names, country codes and regional information.',
        'Microsoft Entra license tiers and directory sync status, including whether sync was turned on and when it last ran.',
        'Whether the tenant had set up Connect Health.',
        'An expired certificate once used to register Connect Health agents with an internal Microsoft service that was shut down in late 2024. Microsoft says it was no longer in use, but was still stored and still returned by the API.',
      ] },
      { type: 'p', text: 'Microsoft says the flaw did not expose user passwords, password hashes, authentication tokens, valid cryptographic keys, details of on-premises servers or Active Directory layout, or Azure subscription information.' },
      { type: 'h2', text: 'What Microsoft has said publicly' },
      { type: 'quote', text: '\u201cWe identified and addressed a security issue affecting Microsoft Entra Connect Health that could have resulted in unauthorized access to tenant-level contact and configuration metadata. We deployed a fix on November 19, 2026, and have notified impacted customers through Azure Service Health, providing guidance and support.\u201d \u2014 Microsoft spokesperson, to BleepingComputer' },
      { type: 'p', text: 'Microsoft declined to give BleepingComputer any further details. We could not find a public Microsoft advisory or blog post about the incident. The details above come from the customer notification, as reported by BleepingComputer and Neowin, and from the spokesperson\u2019s statement.' },
      { type: 'h2', text: 'Who is affected' },
      { type: 'p', text: 'Organizations that received the notification in Azure Service Health. Microsoft has not said how many there are. In the Reddit thread, more than a dozen administrators said they had received it, and some managed service providers said they got notices for several customer tenants, in one case arriving hours apart.' },
      { type: 'p', text: 'If you are an ordinary Microsoft 365 user, your password was not part of this, according to Microsoft. The people most directly exposed are the administrators and technical contacts whose work email addresses were in the data.' },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'How many organizations or tenants were affected.',
        'Who exploited the flaw, and why.',
        'When the unauthorized access began, and how long it went on. July 23 is when the bug appeared, not necessarily when anyone started using it.',
        'How the flaw worked, and how Microsoft found it.',
        'Whether the exposed details have been used in phishing so far. Nothing reported yet says they have.',
      ] },
      { type: 'h2', text: 'What admins should do now' },
      { type: 'list', items: [
        'Check for the notice yourself. Open the Azure portal by typing the address, not by following a link in an email, and look under Service Health for the security advisory. Microsoft says some advisory details need elevated roles to view, so someone with only Reader access may not see everything.',
        'Warn your security and IT teams. Microsoft\u2019s own advice is to expect targeted phishing and social engineering aimed at the exposed admin addresses, using real tenant details to sound legitimate. Treat unexpected \u201cMicrosoft\u201d messages about your tenant, licenses or sync with extra suspicion.',
        'Use phishing-resistant multifactor authentication on privileged accounts, as Microsoft recommends. Passkeys and hardware security keys hold up far better than codes sent by text.',
        'Review your Connect Health configuration, and check Microsoft Entra audit and sign-in logs for anything unexpected.',
        'If you want to see what kind of data was involved, Microsoft has published read-only PowerShell scripts at aka.ms/ConnectHealth/scripts. They show your current values, not what was actually read during the incident.',
        'No patch is needed. Microsoft says the fix was made on its side and customers do not need to install anything.',
      ] },
      { type: 'p', text: [
        'A bug in a monitoring service is not the same as a stolen password. But identity is the front door to everything else in a Microsoft shop, and the people who hold its keys are now easier to find. The sensible response is not panic. It is to assume the next \u201curgent message from Microsoft\u201d your admins receive might be a test, and make sure their sign-ins can survive it. For the patterns those messages follow, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' },
        ' and ',
        { href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/', text: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.bleepingcomputer.com/news/security/microsoft-entra-connect-health-flaw-exploited-to-steal-tenant-data/', text: 'BleepingComputer: Microsoft Entra Connect Health flaw exploited to steal tenant data (Nov. 21, 2026)' }],
        [{ href: 'https://www.neowin.net/news/after-outage-microsoft-confirms-another-july-bug-that-led-to-entra-data-breach/', text: 'Neowin: After outage, Microsoft confirms another July bug that led to Entra data breach (Nov. 21, 2026)' }],
        [{ href: 'https://cybersecuritynews.com/microsoft-entra-connect-health-flaw/', text: 'Cybersecurity News: Hackers Exploit Microsoft Entra Connect Health Flaw to Access Admin Emails and Organization Data (Nov. 22, 2026)' }],
        [{ href: 'https://github.com/AzureAD/EntraIDGovernance/tree/main/ConnectHealth', text: 'Microsoft (GitHub): Connect Health read-only scripts, linked from aka.ms/ConnectHealth/scripts' }],
        [{ href: 'https://learn.microsoft.com/en-us/entra/identity/hybrid/connect/whatis-azure-ad-connect', text: 'Microsoft Learn: What is Microsoft Entra Connect and Connect Health' }],
        [{ href: 'https://learn.microsoft.com/en-us/azure/service-health/security-advisories-elevated-access', text: 'Microsoft Learn: Security advisories in Azure Service Health' }],
      ] },
    ],
  },
  {
    slug: '1password-github-account-breach-customer-data-november-2026',
    title: '1Password Says a Hacked Employee GitHub Account Led to Stolen Customer Account Data',
    seoTitle: '1Password GitHub Account Breach, 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'onePasswordIncident',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: '1Password backend systems',
      subtitle: 'An attacker used an employee\u2019s corporate GitHub account to push malicious code that copied customer account records',
      facts: [
        { label: 'Investigation began', value: 'November 19, 2026' },
        { label: 'Disclosed', value: 'November 25, 2026, on the 1Password blog' },
        { label: 'Also accessed', value: 'Private source code and the CI/CD system; exposed internal credentials rotated or revoked' },
        { label: 'Not affected', value: 'Vaults and their items, the keys that protect them, recovery keys, apps and browser extensions, per 1Password' },
        { label: 'Customers affected', value: 'Not disclosed (\u201ca subset\u201d)' },
        { label: 'What you need to change', value: 'Nothing, per 1Password. Watch for phishing.' },
      ],
      servicesLabel: 'Data copied, per 1Password',
      services: ['Names', 'Sign-in email addresses', 'Account and user IDs', 'Account creation and last sign-in times', 'Public keys', 'SRP protocol parameters', 'Tokens in some invitation, provisioning and recovery emails', 'Non-secret internal metadata'],
      note: 'Details come from 1Password\u2019s Nov. 25 post. 1Password has not said how many customers were affected, how the GitHub account was compromised, when the attacker first got in, or who is responsible. It says a root cause analysis will follow in the coming weeks.',
    },
    timelineLabel: 'Timeline, 2026 (Eastern time)',
    timeline: [
      { date: 'Nov. 19', title: 'Investigation begins', text: '1Password starts investigating signs that an attacker had gained access to an employee\u2019s corporate GitHub account. It has not said when that access began.' },
      { date: 'Nov. 25', title: '1Password discloses it', text: 'A post on the 1Password blog says the attacker used the account to reach source code and push malicious code to backend services, which downloaded account records for a subset of customers. The post gives no time of day.' },
      { date: 'Nov. 25, 1:49 p.m.', title: 'Press reports', text: 'TechCrunch reports the breach; 1Password does not immediately answer its questions. The Verge follows at 2:10 p.m. and BleepingComputer at 4:33 p.m.' },
      { date: 'Nov. 26, 6:02 a.m.', title: 'Questions unanswered', text: 'The Register reports that 1Password has not explained how access to a GitHub account let the attacker deploy code to its backend, and that the company did not respond to its questions.' },
      { date: 'Coming weeks', title: 'Root cause analysis', text: 'An update at the top of 1Password\u2019s post says it will publish a root cause analysis once its full investigation is complete.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-27',
    readTime: 6,
    dek: 'An attacker got into a 1Password employee\u2019s corporate GitHub account, pushed malicious code to the company\u2019s backend and walked off with names, email addresses and other account records for an undisclosed number of customers. 1Password says vaults were never reachable. Here is what is confirmed, what is not, and what to do.',
    seoDescription: '1Password said a GitHub account was breached in November 2026. What customer data was involved, what was not, and what users should do.',
    tags: ['data breach', '1password', 'password manager', 'github', 'source code', 'ci/cd', 'phishing', 'incident'],
    body: [
      { type: 'p', text: 'On Wednesday, Nov. 25, 1Password disclosed that an attacker had broken into some of its backend systems and copied account information belonging to a subset of its customers, including the names and email addresses they use to sign in. The way in, the company says, was an employee\u2019s corporate GitHub account.' },
      { type: 'p', text: 'The part most people will care about first: 1Password says the attacker never had access to customer vaults, the passwords and other items inside them, or the keys that protect them. The part that should keep people alert: a list of names and email addresses of people known to use a password manager, taken right before the company announced a breach, is a ready-made phishing list.' },
      { type: 'quote', text: '\u201cAt no time were customer vault contents accessed by, or available to, the attacker.\u201d \u2014 1Password, in its Nov. 25 disclosure' },
      { type: 'h2', text: 'What happened' },
      { type: 'p', text: 'According to 1Password, on Nov. 19 it began investigating signs that an attacker had gained access to an employee\u2019s corporate GitHub account. GitHub is where many software companies, 1Password among them, store and manage their source code. The attacker used the account to access source code and push malicious code to 1Password\u2019s backend services. That code then downloaded what the company calls \u201cadministrative data pertaining to our customers.\u201d' },
      { type: 'p', text: 'The attacker also copied source code from private repositories and got into 1Password\u2019s CI/CD system, the automated pipeline that builds and ships software. 1Password says its source code contains no customer data or user secrets, but that the CI/CD system does hold infrastructure secrets the product needs to work. It says it has rotated every credential that may have been exposed and that there is no impact to its services, availability or product security.' },
      { type: 'p', text: '1Password\u2019s post is dated Nov. 25 and gives no time of day. TechCrunch reported it at 1:49 p.m. Eastern that day.' },
      { type: 'h2', text: 'What was taken' },
      { type: 'p', text: '1Password says the attacker downloaded account records for a subset of its users. Those records include:' },
      { type: 'list', items: [
        'Names and email addresses.',
        'Account and user identifiers, plus when each account was created and last signed in.',
        'Public keys. These are public by design, and 1Password says their exposure has no impact on user security.',
        'Secure Remote Password (SRP) protocol parameters, which the company says cannot be used to access an account.',
        'Tokens contained in certain emailed links for invitations, provisioning and account recovery.',
        'Other non-secret metadata about 1Password\u2019s internal architecture, such as version and file identifiers.',
      ] },
      { type: 'p', text: 'The tokens are the item that got the most explanation. When 1Password emails someone to accept an invitation to an account, to be provisioned through its SCIM Bridge or Hosted Provisioning, or to recover an account, that email carries a token. 1Password says the token cannot open an account by itself: it only works together with a single sign-on login or a code sent to the user\u2019s registered email address. A small number of users were partway through one of those processes during the incident, and 1Password says it has notified them directly.' },
      { type: 'p', text: 'As a precaution, 1Password lengthened that emailed code from six numbers to ten letters and numbers, which it says \u201cmakes brute force guessing practically impossible.\u201d It also says it found no internal evidence of account takeovers using the exposed tokens.' },
      { type: 'h2', text: 'What was not affected' },
      { type: 'p', text: '1Password lists the following as not affected: vaults and the items in them, the keys that protect vaults, account recovery keys, and its apps and browser extensions. It also points out that it does not store customers\u2019 account passwords or Secret Keys, so neither was there to take.' },
      { type: 'h2', text: 'What 1Password says it has done' },
      { type: 'list', items: [
        'Disabled the affected GitHub account, revoked the stolen token and removed the access the attacker created.',
        'Restored clean versions of the affected service.',
        'Rotated or revoked all internal credentials that may have been exposed.',
        'Lengthened the codes in invitation and recovery emails from six digits to ten characters.',
        'Tightened internal GitHub, CI/CD and endpoint controls, and added new detections for this kind of attack.',
        'Brought in independent cybersecurity experts to check its containment and cleanup.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'How many customers were affected. 1Password says only \u201ca subset.\u201d',
        'How the employee\u2019s GitHub account was compromised. 1Password mentions revoking \u201cthe stolen token\u201d but has not explained how the attacker got it.',
        'When the attacker first got in, and how long the malicious code ran before it was found. Nov. 19 is when the investigation began, not necessarily when the intrusion did.',
        'How access to a GitHub account let the attacker deploy code to backend services, and how far the CI/CD access reached. The Register notes 1Password has not explained either, and did not respond to its questions.',
        'Whether everyone in the affected subset has been told. TechCrunch notes the company did not say whether it had notified customers whose information was taken. The only notification 1Password describes is to the small group with invitations or recoveries in progress.',
        'Who did it. TechRadar reported that, at the time it published, no one had claimed responsibility and the data had not surfaced online.',
      ] },
      { type: 'p', text: '1Password says it will publish a root cause analysis in the coming weeks, once its full investigation is complete. We will update this story when it does.' },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'A password manager is built on the promise that even a breach of the company should not expose what is in your vault, because the vault is encrypted with keys only you hold. 1Password says that design held here. But the incident shows the other risk: an attacker who gets into a company\u2019s code and build systems can make its own servers work for them. As The Register notes, LastPass\u2019s 2022 breach also started with an attacker in its development environment stealing source code, and what was taken there helped a second attack that reached encrypted customer vault backups. Nothing reported so far says that has happened at 1Password.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'list', items: [
        '1Password says you do not need to change anything in your account. Its apps and services are working normally.',
        'Expect phishing. Be suspicious of unexpected emails, texts or calls that mention 1Password, the breach, invitations or account recovery, especially ones that say you must act fast to \u201csecure\u201d your account.',
        'Never type your account password or Secret Key into a page you reached from a link. 1Password says it will never contact you to ask for them. Open the app, or type the 1Password address yourself.',
        'If you get an invitation or account recovery email you did not ask for, do not follow it or share any code it contains.',
        'If something looks suspicious, 1Password asks you to report it to support@1password.com.',
        'If you manage a 1Password business account that uses SCIM Bridge or Hosted Provisioning, check whether you received 1Password\u2019s direct notice about invitations or recoveries that were in progress.',
      ] },
      { type: 'p', text: [
        'For a refresher on spotting the kind of message this breach invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. If you are weighing password managers in general, our ',
        { href: '/article/password-managers-compared-2026/', text: 'password manager comparison' },
        ' covers how the major options handle encryption and audits. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://1password.com/blog/update-on-nov-2026-security-incident', text: '1Password: Update on a security incident involving 1Password\u2019s backend systems (Nov. 25, 2026)' }],
        [{ href: 'https://techcrunch.com/2026/11/25/1password-said-hackers-broke-into-its-internal-systems-but-customer-passwords-are-safe/', text: 'TechCrunch: 1Password said hackers broke into its internal systems, but customer passwords are safe (Nov. 25, 2026)' }],
        [{ href: 'https://www.theverge.com/tech/1042409/1password-data-breach-leak', text: 'The Verge: 1Password breach leaked customer names and emails, but not passwords (Nov. 25, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/1password-customer-data-stolen-after-employee-github-account-breach/', text: 'BleepingComputer: 1Password customer data stolen after employee GitHub account breach (Nov. 25, 2026)' }],
        [{ href: 'https://www.theregister.com/security/2026/11/26/hackers-help-themselves-to-1passwords-source-code-and-customer-data/5312317', text: 'The Register: Hackers help themselves to 1Password\u2019s source code and customer data (Nov. 26, 2026)' }],
        [{ href: 'https://www.techradar.com/pro/security/1password-admits-major-data-breach-top-password-manager-says-customer-details-leaked-but-passwords-should-be-safe', text: 'TechRadar: 1Password admits major data breach (Nov. 26, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'air-force-cloud-one-breach-november-2026',
    title: 'Hackers Reportedly Breached the Air Force\u2019s Cloud One Platform. The Pentagon Isn\u2019t Confirming It.',
    seoTitle: 'Air Force Cloud One Breach, November 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'airForceCloudOne',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'U.S. Air Force Cloud One',
      subtitle: 'Reported, unconfirmed breach of the Air Force\u2019s flagship enterprise cloud platform, first reported by Reuters',
      facts: [
        { label: 'First reported', value: 'November 27, 2026, morning ET (Reuters)' },
        { label: 'Reported by', value: 'Reuters (five people familiar, all anonymous), NBC News (a U.S. official), Federal News Network (a person familiar)' },
        { label: 'Air Force / Pentagon confirmation', value: 'None. The Air Force says it does not comment on specific networks; a Defense Department official says its systems are \u201csafe, secure\u201d' },
        { label: 'When it was found', value: 'Reportedly during upgrade or patching work. Reuters\u2019 sources say within the past month or so; Federal News Network\u2019s says earlier this year' },
        { label: 'Data affected', value: 'Unknown. Reuters could not establish whether any data was stolen' },
        { label: 'Responsible', value: 'Unknown' },
      ],
      servicesLabel: 'What Cloud One hosts, per Reuters and Federal News Network',
      services: ['Personnel data and pay', 'Logistics', 'Maintenance', 'Cloud-Based Command and Control', 'Theater Integrated Combat Munitions System'],
      note: 'Everything about the breach itself comes from anonymous sources who spoke to Reuters, NBC News and Federal News Network. The Air Force and the Pentagon have not confirmed it, and have not said what, if anything, was accessed or who was behind it.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'May 2026', title: 'New contractor', text: 'Leidos takes over the Cloud One contract from SAIC, Federal News Network reports. The platform itself launched in 2017.' },
      { date: 'Date unclear', title: 'Breach found', text: 'Two of Reuters\u2019 sources say the intrusion was found within the past month or so during upgrade work. Federal News Network\u2019s source says earlier this year, while a vulnerability was being patched.' },
      { date: 'Nov. 27, morning', title: 'Reuters reports', text: 'Reuters reports the breach, citing people familiar with the matter. The Air Force says it does not comment on the status of specific networks and systems.' },
      { date: 'Nov. 27, 10:28 a.m.', title: 'NBC follows', text: 'NBC News reports that a U.S. official confirmed the hack. At 6:43 p.m., Federal News Network says a person familiar with the incident confirmed some of Reuters\u2019 details.' },
      { date: 'Nov. 27, late', title: 'Pentagon replies', text: 'A Defense Department official tells AFP the department\u2019s systems are \u201csafe, secure,\u201d without specifically denying the breach.' },
      { date: 'Nov. 28, morning', title: 'Unconfirmed', text: 'As of Saturday morning, neither the Air Force nor the Pentagon has publicly confirmed or denied a breach.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-28',
    readTime: 6,
    dek: 'Reuters, NBC News and Federal News Network say hackers got into Cloud One, the cloud platform behind Air Force personnel, pay, logistics and some combat support systems. The Air Force and the Pentagon have not confirmed it. Here is what is reported, what is unknown, and what service members and contractors should do now.',
    seoDescription: 'What has been reported about a November 2026 breach involving the Air Force Cloud One environment, what is confirmed, and what is not.',
    tags: ['data breach', 'air force', 'cloud one', 'department of defense', 'military', 'cloud security', 'government', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'On Friday morning, Nov. 27, ',
        { href: 'https://www.cnbc.com/2026/11/27/hackers-breach-us-air-force-flagship-cloud-one-computing-platform.html', text: 'Reuters reported' },
        ' that hackers had breached Cloud One, the U.S. Air Force\u2019s flagship cloud computing platform, citing three people familiar with the matter. ',
        { href: 'https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559', text: 'NBC News' },
        ' followed at 10:28 a.m. Eastern, saying a U.S. official had confirmed the hack. That evening, ',
        { href: 'https://federalnewsnetwork.com/air-force/2026/11/hackers-breach-air-forces-cloud-one-computing-environment/', text: 'Federal News Network' },
        ' said a person familiar with the incident confirmed some of Reuters\u2019 details.',
      ] },
      { type: 'p', text: 'Neither the Air Force nor the Pentagon has confirmed it. So this is a reported breach, not an officially confirmed one. Nothing public says who did it, how long they were inside, or whether any data was taken. It is still worth understanding, because of how much of the Air Force runs on Cloud One.' },
      { type: 'h2', text: 'What was reported' },
      { type: 'p', text: 'According to Reuters, which spoke to five people in all, every one of them anonymous:' },
      { type: 'list', items: [
        'The intrusion was discovered within the past month or so during work to upgrade the system, two of the sources said, and the discovery has disrupted the platform.',
        'One source said the intruders exploited a software vulnerability to reach the control plane, the layer that manages the platform. Reuters could not identify which vulnerability.',
        'Efforts to move back-office applications onto Cloud One have been paused, and updates to applications already running on it were blocked. A fifth source said some users had their administrator rights revoked.',
        'Investigators called in U.S. Cyber Command to assess the damage, one source said. Cyber Command did not respond to Reuters.',
      ] },
      { type: 'p', text: 'Reuters says it could not establish who the hackers are, the full scope of the intrusion, or whether any data was stolen. The source who described the control plane compared it to a universal remote: in theory, that kind of access could let intruders check the operational status of military aircraft or the movement of spare parts. Reuters stresses it was unclear whether the hackers did anything of the kind.' },
      { type: 'p', text: 'Federal News Network\u2019s source tells a slightly different story about timing. That person said the Air Force and Cloud One contractors found the breach \u201cearlier this year\u201d while patching a vulnerability, and that efforts to fix it disrupted some Cloud One functions, including those that need administrative access. It is unclear how long the hack lasted, who was responsible or how they got in, the outlet reports.' },
      { type: 'h2', text: 'What Cloud One is' },
      { type: 'p', text: 'Cloud One launched in 2017 as a one-stop shop for the Air Force\u2019s IT needs. It lets mission applications run on one of four commercial clouds, Amazon Web Services, Microsoft Azure, Google Cloud Platform and Oracle Cloud Infrastructure, and is now available to users across the Defense Department, according to Federal News Network.' },
      { type: 'p', text: 'It hosts a large share of Air Force and Space Force IT, including applications for personnel actions and pay, logistics and maintenance. Reuters says it also runs the Cloud-Based Command and Control system, which pulls together air defense radar and other data feeds from across North America, and the Theater Integrated Combat Munitions System, which tracks bombs and missiles at more than 200 Air Force locations. Federal News Network cites a recent Air Force presentation saying the program \u201ccontinuously supports\u201d 750,000 warfighters.' },
      { type: 'p', text: 'The contract has also just changed hands. Leidos took over as prime contractor from SAIC in May, Federal News Network reports. Leidos referred questions to the Air Force; SAIC did not respond to either outlet.' },
      { type: 'h2', text: 'What the Air Force and Pentagon have said' },
      { type: 'p', text: 'The Air Force has neither confirmed nor denied the breach. Its statement to Reuters, NBC News and CBS News said the service \u201cdoes not comment on the security posture, vulnerabilities, or operational status of specific networks and systems,\u201d and that it continuously takes \u201cprudent measures\u201d to protect its information, systems and mission capabilities.' },
      { type: 'quote', text: '\u201cThe Department of War\u2019s systems are safe, secure, and managed 24-7 by the best experts and teams in the world.\u201d \u2014 a Defense Department official, to AFP, late Friday' },
      { type: 'p', text: [
        'That line, reported by ',
        { href: 'https://www.france24.com/en/americas/20261128-us-military-cloud-platform-reportedly-hacked-as-pentagon-insists-systems-are-secure', text: 'AFP via France 24' },
        ', is not a denial. AFP notes that when asked directly whether Cloud One had been hacked, the Pentagon did not specifically deny it. Earlier on Friday, a Defense Department official told AFP that the department \u201cdoes not comment on the status of our networks\u201d as a matter of policy and operations security. ',
        { href: 'https://www.cbsnews.com/news/u-s-air-force-cloud-platform-breached-by-hackers/', text: 'CBS News' },
        ' received the same \u201csafe, secure\u201d follow-up from the Defense Department. ',
        { href: 'https://www.military.com/us-air-force-computing-platform-breached-by-hackers-report', text: 'Military.com' },
        ' said it could not independently confirm the report and that the Air Force had not responded to it by publication.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'Whether any data was taken, and if so, whose. No source has said personnel or pay records were accessed, only that the platform hosts them.',
        'Who is responsible. None of the reports names a group or mentions a claim of responsibility.',
        'When the intruders got in and how long they were inside. The two discovery dates in circulation, \u201cwithin the past month or so\u201d and \u201cearlier this year,\u201d have not been reconciled.',
        'Which vulnerability was used.',
        [
          'Whether it is connected to the other federal incidents reported this month, including the reported breach of the FBI\u2019s ',
          { href: '/article/fbi-ncic-crime-database-breach-november-2026/', text: 'National Crime Information Center' },
          '. NBC News and ',
          { href: 'https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/', text: 'BleepingComputer' },
          ' both say it is unclear whether any of them are related.',
        ],
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'Cloud One is designed to put a lot of the Air Force in one place, which is also what makes a breach there serious. \u201cA breach here is a big deal,\u201d one of Reuters\u2019 sources said. The reported access point matters as much as the data: a control plane is how a platform is run, not just where files sit. Even with no data stolen, the reported fallout, paused migrations, blocked updates and revoked admin rights, means applications may be going without fixes at a time when Reuters notes a new batch of serious software vulnerabilities has been disclosed across the industry.' },
      { type: 'p', text: 'Cloud One\u2019s founder, former Air Force chief software officer Nicolas Chaillan, argued on LinkedIn that the service had not kept up with his plan for the platform and allowed a less-secure way to access it, Federal News Network reports. The Air Force declined to respond to his claims.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'Nothing official tells anyone to take action yet, and no one has been notified that their data was involved. That makes the practical advice mostly about not getting fooled while the story is fresh.' },
      { type: 'list', items: [
        'If you are an airman, guardian, civilian employee or contractor, watch for guidance through your official chain: your unit, your organization\u2019s IT or cybersecurity office, and official Air Force and Defense Department channels. Not news coverage, and not unsolicited messages.',
        'Expect phishing that uses this story. Be wary of emails, texts or calls that mention Cloud One, a \u201csecurity incident,\u201d your pay or personnel records, or a need to \u201cre-verify\u201d an account, especially if they push you to act fast.',
        'Don\u2019t sign in through links in those messages. Go to the system you use the way you normally would, and report suspicious messages through your organization\u2019s normal reporting process.',
        'If you work on Cloud One-hosted applications and have lost admin rights or had updates blocked, follow your program office\u2019s instructions rather than looking for workarounds.',
        'Everyone else: no action is needed right now. If the Air Force later confirms that personal data was exposed, the people affected should hear about it through official notification.',
      ] },
      { type: 'p', text: [
        'For a refresher on spotting the kind of message a breach headline invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. We will update this story if the Air Force or the Pentagon says more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cnbc.com/2026/11/27/hackers-breach-us-air-force-flagship-cloud-one-computing-platform.html', text: 'Reuters via CNBC: Hackers breach U.S. Air Force flagship Cloud One computing platform (Nov. 27, 2026)' }],
        [{ href: 'https://www.nbcnews.com/news/us-news/hackers-attack-penetrate-air-forces-computing-platform-rcna611559', text: 'NBC News: Hackers attack and penetrate Air Force\u2019s computing platform (Nov. 27, 2026)' }],
        [{ href: 'https://federalnewsnetwork.com/air-force/2026/11/hackers-breach-air-forces-cloud-one-computing-environment/', text: 'Federal News Network: Hackers breach Air Force\u2019s \u201cCloud One\u201d computing environment (Nov. 27, 2026)' }],
        [{ href: 'https://www.cbsnews.com/news/u-s-air-force-cloud-platform-breached-by-hackers/', text: 'CBS News: U.S. Air Force cloud platform breached by hackers, report says (Nov. 27, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/us-air-force-cloud-platform-reportedly-hacked-in-latest-federal-breach/', text: 'BleepingComputer: US Air Force cloud platform reportedly hacked in latest federal breach (Nov. 27, 2026)' }],
        [{ href: 'https://www.military.com/us-air-force-computing-platform-breached-by-hackers-report', text: 'Military.com: Air Force cloud platform breached by hackers, putting sensitive data at risk: report (Nov. 27, 2026)' }],
        [{ href: 'https://www.france24.com/en/americas/20261128-us-military-cloud-platform-reportedly-hacked-as-pentagon-insists-systems-are-secure', text: 'France 24 (AFP): Hackers reportedly breach US Air Force cloud platform as Pentagon insists systems are secure (Nov. 28, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'runescape-jagex-data-breach-november-2026',
    title: 'RuneScape Maker Jagex Says Hackers May Have Accessed Player Emails and Hashed Passwords. Here Is What Players Should Do.',
    seoTitle: 'RuneScape and Jagex Data Breach, 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'runescapeJagex',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'Jagex',
      subtitle: 'Unauthorized access to systems behind Jagex Account logins for RuneScape and Old School RuneScape',
      facts: [
        { label: 'Detected', value: 'November 28, 2026, Jagex says' },
        { label: 'Games', value: 'RuneScape and Old School RuneScape (both use Jagex Accounts)' },
        { label: 'Data potentially accessed', value: 'Email addresses, hashed passwords and authenticator token information' },
        { label: 'Not exposed, per Jagex', value: 'Game information, payment details or other sensitive data, according to its initial investigation' },
        { label: 'Response', value: 'Login servers taken offline, all authentication tokens reset, full investigation launched, security controls strengthened' },
        { label: 'Logins restored', value: 'November 28, 2026, about 3 p.m. Eastern, per Jagex\u2019s game status page, with heavy load into the evening' },
        { label: 'Accounts affected', value: 'Not disclosed by Jagex. The Verge reports \u201cmillions\u201d of player email addresses' },
        { label: 'How they got in', value: 'Not disclosed' },
        { label: 'Password hashing method', value: 'Not disclosed' },
        { label: 'Responsible', value: 'Not disclosed' },
      ],
      servicesLabel: 'What changed for players',
      services: ['Authenticator-app sign-in reset (codes go to email for now)', 'Email verification codes, with a longer expiry window', 'A \u201cMake Good\u201d for lost time, details promised this week'],
      note: 'Based on Jagex\u2019s notices on the RuneScape and Old School RuneScape news sites, its game status page, and reporting by BleepingComputer, The Verge and CyberInsider. Jagex says it is still investigating and will share more if it finds additional relevant information.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Nov. 28, 6 a.m.', title: 'Logins go down', text: 'Jagex\u2019s game status page lists Jagex Account logins as unavailable from 11:00 UTC, with no estimate for a fix.' },
      { date: 'Nov. 28', title: 'Breach disclosed', text: 'Jagex says it detected unauthorized access to some of its systems that day, took login servers offline as a precaution and reset all authentication tokens.' },
      { date: 'Nov. 28, 3 p.m.', title: 'Logins back', text: 'Jagex Account logins come back online. Through the evening, Jagex says heavy load means players are getting in only gradually.' },
      { date: 'Nov. 28, 8:40 p.m.', title: 'Codes delayed', text: 'Jagex says its systems are stable but verification emails are slow to arrive, and it has extended how long codes stay valid.' },
      { date: 'Nov. 29, 8 a.m.', title: 'Follow-up update', text: 'Jagex says email delivery is back to normal, except that some providers such as Yahoo, AIM and AOL are throttling its emails, and that it is exploring a \u201cMake Good\u201d for lost time.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-30',
    readTime: 5,
    dek: 'Jagex, the studio behind RuneScape and Old School RuneScape, took its login servers offline on Saturday after detecting unauthorized access. It says player email addresses, hashed passwords and authenticator token information may have been accessed, and it wants players to change their passwords. Here is what is confirmed, what is not, and what to do now.',
    seoDescription: 'Jagex said RuneScape player data was taken in a November 2026 breach. What was exposed, what was not, and what players should do.',
    tags: ['data breach', 'jagex', 'runescape', 'old school runescape', 'gaming', 'passwords', 'mfa', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'On Saturday morning, Nov. 28, RuneScape and Old School RuneScape players found they could not log in. Later that day, Jagex, the British studio that makes both games, posted a ',
        { href: 'https://secure.runescape.com/m=news/november-28-downtime', text: 'notice' },
        ' with a blunt first line: \u201cToday, we detected unauthorised access to some of our systems.\u201d',
      ] },
      { type: 'p', text: 'Both games are long-running free-to-play online role-playing games, and both use the same Jagex Account sign-in. The data Jagex says may have been reached is tied to that sign-in. Jagex says the information potentially accessed includes player email addresses, hashed passwords and authenticator token information, the data behind the codes some players use to log in.' },
      { type: 'h2', text: 'What Jagex has confirmed' },
      { type: 'p', text: [
        'In notices on the ',
        { href: 'https://secure.runescape.com/m=news/november-28-downtime', text: 'RuneScape' },
        ' and ',
        { href: 'https://secure.runescape.com/m=news/november-28th-downtime?oldschool=1', text: 'Old School RuneScape' },
        ' news sites, Jagex says:',
      ] },
      { type: 'list', items: [
        'The information potentially accessed includes email addresses, hashed passwords and authenticator token information.',
        'Its initial investigations indicate that \u201cno game information, payment details or other sensitive data has been exposed.\u201d',
        'Shortly after the access was detected, it \u201cimmediately took login servers offline as a precaution.\u201d',
        'It reset all authentication tokens. The next time players log in, their verification code goes to the email address on their Jagex Account.',
        'It has contained the issue, launched a full investigation and strengthened its security controls. Login servers are back online and game access has been restored.',
        'It is continuing to investigate and will share more if it finds additional relevant information.',
      ] },
      { type: 'p', text: 'A hashed password is not the password itself. It is a scrambled value made by a one-way function, which Jagex describes as \u201cvery hard to decode.\u201d Jagex still recommends changing it. In a follow-up, it said that although passwords were hashed, \u201cit\u2019s best to err on the side of caution and update it.\u201d' },
      { type: 'h2', text: 'What the day looked like for players' },
      { type: 'p', text: [
        'Jagex\u2019s ',
        { href: 'https://secure.runescape.com/m=news/game-status-information-centre?oldschool=1', text: 'game status page' },
        ' lists Jagex Account logins as unavailable from 11:00 UTC on Saturday, 6 a.m. Eastern. For much of the day it posted regular updates without an estimate for a fix. Logins came back online at 3 p.m. Eastern, but Jagex said heavy load meant players were getting in only gradually into the evening.',
      ] },
      { type: 'p', text: 'Then came a second problem. With every authentication token reset, sign-in codes were going out by email. At 8:40 p.m. Eastern, Jagex said its systems were stable but verification emails were slow to arrive, and that it had extended how long codes stay valid. It warned that some codes might still expire before they arrived, and said that for now it could \u201conly apologise.\u201d' },
      { type: 'p', text: 'In an update posted at 8 a.m. Eastern on Sunday, Jagex said email delivery times were back to normal, but that some inbox providers, such as Yahoo, AIM and AOL, were throttling its emails because of the volume. It also said it is exploring a \u201cMake Good\u201d for the time players lost and would share details later this week.' },
      { type: 'h2', text: 'Who is affected' },
      { type: 'list', items: [
        'RuneScape and Old School RuneScape players with Jagex Accounts. Jagex has not said how many accounts were involved. The Verge reports that the breach exposed \u201cmillions\u201d of player email addresses.',
        'Players who used an authenticator app. Because all tokens were reset, an app such as Google Authenticator will not work for now. Sign-in codes go to email until you set your preferred method up again.',
        'Anyone who reused their RuneScape password elsewhere. Jagex tells players to change their password and any reused passwords on other accounts.',
        'Everyone whose email address is on file. Jagex warns that email addresses were exposed, which makes players easy targets for phishing.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'How many accounts were affected. Jagex has not given a number.',
        'How the attackers got in, and how long they had access before Jagex noticed.',
        'How the passwords were hashed. CyberInsider notes that Jagex\u2019s notices do not say, and BleepingComputer notes that hashed passwords can sometimes be cracked, depending on the algorithm and whether they were salted.',
        'What exactly \u201cauthenticator token information\u201d covers, and whether it could be used to get past two-step sign-in. Jagex has not explained. It reset all tokens as a precaution.',
        'Who is behind it. Jagex has not said.',
        'What the \u201cMake Good\u201d will be. Jagex says details are coming later this week.',
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'Game accounts can be worth stealing. Players put years into characters, items and progress, and that makes the login screen a target. BleepingComputer notes this is not the first time RuneScape players have been targeted, pointing to an earlier phishing campaign that used fake login pages to steal credentials and send them to attackers through a Discord webhook. A fresh list of player email addresses is exactly what the next campaign like that needs.' },
      { type: 'p', text: 'Jagex did several things right that are worth noticing: it pulled logins quickly, reset every authenticator token instead of guessing which ones were safe, and told players plainly what might have been taken. The cost was a lost Saturday and a flood of email codes. That trade-off, inconvenience now to keep accounts from being taken over later, is the one most breach responses have to make.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'This is practical advice based on what Jagex has confirmed and on standard account security:' },
      { type: 'list', items: [
        'Change your Jagex Account password. Go to the official RuneScape or Old School RuneScape website yourself rather than following a link in an email or message.',
        'Change the same password anywhere else you used it. If your email account shares that password, start there, since it now receives your sign-in codes. Use a unique password for each account, ideally from a password manager.',
        'Set your two-step sign-in back up. If you used an authenticator app, log in with the emailed code, then go to your account settings on the website and set the app up again.',
        'If a code expires before it arrives, request a new one and give it time. Jagex says some providers, including Yahoo, AIM and AOL, have been slowing its emails.',
        'Watch for phishing. Expect fake \u201csecurity alert,\u201d \u201cverify your account\u201d and \u201cMake Good\u201d messages. Do not click links in them, and never share a sign-in code. As Jagex puts it, \u201cIf you have any doubt, go direct to our website and manage your account there.\u201d',
        'If you cannot log in, change your password or update your sign-in settings, use the Player Support route linked in Jagex\u2019s notice, which it says is set up for this incident.',
      ] },
      { type: 'p', text: [
        'For more on choosing a password manager, see ',
        { href: '/article/password-managers-compared-2026/', text: 'Password Managers, Compared Without the Hype' },
        '. For spotting the messages this breach invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '. We will update this story as Jagex shares more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://secure.runescape.com/m=news/november-28-downtime', text: 'Jagex: November 28 Downtime, RuneScape news (Nov. 28, 2026, with follow-up update)' }],
        [{ href: 'https://secure.runescape.com/m=news/november-28th-downtime?oldschool=1', text: 'Jagex: November 28th Downtime, Old School RuneScape news (Nov. 28, 2026, with 13:00 UTC update)' }],
        [{ href: 'https://secure.runescape.com/m=news/game-status-information-centre?oldschool=1', text: 'Jagex: Game Status Information Centre, Old School RuneScape (updates Nov. 28\u201329, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/runescape-devs-warn-players-to-change-their-passwords-after-breach/', text: 'BleepingComputer: RuneScape dev discloses breach, warns players to change passwords (Nov. 30, 2026)' }],
        [{ href: 'https://www.theverge.com/tech/1045947/runescape-breach', text: 'The Verge: RuneScape breached, dev says change your password ASAP (Nov. 29, 2026)' }],
        [{ href: 'https://cyberinsider.com/runescape-jagex-security-breach-password-reset/', text: 'CyberInsider: RuneScape players urged to change passwords after Jagex breach (Nov. 29, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'college-board-data-breach-css-profile-november-2026',
    title: 'College Board Says Hackers Got Into Its Account and Financial Aid Systems. Here Is What Families Should Do.',
    seoTitle: 'College Board CSS Profile Data Breach',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'collegeBoard',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'College Board',
      subtitle: 'Unauthorized access to the systems used to create College Board accounts and submit CSS Profile financial aid applications',
      facts: [
        { label: 'First signs', value: 'November 26, 2026 (Thanksgiving): students report password-change emails they did not request' },
        { label: 'Disclosed', value: 'November 27, 2026, in a College Board security update' },
        { label: 'Systems accessed', value: 'Account creation and CSS Profile submission systems' },
        { label: 'How they got in', value: 'A vulnerability in the signup page for professional accounts, found with AI-powered tools, College Board told BleepingComputer' },
        { label: 'Data affected', value: 'Basic account information, such as names and email addresses, for a \u201csmall subset\u201d of users. Password resets started in some cases' },
        { label: 'Vendor breach', value: 'A third-party vendor that stores submitted financial aid information was breached separately; what was accessed is under investigation' },
        { label: 'Test scores and content', value: 'No evidence of improper access, College Board says' },
        { label: 'Accounts affected', value: 'Not disclosed' },
        { label: 'Responsible', value: 'Not disclosed. No group has claimed it, per BleepingComputer' },
        { label: 'Restoration', value: 'Not disclosed' },
      ],
      servicesLabel: 'What is down or limited',
      services: ['CSS Profile (temporarily unavailable)', 'New account creation (disabled)', 'Existing accounts (reduced functionality)'],
      note: 'Based on College Board\u2019s security update and what College Board and its spokespeople told BleepingComputer, CBS News and Reuters. The investigation is ongoing and College Board says it will update its page as it learns more.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Nov. 26', title: 'Password changes', text: 'On Thanksgiving, students report College Board emails saying their password was changed from a device in North Bergen, New Jersey.' },
      { date: 'Nov. 27', title: 'Breach confirmed', text: 'College Board posts a security update confirming unauthorized activity. New account creation is turned off and CSS Profile is taken offline.' },
      { date: 'Nov. 28, 12:45 p.m.', title: 'Entry point described', text: 'BleepingComputer reports that College Board says attackers used AI-powered tools to find a flaw in its professional-account signup page, and that a financial aid vendor was breached at the same time.' },
      { date: 'Nov. 28', title: 'Tool named', text: 'A College Board spokesperson tells Reuters that preliminary findings suggest the attackers used ARTEX, an open-source AI tool. CBS News is told the affected group of users is small.' },
      { date: 'Dec. 1', title: 'First aid deadlines', text: 'Some financial aid deadlines fall as early as this date. College Board says it is working on ways to help families finish applications or get extensions.' },
      { date: 'Dec. 5', title: 'SAT test day', text: 'Before the next SAT, College Board plans password resets for affected students and for proctors and other professionals who run the test.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-11-29',
    readTime: 6,
    dek: 'College Board, which runs the SAT, AP exams and the CSS Profile financial aid form, says attackers reached the systems used to create accounts and file CSS Profile applications, saw basic account details for some users and reset some passwords. CSS Profile is offline in the middle of aid season. Here is what is confirmed, what is not, and what students, parents and counselors should do now.',
    seoDescription: 'College Board reported a breach involving its CSS Profile application. What student data was involved, and what families should do next.',
    tags: ['data breach', 'college board', 'css profile', 'sat', 'financial aid', 'students', 'education', 'ai', 'passwords', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'On Thanksgiving, some students got an email from College Board saying their account password had been changed. They had not changed it. A day later, on Friday, Nov. 27, College Board posted a ',
        { href: 'https://newsroom.collegeboard.org/securityupdate', text: 'security update' },
        ' confirming \u201cunauthorized activity affecting certain user accounts and College Board products.\u201d',
      ] },
      { type: 'p', text: 'College Board is the nonprofit behind the SAT and Advanced Placement exams. It also runs the CSS Profile, the form many colleges and scholarship programs use to award their own financial aid, and the Institutional Documentation Service (IDOC), where families upload tax returns and other documents. The breach hit during the busiest stretch of the college application season, and CSS Profile has been offline since.' },
      { type: 'h2', text: 'What College Board has confirmed' },
      { type: 'p', text: 'In its update, College Board says:' },
      { type: 'list', items: [
        'Its preliminary assessment is that the activity \u201cinvolved sophisticated AI tools that have recently been leveraged to gain access to the systems of other major institutions worldwide.\u201d',
        'The attackers got into \u201cthe systems students and professionals use to create new College Board accounts and to submit CSS Profile applications for financial aid.\u201d',
        'That access let them see basic account information for a subset of users and \u201cinitiate password resets in some cases.\u201d',
        'To date, it has \u201cno evidence of improper access to our repository of test scores and content.\u201d',
        'Existing accounts still work, \u201csecurely with reduced functionality.\u201d New accounts cannot be created, and CSS Profile is temporarily unavailable until the services \u201ccan be safely restored.\u201d',
      ] },
      { type: 'p', text: [
        'College Board added more detail in conversations with reporters. It told ',
        { href: 'https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/', text: 'BleepingComputer' },
        ' that the attackers used AI-powered tools to find a vulnerability in the signup page for professional accounts, the kind used by staff such as test proctors rather than students, and exploited it to get in. The information exposed was what people enter when they register, such as names and email addresses, and the breach affects \u201conly a small portion\u201d of its users. College Board is working with outside cybersecurity experts and says no attacker has contacted it.',
      ] },
      { type: 'p', text: [
        'There is a second incident. College Board told BleepingComputer that a third-party vendor that stores submitted financial aid information suffered a separate breach at the same time, which it believes is linked. It has not named the vendor or said what was taken; that is still under investigation. College Board spokesperson Massie Ritsch told ',
        { href: 'https://www.straitstimes.com/world/united-states/cyberattack-on-sat-administrator-college-board-exposed-user-data-organisation-says', text: 'Reuters' },
        ' that investigators were still assessing the impact on CSS Profile users, and that preliminary findings suggest the attackers used ARTEX, an open-source AI tool. Reuters reports that the FBI warned last week that the tool had been used in attacks on companies and government agencies since August.',
      ] },
      { type: 'h2', text: 'What students saw' },
      { type: 'p', text: 'A parent told BleepingComputer that their son received an email on Thanksgiving saying his password had been changed from a device in North Bergen, New Jersey. He was able to get back in and reset it. Other students posted similar notices on Reddit pointing to the same location, and some said their old password no longer worked and the manual reset did not get them back in.' },
      { type: 'p', text: 'The timing made it worse. The parent noted that College Board\u2019s customer support was closed for the holiday. Their son had already submitted his CSS Profile and uploaded the family\u2019s tax returns through IDOC. \u201cWe have no way of knowing how long an unauthorized individual had access to his account or whether any of this information was accessed or downloaded,\u201d the parent told BleepingComputer.' },
      { type: 'h2', text: 'Who is affected' },
      { type: 'list', items: [
        'Students and families filing CSS Profile. The form is offline, and College Board has not said when it will return. Some aid deadlines fall as early as Dec. 1. College Board told BleepingComputer it is aware of the difficulties and is working on solutions to help families complete applications or extend deadlines.',
        'Anyone who needs a new College Board account. Account creation is turned off for now.',
        'People whose accounts were touched. College Board says it will soon force password resets for affected students, and more resets may follow as the investigation continues.',
        'Proctors and other professionals running the Dec. 5 SAT. They will also get password resets, and College Board plans to brief test administrators about the incident.',
      ] },
      { type: 'p', text: [
        'The reach is wide even if the affected group is small. According to ',
        { href: 'https://www.cbsnews.com/news/college-board-cyberattack-financial-aid-accounts/', text: 'CBS News' },
        ', College Board reaches more than 7 million students worldwide each year. In Michigan, the SAT is one of the three parts of the ',
        { href: 'https://www.michigan.gov/mde/services/student-assessment/michigan-merit-examination-mme', text: 'Michigan Merit Examination' },
        ', the state test given each spring to 11th graders and eligible 12th graders, according to the Michigan Department of Education. College Board says it has no evidence that test scores were improperly accessed.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'How many accounts were affected. College Board says a \u201csmall portion\u201d of its users, without a number.',
        'What, if anything, was taken from the financial aid vendor. CSS Profile and IDOC collect information such as Social Security numbers, household income, assets and tax documents, BleepingComputer notes, but nothing confirmed says that data was accessed.',
        'Which vendor was breached, and when the attackers first got in.',
        'Whether attackers who reset passwords went on to view anything inside those accounts beyond basic details.',
        'Who is behind it. No group has claimed responsibility, according to BleepingComputer.',
        'When new accounts and CSS Profile will be back, and how deadline extensions will work.',
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: [
        'This is a breach of a gateway, not a back office. College Board sits between millions of teenagers, their parents\u2019 finances and the colleges deciding what aid to offer, and it went down weeks before deadlines. It also fits a pattern. CBS News and Reuters both place it in a wave of recent attacks on large institutions, including the reported breach of the ',
        { href: '/article/air-force-cloud-one-breach-november-2026/', text: 'Air Force\u2019s Cloud One platform' },
        '. College Board\u2019s own explanation, that AI tools were used to find a hole in a public signup page, is a reminder that the forms anyone can reach are now being probed faster than ever.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'College Board says it is contacting users with any steps they need to take. Until then, this is practical advice based on what it has confirmed and on standard account security:' },
      { type: 'list', items: [
        'Expect a password reset email, and verify it. College Board says affected users should be prepared for reset notices. Do not click links in any reset or \u201csecurity alert\u201d message. Go to the College Board website yourself, sign in there, and change your password.',
        'Watch for look-alikes. A breach that exposed names and emails is exactly what phishers use. Be wary of messages about the breach, CSS Profile, refunds, score problems or \u201cverifying\u201d your account, especially ones that rush you, ask for a code or ask for financial details.',
        'If you got a password-change notice you did not request, reset your password right away, and change it anywhere else you used the same one. Use a unique password, ideally from a password manager.',
        'If you cannot get back in, contact College Board through the contact information on its official website, not through a link or phone number in an email.',
        'Check your CSS Profile and IDOC status once the service is back. Confirm your submission, documents and the colleges you sent them to are what you expect.',
        'Contact each college\u2019s financial aid office about deadlines. Deadlines are set by the schools, and some are as early as Dec. 1. Tell them CSS Profile is down and ask how they are handling it, and keep a record of when you tried to file.',
        'Proctors and other staff running the Dec. 5 SAT: expect your own password resets. Counselors: pass on only guidance that comes from College Board directly, and point families to its official update page.',
        'As a precaution, families who already uploaded tax documents or entered Social Security numbers can watch for official notices about the vendor breach and consider a free credit freeze. Nothing confirmed says that data was exposed, but a freeze is a low-cost step.',
      ] },
      { type: 'p', text: [
        'For a refresher on spotting the kind of message this story invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '. We will update this story as College Board says more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://newsroom.collegeboard.org/securityupdate', text: 'College Board: Security Incident Updates (Nov. 27, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/college-board-confirms-data-breach-after-unauthorized-password-changes/', text: 'BleepingComputer: College Board confirms data breach after unauthorized password changes (Nov. 28, 2026)' }],
        [{ href: 'https://www.cbsnews.com/news/college-board-cyberattack-financial-aid-accounts/', text: 'CBS News: College Board financial aid profiles, student registration hit by cyberattack during college application season (Nov. 28, 2026)' }],
        [{ href: 'https://www.straitstimes.com/world/united-states/cyberattack-on-sat-administrator-college-board-exposed-user-data-organisation-says', text: 'Reuters via The Straits Times: Cyberattack on SAT administrator College Board exposed user data, organisation says (Nov. 29, 2026)' }],
        [{ href: 'https://www.michigan.gov/mde/services/student-assessment/michigan-merit-examination-mme', text: 'Michigan Department of Education: Michigan Merit Examination (MME)' }],
      ] },
    ],
  },
  {
    slug: 'canada-government-ai-enabled-cyber-intrusion-nexcol-december-2026',
    title: 'Canada Says Hackers Using AI-Enabled Tools Got Into Federal Networks. Some Government Web Pages May Go Offline.',
    seoTitle: 'Canada Government Cyber Intrusion, 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'canadaAiIntrusion',
    caption: 'Illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'Government of Canada',
      subtitle: 'Unauthorized activity in federal networks that appears to involve AI-enabled tools, including a breach of the New Export Controls Online (NEXCOL) system',
      facts: [
        { label: 'Detected', value: 'Over \u201cthe past several weeks,\u201d according to the Office of the Chief Information Officer' },
        { label: 'Announced', value: 'November 30, 2026, in statements from the Treasury Board of Canada Secretariat and Global Affairs Canada' },
        { label: 'First system named', value: 'New Export Controls Online (NEXCOL), the web-based system Global Affairs Canada uses for export permits and certificates' },
        { label: 'NEXCOL breach found', value: 'November 25, 2026' },
        { label: 'NEXCOL restored', value: 'November 28, 2026, after the system was temporarily offline for protective measures and testing' },
        { label: 'Suspected method', value: 'Malicious cyber threat actors that appear to be using AI-enabled tools, per the government' },
        { label: 'Data affected', value: 'Not disclosed. Global Affairs Canada is contacting impacted NEXCOL users' },
        { label: 'Other systems affected', value: 'Not disclosed' },
        { label: 'Responsible', value: 'Not identified' },
      ],
      servicesLabel: 'What is offline or at risk',
      services: ['NEXCOL (restored Nov. 28)', 'Some public-facing web pages and services (may be taken offline temporarily while patches are applied)'],
      note: 'Based on statements from the Treasury Board of Canada Secretariat\u2019s Office of the Chief Information Officer and Foreign Affairs Minister Anita Anand, and reporting by Reuters, the Associated Press, the BBC and the Guardian. The investigation is ongoing.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Past several weeks', title: 'Activity detected', text: 'The government detects unauthorized activity in its networks that appears to come from threat actors using AI-enabled tools. It has not given a start date.' },
      { date: 'Nov. 25', title: 'NEXCOL breach found', text: 'Global Affairs Canada becomes aware of a cyber security breach involving New Export Controls Online, its web-based export permit system.' },
      { date: 'Nov. 28', title: 'NEXCOL restored', text: 'After the system was taken offline for protective measures and testing, Global Affairs Canada says all NEXCOL services are safely restored.' },
      { date: 'Nov. 30', title: 'Government goes public', text: 'The Office of the Chief Information Officer warns that some public-facing pages and services may go offline as a precaution. Anand says she has directed officials to contact impacted users.' },
      { date: 'Nov. 30, 8:36 p.m.', title: 'Reuters reports', text: 'Reuters reports the disclosure. The Guardian follows at 10:19 p.m., and the AP and BBC also report it.' },
      { date: 'Ongoing', title: 'Investigation continues', text: 'The government says the responsible department will notify individuals and organizations as quickly as possible if their information was affected.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-01',
    readTime: 6,
    dek: 'The Government of Canada says it found unauthorized activity in its networks over the past several weeks that appears to be the work of hackers using AI-enabled tools. The first system named is the export permit platform NEXCOL, which was breached, taken offline and restored. More pages may go dark as patches roll out. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'What is known about a reported AI-enabled cyber intrusion affecting the Canadian government in December 2026, and what officials have confirmed.',
    tags: ['canada', 'government', 'nexcol', 'global affairs canada', 'export controls', 'ai', 'cyber attack', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'On Monday, Nov. 30, the Government of Canada said that \u201cover the course of the past several weeks\u201d it has detected unauthorized activity within its networks that \u201cappears to be the result of malicious cyber threat actors using AI-enabled tools.\u201d The ',
        { href: 'https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html', text: 'statement' },
        ', from the Office of the Chief Information Officer at the Treasury Board of Canada Secretariat, also warned that the government \u201cmay temporarily take some public facing web pages and services offline as a precaution while security patches are applied.\u201d',
      ] },
      { type: 'p', text: [
        'The same day, Foreign Affairs Minister Anita Anand named the first system known to be hit. In a ',
        { href: 'https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html', text: 'statement' },
        ', she said Global Affairs Canada became aware on Nov. 25 of a cyber security breach involving New Export Controls Online, or NEXCOL, a web-based system that, as the ',
        { href: 'https://www.bbc.com/news/articles/cqpv9dyxm4e3o', text: 'BBC' },
        ' describes it, manages export permits and certificates.',
      ] },
      { type: 'h2', text: 'What the government has confirmed' },
      { type: 'p', text: 'From the Office of the Chief Information Officer:' },
      { type: 'list', items: [
        'Unauthorized activity has been detected within Government of Canada networks over the past several weeks, and it appears to be the work of threat actors using AI-enabled tools.',
        '\u201cSimilar incidents have been detected by other organizations within Canada and around the world.\u201d',
        'Some public-facing web pages and services may be taken offline temporarily, as a precaution, while security patches are applied.',
        'The investigation is ongoing. \u201cWhere the government determines that individuals\u2019 or organizations\u2019 information has been affected, the responsible department will notify them as quickly as possible.\u201d',
      ] },
      { type: 'p', text: 'From Minister Anand, on NEXCOL:' },
      { type: 'list', items: [
        'Global Affairs Canada became aware of the breach on Nov. 25. It was uncovered after unauthorized activity was detected within Government of Canada networks.',
        'Officials took steps to contain and mitigate the incident and are working with the Canadian Centre for Cyber Security, other federal partners, and privacy and security specialists.',
        'NEXCOL was temporarily offline while protective measures were put in place and testing was completed. \u201cAll services were safely restored on November 28.\u201d',
        'On Nov. 30, she directed officials to contact the impacted users while the investigation continues. \u201cI am taking this cyber breach extremely seriously, recognizing the concern it causes for those affected,\u201d she said, a line she also posted on X, according to the BBC.',
      ] },
      { type: 'h2', text: 'Why AI is part of the story' },
      { type: 'p', text: [
        'The government has not explained how AI was used here. What it did say comes from the Canadian Centre for Cyber Security, which reports that more threat actors are using automated and AI-enabled tools that \u201ccan link, automate and repeat multiple stages of an attack across many targets.\u201d In the government\u2019s words: \u201cWhile many of the underlying techniques and vulnerabilities are well known, AI helps threat actors find and use them more quickly, giving organizations less time to respond.\u201d',
      ] },
      { type: 'p', text: [
        'In a separate ',
        { href: 'https://www.cyber.gc.ca/en/news-events/cyber-threat-actors-increasingly-use-automated-ai-enabled-tools-cyber-attacks', text: 'advisory' },
        ', the Cyber Centre says it is tracking a growing number of these tools, including ARTEX, CyberStrikeAI and PentAGI, and that organizations running internet-facing applications should assume vulnerable systems could be found and exploited \u201cwithin hours rather than days.\u201d That advisory does not say which tool, if any, was used against the federal networks, and neither does the government.',
      ] },
      { type: 'p', text: [
        { href: 'https://www.reuters.com/5f374b32b07b/world/canada-detects-unauthorized-network-activity-linked-ai-enabled-actors-2026-12-01/', text: 'Reuters' },
        ' and the ',
        { href: 'https://www.theguardian.com/world/2026/dec/01/canada-public-websites-warning-after-detecting-ai-cyber-attack', text: 'Guardian' },
        ' place the disclosure in a recent surge of AI-driven hacking. The BBC notes that UK Prime Minister Andy Burnham said a separate attack that forced Department for Work and Pensions services offline last week was likely carried out with AI tools. Canada\u2019s statement did not link its activity to any earlier attack, the Guardian reports. Closer to home, College Board told reporters that attackers used AI-powered tools to find the flaw behind ',
        { href: '/article/college-board-data-breach-css-profile-november-2026/', text: 'its breach last week' },
        '.',
      ] },
      { type: 'h2', text: 'Who is affected' },
      { type: 'list', items: [
        'NEXCOL users. Anyone who applies for Canadian export permits or certificates through the system. Global Affairs Canada is contacting the users it has identified as impacted.',
        'Anyone who uses federal government websites. Some public-facing pages and services may be unavailable for a while. The government has not said which ones or for how long.',
        'People and organizations whose information may have been touched elsewhere in federal networks. The government says the responsible department will notify them if it finds their information was affected.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'Who is behind it. The government has not identified the attackers, according to the AP and the Guardian.',
        'Whether any information was accessed or stolen, from NEXCOL or anywhere else, and what kind.',
        'How many people or organizations were affected.',
        'Which other departments or systems saw unauthorized activity, and when it started.',
        'How AI-enabled tools were used, and how the government reached that assessment.',
        'Which web pages and services will be taken offline, and for how long.',
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'This is a national government saying, in plain language, that it is patching under pressure and may pull its own public pages to do it. It is also a warning about speed. The government\u2019s own explanation is that AI does not create new holes so much as find known ones faster, which shrinks the window between a flaw being exploitable and being fixed. Export controls are not a niche system either: they sit at the point where trade, security and foreign policy meet, and the businesses that use NEXCOL now have to wait for word on what, if anything, was exposed.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'This is practical advice based on what the government has confirmed and on standard security practice:' },
      { type: 'list', items: [
        'If you or your company use NEXCOL, watch for contact from Global Affairs Canada, and verify it. Do not click links or call numbers in an unexpected message about the breach. Go to Global Affairs Canada\u2019s official site yourself, or use contact details you already have on file.',
        'Expect phishing that uses this news. Scammers follow headlines. Be wary of emails, texts or calls claiming to be from the Government of Canada about a \u201cbreach notification,\u201d a refund, a permit problem or \u201cverifying\u201d your account, especially ones that rush you or ask for passwords, codes, payment or ID. Official federal sites end in canada.ca or gc.ca.',
        'If a Canada.ca page you need is down, it may be offline on purpose. Check back later or use another official channel. Do not go looking for copies of government forms on third-party sites.',
        'Change any password you reused. If you used the same password on a Canadian government account as anywhere else, change it on both and turn on multi-factor authentication where it is offered.',
        'Michigan and other U.S. readers: if you cross the border, run a business with Canadian partners or file anything with a Canadian federal service, the same rules apply. Go to the official site directly, treat unexpected \u201cCanadian government\u201d messages with suspicion, and report scams to the FTC at reportfraud.ftc.gov or to the FBI at ic3.gov. In Canada, the Canadian Anti-Fraud Centre takes reports.',
        'Organizations running internet-facing systems: the Cyber Centre\u2019s advisory recommends phishing-resistant multi-factor authentication, immediate patching of internet-facing systems, keeping security logs and watching for unusual sign-ins and new credentials. Canadian organizations can report incidents to the Cyber Centre at contact@cyber.gc.ca.',
      ] },
      { type: 'p', text: [
        'For a refresher on spotting the kind of message this story invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. We will update this story as the government says more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.canada.ca/en/treasury-board-secretariat/news/2026/11/statement-from-the-office-of-the-chief-information-officer-of-the-government-of-canada-on-cyber-threat-activity.html', text: 'Treasury Board of Canada Secretariat: Statement from the Office of the Chief Information Officer of the Government of Canada on cyber threat activity (Nov. 30, 2026)' }],
        [{ href: 'https://www.canada.ca/en/global-affairs/news/2026/11/statement-by-minister-of-foreign-affairs-on-cyber-security-breach.html', text: 'Global Affairs Canada: Statement by Minister of Foreign Affairs on cyber security breach (Nov. 30, 2026)' }],
        [{ href: 'https://www.cyber.gc.ca/en/news-events/cyber-threat-actors-increasingly-use-automated-ai-enabled-tools-cyber-attacks', text: 'Canadian Centre for Cyber Security: Cyber threat actors increasingly use automated and AI-enabled tools in cyber attacks' }],
        [{ href: 'https://www.reuters.com/5f374b32b07b/world/canada-detects-unauthorized-network-activity-linked-ai-enabled-actors-2026-12-01/', text: 'Reuters: Canada detects AI-enabled cyber intrusion, may take public websites offline (Nov. 30, 2026)' }],
        [{ href: 'https://apnews.com/article/canada-ai-cyberattack-6414f4539cba0da4da2fa724f6e36a37', text: 'AP: Canadian government detects suspected AI-assisted cyberattack, warns some services may go offline (Nov. 30, 2026)' }],
        [{ href: 'https://www.bbc.com/news/articles/cqpv9dyxm4e3o', text: 'BBC: Canada warns some public websites may go offline after AI cyber threats (Dec. 1, 2026)' }],
        [{ href: 'https://www.theguardian.com/world/2026/dec/01/canada-public-websites-warning-after-detecting-ai-cyber-attack', text: 'The Guardian: Canada warns some public websites may go offline after detecting AI enabled cyber attack (Nov. 30, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'lifestance-health-data-leak-ransomware-claim-december-2026',
    title: 'LifeStance Confirms a Breach After a Ransomware Gang Says It Leaked Records on 2 Million Patients and Emailed Them the Link. Here Is What Patients Should Do.',
    seoTitle: 'LifeStance Health Data Leak, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'lifestanceHealth',
    caption: 'Photo illustration / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Confirmed',
      title: 'LifeStance Health',
      subtitle: 'LifeStance has confirmed a breach through an external vendor. A ransomware gang called Redwire claims it stole and published records on about 2.1 million patients',
      facts: [
        { label: 'Claimed by', value: 'Redwire, a ransomware gang that Cybernews researchers say appears to have just launched' },
        { label: 'Leak date, per the gang', value: 'December 1, 2026, on its dark web leak site' },
        { label: 'Size, per the gang', value: '2.5 GB' },
        { label: 'Patient records, per the gang', value: '2,099,704, with names, contact details, insurance carriers and appointment dates' },
        { label: 'Other data, per the gang', value: '357,383 survey responses, 279,526 patient reviews with reviewer identities and full comments, 8,729 support tickets and 245,291 business location records' },
        { label: 'Checked by one patient', value: 'Email address, phone number, provider name, insurance provider and last appointment date were accurate, the patient told Troy Hunt' },
        { label: 'How victims found out', value: 'The gang emailed patients a link to the data. One patient said LifeStance had never contacted them about a breach' },
        { label: 'LifeStance\u2019s response', value: 'Confirmed a breach. A spokesperson told TechCrunch on Dec. 2 that the access came through a third-party marketing vendor. LifeStance\u2019s patient notice, last updated Dec. 3 at 9:24 p.m. Eastern, says an external patient engagement vendor was breached, that names, phone numbers, email addresses and other limited data were affected, and that LifeStance\u2019s own systems were not compromised' },
        { label: 'Social Security numbers, diagnoses or therapy notes', value: 'LifeStance says it has no indication that Social Security numbers, insurance policy numbers, financial information, or electronic health records \u2014 including clinical notes, treatment plans, diagnoses, medications and billing information \u2014 were accessed. The investigation is ongoing' },
        { label: 'How they got in', value: 'LifeStance says the data was accessed through, and confined to, an external patient engagement vendor that does not have access to its electronic health record system. TechCrunch, citing a spokesperson on Dec. 2, called the vendor a third-party marketing vendor' },
      ],
      servicesLabel: 'Where it stands',
      services: ['Breach confirmed by LifeStance', 'Access through an external vendor, per the company', '2.1 million records claimed by the gang, not confirmed by LifeStance', 'Not yet in Have I Been Pwned'],
      note: 'Based on LifeStance\u2019s Dec. 3 patient notice, its statement to TechCrunch on Dec. 2, the gang\u2019s leak-site listing and email to patients as shared publicly by Have I Been Pwned founder Troy Hunt, one patient\u2019s account to Hunt, and reporting by Cybernews and TechCrunch. Everything the gang says, including the 2.1 million figure, is a claim until LifeStance or a regulator confirms that part.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Before Dec. 1', title: 'Gang says it asked for money', text: 'In its email to patients, Redwire says it contacted LifeStance privately and the company would not pay. LifeStance has not commented on that claim.' },
      { date: 'Dec. 1', title: 'Leak posted', text: 'Redwire\u2019s leak site lists LifeStance Health with a leak date of Dec. 1, 2026, and a download link to the data.' },
      { date: 'By early Dec. 2', title: 'Patients get emails', text: 'Patients receive an email from Redwire titled \u201cLifestance leaked your data,\u201d with a dark web link to the files. Some forward it to Troy Hunt.' },
      { date: 'Dec. 2, 2:32 a.m.', title: 'Troy Hunt raises the alarm', text: 'Hunt posts that he has started getting emails about a LifeStance data breach and that \u201cmillions of records\u201d appear to have been published after what reads like a failed ransom attempt.' },
      { date: 'Dec. 2, 3:17 a.m.', title: 'A patient confirms', text: 'Hunt shares a patient\u2019s reply confirming they used LifeStance, that their details in the data are accurate and that the company never told them about a breach.' },
      { date: 'Dec. 2', title: 'Cybernews reports', text: 'Cybernews publishes the gang\u2019s claims and says it has reached out to LifeStance for comment.' },
      { date: 'Dec. 2', title: 'LifeStance confirms a breach', text: 'A LifeStance spokesperson tells TechCrunch the company had a data breach involving a third-party marketing vendor, and that it has no indication patients\u2019 electronic health records have been accessed.' },
      { date: 'Dec. 3, 9:24 p.m.', title: 'LifeStance posts a patient notice', text: 'LifeStance\u2019s notice, last updated at 9:24 p.m. Eastern, says an external patient engagement vendor was breached. It says names, phone numbers, email addresses and other limited data were affected, that its own systems were not compromised, and that it has no indication Social Security numbers, insurance policy numbers, financial information or electronic health records were involved. The investigation is ongoing.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-02',
    readTime: 6,
    dek: 'A ransomware gang called Redwire says it has published 2.5 GB of data taken from LifeStance Health, one of the largest outpatient mental health providers in the U.S., including records on about 2.1 million patients, and then emailed patients a link to their own data. LifeStance has confirmed a breach through an external vendor. It says names, phone numbers, email addresses and other limited data were affected, and that it has no indication Social Security numbers, insurance policy numbers, financial information or electronic health records were accessed. The 2.1 million figure remains the gang\u2019s claim. Here is what is confirmed, what is only claimed, and what patients should do.',
    seoDescription: 'LifeStance Health said patient data was involved in a December 2026 incident, and a ransomware group later claimed it. What is confirmed and what to do.',
    tags: ['data breach', 'lifestance health', 'mental health', 'healthcare', 'ransomware', 'redwire', 'extortion', 'phishing', 'hipaa', 'michigan', 'incident'],
    body: [
      { type: 'p', text: [
        'People who have seen a therapist or psychiatrist through LifeStance Health started getting an unusual email this week. It came from a ransomware gang calling itself Redwire, under the subject line \u201cLifestance leaked your data.\u201d It said their patient data had been stolen, that the company had refused to pay, and that the data of \u201c2.1 million patients, your record among them, is published on the dark web.\u201d Then it gave them a link.',
      ] },
      { type: 'p', text: [
        'Several of those people forwarded the email to Troy Hunt, the security researcher who runs the breach notification site Have I Been Pwned. Early on Wednesday, Dec. 2, Hunt ',
        { href: 'https://x.com/troyhunt/status/2128029635296559554', text: 'posted' },
        ' that he had \u201cjust started getting emails from people about a LifeStance Health data breach,\u201d and that \u201cmillions of records have just been published after what reads like a failed ransom attempt.\u201d ',
        { href: 'https://cybernews.com/security/lifestance-data-leak-claims/', text: 'Cybernews' },
        ' reported the claims later that day.',
      ] },
      { type: 'p', text: 'LifeStance, a Nasdaq-listed company that reported employing 8,863 licensed mental health clinicians as of Sept. 30, has now confirmed a breach. Here is how the company\u2019s account, the gang\u2019s claims, the checks and the gaps line up.' },
      { type: 'h2', text: 'What the gang claims' },
      { type: 'p', text: [
        'Redwire\u2019s leak site, in a screenshot Hunt ',
        { href: 'https://x.com/troyhunt/status/2128033400934277582', text: 'shared' },
        ', lists LifeStance Health with a leak date of Dec. 1, 2026, and says it is publishing:',
      ] },
      { type: 'list', items: [
        '2,099,704 patient records \u201cwith PII, insurance carriers, and appointment dates.\u201d PII means personally identifiable information. In its email to patients, the gang describes these as records with names, contact details and insurance carriers.',
        '357,383 survey responses, with completion status, survey types and links to review requests.',
        '279,526 patient reviews \u201cwith reviewer identities, ratings, and full comments.\u201d',
        '8,729 support tickets with statuses, ratings and message histories.',
        '245,291 business location records.',
      ] },
      { type: 'p', text: 'The gang says the set is 2.5 GB in total. Its email says it contacted LifeStance privately first, and that the company decided patients\u2019 \u201csensitive details are not worth some money.\u201d None of this has been independently verified, and ransomware gangs have every reason to exaggerate.' },
      { type: 'h2', text: 'What has been checked' },
      { type: 'list', items: [
        'The emails appear to be going out at scale. Hunt says the download link \u201chas been emailed to a very large number of people based on the size of the contact list and the messages I\u2019ve already received.\u201d His verdict: \u201cThis is as bad as it looks.\u201d',
        'At least one patient\u2019s data matches. In a reply Hunt shared, a person who received the email said they had used LifeStance and that their email address, phone number, provider name and insurance provider in the data were accurate, and that the appointment date matched their last appointment.',
        'That patient had not heard from LifeStance. Asked whether the company had ever contacted them about a breach, they said it had not.',
        'The gang is new. Cybernews senior security researcher Aras Nazarovas told the outlet that Redwire \u201cis a brand-new organization that seems to have just launched,\u201d and that the leak had not yet been indexed by ransomware trackers or dark web search engines.',
      ] },
      { type: 'h2', text: 'What LifeStance has said' },
      { type: 'p', text: [
        'LifeStance has confirmed a breach. On Dec. 2, a spokesperson told ',
        { href: 'https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/', text: 'TechCrunch' },
        ' that \u201ca third party gained unauthorized access to certain LifeStance data via a third-party site,\u201d that the access came through a third-party marketing vendor, and that \u201cat this time, we have no indication that patients\u2019 electronic health records have been accessed.\u201d',
      ] },
      { type: 'p', text: [
        'The company then posted a ',
        { href: 'https://lifestance.com/patient-update/', text: 'patient notice' },
        ', last updated Dec. 3 at 9:24 p.m. Eastern, that gives a fuller account. It says \u201cone of our external vendors experienced a cybersecurity incident that resulted in unauthorized access to certain LifeStance data stored on the vendor\u2019s systems,\u201d and that the data \u201cwas accessed through, and confined to, an external patient engagement vendor, which does not have access to LifeStance\u2019s electronic health record system.\u201d (TechCrunch, citing the spokesperson, called the vendor a marketing vendor; LifeStance\u2019s notice calls it a patient engagement vendor.) LifeStance says the incident does not affect its operations or its ability to serve patients, and that a review of its internal systems found no unauthorized access to, or extraction of, data from those systems.',
      ] },
      { type: 'p', text: 'On what was taken, LifeStance says it believes the impacted data includes patient names, phone numbers, email addresses, and other limited data elements that are still being assessed. It also says that so far it has no indication Social Security numbers, insurance policy numbers, financial information, or its electronic health records system \u2014 which stores clinical notes, treatment plans, diagnoses, medications and billing information \u2014 were involved. The investigation is ongoing, and the company says it will update the notice as appropriate.' },
      { type: 'p', text: 'LifeStance also says some patients have been contacted directly by the unauthorized actor with messages that include links claiming to lead to their data. The company says it will never contact patients through an unsolicited call, text or email to ask for sensitive information, and that patients who get a suspicious message should not click the links or download anything.' },
      { type: 'p', text: [
        'Hunt has raised the obvious question. Ransomware crews usually try private negotiation first and publish only when that fails, because dumping the data \u201cguarantees no payment,\u201d he ',
        { href: 'https://x.com/troyhunt/status/2128062575023976461', text: 'wrote' },
        '. \u201cSo, how long have they known patient data was compromised for?\u201d Under HIPAA, health care providers must notify affected patients of a breach of their health information without unreasonable delay and no later than 60 days after discovering it.',
      ] },
      { type: 'h2', text: 'Who is affected' },
      { type: 'p', text: [
        'If the gang\u2019s numbers are right, about 2.1 million patients. LifeStance runs roughly 550 treatment centers across 35 states, according to Cybernews, and also offers telehealth. That includes Michigan. LifeStance\u2019s ',
        { href: 'https://lifestance.com/location/state/michigan/', text: 'own location directory' },
        ' lists 18 clinics in the state, including in Fenton, Brighton, Highland, Clarkston, Ann Arbor, Lansing, East Lansing, Grand Rapids, Portage, Dearborn, Southfield and Novi. Whether Michigan patients are in the leaked data is not known, but if you have been a LifeStance patient anywhere, treat yourself as possibly affected until the company says otherwise.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'When LifeStance or the vendor first learned of the intrusion, and how the attackers got into the vendor\u2019s systems.',
        'What else is in the \u201cother limited data elements that are still being assessed,\u201d in LifeStance\u2019s words, and whether insurance carriers and appointment dates \u2014 which the gang listed \u2014 are part of the confirmed set.',
        'Whether the 2.1 million figure is accurate, and how many of those people are current patients. LifeStance has not confirmed a count.',
        'Whether the data has spread beyond the gang\u2019s own site.',
        'When or whether the data will be added to Have I Been Pwned. As of this writing it is not listed.',
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'Even without notes or diagnoses, this is unusually sensitive data. Being on a list of mental health patients, with the name of your provider and the date you last saw them, is something many people have never told their families or employers. That is exactly what makes it useful for extortion, targeted phishing and harassment. And this gang skipped the usual step of waiting for news coverage: it went straight to the patients, which means many people learned about a possible breach of their mental health care from the criminals before hearing anything from their provider.' },
      { type: 'p', text: [
        'It is also not LifeStance\u2019s first privacy problem. In August, the company agreed to pay a little over $3 million to settle a 2023 class action alleging that tracking pixels on its website shared identifiable patient data with Meta and Google, ',
        { href: 'https://bhbusiness.com/2026/08/18/lifestance-reaches-settlement-in-data-privacy-lawsuit-involving-1-million-patients/', text: 'Behavioral Health Business reported' },
        '. LifeStance denied the allegations.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'This is practical advice based on what has been reported so far and on standard security practice:' },
      { type: 'list', items: [
        'Do not click the gang\u2019s link. Do not download the files to check whether you are in them. The link leads to a dark web site run by criminals, and the files could contain malware. Downloading and sharing stolen health data also hurts the other people in it. If you got the email, keep it, but do not reply.',
        'Expect follow-up scams that mention your care. Anyone holding this data can write a convincing message that names your therapist, your insurer or your last appointment. Be suspicious of any email, text or call that references your treatment and asks you to pay, log in, \u201cverify\u201d details or keep quiet. Contact LifeStance or your provider using a phone number or portal you already have, not one in the message.',
        'If someone threatens to expose your treatment unless you pay, do not pay and do not engage. Save the message and report it to the FBI at ic3.gov and the FTC at reportfraud.ftc.gov.',
        'Watch your insurance statements. Check the Explanation of Benefits notices from your insurer for visits, prescriptions or services you did not receive, and report anything unfamiliar to the insurer.',
        'Change the password on your LifeStance patient portal and turn on any extra sign-in protection it offers. If you reused that password anywhere else, change it there too.',
        'Read LifeStance\u2019s patient notice at lifestance.com/patient-update/ and watch for updates. Notices of breaches affecting 500 or more people are also posted on the U.S. Department of Health and Human Services breach portal. You can check haveibeenpwned.com for your email address if the data is loaded there.',
        'Consider a credit freeze. Nothing reported so far says Social Security numbers were taken. But a freeze at Equifax, Experian and TransUnion is free, takes a few minutes, and is the strongest protection against new-account fraud if more turns out to be exposed.',
      ] },
      { type: 'p', text: [
        'For a refresher on spotting the kind of message this story invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        ' and ',
        { href: '/article/ransomware-how-it-gets-in-and-how-to-stay-recoverable/', text: 'Ransomware: How It Gets In and How to Stay Recoverable' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '. We will update this story as LifeStance says more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://lifestance.com/patient-update/', text: 'LifeStance Health: Notice of Third-Party Vendor Data Incident (last updated Dec. 3, 2026, 9:24 p.m. Eastern)' }],
        [{ href: 'https://techcrunch.com/2026/12/02/hacking-group-claims-data-breach-at-therapy-platform-lifestance-by-mass-emailing-patients/', text: 'TechCrunch: Hacking group claims data breach at therapy platform LifeStance by mass-emailing patients (Dec. 2, 2026)' }],
        [{ href: 'https://cybernews.com/security/lifestance-data-leak-claims/', text: 'Cybernews: Hackers claim to leak 2.1 million US mental health patients\u2019 data (Dec. 2, 2026)' }],
        [{ href: 'https://x.com/troyhunt/status/2128029635296559554', text: 'Troy Hunt on X: first post on the LifeStance Health data breach, with the gang\u2019s email (Dec. 2, 2026)' }],
        [{ href: 'https://x.com/troyhunt/status/2128033400934277582', text: 'Troy Hunt on X: \u201cThis is as bad as it looks,\u201d with the Redwire leak-site listing (Dec. 2, 2026)' }],
        [{ href: 'https://x.com/troyhunt/status/2128040783131615434', text: 'Troy Hunt on X: \u201cOn verification,\u201d a patient confirms the data (Dec. 2, 2026)' }],
        [{ href: 'https://x.com/troyhunt/status/2128062575023976461', text: 'Troy Hunt on X: how long has LifeStance known? (Dec. 2, 2026)' }],
        [{ href: 'https://lifestance.com/location/state/michigan/', text: 'LifeStance Health: Mental Health Clinics in Michigan' }],
        [{ href: 'https://www.sec.gov/Archives/edgar/data/1845257/000119312526449746/lfst-20260930.htm', text: 'LifeStance Health Group: Form 10-Q for the quarter ended Sept. 30, 2026 (SEC)' }],
        [{ href: 'https://bhbusiness.com/2026/08/18/lifestance-reaches-settlement-in-data-privacy-lawsuit-involving-1-million-patients/', text: 'Behavioral Health Business: LifeStance Reaches Settlement in Data Privacy Lawsuit Involving 1 Million Patients (Aug. 18, 2026)' }],
        [{ href: 'https://www.hhs.gov/hipaa/for-professionals/breach-notification/index.html', text: 'U.S. Department of Health and Human Services: HIPAA Breach Notification Rule' }],
        [{ href: 'https://ocrportal.hhs.gov/ocr/breach/breach_report.jsf', text: 'HHS Office for Civil Rights: Breach Portal' }],
      ] },
    ],
  },
  {
    slug: 'bleuprint-the-metro-detroit-tool-for-getting-found-and-chosen',
    title: 'Bleuprint: The Metro Detroit Tool for Getting Found and Chosen',
    seoTitle: 'Bleuprint: Metro Detroit Marketing Tool',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'bleuprint',
    caption: 'Cover / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-21',
    readTime: 7,
    dek: 'Kalena Waters-Gardner built Bleuprint to help Metro Detroit small business owners get found and chosen, starting with a free 15-minute social media audit. Here is what she offers.',
    seoDescription: 'What Bleuprint is, who it is for in Metro Detroit, and how the local marketing tool is meant to help small businesses get found and chosen.',
    tags: ['bleuprint', 'small business', 'metro detroit', 'tools', 'marketing'],
    body: [
      { type: 'p', text: [
        { href: 'https://www.bleuprintco.com/', text: 'Bleuprint' },
        ' is a Metro Detroit consultancy that helps small business owners get found and chosen. It is run by Kalena Waters-Gardner, who works with owners in person and on video. The site says she serves Metro Detroit, Detroit, Flint, Genesee County, Oakland County, Macomb County, Wayne County, Grand Blanc and Davison. The work starts with a free 15-minute social media audit.',
      ] },
      { type: 'p', text: 'Kalena\u2019s pitch is plain. Getting seen is easy, she writes. Getting chosen takes alignment. Found means the right people see you. Chosen means they pick you. Paid means they book and buy. Bleuprint is the tool she built to take an owner through that path, starting free and going only as far as they need.' },
      { type: 'h2', text: 'Diagnose, align, launch, prove' },
      { type: 'p', text: 'The method on her site has four steps. Diagnose: find the one constraint actually blocking growth. Align: set up the offer, the brand and the business so everything points the same way. Launch: content, outreach and systems that reach the right people. Prove: track what worked, with the receipts, and cut what did not. She describes her own working style the same way: one constraint at a time, evidence before opinions, and receipts on everything.' },
      { type: 'h2', text: 'A free check, then a free audit' },
      { type: 'p', text: [
        'The lightest way in is the ',
        { href: 'https://www.bleuprintco.com/check.html', text: 'Bleuprint constraint check' },
        '. It is ten questions, about three minutes, and it does not ask for an email. You answer yes, sort of, or no, and the result shows up right away. It looks at five places growth can get stuck: offer (can people tell what you sell and who it is for), brand (do they remember you, and know why to pick you), reach (are new people finding you every week), conversion (when they are interested, do they book and buy), and proof (can you show what is working, with numbers). After the result, she offers an optional written read, sent to your inbox by the next business day.',
      ] },
      { type: 'p', text: [
        'The main offer is a ',
        { href: 'https://www.bleuprintco.com/audit', text: 'free 15-minute social media audit' },
        ' with Kalena, on a screen share. She looks at how the business shows up on its socials, its Google listing and its website, then tells you the top things she notices. On socials, she asks whether a stranger can tell what you sell and why to pick you. On the Google listing, she looks at what people see when they search your name or your service. On the website, she looks at whether the message matches and there is one clear way to book or buy. The call is high-level observations only. There is no deep breakdown, and you do not leave with a full written audit.',
      ] },
      { type: 'p', text: 'She offers this audit to Metro Detroit small business owners who want a clearer read on how their business comes across online. If people find you on socials, Google or your website, she says, this is for you.' },
      { type: 'h2', text: 'The next-steps session, and the work that follows' },
      { type: 'p', text: 'The full breakdown happens in a paid next-steps session, which she will go over at the end of the free call if you want it. In that session she walks you through what she sees across the socials, the Google listing and the website, the strengths you already have, where the messaging could be sharper, and a proposed funnel with a simple way to track where customers come from.' },
      { type: 'p', text: 'Beyond that, she builds or rebuilds websites, and she plans, films and edits content with the owner. Each month they look at what worked and set the next moves. The services listed on the site are website builds, website management, content strategy, a content calendar, brand development, creative direction, filming and editing, and funnel and tracking setup.' },
      { type: 'p', text: [
        'Her ',
        { href: 'https://www.bleuprintco.com/work.html', text: 'work page' },
        ' shows short clips from real shoots: content, motion and brand work for owners in Metro Detroit and mid-Michigan, under the line \u201cPlan \u2192 Film \u2192 Post.\u201d Content and editing are shot, cut and styled by her, and she is on camera. Animated visuals include a motion graphic for Tripsetta, built with Higgsfield. Brand development includes work for Master Polyglots Coding Bootcamp.',
      ] },
      { type: 'p', text: [
        'She also offers a free ',
        { href: 'https://www.bleuprintco.com/muse-starter-kit', text: 'Muse starter kit' },
        ' from a 30-day experiment in which she let Muse run her business: a Day 1 checklist, five copy-and-paste prompts (audit, calendar, captions, recap, and one she calls an \u201cADHD brain-tamer\u201d), and a plain-English explainer of what Muse does for a business. The page notes that Muse is a Meta product, and that Bleuprint is independent and is not affiliated with or endorsed by Meta.',
      ] },
      { type: 'h2', text: 'Who she has built with' },
      { type: 'p', text: 'The site lists owners at Braid Haus Detroit, Master Polyglots, ASTAR Impact Sports Network and Ultrium Technologies. For Braid Haus, a Detroit startup salon, she describes social strategy and content that built \u201ca community in 90 days.\u201d Three owners have reviews on the site.' },
      { type: 'quote', text: '\u201cAs a start up I was in need of strategy and results, working with Bleuprint gave me just that! My TikTok and Instagram grew into a community within 90 days.\u201d \u2014 Ali Smith, Braid Haus Detroit' },
      { type: 'quote', text: '\u201cKalena strategically planned and flawlessly executed a strategy that was tailored to my audience and business. She paid attention to the data, adjusted the strategy, and kept everything flexible and adaptable to continue driving results.\u201d \u2014 Clinton Johnson, Master Polyglots Coding Bootcamp' },
      { type: 'quote', text: '\u201cAfter working with Bleuprint my business scaled tremendously. Bleuprint allowed my business to expand outreach and get in front of a new audience.\u201d \u2014 Keon Henderson, ASTAR Impact Sports Network' },
      { type: 'p', text: 'Bleuprint says it has reached 500K+ views across TikTok and Instagram, and it cites @lenamichelleofficial, Kalena\u2019s Instagram and TikTok handle, as the source.' },
      { type: 'h2', text: 'A strategist with a science degree' },
      { type: 'p', text: [
        { href: 'https://www.bleuprintco.com/about.html', text: 'Kalena\u2019s about page' },
        ' says she earned a science degree at Oakland Community College, studied biology and statistics for six years at the University of Michigan, and has been studying marketing at Wayne State University since 2024. \u201cI switched from biology to marketing and went straight into the field,\u201d she writes. \u201cI study the evidence, find the constraint and sequence the next move.\u201d The name, she says, means \u201cwhere vision becomes structure\u201d: the crown in the mark is half structure, half foundation \u2014 the plan first, then the build. Bleuprint LLC is based in Flint, Michigan.',
      ] },
      { type: 'p', text: 'On how she uses AI, the site is direct. She structures and analyzes the research herself. AI is a tool for collecting data and building systems. Nothing goes out without the owner\u2019s yes.' },
      { type: 'p', text: 'A clear, consistent presence \u2014 the same name and the same offer on the socials, the Google listing and the website \u2014 is also harder to impersonate. That is the part that matters to us. The work of getting found and chosen is hers.' },
      { type: 'h2', text: 'How to book' },
      { type: 'p', text: [
        'Book a free 15-minute audit with any Book button on ',
        { href: 'https://www.bleuprintco.com/', text: 'bleuprintco.com' },
        ', or start on the ',
        { href: 'https://www.bleuprintco.com/audit', text: 'audit page' },
        '. She works with small business owners across Metro Detroit, in person and on video. You can also write to her at ',
        { href: 'mailto:kalena@bleuprintco.com', text: 'kalena@bleuprintco.com' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.bleuprintco.com/', text: 'Bleuprint: Be the one customers choose' }],
        [{ href: 'https://www.bleuprintco.com/audit', text: 'Bleuprint: Book a free 15-minute social media audit' }],
        [{ href: 'https://www.bleuprintco.com/check.html', text: 'Bleuprint: Free constraint check' }],
        [{ href: 'https://www.bleuprintco.com/work.html', text: 'Bleuprint: The work, on camera' }],
        [{ href: 'https://www.bleuprintco.com/about.html', text: 'Bleuprint: About Kalena Waters-Gardner' }],
        [{ href: 'https://www.bleuprintco.com/contact.html', text: 'Bleuprint: Talk to me' }],
        [{ href: 'https://www.bleuprintco.com/muse-starter-kit', text: 'Bleuprint: Muse starter kit' }],
        [{ href: 'https://www.bleuprintco.com/review.html', text: 'Bleuprint: Leave a review' }],
      ] },
    ],
  },
  {
    slug: 'your-passport-authorization-for-ai-agents',
    title: 'Your Passport: A Permission Check for What AI Agents Are Allowed to Do',
    seoTitle: 'Your Passport: Authorization for AI Agents',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'yourpassport',
    caption: 'Artwork via YourPassport / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-18',
    readTime: 5,
    dek: 'Your Passport sits between an AI agent and the systems it acts on, and decides whether each sensitive action is allowed, denied or held for a human. Here is how it works, what it covers today, and where it says its own limits are.',
    seoDescription: 'What Your Passport (yourpassport.ai) does: signed requests from AI agents, bounded grants, human approval, Ed25519 decision receipts and a hash-linked audit log, plus what it supports today and the limits its threat model names.',
    tags: ['your passport', 'ai agents', 'agent authorization', 'mcp', 'tools', 'ai security'],
    body: [
      { type: 'p', text: [
        { href: 'https://yourpassport.ai/', text: 'Your Passport' },
        ' calls itself \u201cauthorization infrastructure for autonomous agents.\u201d Its pitch is one line: \u201cIdentity tells you who an agent is. Your Passport decides what it can do.\u201d It is not an identity system and says so directly. Asked whether it is a universal agent identity network, its FAQ answers \u201cNo,\u201d and explains that it sits after identity systems and decides what an agent may do right now, under which limits, and with whose approval.',
      ] },
      { type: 'p', text: 'The problem it targets is familiar by now. An AI agent that can deploy code, call tools or spend money is only as safe as the permissions behind it, and a model can be pushed off course by a prompt injection or a bad guess. The homepage keeps a running \u201crecord\u201d of such incidents, from Replit\u2019s agent deleting a live database during a code freeze in July 2025 to a Cursor agent deleting a company\u2019s production database and its backups in April 2026, with each entry linked to the outlet that reported it.' },
      { type: 'h2', text: 'How a decision is made' },
      { type: 'p', text: [
        'The ',
        { href: 'https://yourpassport.ai/docs/threat-model', text: 'threat model' },
        ' treats the model itself as untrusted. The model only proposes an action. A separate trusted runtime, such as a CI job or a sidecar, signs that proposal with the agent\u2019s Ed25519 private key, and the request carries a single-use nonce and a short expiry. Your Passport then checks the signature, freshness, the agent\u2019s grant, its limits and the project policy, in that order, and returns allow, deny, or a hold for a named human approver.',
      ] },
      { type: 'p', text: 'A passport, in its terms, is a signed document describing who runs the agent, what it may do and within what limits. Grants can carry constraints such as allowed Git refs, a maximum amount or allowed vendors, and each grant can expire or be revoked on its own. Requests are valid for 15 minutes at most, and the SDK defaults to five. Final allow and deny decisions come with a signed receipt, and each event is appended to a hash-linked audit log whose head is signed, so an exported log can be checked offline.' },
      { type: 'h2', text: 'What it can act on today' },
      { type: 'p', text: [
        'The site is specific about its scope: \u201cToday: Vercel releases, MCP tool calls, HTTP APIs, and receipts for spend. Nothing else is claimed.\u201d For ',
        { href: 'https://yourpassport.ai/docs/vercel', text: 'Vercel' },
        ', it can gate staging releases and promotion to production, and it holds the Vercel token itself, encrypted, so the agent never receives it. For ',
        { href: 'https://yourpassport.ai/docs/mcp', text: 'MCP' },
        ', a proxy sits in front of an MCP server and forwards only the tool calls that are permitted; grants can name allowed servers and tools, list tools that need approval, and cap daily calls. The proxy is distributed as source, not as a published npm package.',
      ] },
      { type: 'p', text: [
        'For ',
        { href: 'https://yourpassport.ai/docs/http', text: 'HTTP' },
        ', an agent can call only upstreams an owner has registered, limited by method, path and daily calls, with sensitive methods or paths held for a human. Purchases are receipt-only: Your Passport makes the decision, and your own system spends the money. The ',
        { href: 'https://yourpassport.ai/terms', text: 'terms of service' },
        ', effective March 1, 2026, describe the service as being in an early-access phase.',
      ] },
      { type: 'h2', text: 'Checking the evidence' },
      { type: 'p', text: [
        'Anyone can open the public ',
        { href: 'https://yourpassport.ai/verify', text: 'verifier' },
        ' without an account, paste a passport, credential or decision receipt, or look up an agent by ID, and get a verdict with the reasons for it. The issuer\u2019s public key is published at ',
        { href: 'https://yourpassport.ai/.well-known/passport.json', text: '/.well-known/passport.json' },
        '. The ',
        { href: 'https://yourpassport.ai/docs/verification', text: 'verification guide' },
        ' draws a careful line here: checking a signature offline proves integrity, not that the agent still has permission, and a receipt alone is not permission to act.',
      ] },
      { type: 'h2', text: 'Privacy and security posture' },
      { type: 'p', text: [
        'The ',
        { href: 'https://yourpassport.ai/privacy', text: 'privacy policy' },
        ' says Your Passport stores account details, the public keys of registered agents, every authorization request and decision, and the audit chain. It says it never sees an agent\u2019s private key, an agent\u2019s prompts or model context, or your plaintext password, and that it does not sell data, build advertising profiles or train models on your data. Infrastructure is Vercel and Supabase, with data stored in their US regions, and the site says it sets only the cookies needed to keep you signed in. A ',
        { href: 'https://yourpassport.ai/.well-known/security.txt', text: 'security.txt' },
        ' file lists a contact for reporting vulnerabilities.',
      ] },
      { type: 'p', text: 'The threat model is unusually candid about limits. It authenticates a key, not a process, so it cannot tell whether the runtime that signed a request was the intended one. It checks that an action is permitted, not that it is wise. It cannot enforce anything that bypasses it, such as a production path that agents can still reach directly. Its audit heads are signed by Your Passport itself rather than anchored to a public log. And it notes that a human who approves everything turns \u201crequire approval\u201d into \u201callow.\u201d' },
      { type: 'h2', text: 'Who is behind it, and what it costs' },
      { type: 'p', text: [
        'Neither the website nor the company\u2019s public ',
        { href: 'https://www.linkedin.com/company/yourpassport/', text: 'LinkedIn page' },
        ' names a founder. LinkedIn lists YourPassport as a privately held company in Data Security Software Products, with 2\u201310 employees, under the tagline \u201cHuman authority for automated action.\u201d Its About text describes it as \u201cAuthorization infrastructure for AI agents that can touch production, tools, APIs, and money.\u201d The page does not list a headquarters or a founding date.',
      ] },
      { type: 'p', text: 'We could not find public pricing: there is no pricing page on the site, and the terms mention fees only in their liability clause. The terms say they are governed by Delaware law. Treat it as an early-access developer tool, read the threat model before relying on it, and check the live site for current scope.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://yourpassport.ai/', text: 'Your Passport: Authorization infrastructure for autonomous agents' }],
        [{ href: 'https://yourpassport.ai/docs', text: 'Your Passport: Documentation' }],
        [{ href: 'https://yourpassport.ai/docs/getting-started', text: 'Your Passport: Getting started' }],
        [{ href: 'https://yourpassport.ai/docs/threat-model', text: 'Your Passport: Threat model' }],
        [{ href: 'https://yourpassport.ai/docs/verification', text: 'Your Passport: Verification' }],
        [{ href: 'https://yourpassport.ai/docs/mcp', text: 'Your Passport: MCP tool authorization' }],
        [{ href: 'https://yourpassport.ai/docs/vercel', text: 'Your Passport: Vercel releases' }],
        [{ href: 'https://yourpassport.ai/docs/http', text: 'Your Passport: Guard HTTP calls' }],
        [{ href: 'https://yourpassport.ai/verify', text: 'Your Passport: Verify' }],
        [{ href: 'https://yourpassport.ai/privacy', text: 'Your Passport: Privacy (effective Mar. 1, 2026)' }],
        [{ href: 'https://yourpassport.ai/terms', text: 'Your Passport: Terms of service (effective Mar. 1, 2026)' }],
        [{ href: 'https://www.linkedin.com/company/yourpassport/', text: 'LinkedIn: YourPassport company page (checked Dec. 18, 2026)' }],
        [{ href: 'https://fortune.com/2025/07/23/ai-coding-tool-replit-wiped-database-called-it-a-catastrophic-failure/', text: 'Fortune: AI coding tool Replit wiped a database (Jul. 23, 2025)' }],
        [{ href: 'https://www.theguardian.com/technology/2026/apr/29/claude-ai-deletes-firm-database', text: 'The Guardian: AI agent deletes firm\u2019s database (Apr. 29, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'bioglytch-the-genesee-county-studio-for-software-classes-and-cybersecurity',
    title: 'BioGlytch: The Genesee County Studio for Software, Classes and Cybersecurity',
    seoTitle: 'BioGlytch Studios: Michigan Software, Classes and Cybersecurity',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'bioglytch',
    caption: 'Portrait of BioGlytch Studios CEO Clarence Scott II, with the BioGlytch robot mascot / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-18',
    readTime: 5,
    dek: 'Clarence Scott II runs BioGlytch Studios out of the Genesee County area, with software projects, computer classes, cybersecurity training and scans, and a youth foundation. Here is what it offers.',
    seoDescription: 'What BioGlytch Studios is, who runs it in the Genesee County area of Michigan, and what it offers: software projects, computer classes and Academy certificates, GrapheneX training and scans, TechAssist, Overclock and the BioGlytch Foundation.',
    tags: ['bioglytch', 'michigan', 'genesee county', 'tools', 'tech education', 'cybersecurity training'],
    body: [
      { type: 'p', text: [
        { href: 'https://www.bioglytchstudios.tech', text: 'BioGlytch Studios' },
        ' is a Michigan software, IT and tech-education company based in the Genesee County area, led by its CEO, Clarence Scott II. Its line is \u201cBridging the gap between humans and technology.\u201d Under that one name it builds websites, teaches computer classes, runs cybersecurity awareness training and security scans, offers IT help, and supports youth tech programs through the BioGlytch Foundation. Classes are offered online and in person.',
      ] },
      { type: 'h2', text: 'Software and web projects' },
      { type: 'p', text: [
        'The studio\u2019s ',
        { href: 'https://bioglytchstudios.tech/directories/projects.html', text: 'projects page' },
        ' shows three kinds of builds. For e-commerce, Seraphic Alchemy, a luxury skincare storefront. For a community group, Perfect Petal Dance Studio, an online presence for a dance community. For a nonprofit, Teacher Supply Network, a platform that supports educators.',
      ] },
      { type: 'h2', text: 'Classes and the Academy' },
      { type: 'p', text: [
        'BioGlytch offers one-on-one and group computer classes built around a student\u2019s level and goals. The subjects listed on the site are computer basics, Microsoft Office, internet safety, troubleshooting, programming, web development and cybersecurity awareness. Its ',
        { href: 'https://bioglytchstudios.tech/directories/classes.html', text: 'classes page' },
        ' also lays out a projected roadmap across robotics, coding, software development, web development, IT and cybersecurity, and notes that not all of those classes will launch at once.',
      ] },
      { type: 'p', text: [
        'The ',
        { href: 'https://bioglytchstudios.tech/academy.html', text: 'BioGlytch Academy' },
        ' is the self-paced side: courses and quizzes that end in certificates. Each certificate carries an ID in the format BG-[CODE]-YYYY-######, and anyone can check it on the studio\u2019s ',
        { href: 'https://bioglytchstudios.tech/verify.html', text: 'credential verification page' },
        '.',
      ] },
      { type: 'h2', text: 'GrapheneX cybersecurity' },
      { type: 'p', text: [
        'GrapheneX is BioGlytch\u2019s cybersecurity arm, and it comes in two parts. For teams, there is awareness training: phishing simulations, password safety, social engineering and public-use defense training, and human-risk reporting and metrics. The training runs at ',
        { href: 'https://www.graphenexacademy.com/', text: 'graphenexacademy.com' },
        ', which describes itself as a BioGlytch Studios LLC software.',
      ] },
      { type: 'p', text: 'For organizations, there are security scans. The site lists network and router vulnerability scans, a check that every computer and printer is up to date, and a full PDF report with a scorecard, the top fixes, and findings sorted by severity, followed by an action plan to close the gaps. The pitch is to train your people to spot phishing and protect credentials, then scan to find the gaps before attackers do.' },
      { type: 'h2', text: 'TechAssist, Overclock and the Syndicate' },
      { type: 'p', text: [
        { href: 'https://b3ar.services/', text: 'BioGlytch TechAssist' },
        ' is the studio\u2019s IT help desk. It describes itself as \u201cIT help from BioGlytch Studios. Ask for help, follow your requests, and talk to your technician in one place,\u201d with tickets that clients can follow.',
      ] },
      { type: 'p', text: [
        'Overclock is a browser-based tech game, and its free demo is live. You start as a shift worker at a PC repair shop, diagnose hardware faults, then fix networks and secure devices across a place the game calls Vantage City. The demo has a three-mission story, an open district and side jobs, and it plays best on a desktop or laptop with a keyboard and mouse. The studio also sells merch and digital tools in its ',
        { href: 'https://bioglytchstudios.tech/directories/store.html', text: 'store' },
        ', offers a set of ',
        { href: 'https://bioglytchstudios.tech/directories/tools.html', text: 'free tech tools' },
        ' such as a password generator and a resume builder, and fields ',
        { href: 'https://bioglytchstudios.tech/directories/syndicate.html', text: 'Syndicate Esports' },
        ', the BioGlytch Syndicate, which is recruiting players.',
      ] },
      { type: 'h2', text: 'The BioGlytch Foundation' },
      { type: 'p', text: 'The BioGlytch Foundation is the nonprofit arm, a Michigan nonprofit registered in December 2026. The site calls it a youth initiative for technology innovation and engineering education, under the line \u201cBridging the gap between kids and technology.\u201d Its programs are a Summer Robotics Camp, a Tech Workforce Academy and Park Bots.' },
      { type: 'h2', text: 'Local ties' },
      { type: 'p', text: 'Public records list both BioGlytch Studios LLC and the foundation in the Genesee County area, and the company\u2019s local outreach has included events in the area, including ones mentioned alongside the Flint Public Library, such as \u201cCurious to Code.\u201d Clarence Scott is credited alongside BioGlytch Studios on the cover of Master the Machine, the studio\u2019s 2026 handbook on building, fixing, connecting and protecting computers.' },
      { type: 'h2', text: 'The team' },
      { type: 'p', text: 'Clarence Scott II leads BioGlytch Studios as its CEO. The team also includes William Grant, Network Engineer, and Jamiah McQuiller, Cybersecurity Consultant.' },
      { type: 'h2', text: 'How to reach BioGlytch' },
      { type: 'p', text: [
        'Start at ',
        { href: 'https://www.bioglytchstudios.tech', text: 'bioglytchstudios.tech' },
        ', where the Book a Consultation button is at the top of the page. You can also call or text 989.900.6747, or write to ',
        { href: 'mailto:software@bioglytchstudios.tech', text: 'software@bioglytchstudios.tech' },
        '.',
      ] },
      { type: 'p', text: 'Disclosure: Jamiah McQuiller, the author of this article, is a cybersecurity consultant with BioGlytch Studios.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://bioglytchstudios.tech/', text: 'BioGlytch Studios: Software development, creative tech education and digital tools' }],
        [{ href: 'https://bioglytchstudios.tech/directories/projects.html', text: 'BioGlytch Studios: Projects' }],
        [{ href: 'https://bioglytchstudios.tech/directories/classes.html', text: 'BioGlytch Studios: Classes' }],
        [{ href: 'https://bioglytchstudios.tech/academy.html', text: 'BioGlytch Academy' }],
        [{ href: 'https://bioglytchstudios.tech/verify.html', text: 'BioGlytch Studios: Certification verification' }],
        [{ href: 'https://www.graphenexacademy.com/', text: 'GrapheneX: Security awareness training' }],
        [{ href: 'https://b3ar.services/', text: 'BioGlytch TechAssist' }],
        [{ href: 'https://bioglytchstudios.tech/directories/syndicate.html', text: 'Syndicate Esports: BioGlytch Syndicate' }],
        [{ href: 'https://bioglytchstudios.tech/directories/tools.html', text: 'BioGlytch Studios: Free tech tools' }],
        [{ href: 'https://bioglytchstudios.tech/resources/documents/Master_The_Machine_BioGlytch_Handbook.pdf', text: 'BioGlytch Studios: Master the Machine, the BioGlytch Handbook (2026)' }],
        [{ href: 'https://www.bizapedia.com/mi/bioglytch-studios-llc.html', text: 'Bizapedia: BioGlytch Studios LLC' }],
        [{ href: 'https://www.bizapedia.com/mi/bioglytch-foundation.html', text: 'Bizapedia: BioGlytch Foundation' }],
      ] },
    ],
  },
  // DRAFT (Tools): email aliases guide. Proton Pass links use the approved
  // Proton Partners tracked URL (aff_id=21992, offer 38). Other product links
  // are plain, untracked links.
  {
    slug: 'email-aliases-guide-2026',
    title: 'Email Aliases, Explained: Give Every Site Its Own Address and Switch Off the One That Leaks',
    seoTitle: 'How to Set Up Email Aliases',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'emailAliases',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-30',
    readTime: 8,
    dek: 'Four of the breaches we covered in November exposed email addresses. An alias will not stop the next breach, but it can make the leaked address worthless. How aliases work, five ways to get them, and where they fall short.',
    seoDescription: 'How email aliases hide your real address, and how Proton Pass, SimpleLogin, Apple Hide My Email and other options compare for everyday use.',
    tags: ['email aliases', 'privacy', 'tools', 'phishing', 'proton pass', 'simplelogin', 'hide my email'],
    body: [
      { type: 'disclosure', text: 'OFFLINE THEORY may earn a commission if you buy through links in this article. It doesn’t affect our recommendations.' },
      { type: 'p', text: [
        'Look at what was taken in this month’s breaches and one item keeps coming up. Marketing vendors working for ',
        { href: '/article/chase-visa-mastercard-vendor-data-leak-november-2026/', text: 'Chase, Visa and Mastercard' },
        ' lost customer email addresses. A flaw in ',
        { href: '/article/microsoft-entra-connect-health-breach-november-2026/', text: 'Microsoft Entra Connect Health' },
        ' exposed administrators’ email addresses. ',
        { href: '/article/1password-github-account-breach-customer-data-november-2026/', text: '1Password' },
        ' says an attacker downloaded the names and sign-in email addresses of some customers. ',
        { href: '/article/college-board-data-breach-css-profile-november-2026/', text: 'College Board' },
        ' says names and email addresses were among the account details exposed.',
      ] },
      { type: 'p', text: 'An email address on its own is not a catastrophe. It is the starting point for almost everything that comes after a breach: phishing written to look like the breached company, password-guessing against other sites, and spam that never stops. You cannot get a leaked address back. You can decide what the next leak gets, and the cheapest way to do that is an email alias.' },
      { type: 'p', text: 'This is a researched guide, not a lab test. Features and prices come from each company’s own pricing and support pages, checked on November 30, 2026. Prices change. Check the live page before you pay.' },
      { type: 'h2', text: 'What an alias is' },
      { type: 'p', text: 'An alias is a separate email address that forwards to your real inbox. You give each site its own one. Mail arrives as usual, and with most services you can reply without revealing your real address. Apple describes its version as “unique, random email addresses that automatically forward to your personal email inbox.”' },
      { type: 'p', text: 'The useful part is the off switch. When Proton bought the alias service SimpleLogin in 2022, its chief executive put the pitch plainly: if a service you sign up for “gets hacked, sends you spam, or sells your email to advertisers, you can disable that email alias to safeguard your inbox.” Everything else you have signed up for keeps working.' },
      { type: 'h2', text: 'What it does, and what it doesn’t' },
      { type: 'list', items: [
        'It tells you who leaked. If mail starts arriving at the alias you only gave a shoe store, you know where it came from.',
        'It limits the blast radius. A leaked alias belongs to one site, so it is harder to match that record with your accounts in other breaches.',
        'It gives you a phishing tell. If a “bank” email shows up at the alias you used for a concert ticket, it is not your bank.',
        'It does not protect your password. Use a unique password for every site, or a passkey where you can. Our password manager comparison covers that part.',
        'It does not stop a company from storing your name, address, phone number or card details. An alias only covers the email field.',
        'It adds a dependency. If you lose access to your alias service, password-reset emails for every account behind it stop reaching you.',
      ] },
      { type: 'h2', text: 'A plus sign is not an alias' },
      { type: 'p', text: [
        'Gmail has long delivered mail sent to ',
        { href: 'https://gmail.googleblog.com/2008/03/2-hidden-ways-to-get-more-from-your.html', text: 'yourname+anything@gmail.com' },
        ' to yourname@gmail.com, and Google’s own blog suggested using it to see who shares your address. It is good for sorting mail with filters. It is not private. Anyone holding the leaked address can delete the plus and the word after it, and your real address is what is left. You also cannot switch a plus address off; you can only filter what lands there.',
      ] },
      { type: 'h2', text: 'Five ways to get aliases' },
      { type: 'disclosure', text: 'We may earn a commission if you subscribe to Proton Pass through the links below. We earn nothing from SimpleLogin, Apple, DuckDuckGo or Mozilla. The order is not a ranking.' },
      { type: 'p', text: [
        { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' },
        ' is a password manager with aliases built in, which is its main advantage here: when you create a login for a new site, it can create the alias in the same step, so the address and the password live in one entry. The free plan includes 10 hide-my-email aliases. Pass Plus makes them unlimited and adds custom domains, extra mailboxes for aliases, and the ability to start a new email from an alias. On November 30, 2026, Proton listed Pass Plus at $1.99 a month for the first year, billed as $23.88, renewing at $35.88 a year.',
      ] },
      { type: 'p', text: [
        { href: 'https://simplelogin.io/pricing/', text: 'SimpleLogin' },
        ' is the dedicated alias service, owned by Proton since April 2022 but run as a separate product that works with any email provider. It is open source and can be self-hosted. The free plan gives you 10 aliases, replies from an alias, browser extensions and mobile apps. Premium is $36 a year or $4 billed monthly, with unlimited aliases, custom domains, PGP encryption and Proton Pass’s premium features. If you stop paying, SimpleLogin says the aliases you already made keep working; you just cannot create new ones past the free limit.',
      ] },
      { type: 'p', text: [
        { href: 'https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-hide-my-email-mme38e1602db/icloud', text: 'Apple’s Hide My Email' },
        ' comes with an iCloud+ subscription. You can create as many addresses as you need from Safari, Mail, Apple Pay, Settings or iCloud.com, label them, and deactivate the ones you no longer use. Mail forwards to your iCloud Mail address or another address on your Apple Account, and replies keep your real address private. If everyone in your house is on iPhones and already pays for iCloud storage, this is the path of least resistance.',
      ] },
      { type: 'p', text: [
        { href: 'https://duckduckgo.com/duckduckgo-help-pages/email-protection/what-is-duckduckgo-email-protection', text: 'DuckDuckGo Email Protection' },
        ' is free, lets you create unlimited private addresses, and strips several kinds of hidden trackers from mail before forwarding it to the inbox you already use, whether that is Gmail, Outlook or something else. You sign up through a DuckDuckGo browser or browser extension. It is the simplest free option for people who want aliases and nothing else.',
      ] },
      { type: 'p', text: [
        { href: 'https://relay.firefox.com/premium/', text: 'Firefox Relay' },
        ', from Mozilla, calls its aliases masks. The free tier is capped: the Relay Premium page says everyone gets five free masks, while Mozilla’s subscription terms give a higher cap of 50, so check your own account. Premium adds unlimited masks, replies, promotional-email blocking and a custom subdomain. When we checked on November 30, the Premium plans showed a “Join the Waitlist” button rather than a price.',
      ] },
      { type: 'table',
        caption: 'Email alias services at a glance (from each company’s pages, November 30, 2026)',
        headers: ['Service', 'Free tier', 'Paid tier', 'Best fit'],
        rows: [
          [[{ href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' }], '10 aliases, plus the password manager', 'Pass Plus: unlimited aliases, custom domains; $23.88 first year, then $35.88/yr', 'People who want aliases and passwords in one app'],
          ['SimpleLogin', '10 aliases, reply from alias', 'Premium: unlimited aliases, custom domains, PGP; $36/yr or $4/mo', 'Open-source fans, self-hosters, any email provider'],
          ['Apple Hide My Email', 'Only through Sign in with Apple', 'Included with iCloud+: as many addresses as you need', 'Households already on Apple devices and iCloud+'],
          ['DuckDuckGo Email Protection', 'Unlimited addresses, tracker removal', 'None needed', 'A free, simple start'],
          ['Firefox Relay', '5 masks per the Relay page (Mozilla’s terms say 50)', 'Premium showed a waitlist, not a price', 'Firefox users who need only a few masks'],
        ],
      },
      { type: 'h2', text: 'How to set it up in an afternoon' },
      { type: 'list', items: [
        'Pick one service and stay with it. Moving hundreds of aliases later is painful.',
        'Protect the alias account itself with a strong unique password and two-factor authentication. It now sits in front of your other accounts.',
        'Use an alias for every new sign-up from today. That costs nothing extra and starts paying off with the next breach.',
        'Move the low-stakes accounts next: shops, newsletters, loyalty programs, forums, and anything named in a recent breach notice.',
        'Think before moving the accounts you cannot afford to lose, such as your bank, taxes, or your main Apple, Google or Microsoft account. If you do, use a service you expect to keep for years, and never disable that alias.',
        'Save each alias in the matching password manager entry, so you always know which address goes with which site.',
        'When junk or a phish lands on an alias, change that site’s password, update the account to a fresh alias if you still need it, then switch the old one off.',
      ] },
      { type: 'h2', text: 'If a breach notice has already arrived' },
      { type: 'p', text: [
        'Aliases help with the next breach, not the last one. For the address that is already out there, expect more phishing: when Equifax was breached, ',
        { href: 'https://www.cisa.gov/news-events/alerts/2017/09/14/potential-phishing-scams-related-equifax-data-breach', text: 'CISA passed on a UK warning' },
        ' that scam email volume often increases after major breaches. ',
        { href: 'https://haveibeenpwned.com/', text: 'Have I Been Pwned' },
        ' will show which known breaches include your address. Do not click links in breach-themed emails; go to the company’s site yourself. ',
        { href: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing', text: 'CISA’s advice on phishing' },
        ' is short and worth reading: recognize, resist, delete. Our guide to ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'spotting a phish before you click' },
        ' goes further.',
      ] },
      { type: 'h2', text: 'Our take' },
      { type: 'p', text: [
        'Aliases are a boring, cheap layer, and that is the point. They work best next to a password manager and passkeys, not instead of them. If you already use Proton or want aliases and passwords in one place, start with ',
        { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' },
        '; the free plan’s 10 aliases are enough to cover the accounts most likely to leak. If you live on Apple devices and pay for iCloud+, use Hide My Email. If you want free and unlimited with no new app, use DuckDuckGo. If you want open source you can run yourself, use SimpleLogin. For the password side, see our ',
        { href: '/article/password-managers-compared-2026/', text: 'password manager comparison' },
        '.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://proton.me/pass/pricing', text: 'Proton: Proton Pass pricing and plans (checked Nov. 30, 2026)' }],
        [{ href: 'https://proton.me/blog/proton-and-simplelogin-join-forces', text: 'Proton: Proton and SimpleLogin are joining forces (Apr. 8, 2022)' }],
        [{ href: 'https://simplelogin.io/blog/simplelogin-join-proton/', text: 'SimpleLogin: SimpleLogin joins the Proton family (Apr. 8, 2022)' }],
        [{ href: 'https://simplelogin.io/pricing/', text: 'SimpleLogin: Pricing (checked Nov. 30, 2026)' }],
        [{ href: 'https://support.apple.com/guide/icloud/what-you-can-do-with-icloud-and-hide-my-email-mme38e1602db/icloud', text: 'Apple Support: Create unique, random email addresses with Hide My Email and iCloud+' }],
        [{ href: 'https://support.apple.com/en-us/105078', text: 'Apple Support: How to use Hide My Email with Sign in with Apple' }],
        [{ href: 'https://duckduckgo.com/duckduckgo-help-pages/email-protection/what-is-duckduckgo-email-protection', text: 'DuckDuckGo Help: What is DuckDuckGo Email Protection?' }],
        [{ href: 'https://relay.firefox.com/premium/', text: 'Mozilla: Firefox Relay Premium (checked Nov. 30, 2026)' }],
        [{ href: 'https://www.mozilla.org/en-US/about/legal/terms/subscription-services/', text: 'Mozilla: Subscription Services terms of service (effective Sept. 16, 2026)' }],
        [{ href: 'https://gmail.googleblog.com/2008/03/2-hidden-ways-to-get-more-from-your.html', text: 'Official Gmail Blog: 2 hidden ways to get more from your Gmail address (Mar. 5, 2008)' }],
        [{ href: 'https://www.cisa.gov/news-events/alerts/2017/09/14/potential-phishing-scams-related-equifax-data-breach', text: 'CISA: Potential Phishing Scams Related to Equifax Data Breach (2017)' }],
        [{ href: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing', text: 'CISA: Recognize and Report Phishing' }],
        [{ href: 'https://haveibeenpwned.com/', text: 'Have I Been Pwned' }],
      ] },
    ],
  },
  // DRAFT (Tools): data removal services guide. Proton Pass links use the approved
  // Proton Partners tracked URL (aff_id=21992, offer 38). DeleteMe is an Everflow
  // affiliate link (offer 12). Incogni, Optery and EasyOptOuts remain plain links.
  {
    slug: 'data-removal-services-guide-2026',
    title: 'Data Removal Services, Explained: What Incogni, DeleteMe and Optery Can Take Down, and What They Can’t',
    seoTitle: 'Data Removal Services Compared, 2026',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    // DRAFT: kept out of section lists and the homepage until Jamiah approves.
    // The article URL works. Delete this line to list it under Tools and on the homepage.
    thumb: 'dataRemoval',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-03',
    readTime: 10,
    dek: 'People-search sites sell your address, phone number and relatives’ names to anyone who pays. Removal services will ask them to stop, for a fee. What independent testing found, what four services cost, what none of them can touch, and how to do most of it yourself for free.',
    seoDescription: 'What Incogni, DeleteMe, Optery and EasyOptOuts can take down from people-search sites, what they cannot, and how to do much of the work yourself.',
    tags: ['data brokers', 'people search', 'data removal', 'privacy', 'tools', 'incogni', 'deleteme', 'optery'],
    body: [
      { type: 'disclosure', text: 'The Proton Pass and DeleteMe links in this article are affiliate links. OFFLINE THEORY may earn a commission if you sign up through them, at no extra cost to you. We earn nothing from Incogni, Optery or EasyOptOuts. The commissions didn’t affect this comparison.' },
      { type: 'p', text: ['A breach notice tells you a company lost your data. People-search sites are the other half of the problem: companies that sell it on purpose. Type a name into one and, for a fee, you can often get a current address, phone numbers, past addresses and the names of relatives. The ', { href: 'https://consumer.ftc.gov/articles/what-know-about-people-search-sites-sell-your-information', text: 'Federal Trade Commission' }, ' says these sites build their reports from public records such as property and voter files, from other data brokers, and from social media profiles anyone can see.'] },
      { type: 'p', text: ['That matters after a month like this one. The ', { href: '/article/runescape-jagex-data-breach-november-2026/', text: 'RuneScape' }, ', ', { href: '/article/college-board-data-breach-css-profile-november-2026/', text: 'College Board' }, ' and ', { href: '/article/chase-visa-mastercard-vendor-data-leak-november-2026/', text: 'Chase, Visa and Mastercard' }, ' incidents we covered all involved email addresses or account details. A leaked email address is more useful to a scammer who can look up the rest of you. Consumer Reports’ Yael Grauer put the risk plainly: people-search sites “can pose a real danger by making it easier for stalkers or harassers to find and contact you, facilitating identity theft, and revealing personal information you’d prefer to keep private.”'] },
      { type: 'p', text: 'Data removal services promise to clean this up for you. Some do a decent job. None of them does all of it. This is a researched guide, not a lab test. Prices and features come from each company’s own pages, checked on December 3, 2026, and results come from the one large independent test we could find, by Consumer Reports. Prices change. Check the live page before you pay.' },
      { type: 'h2', text: 'What a removal service actually does' },
      { type: 'p', text: 'It fills out opt-out forms for you, over and over. You give the service your name, addresses, birth date and similar details. It looks for matching profiles on people-search sites, sends removal or opt-out requests to those sites and to other data brokers, and repeats the process on a schedule, because profiles come back. Most send you a report of what they found and what was removed.' },
      { type: 'p', text: ['There is nothing a service can do here that you can’t do yourself; you are paying for time and persistence. The ', { href: 'https://consumer.ftc.gov/articles/what-know-about-people-search-sites-sell-your-information', text: 'FTC' }, ' suggests three questions before you sign up: how many sites does it cover, will it show you which sites it opted you out of, and how often will it scan again and remove information that has come back?'] },
      { type: 'h2', text: 'What it can’t do' },
      { type: 'list', items: ['It can’t take back breached data. Whatever was stolen in a breach is already copied. Removal services send requests to data brokers. They have no way to reach criminals, forums or leak sites.', 'It can’t delete public records. The FTC notes that opting out of people-search sites doesn’t remove your information from public records, so someone can still find it on a government website.', 'It can’t keep you off for good. The FTC warns that your details can reappear when your public records change, and can still show up in the reports of relatives, neighbors or associates. That is why every service re-scans.', 'It can’t make a company delete data you gave it directly. Even California’s new state deletion system says it doesn’t cover “first-party” data, such as the email address you used to sign up with a store.', 'It can’t clean up search engines on its own. Taking a profile off a broker’s site and removing a Google result are separate steps, and Google says it won’t remove results from government, school or news sites through its personal-information tool.', 'It needs your data to find your data. To match your profiles, a service has to hold the same details you want gone. Choose one with a clear privacy policy and give it only what it asks for.'] },
      { type: 'h2', text: 'What independent testing found' },
      { type: 'p', text: ['In 2023, ', { href: 'https://innovation.consumerreports.org/wp-content/uploads/2024/08/Data-Defense%5F-Evaluating-People-Search-Site-Removal-Services-.pdf', text: 'Consumer Reports' }, ' signed up 28 volunteers for seven removal services, opted four more out by hand, and checked 13 people-search sites for their profiles over four months. It published the results in August 2024.'] },
      { type: 'list', items: ['Only 35 percent of the profiles found for people using a service were gone after four months. Every participant still had information on some of the sites at every check.', 'Optery, tested on its top Ultimate tier, removed 68 percent of profiles, and EasyOptOuts removed 65 percent. Those were the best results. EasyOptOuts was also the cheapest service tested, at $19.99 a year.', 'DeleteMe removed 27 percent. The two weakest services removed 4 percent and 6 percent.', 'Doing it by hand worked best. CR put the manual success rate at about 70 percent, and most of those profiles were gone within a week.'] },
      { type: 'p', text: 'CR says its sample was small and not statistically significant, and that it gave the services only a name, current address and birth date, which may have held some of them back. Incogni was not part of the test. It is still the best independent evidence available, and the lesson is clear: a paid service saves you time, it doesn’t guarantee results, and your own opt-outs work at least as well.' },
      { type: 'h2', text: 'Four services, compared' },
      { type: 'p', text: 'The order is not a ranking.' },
      { type: 'p', text: [{ href: 'https://incogni.com/', text: 'Incogni' }, ' is the most hands-off option. It says it covers more than 420 data brokers, including private brokers that don’t publish searchable profiles. For those, Incogni says scanning doesn’t work, so it uses details such as where you live to decide which brokers might hold your data and sends them requests on a schedule. You get a monthly progress report. In 2025, Incogni had Deloitte review its process. The review checked a sample of brokers and confirmed requests were set to repeat at least every 60 days for people-search sites and every 90 days for private brokers. The report itself says that kind of review gives substantially lower assurance than a full examination. On December 3, Incogni listed its Standard plan at $95.88 a year (shown as $7.99 a month), or $15.98 month to month. Unlimited, at $179.88 a year, adds custom removal requests for sites outside its list and live phone support. Incogni was not in CR’s test.'] },
      { type: 'p', text: [{ href: 'https://www.de33watrk.com/283LM82/KMKS9/', text: 'DeleteMe', sponsored: true, affiliate: 'everflow' }, ' has been in business since 2011 and combines automated removals with custom requests handled by its staff. Its own plan guide, updated September 14, 2026, says coverage starts at $129 a year for one person, and its pricing page says plans are for U.S. residents only and renew automatically unless canceled. You get quarterly privacy reports. Read the coverage list closely. DeleteMe’s “Sites We Remove From” page says 969 data brokers, but by the page’s own key only 91 entries are included in the Standard plan. Most of the rest are custom requests or belong to business, VIP or international plans. In CR’s test, DeleteMe removed 27 percent of profiles after four months.'] },
      { type: 'p', text: [{ href: 'https://www.optery.com/', text: 'Optery' }, ' has the most useful free tier. A free account gets a quarterly exposure report with screenshots of where you are listed, plus self-service tools and guides for opting out yourself. On December 3, its paid plans were Core at $39 a year (375-plus sites, fully automated, one name and one city only), Extended at $149 a year (550-plus sites, name variations and past addresses, a human agent, and before-and-after screenshot reports about every 90 days) and Ultimate at $249 a year (620-plus sites plus unlimited custom requests). Those site counts assume a setting Optery calls Expanded Reach. Without it, Optery lists 150-plus, 325-plus and 395-plus sites. Ultimate is the plan that removed 68 percent in CR’s test.'] },
      { type: 'p', text: [{ href: 'https://easyoptouts.com/', text: 'EasyOptOuts' }, ' is the budget pick: $19.99 a year, fully automated, covering what it calls the 200-plus most visible data brokers and people-search sites. It scans again every four months. By its own account it is run and funded by two people, with no human agents doing opt-outs. It came a close second to Optery in CR’s test, for less than a tenth of the price of Optery’s Ultimate plan.'] },
      { type: 'table', caption: 'Data removal services at a glance (prices from each company’s pages, December 3, 2026; test results from Consumer Reports, 2024)', headers: ['Service', 'Price', 'Coverage the company states', 'Removed in CR’s test after 4 months'], rows: [
          ['Incogni', 'Standard $95.88/yr or $15.98/mo; Unlimited $179.88/yr', '420+ data brokers, public and private', 'Not tested'],
          ['DeleteMe', 'From $129/yr for one person', '969 listed; 91 marked for the Standard plan', '27%'],
          ['Optery', 'Free scan; Core $39/yr; Extended $149/yr; Ultimate $249/yr', '375+ / 550+ / 620+ sites with Expanded Reach', '68% (Ultimate)'],
          ['EasyOptOuts', '$19.99/yr', '200+ sites', '65%'],
          ['Doing it yourself', 'Free', 'As many sites as you have time for', 'About 70%'],
        ] },
      { type: 'h2', text: 'Do most of it yourself, for free' },
      { type: 'p', text: ['CR’s hand opt-outs beat every service it tested. The work is tedious, not hard. The ', { href: 'https://consumer.ftc.gov/articles/what-know-about-people-search-sites-sell-your-information', text: 'FTC’s method' }, ' is simple: search a people-search site for your name, phone number or address; if you find a profile, use the site’s opt-out link; repeat on the next site; and check back now and then for new listings.'] },
      { type: 'list', items: [
          'Start with what other people see. Search your name and your city and note which people-search sites appear near the top. Those are worth your time first. Optery’s free scan can also show you where you are listed.',
          ['Clear the big networks. ', { href: 'https://suppression.peopleconnect.us/login', text: 'PeopleConnect’s Suppression Center' }, ' hides your report from name searches on TruthFinder, Instant Checkmate, Intelius, US Search and affiliated sites in one request. ', { href: 'https://www.whitepages.com/suppression-requests', text: 'Whitepages' }, ' and ', { href: 'https://www.spokeo.com/optout', text: 'Spokeo' }, ' have their own opt-out pages.'],
          ['Use Google’s free tool. ', { href: 'https://support.google.com/websearch/answer/12719076?hl=en', text: 'Results about you' }, ' checks Google Search for your phone number, home address and email address, can alert you when new results appear, and lets you ask for them to be removed. It removes the search result, not the page. The information stays on the site until you opt out there too.'],
          ['If you live in California, file a ', { href: 'https://privacy.ca.gov/drop/', text: 'DROP' }, ' request. The state’s free Delete Request and Opt-out Platform sends one deletion request to more than 600 registered data brokers. Brokers had to start processing requests on August 1, 2026, and must check for new requests at least every 45 days. Publicly available data and data you gave a company directly are not covered.'],
          ['Expect identity checks. Some sites send a link by email, call you or ask for a birth year, and the FTC says you may have to give some information to verify who you are. Use an email alias for these requests so your main address isn’t one more thing you hand over. ', { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' }, ' and the other options in our ', { href: '/article/email-aliases-guide-2026/', text: 'email aliases guide' }, ' work for this.'],
          'Set a reminder. Profiles come back. Check the same sites again in three or four months.',
        ] },
      { type: 'h2', text: 'If you live in Michigan' },
      { type: 'p', text: ['Michigan has no law that makes data brokers delete your information when you ask. A bill to create a state privacy law, ', { href: 'https://www.legislature.mi.gov/Bills/Bill?ObjectName=2025-SB-0359', text: 'Senate Bill 359' }, ', was reported out of committee in June 2025 and has not passed the Senate. For now, opting out in Michigan depends on what each site offers, and the FTC says most people-search sites have an opt-out. Paid services still work for Michigan residents; there just isn’t a state law behind their requests the way there is in California.'] },
      { type: 'h2', text: 'How to choose' },
      { type: 'list', items: ['If your budget is zero: do it yourself, starting with Google’s Results about you and the biggest people-search sites. It is the method that tested best.', 'If you want the lowest price for automation: EasyOptOuts at $19.99 a year, plus a few manual opt-outs for anything it misses.', 'If you want the best tested results and can pay for them: Optery. Start with the free scan so you know how exposed you are before you spend anything.', 'If you want it handled with the least effort and want private brokers covered too: Incogni or DeleteMe. Pay yearly. Incogni itself warns that some requests take more than 30 days, so a single month may not finish the job.', 'Whatever you pick, turn off auto-renew if you only want one year, and check a few sites yourself after three months to see whether it is working.'] },
      { type: 'h2', text: 'Our take' },
      { type: 'p', text: ['A removal service saves time. It doesn’t protect you. It shrinks how much of your life is for sale on the open web, which makes the next phishing email or scam call harder to tailor to you. It does nothing about data already stolen in a breach, and no service in the only independent test came close to removing everything. My suggestion: do the free things first, including Google’s Results about you, the big opt-out pages, and DROP if you are in California. Pay for a service only if you want the re-checking handled for you. Whatever you sign up for, give it an alias instead of your main email. ', { href: 'https://go.getproton.me/aff_c?offer_id=38&aff_id=21992', text: 'Proton Pass', sponsored: true, affiliate: 'proton-partners' }, '’s free plan includes 10. For the rest of the cleanup, see our ', { href: '/article/password-managers-compared-2026/', text: 'password manager comparison' }, ' and our guide to ', { href: '/article/how-to-audit-your-accounts-in-an-afternoon/', text: 'auditing your accounts in an afternoon' }, '.'] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
          [{ href: 'https://innovation.consumerreports.org/wp-content/uploads/2024/08/Data-Defense%5F-Evaluating-People-Search-Site-Removal-Services-.pdf', text: 'Consumer Reports: Data Defense: Evaluating People-Search Site Removal Services (Aug. 2024)' }],
          [{ href: 'https://advocacy.consumerreports.org/press_release/consumer-reports-evaluation-of-people-search-site-removal-services-finds-that-they-are-largely-ineffective/', text: 'Consumer Reports: Evaluation of people-search site removal services finds that they are largely ineffective (Aug. 8, 2024)' }],
          [{ href: 'https://consumer.ftc.gov/articles/what-know-about-people-search-sites-sell-your-information', text: 'FTC Consumer Advice: What To Know About People Search Sites That Sell Your Information' }],
          [{ href: 'https://privacy.ca.gov/drop/', text: 'California Privacy Protection Agency: Delete Request and Opt-out Platform (DROP)' }],
          [{ href: 'https://privacy.ca.gov/drop/how-drop-works/', text: 'California Privacy Protection Agency: How DROP works' }],
          [{ href: 'https://support.google.com/websearch/answer/12719076?hl=en', text: 'Google Search Help: Find and remove personal info in Google Search results' }],
          [{ href: 'https://peopleconnect.us/terms-of-use/', text: 'PeopleConnect: Terms of Use, section 5, The Suppression Tool' }],
          [{ href: 'https://incogni.com/pricing', text: 'Incogni: Pricing and subscription plans (checked Dec. 3, 2026)' }],
          [{ href: 'https://blog.incogni.com/wp-content/uploads/2025/08/Incogni-ISAE-3000-Report-FInal.pdf', text: 'Deloitte: ISAE 3000 Independent Limited Assurance Report for Netflow, UAB / Incogni Inc. (Aug. 6, 2025)' }],
          [{ href: 'https://joindeleteme.com/pricing/', text: 'DeleteMe: Pricing (checked Dec. 3, 2026)' }],
          [{ href: 'https://joindeleteme.com/blog/choosing-your-deleteme-plan/', text: 'DeleteMe: Choosing your DeleteMe plan (updated Sept. 14, 2026)' }],
          [{ href: 'https://joindeleteme.com/sites-we-remove-from/', text: 'DeleteMe: Sites We Remove From (updated Sept. 17, 2026; checked Dec. 3, 2026)' }],
          [{ href: 'https://www.optery.com/pricing/', text: 'Optery: Pricing (checked Dec. 3, 2026)' }],
          [{ href: 'https://easyoptouts.com/', text: 'EasyOptOuts (checked Dec. 3, 2026)' }],
          [{ href: 'https://www.legislature.mi.gov/Bills/Bill?ObjectName=2025-SB-0359', text: 'Michigan Legislature: Senate Bill 359 of 2025' }],
          [{ href: 'https://proton.me/pass/pricing', text: 'Proton: Proton Pass pricing and plans (checked Dec. 3, 2026)' }],
        ] },
    ],
  },
  // ── Section depth ───────────────────────────────────────────────────
  {
    slug: 'ransomware-groups-shift-to-data-extortion',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'Ransomware Groups Shift to Pure Data Extortion',
    seoTitle: 'Ransomware Groups Shift to Data Extortion',
    section: 'news',
    category: 'Threats',
    author: 'Theo Barrow',
    date: '2026-10-28',
    readTime: 5,
    dek: 'Fewer encrypted servers, more stolen archives: why criminal crews are skipping the encryption step entirely.',
    seoDescription: 'Why some ransomware groups now steal data and threaten to leak it, even when they never encrypt a file, and what that change means.',
    tags: ['ransomware', 'extortion', 'threats'],
    body: [
      { type: 'p', text: 'Encryption was always the noisy part of ransomware. It triggered alarms, broke systems and invited law enforcement attention. Increasingly, groups are skipping it, stealing data quietly and negotiating over the threat of publication alone.' },
      { type: 'p', text: 'For defenders, that means backups are no longer the whole answer. Detecting large outbound transfers matters as much as restoring from tape.' },
    ],
  },
  {
    slug: 'passkeys-reach-the-mainstream',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'Passkeys Quietly Reach the Mainstream',
    seoTitle: 'Passkeys Reach the Mainstream',
    section: 'news',
    category: 'Identity',
    author: 'Ines Okafor',
    date: '2026-10-19',
    readTime: 4,
    dek: 'Major platforms now default to passkeys for new accounts. Passwords are not gone, but they are finally optional.',
    seoDescription: 'Passkeys are showing up in everyday accounts. What they replace, where they already work, and what still depends on a password.',
    tags: ['passkeys', 'identity', 'authentication', 'webauthn'],
    body: [
      { type: 'p', text: 'Passkeys replace a shared secret with a key pair bound to a specific site. There is nothing to phish because there is nothing to type. This autumn, several of the largest consumer platforms made them the default sign-in for new accounts.' },
      { type: 'p', text: 'The hard problem now is recovery: what happens when the device holding your keys is lost. Expect that to be the next battleground.' },
    ],
  },
  {
    slug: 'regulators-target-data-brokers',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'Regulators Turn Their Attention to Data Brokers',
    seoTitle: 'Regulators Target Data Brokers',
    section: 'news',
    category: 'Policy',
    author: 'Mara Ellison',
    date: '2026-10-07',
    readTime: 6,
    dek: 'New rules would require brokers to register, disclose their sources and honour deletion requests within thirty days.',
    seoDescription: 'How regulators are starting to treat data-broker and people-search businesses, and what that could change for personal information sold online.',
    tags: ['policy', 'data brokers', 'privacy', 'regulation'],
    body: [
      { type: 'p', text: 'Data brokers sit in the least visible corner of the information economy, buying and selling location trails and purchase histories assembled from apps and loyalty programmes. A proposed set of rules would, for the first time, require them to say where their data comes from.' },
    ],
  },
  {
    slug: 'threat-modeling-for-normal-people',
    hideFromSection: true,
    noindex: true,
      placeholder: false,
    title: 'Threat Modeling for Normal People',
    seoTitle: 'Threat Modeling for Normal People',
    section: 'analysis',
    category: 'Commentary',
    author: 'Theo Barrow',
    date: '2026-09-22',
    readTime: 13,
    dek: 'Security advice fails when it ignores who you are. Four questions that make every other decision easier.',
    seoDescription: 'A plain way to decide which security steps actually matter for you, without treating every risk as equally urgent.',
    tags: ['threat modeling', 'personal security', 'commentary'],
    body: [
      { type: 'p', text: 'Threat modeling sounds like something done in a conference room with a whiteboard. In practice it is four plain questions: what do I have, who might want it, how bad would losing it be, and how much effort am I willing to spend protecting it?' },
      { type: 'list', items: ['What am I protecting?', 'From whom?', 'What happens if I fail?', 'What can I realistically do?'] },
      { type: 'p', text: 'Answer those honestly and most of the noise in security advice falls away.' },
    ],
  },
  {
    slug: 'review-hardware-security-keys-2026',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'Review: Hardware Security Keys in 2026',
    seoTitle: 'Hardware Security Keys, Reviewed 2026',
    section: 'tools',
    category: 'Review',
    author: 'Ines Okafor',
    date: '2026-09-30',
    readTime: 7,
    dek: 'We carried five FIDO2 keys for a month. The best one is the one you will actually keep on your keyring.',
    seoDescription: 'What hardware security keys do that an authenticator app cannot, and how to choose one for the accounts you already have.',
    tags: ['hardware keys', 'fido2', 'review', 'authentication'],
    body: [
      { type: 'p', text: 'Hardware keys remain the strongest protection most people can add to an account. The differences between them are smaller than marketing suggests: connector type, durability and whether they store passkeys on the device.' },
      { type: 'p', text: 'Buy two. Register both. Keep one somewhere safe. That advice has not changed in years, and it is still the most important part of this review.' },
    ],
  },
  {
    slug: 'a-minimal-privacy-browser-setup',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'A Minimal Privacy Browser Setup',
    seoTitle: 'A Minimal Privacy Browser Setup',
    section: 'tools',
    category: 'Recommendations',
    author: 'Theo Barrow',
    date: '2026-08-18',
    readTime: 5,
    dek: 'Three settings and one extension that do more than a dozen add-ons ever will.',
    seoDescription: 'A simple browser setup that cuts tracking without turning everyday browsing into a project.',
    tags: ['browser', 'privacy', 'extensions', 'tools'],
    body: [
      { type: 'p', text: 'Every extension you install is code with access to your browsing. The best privacy setup is short: block third-party cookies, enable HTTPS-only mode, use a reputable content blocker, and stop there.' },
    ],
  },
  {
    slug: 'how-to-audit-your-accounts-in-an-afternoon',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'How to Audit Your Accounts in an Afternoon',
    seoTitle: 'How to Audit Your Accounts in an Afternoon',
    section: 'guides',
    category: 'Tutorial',
    author: 'Mara Ellison',
    date: '2026-10-12',
    readTime: 15,
    dek: 'A step-by-step walkthrough for finding forgotten accounts, rotating weak passwords and turning on two-factor where it counts.',
    seoDescription: 'A short checklist for reviewing the accounts you already have: old logins, recovery options, and the access you no longer need.',
    tags: ['tutorial', 'accounts', 'passwords', '2fa'],
    body: [
      { type: 'p', text: 'Set aside three hours, a cup of something warm and your password manager. By the end you will know where your important accounts are and how they are protected.' },
      { type: 'h2', text: 'Step one: inventory' },
      { type: 'p', text: 'Search your email for "welcome", "verify your email" and "receipt". Every hit is an account. List them.' },
      { type: 'h2', text: 'Step two: triage' },
      { type: 'list', items: ['Email and phone carrier first: they reset everything else.', 'Banking and payments second.', 'Everything else, then delete what you no longer use.'] },
    ],
  },
  {
    slug: 'encrypting-your-backups',
      placeholder: false,
    hideFromSection: true,
    noindex: true,
    title: 'Encrypting Your Backups, Properly',
    seoTitle: 'Encrypting Your Backups',
    section: 'guides',
    category: 'Tutorial',
    author: 'Theo Barrow',
    date: '2026-07-27',
    readTime: 11,
    dek: 'Backups are only half a plan if anyone who finds the drive can read them.',
    seoDescription: 'Why a backup is not a backup if anyone with the file can read it, and how to encrypt copies you actually store.',
    tags: ['backups', 'encryption', 'tutorial'],
    body: [
      { type: 'p', text: 'A backup protects you from loss. An encrypted backup also protects you from theft. The extra step costs a few minutes and one password you must not forget.' },
      { type: 'code', text: '# restic: initialise an encrypted repository and back up your home folder\nrestic init --repo /Volumes/Backup/restic\nrestic -r /Volumes/Backup/restic backup ~/' },
    ],
  },
  {
    slug: 'how-to-spot-a-phish-before-you-click',
    title: 'How to Spot a Phish Before You Click',
    seoTitle: 'How to Spot a Phish Before You Click',
    section: 'guides',
    category: 'Awareness',
    placeholder: false,
    thumb: 'guidePhishing',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-21',
    readTime: 5,
    dek: 'Phishing is the most reported cybercrime in the FBI\u2019s latest annual numbers. Here are the signs to look for in email and text, what to do when something feels off, what to do if you already clicked, and the setting that protects you when you miss one.',
    seoDescription: 'How to recognize phishing emails, texts and QR codes, and what to do if you already clicked, without the usual scare tactics.',
    tags: ['phishing', 'smishing', 'vishing', 'awareness', 'training', 'mfa', 'email security'],
    body: [
      { type: 'p', text: 'Phishing is when someone pretends to be a person or company you trust so you will click a link, open an attachment or hand over information. CISA, the U.S. Cybersecurity and Infrastructure Security Agency, says the bait usually arrives as an email, a text, a direct message on social media or a phone call, and is designed to look like it came from someone you would answer.' },
      { type: 'p', text: 'It still works. In the FBI\u2019s 2025 Internet Crime Report, phishing and spoofing was the most reported crime type, with 191,561 complaints to the bureau\u2019s Internet Crime Complaint Center (IC3). Phishing is also how bigger schemes start. CISA, the NSA, the FBI and MS-ISAC call it phase one of the attack cycle, the point where stopping an attacker is cheapest.' },
      { type: 'p', text: 'The target is also moving. Verizon\u2019s 2026 Data Breach Investigations Report says people have gotten better at spotting phishing emails, so attackers are shifting to phones. Verizon says people are often more likely to fall for a fake text or scam call than for a traditional email.' },
      { type: 'h2', text: 'The signs to look for' },
      { type: 'list', items: [
        'Urgency or emotion. CISA puts this first: messages that claim something bad will happen if you do not respond immediately.',
        'A request for personal or financial information, a password or a code. Treat any message that asks for those as suspect until you have checked it another way.',
        'A sender or link that is almost right. Attackers alter or drop a character in a familiar name, or use a different domain, such as .net instead of .com. CISA\u2019s example is \u201camazan.com.\u201d On a computer, hover over a link before clicking. On a phone, press and hold to preview it. Shortened links hide where they go.',
        'A generic greeting and no real contact details, such as \u201cDear Valued Customer\u201d with no name or phone number in the signature.',
        'An attachment you did not expect, especially one paired with a deadline. CISA calls unsolicited attachments a common way to deliver malware.',
      ] },
      { type: 'p', text: 'One sign no longer works: bad grammar. CISA notes that in the era of AI, some phishing emails have perfect spelling and grammar. Look for the other signs instead.' },
      { type: 'h2', text: 'Texts, calls and QR codes' },
      { type: 'p', text: 'Phishing by text is called smishing, and phishing by phone is vishing. CISA warns that a link in a text can open a website, start an email or dial a number with one tap. It also notes that caller ID is easy to fake on internet-based phone services, so a familiar number on your screen proves nothing.' },
      { type: 'p', text: 'In May 2025 the FBI warned of a campaign that used texts and AI-generated voice messages to impersonate senior U.S. officials. The messages built rapport first, then sent a link that claimed to move the conversation to another messaging app. That link was the trap.' },
      { type: 'p', text: 'Treat a QR code the same way you treat a link you cannot read. If one shows up in an unexpected email, letter or flyer and leads to a login or payment page, close it and go to the site yourself.' },
      { type: 'h2', text: 'If something feels off' },
      { type: 'list', items: [
        'Do not click links, open attachments or call numbers in the message.',
        'Check it another way. Type the company\u2019s address yourself, or use the phone number from its official website or from a statement you already have. If a friend sends something strange, text or call them on a number you already know.',
        'Report it. Use the \u201creport phishing\u201d or \u201creport spam\u201d option in your email or messaging app. At work, use your organization\u2019s report button or tell IT.',
        [
          'You can also forward suspicious emails to the Anti-Phishing Working Group at ',
          { href: 'mailto:reportphishing@apwg.org', text: 'reportphishing@apwg.org' },
          '. APWG says forwarding as an attachment gives its members more detail to trace the site.',
        ],
        'Then delete it. CISA says not to reply or click anything, including an \u201cunsubscribe\u201d link.',
      ] },
      { type: 'h2', text: 'If you already clicked' },
      { type: 'list', items: [
        'Act quickly, and do not be embarrassed. Fast reporting is what limits the damage.',
        'If you typed a password, change it on the real site, and everywhere else you used the same one. Turn on multi-factor authentication (MFA) while you are there.',
        'If you gave card or bank details, call your bank on the number on the back of your card.',
        'If money already moved, the FBI says time is of the essence: contact your bank right away to ask for a recall of the funds, and file a complaint at ic3.gov, whatever the amount.',
        'At work, tell IT or security now, even if nothing seems to have happened.',
        [
          'Afterward, take stock of your accounts. Our guide ',
          { href: '/article/how-to-audit-your-accounts-in-an-afternoon/', text: 'How to Audit Your Accounts in an Afternoon' },
          ' walks through it.',
        ],
      ] },
      { type: 'h2', text: 'The backstop: phishing-resistant MFA' },
      { type: 'p', text: 'MFA means needing more than a password to log in. It is the reason a stolen password is often not enough. But CISA warns that not all MFA is equal. A fake login page can collect your password and the six-digit code from your authenticator app at the same time. Attackers also use \u201cpush bombing,\u201d sending approval prompts until someone taps Accept, and SIM swapping, where they talk a carrier into moving your phone number to their SIM card.' },
      { type: 'p', text: 'CISA calls phishing-resistant MFA, such as FIDO/WebAuthn security keys, the gold standard, because it will not hand a code to a fake site. It is also clear that any form of MFA is better than none. If you get an MFA prompt you did not ask for, deny it and change your password. Someone already has it.' },
      { type: 'p', text: 'You will not catch every phish. Nobody does. The goal is to slow down on the messages that rush you, check them another way, and set up your accounts so that one bad click does not open everything.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cisa.gov/secure-our-world/recognize-and-report-phishing', text: 'CISA, Secure Our World: Recognize and Report Phishing' }],
        [{ href: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks', text: 'CISA: Avoiding Social Engineering and Phishing Attacks' }],
        [{ href: 'https://www.cisa.gov/resources-tools/resources/phishing-guidance-stopping-attack-cycle-phase-one', text: 'CISA, NSA, FBI and MS-ISAC: Phishing Guidance: Stopping the Attack Cycle at Phase One (Oct. 2023)' }],
        [{ href: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf', text: 'CISA: Implementing Phishing-Resistant MFA, fact sheet (Oct. 2022)' }],
        [{ href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf', text: 'FBI Internet Crime Complaint Center: 2025 Internet Crime Report' }],
        [{ href: 'https://www.ic3.gov/PSA/2025/PSA250515', text: 'FBI IC3: Senior US Officials Impersonated in Malicious Messaging Campaign (May 15, 2025)' }],
        [{ href: 'https://www.verizon.com/business/resources/reports/dbir/', text: 'Verizon: 2026 Data Breach Investigations Report' }],
        [{ href: 'https://apwg.org/reportphishing/', text: 'Anti-Phishing Working Group: Report Phishing' }],
      ] },
    ],
  },
  {
    slug: 'social-engineering-the-call-the-text-the-urgent-wire-request',
    title: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request',
    seoTitle: 'Social Engineering: Calls, Texts, Wires',
    section: 'guides',
    category: 'Awareness',
    placeholder: false,
    thumb: 'guideSocialEngineering',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-21',
    readTime: 5,
    dek: 'Attackers do not always break in. Often they ask, politely and urgently, and someone says yes. How business email compromise, fake help-desk calls and AI voice scams work, and the habit that stops most of them: check another way.',
    seoDescription: 'How social engineering works on a call, in a text, or as an urgent wire request, and the habits that stop you from going along with it.',
    tags: ['social engineering', 'business email compromise', 'vishing', 'smishing', 'help desk', 'awareness', 'training'],
    body: [
      { type: 'p', text: 'CISA defines a social engineering attack as one where the attacker uses human interaction, meaning social skills, to get or compromise information about an organization or its systems. The attacker may seem respectable. They might claim to be a new employee, a repair person or a researcher, and even offer credentials to back it up. If one person will not give them enough, they ask someone else and use what the first person said to sound more believable.' },
      { type: 'p', text: [
        'Phishing is one form of social engineering, and it has ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'its own guide' },
        '. This one covers the rest: the email from someone you work with, the call from \u201cIT,\u201d and the text from a voice you think you know.',
      ] },
      { type: 'h2', text: 'Business email compromise' },
      { type: 'p', text: 'Business email compromise, or BEC, is an email that gets someone to send money where it should not go. The FBI describes it as a scam aimed at the businesses and individuals who handle legitimate payment requests. It is often carried out by taking over a real business or personal email account, through social engineering or a computer intrusion, and then using it to request transfers. Some versions ask for employees\u2019 personal information to open the door to other accounts.' },
      { type: 'p', text: 'It is one of the most expensive crimes the FBI tracks. Its 2025 Internet Crime Report lists 24,768 BEC complaints with $3,046,598,558 in reported losses, second only to investment fraud. In a 2024 public service announcement, the FBI counted 305,033 BEC incidents worldwide between October 2013 and December 2023, with more than $55 billion in exposed losses.' },
      { type: 'p', text: 'The common thread is a request to move money, or to change where money goes. The FBI\u2019s prevention advice:' },
      { type: 'list', items: [
        'Verify any request to change account or payment information through a second channel, such as a phone number you already have, not one in the email.',
        'Check that links and sender addresses really belong to the business they claim to be from. Look for small misspellings, especially on a phone, where the full address is often hidden.',
        'Do not send login credentials or personal information by email, even when the request looks legitimate.',
        'Use a unique password for every service.',
      ] },
      { type: 'p', text: 'If money has already gone out, the FBI says time is of the essence. Call your bank right away to ask for a recall of the funds, and file a complaint at ic3.gov regardless of the amount. Speed matters. In 2025, the FBI\u2019s Recovery Asset Team worked 3,900 incidents involving $1,163,919,846 in attempted theft and froze $679,013,183 of it, a 58% success rate.' },
      { type: 'h2', text: 'The help-desk call' },
      { type: 'p', text: 'A November 2023 joint advisory from the FBI and CISA, updated since, describes how the criminal group known as Scattered Spider gets in. It goes after large companies and the IT help desks that support them. According to the advisory, its members have:' },
      { type: 'list', items: [
        'Posed as company IT or help-desk staff, by phone or text, to get employees\u2019 credentials.',
        'Directed employees to run remote access tools that gave the attackers a way in.',
        'Made several calls over time, first learning how the help desk handles password resets, then gathering details about a specific employee, then calling to convince the help desk to reset that person\u2019s password or move their MFA to a new device.',
        'Used push bombing and SIM swaps to get around MFA, and personal details from social media to sound convincing.',
      ] },
      { type: 'p', text: 'The defense is mostly habit. If someone calls claiming to be IT, hang up and call your help desk on the number you already know. Never read a password or MFA code to anyone, and do not install software because a caller asked you to. Deny MFA prompts you did not start, and report them. If you work a help desk, confirm who you are talking to through a number or channel already on file before you reset a password or change someone\u2019s MFA. The advisory recommends phishing-resistant MFA, such as FIDO/WebAuthn, because push bombing and SIM swaps do not work against it.' },
      { type: 'h2', text: 'Texts and AI-generated voices' },
      { type: 'p', text: 'In May 2025, the FBI warned that since April of that year, criminals had been sending texts and AI-generated voice messages impersonating senior U.S. officials. The goal was to build rapport, then send a link that supposedly moved the conversation to another messaging platform and was really a way into the target\u2019s accounts. The FBI said AI-generated voices can sound nearly identical to the real person.' },
      { type: 'p', text: 'Impersonation is not limited to officials. In the FBI\u2019s 2025 report, government impersonation scams drew 32,424 complaints and $797,943,193 in losses. Tech and customer support scams drew 47,794 complaints and $2,134,675,818 in losses. The FBI also tagged 22,364 complaints as AI-related.' },
      { type: 'p', text: 'The FBI\u2019s advice for spotting a fake:' },
      { type: 'list', items: [
        'Research the number, organization or person contacting you, then find their number yourself and call back.',
        'Look closely at email addresses, phone numbers, links and spelling. Scammers rely on small differences.',
        'If someone you know contacts you from a new number or app, confirm it through a channel you have used with them before.',
        'Never share sensitive information, or a friend\u2019s or colleague\u2019s contact details, with someone you have only met online or over the phone, and do not send them money.',
      ] },
      { type: 'h2', text: 'The habit that stops most of it' },
      { type: 'p', text: 'Every attack in this guide depends on you answering through the channel the attacker controls: their email thread, their phone call, their link. So the fix is the same each time. When a message is urgent, asks for money, a password, a code or inside information, or tries to move you somewhere new, stop and check it another way. CISA adds one more: do not share details about your organization, including its structure or networks, unless you are sure the person asking has the authority to know.' },
      { type: 'p', text: 'A real colleague or company will wait the two minutes it takes to call back. A scammer is counting on you not to.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cisa.gov/news-events/news/avoiding-social-engineering-and-phishing-attacks', text: 'CISA: Avoiding Social Engineering and Phishing Attacks' }],
        [{ href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf', text: 'FBI Internet Crime Complaint Center: 2025 Internet Crime Report' }],
        [{ href: 'https://www.ic3.gov/PSA/2024/PSA240911', text: 'FBI IC3: Business Email Compromise: The $55 Billion Scam (Sept. 11, 2024)' }],
        [{ href: 'https://www.ic3.gov/PSA/2025/PSA250515', text: 'FBI IC3: Senior US Officials Impersonated in Malicious Messaging Campaign (May 15, 2025)' }],
        [{ href: 'https://www.cisa.gov/news-events/cybersecurity-advisories/aa23-320a', text: 'FBI and CISA joint advisory AA23-320A: Scattered Spider' }],
        [{ href: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf', text: 'CISA: Implementing Phishing-Resistant MFA, fact sheet (Oct. 2022)' }],
      ] },
    ],
  },
  {
    slug: 'ransomware-how-it-gets-in-and-how-to-stay-recoverable',
    title: 'Ransomware: How It Gets In and How to Stay Recoverable',
    seoTitle: 'How Ransomware Gets In, and Recovery',
    section: 'guides',
    category: 'Awareness',
    placeholder: false,
    thumb: 'guideRansomware',
    caption: 'Illustration / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-11-21',
    readTime: 4,
    dek: 'Ransomware rarely comes out of nowhere. It gets in through a phishing email, a stolen password or a system that never got patched. How it gets in, what the FBI and CISA say to do first, and how to make sure you can recover without paying.',
    seoDescription: 'How ransomware usually gets into a network, what to do if it does, and the backups and habits that make recovery possible without paying.',
    tags: ['ransomware', 'patching', 'vulnerability management', 'backups', 'incident response', 'awareness', 'training'],
    body: [
      { type: 'p', text: 'NIST defines ransomware as an attack where criminals encrypt an organization\u2019s data and demand payment to restore access. Many now steal the data first and demand a second payment not to publish it. CISA notes that attackers often exfiltrate data and threaten to release it before ransoming the network, to pile on pressure.' },
      { type: 'p', text: 'The FBI received more than 3,600 ransomware complaints in 2025, with reported losses of more than $32 million. The bureau is clear that this undercounts the cost. The figure usually leaves out lost business, time, wages, files, equipment and outside recovery help, and some victims report no loss amount at all. The most reported variants hit critical manufacturing, healthcare and government facilities hardest.' },
      { type: 'p', text: 'Verizon\u2019s 2026 Data Breach Investigations Report adds two trends. Software vulnerabilities have overtaken stolen passwords as the top way attackers get in. And ransom payouts are shrinking, with businesses frequently choosing not to pay.' },
      { type: 'h2', text: 'How it gets in' },
      { type: 'p', text: 'CISA\u2019s #StopRansomware Guide, written with the FBI, the NSA and MS-ISAC, organizes its prevention advice around the common ways in:' },
      { type: 'list', items: [
        'Internet-facing vulnerabilities and misconfigurations, such as unpatched software or remote desktop left exposed to the internet.',
        'Compromised credentials: stolen or guessed passwords on accounts without strong MFA.',
        'Phishing.',
        'Precursor malware: an earlier infection that later opens the door to ransomware.',
        'Advanced forms of social engineering.',
        'Third parties and managed service providers whose access reaches into your network.',
      ] },
      { type: 'p', text: 'NIST\u2019s small business guidance gives a typical sequence. Someone clicks a malicious link and runs the file it downloads. The ransomware uses vulnerabilities to spread to other computers, then encrypts files on all of them at once and puts a payment demand on every screen.' },
      { type: 'h2', text: 'Patching is ransomware defense' },
      { type: 'p', text: 'This is the part of security I work in every day, and it is the least glamorous. In its 2025 report, the FBI calls timely patching one of the most efficient and cost-effective steps an organization can take to reduce its exposure, and says to prioritize known exploited vulnerabilities in internet-facing systems.' },
      { type: 'p', text: 'CISA makes that easier. Its Known Exploited Vulnerabilities (KEV) catalog is what CISA calls the authoritative source of vulnerabilities that have been exploited in the wild, and it tells organizations to use the catalog as an input to how they prioritize patching. If you cannot patch everything this week, start with whatever is internet-facing and listed in KEV. CISA also says not to expose services such as remote desktop to the internet at all.' },
      { type: 'p', text: [
        'For the longer case, read ',
        { href: '/article/why-patching-still-matters/', text: 'Why Patching Still Matters' },
        '.',
      ] },
      { type: 'h2', text: 'What to put in place now' },
      { type: 'p', text: 'The FBI\u2019s 2025 report and CISA\u2019s guide agree on the core list:' },
      { type: 'list', items: [
        'Backups that ransomware cannot reach. Keep them offline or off-site, encrypted and immutable, meaning they cannot be changed or deleted, and test restoring from them. CISA explains why offline matters: many ransomware variants look for reachable backups and delete or encrypt them.',
        'Phishing-resistant MFA everywhere you can, especially on email, VPNs and accounts that reach critical systems.',
        'No default passwords. Audit admin accounts and give people only the access their job needs.',
        'Patching, starting with known exploited vulnerabilities on internet-facing systems.',
        'Network segmentation, so one infected machine cannot reach everything.',
        'Logging and endpoint detection and response (EDR) tools that can spot an attacker moving between machines.',
        'An awareness and training program that teaches people how to recognize and report phishing and other suspicious activity.',
      ] },
      { type: 'p', text: [
        'Backups are only half a plan if anyone who finds the drive can read them. See ',
        { href: '/article/encrypting-your-backups/', text: 'Encrypting Your Backups, Properly' },
        '.',
      ] },
      { type: 'h2', text: 'If it happens' },
      { type: 'p', text: 'CISA\u2019s response checklist starts with containment:' },
      { type: 'list', items: [
        'Work out which systems are affected and isolate them immediately. If many are hit, take the network offline at the switch. If you cannot, unplug affected devices or take them off Wi-Fi.',
        'Talk out of band, by phone rather than company email or chat. CISA warns that attackers may be watching your communications to see whether they have been noticed.',
        'Preserve evidence before you wipe anything: system images, memory captures and logs.',
        'Report it to CISA, your local FBI field office, the FBI\u2019s IC3 or the U.S. Secret Service, and ask for help. CISA says to ask federal law enforcement about possible decryptors, because researchers have found flaws in some ransomware variants\u2019 encryption.',
        'Before you restore from backups, make sure the malware that dropped the ransomware is gone, or you may be reinfected.',
      ] },
      { type: 'p', text: 'At home the steps are simpler: disconnect the device from the internet, do not pay, and report it at ic3.gov.' },
      { type: 'h2', text: 'About paying' },
      { type: 'p', text: 'NIST\u2019s small business guidance puts it plainly: paying can be very expensive, and there is no guarantee you will ever get your data back. If customer data was stolen, state breach notification laws may apply whether or not you pay. The real answer to ransomware is being able to restore without the attacker\u2019s help. That means patched systems, strong MFA and backups you have actually tested.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cisa.gov/stopransomware/ransomware-guide', text: 'CISA, FBI, NSA and MS-ISAC: #StopRansomware Guide' }],
        [{ href: 'https://www.cisa.gov/stopransomware/report-ransomware', text: 'CISA: Report Ransomware' }],
        [{ href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', text: 'CISA: Known Exploited Vulnerabilities Catalog' }],
        [{ href: 'https://www.ic3.gov/AnnualReport/Reports/2025_IC3Report.pdf', text: 'FBI Internet Crime Complaint Center: 2025 Internet Crime Report' }],
        [{ href: 'https://csrc.nist.gov/pubs/ir/8374/r1/final', text: 'NIST IR 8374 Rev. 1: Ransomware Risk Management: A Cybersecurity Framework 2.0 Community Profile' }],
        [{ href: 'https://www.nist.gov/itl/smallbusinesscyber/guidance-topic/ransomware', text: 'NIST Small Business Cybersecurity Corner: Ransomware' }],
        [{ href: 'https://www.verizon.com/business/resources/reports/dbir/', text: 'Verizon: 2026 Data Breach Investigations Report' }],
      ] },
    ],
  },
  {
    slug: 'multi-factor-authentication-guide-2026',
    title: 'MFA Without the Lockout: Moving Off Text Codes',
    seoTitle: 'MFA Guide: Passkeys and Security Keys',
    section: 'guides',
    category: 'Awareness',
    placeholder: false,
    thumb: 'guideMfa',
    caption: 'Photo: “Hardware Authentication Security Keys (Yubico Yubikey 4 and Feitian MultiPass FIDO)” by Tony Webster, CC BY 2.0, via Wikimedia Commons (keys cut out, rearranged, converted to black and white) / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-25',
    readTime: 7,
    dek: 'A text-message code beats a password alone, but it is the second factor to move off first. How to switch to an authenticator app, a passkey or a hardware security key, which five accounts to do first, and how to avoid locking yourself out.',
    seoDescription: 'How to move from SMS codes to authenticator apps, passkeys and security keys, lock your phone number, and keep a way back into your accounts.',
    tags: ['mfa', 'two-factor authentication', 'passkeys', 'security keys', 'sim swap', 'authentication', 'awareness'],
    body: [
      { type: 'p', text: 'A password is one thing to steal. Multi-factor authentication (MFA), sometimes called two-factor or 2-Step Verification, asks for a second proof before anyone gets in: a code, a tap, a fingerprint or a physical key. If you have it turned on anywhere, good. The next question is which kind.' },
      { type: 'p', text: ['Plenty of people get their second factor as a text message. That is better than a password alone, and ', { href: 'https://www.cisa.gov/MFA', text: 'CISA' }, ', the U.S. Cybersecurity and Infrastructure Security Agency, is clear that any MFA is better than none. It is also the option to move off first. So do not switch texts off today. Add something stronger, prove it works, save your way back in, and then remove the text.'] },
      { type: 'h2', text: 'Why the text code is the weak link' },
      { type: 'p', text: 'Your phone number is not really yours in the way a key is. A carrier can move it. In a SIM swap, a criminal talks a carrier into moving your number to a SIM they control. In port-out fraud, they transfer the number to a different carrier. Either way, your calls and texts, login codes included, start arriving on their phone.' },
      { type: 'p', text: 'The second problem needs no carrier at all. A fake login page asks for your password, then asks for the code you just received, and passes both to the real site while the code is still good. You did everything you normally do. You just did it on the wrong page.' },
      { type: 'p', text: ['The National Institute of Standards and Technology (NIST) treats codes sent over the phone network as a ', { href: 'https://pages.nist.gov/800-63-4/sp800-63b.html', text: '“restricted” authenticator' }, ': still allowed, with extra conditions, because of the risk. NIST also says that any method where you type a code in by hand, texted or generated by an app, does not count as phishing-resistant. CISA’s guidance for people who are likely targets is blunter: do not use SMS as a second factor.'] },
      { type: 'h2', text: 'Three better options' },
      { type: 'p', text: 'Authenticator apps. The app on your phone generates a short code that changes on a timer, often called TOTP (time-based one-time password). Setup is usually scanning a QR code. Nothing is texted to you, so moving your number does not hand over your codes. A fake page can still ask you to type one in. Use an app where a site offers nothing stronger.' },
      { type: 'p', text: 'Passkeys. A passkey replaces the typed secret with a cryptographic key tied to the real website or app. You unlock it the way you unlock your device, with a fingerprint, face or PIN. There is no code to read out and nothing for a look-alike site to collect. Some passkeys sync across your devices through a cloud account, and some stay on one device. For most people, on most personal accounts, this is the one to choose when it is offered.' },
      { type: 'p', text: 'Hardware security keys. A small device you plug in or tap against your phone, built on the FIDO2 standard. The key stays on the device and does not sync anywhere. CISA calls FIDO-based login the strongest form of MFA and rates hardware keys above passkeys where they are practical. Use them for the accounts that would hurt most to lose, for admin accounts at work, and if you have reason to think someone is targeting you. Check that the key fits your devices (USB-A, USB-C, NFC) and that it supports FIDO2 before you buy.' },
      { type: 'p', text: ['If a site only offers app prompts, choose number matching, where you type the number on the login screen into your phone. It stops the trick of sending you prompt after prompt until you tap Approve. CISA’s ', { href: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf', text: 'fact sheet' }, ' ranks app codes and number matching as the fallbacks when phishing-resistant MFA is not available, and text or voice codes as the last resort.'] },
      { type: 'h2', text: 'The five accounts to lock down first' },
      { type: 'p', text: 'You do not have to do everything this weekend. Start where a break-in spreads.' },
      { type: 'list', items: [
        'Primary email. Password reset links for your other accounts usually land here. Use a passkey or security key.',
        'Password manager. It holds everything else. Use the strongest option it offers, and keep its recovery kit or code somewhere you can reach without it.',
        'Mobile carrier. Set an account PIN or passcode, then turn on the SIM lock and the number port lock. New FCC rules required wireless providers to offer account locks at no cost, for SIM changes by December 17, 2026, and for port-outs by December 18, 2026. The locks are not automatically on for everyone, so go find the setting or call and ask for both.',
        'Bank and financial accounts. Turn on the best option the bank offers, even if that is only text codes, and add alerts for logins and transfers.',
        'Work and cloud accounts. Follow your employer’s rules and ask IT whether security keys or passkeys are supported. Do the same for the cloud storage that holds your photos and documents.',
      ] },
      { type: 'h2', text: 'How not to lock yourself out' },
      { type: 'p', text: 'Most MFA regret comes from a lost, broken or wiped phone. Plan for that day before it happens.' },
      { type: 'list', items: [
        ['Save recovery codes offline. Print them or write them down and keep them where you keep your passport. Google, for example, gives you a set of ', { href: 'https://support.google.com/accounts/answer/1187538', text: '10 backup codes' }, ', and each one works once. Do not leave the only copy on the phone you are protecting against losing.'],
        'Register two ways in. A second security key kept somewhere else, or a passkey on a second device, or an authenticator app alongside a key.',
        ['Know where your app codes live. Some authenticator apps back up or sync and some do not. ', { href: 'https://support.google.com/accounts/answer/1066447', text: 'Google Authenticator' }, ' can sync codes to your Google Account, or you can run it without one and transfer codes by QR code. If you sync, the account doing the syncing needs strong MFA of its own, and a way in that does not depend on the codes inside it.'],
        'Test before you remove anything. Sign out, then sign back in with the new method on a private window or another device. Some services make you wait before a new method is usable; Google says a new security key can take up to seven days.',
        'Do not wipe or trade in the old phone until every account on it works from the new one.',
        'Then remove SMS. Adding an app or key often leaves text codes switched on as a fallback, and an attacker will use the weakest door. Turn it off where the site lets you. Some services still use your number for account recovery, so check the recovery settings too.',
      ] },
      { type: 'p', text: ['One habit goes with all of this: never read a code to someone who calls or texts you, and deny any prompt you did not start. Then change that password, because someone may already have it. Our guide to ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'spotting a phish' }, ' covers the messages that try to get you there.'] },
      { type: 'h2', text: 'The 15-minute checklist' },
      { type: 'p', text: 'Fifteen minutes will not finish every account. It will cover the one that matters most and set up the rest.' },
      { type: 'list', items: [
        'Minutes 0 to 3: open your primary email’s security settings. Check the recovery phone and email, and remove anything you no longer control.',
        'Minutes 3 to 7: add a passkey, or an authenticator app if passkeys are not offered. If you own two security keys, register both.',
        'Minutes 7 to 9: generate recovery codes. Print or copy them and put them away.',
        'Minutes 9 to 11: sign out and back in to prove the new method works.',
        'Minutes 11 to 14: in your carrier’s app or website, set an account PIN and turn on the SIM and port locks.',
        'Minutes 14 to 15: put a date on your calendar for the other accounts: password manager, bank, work and cloud.',
      ] },
      { type: 'p', text: 'Perfect is not the goal. A passkey on your email and a locked phone number this afternoon beat a flawless plan you never start.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cisa.gov/MFA', text: 'CISA: More than a Password (multifactor authentication)' }],
        [{ href: 'https://www.cisa.gov/sites/default/files/publications/fact-sheet-implementing-phishing-resistant-mfa-508c.pdf', text: 'CISA: Implementing Phishing-Resistant MFA, fact sheet (Oct. 2022)' }],
        [{ href: 'https://www.cisa.gov/resources-tools/resources/mobile-communications-best-practice-guidance', text: 'CISA: Mobile Communications Best Practice Guidance' }],
        [{ href: 'https://pages.nist.gov/800-63-4/sp800-63b.html', text: 'NIST SP 800-63B-4: Digital Identity Guidelines, Authentication and Authenticator Management' }],
        [{ href: 'https://www.federalregister.gov/documents/2026/11/17/2026-23400/protecting-consumers-from-sim-swap-and-port-out-fraud', text: 'Federal Register: FCC SIM change rules, compliance date (Nov. 17, 2026)' }],
        [{ href: 'https://www.federalregister.gov/documents/2026/11/18/2026-23522/protecting-consumers-from-sim-swap-and-port-out-fraud', text: 'Federal Register: FCC port-out rules, compliance date (Nov. 18, 2026)' }],
        [{ href: 'https://fidoalliance.org/passkeys/', text: 'FIDO Alliance: Passkeys' }],
        [{ href: 'https://support.google.com/accounts/answer/13548313', text: 'Google Account Help: Sign in with a passkey instead of a password' }],
        [{ href: 'https://support.google.com/accounts/answer/6103523', text: 'Google Account Help: Use a security key for 2-Step Verification' }],
        [{ href: 'https://support.google.com/accounts/answer/1187538', text: 'Google Account Help: Sign in with backup codes' }],
        [{ href: 'https://support.google.com/accounts/answer/1066447', text: 'Google Account Help: Get verification codes with Google Authenticator' }],
      ] },
    ],
  },
  {
    slug: 'home-router-security-guide-2027',
    title: 'Lock Down Your Home Router in 30 Minutes',
    seoTitle: 'How to Secure Your Home Router and Wi-Fi',
    section: 'guides',
    category: 'Awareness',
    placeholder: false,
    thumb: 'guideHomeRouter',
    caption: 'Photo: “Linksys-Wireless-G-Router.jpg” by Evan-Amos, public domain, via Wikimedia Commons (cropped, cut out, tilted, converted to black and white). An older Linksys WRT54GS router, photographed in 2011 / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2027-01-01',
    readTime: 8,
    dek: 'Most home routers get set up once and forgotten. A practical walkthrough of the settings that matter: the administrator password, firmware updates, Wi-Fi encryption, guest networks and the devices connected to yours.',
    seoDescription: 'Secure your home router and Wi-Fi step by step: change passwords, update firmware, use WPA3 or WPA2, disable risky features, and check connected devices.',
    tags: ['home router', 'wi-fi', 'home network', 'wpa3', 'firmware', 'iot', 'privacy', 'awareness'],
    body: [
      { type: 'p', text: 'Your router is the box everything in the house goes through: phones, laptops, the TV, the thermostat, the camera by the door. Most of us set it up once and only look at it again when the internet goes down. Set aside half an hour and go through its settings.' },
      { type: 'p', text: ['This guide follows the basics from ', { href: 'https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5', text: 'CISA' }, ', the U.S. Cybersecurity and Infrastructure Security Agency, and the FBI. You do not need to buy anything to start, unless you find out your router no longer gets security updates.'] },
      { type: 'h2', text: 'Before you start' },
      { type: 'p', text: 'Tell the household the internet may drop for a few minutes, and do not start in the middle of a video call. You can stop after the first few steps and come back later. Reconnecting every device is usually the slow part.' },
      { type: 'p', text: 'Find the router’s label, usually on the bottom or back, and write down the model number. The label or the manufacturer’s manual will tell you how to open the settings, either through the manufacturer’s app or by typing a local address into your browser while connected to your home network.' },
      { type: 'p', text: 'If you cannot find that address, connect a computer and look up its default gateway. On Windows, type ipconfig into Command Prompt and read the Default Gateway line. On a Mac, open the details for your Wi-Fi connection and look under TCP/IP for Router. Type that address into the browser.' },
      { type: 'p', text: 'If your internet provider supplied the router, some settings may be managed from the provider’s app or locked entirely. Call the provider and ask them to check any setting you cannot reach. If you have a mesh system, the main unit’s app usually controls all of the units.' },
      { type: 'h2', text: '1. Change the administrator password' },
      { type: 'p', text: 'Your router has two different passwords, and this is where people mix them up. The Wi-Fi password lets a device join the network. The administrator password lets someone change the router’s settings. Anyone who controls those settings can change who connects and whether the router can be managed from outside your home.' },
      { type: 'p', text: ['Open the section usually called Administration, System or Account. Change the default administrator password if you have not already, and replace any reused one. Default logins may be public or printed on the device itself, as ', { href: 'https://www.cisa.gov/news-events/news/home-network-security', text: 'CISA’s home network guidance' }, ' points out. The FBI recommends ', { href: 'https://www.ic3.gov/PSA/2025/PSA250507', text: 'unique passwords of at least 16 characters' }, ' and turning off password hints. Save the new password in your password manager.'] },
      { type: 'p', text: ['If the router lets you change the administrator username and the current one is a generic default like “admin,” change that too. Some routers will not let you rename the account; that is fine. If you manage the router through a manufacturer or provider account, turn on multi-factor authentication for that account. Our guide to ', { href: '/article/multi-factor-authentication-guide-2026/', text: 'multi-factor authentication' }, ' walks through it.'] },
      { type: 'h2', text: '2. Update the firmware and check for support' },
      { type: 'p', text: ['Firmware is the software built into the router. Look for Firmware Update or Router Update, and compare the installed version with the latest one on the manufacturer’s support page for your exact model and hardware version. Install any update, and turn on automatic updates. Do not unplug the router while an update is installing. If automatic updates are not available, set a calendar reminder to check manually every month. ', { href: '/article/why-patching-still-matters/', text: 'Our patching guide' }, ' explains why these updates matter.'] },
      { type: 'p', text: ['While you are on the support page, check whether the manufacturer still supports the model. In May 2025, the FBI warned that criminals were turning old routers into proxies, relaying criminal activity through other people’s internet connections to hide who was behind it. An ', { href: 'https://www.ic3.gov/PSA/2025/PSA250507', text: 'end-of-life router' }, ' no longer gets software updates or security patches. A strong password does not fix a flaw the manufacturer will never patch.'] },
      { type: 'p', text: 'If yours is end of life, replace it. If you rent it from your internet provider, ask the provider for a current model. If you are buying your own, look for a manufacturer that publishes how long it will provide security updates and supports automatic updates. You can still work through the remaining steps on the old router while you wait, but treat those changes as temporary.' },
      { type: 'h2', text: '3. Set the Wi-Fi name, password and encryption' },
      { type: 'p', text: 'Open Wireless or Wi-Fi settings. Change the default network name, called the SSID, if it still shows the manufacturer or model. Pick something that does not identify you: no family name, street address or apartment number.' },
      { type: 'p', text: 'Then set a new Wi-Fi password, different from the administrator password. CISA suggests a passphrase of five to seven unrelated words, at least 16 characters in total. This is also the time to change it if you have shared the current password with former roommates, contractors or anyone else who no longer needs it.' },
      { type: 'p', text: ['Under Security, choose WPA3-Personal if every device you use supports it. According to the ', { href: 'https://www.wi-fi.org/discover-wi-fi/security', text: 'Wi-Fi Alliance' }, ', WPA3-Personal adds protection against password guessing. If some older devices cannot connect, try WPA2/WPA3 mixed mode, or WPA2-Personal with AES (sometimes labeled WPA2-PSK). CISA lists WPA3-Personal and WPA2 AES as the options to use.'] },
      { type: 'p', text: 'Do not choose Open, WEP, original WPA, or WPA2 with TKIP. If a menu offers “AES+TKIP” or “TKIP/AES,” choose AES only. If your router offers nothing newer than those old options, replace it. Check each band, such as 2.4 GHz and 5 GHz, if your router lists them separately.' },
      { type: 'p', text: 'Changing the name, password or encryption will disconnect your wireless devices. Reconnect your phone or laptop first, then sign back in to the router to finish.' },
      { type: 'h2', text: '4. Turn off the features you do not need' },
      { type: 'p', text: 'These settings are often under Advanced, Wireless or Administration. Names vary by manufacturer.' },
      { type: 'list', items: [
        'Remote management, also called remote administration or WAN access. Turn it off. It lets someone open the router’s settings from the internet. Some of the compromised end-of-life routers the FBI described had remote administration turned on. If you rent your router and cannot change this, ask your provider which remote access is enabled.',
        'Wi-Fi Protected Setup (WPS). Turn it off. This is the button or PIN that lets a device join without typing the Wi-Fi password. CISA warns that the PIN method has a design flaw that makes the PIN easier to guess. Enter the Wi-Fi password instead.',
        'Universal Plug and Play (UPnP). Turn it off. UPnP lets devices and apps set up connections automatically, and CISA notes that malware inside a network can use it to bypass the router’s firewall and spread to other devices.',
      ] },
      { type: 'p', text: 'After turning these off, test the things you actually use, such as a game console or a video doorbell. If something breaks, check the manufacturer’s manual for a specific fix before turning a feature back on. While you are in these settings, confirm the router’s firewall is on, and remove any port-forwarding rules or DMZ setting you do not recognize or no longer need.' },
      { type: 'h2', text: '5. Move guests and smart devices to a separate network' },
      { type: 'p', text: ['Turn on Guest Wi-Fi and give it its own name and password, with WPA3-Personal or WPA2 AES. Give visitors the guest password instead of your main one. CISA also recommends ', { href: 'https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5', text: 'putting smart home devices on the guest network' }, ' when all they need is internet access: smart plugs, bulbs, speakers and similar gadgets. Some routers call this an IoT network. If there is an option like “Allow guests to access my local network,” turn it off.'] },
      { type: 'p', text: 'Keep your computers and phones on the main network. Try casting to the TV or printing after you move things. If a device stops working because it needs to talk to another device in the house, check whether the router offers a dedicated IoT network with more control. Keep updating the smart devices themselves; a separate network does not replace their updates.' },
      { type: 'h2', text: '6. Check DNS settings' },
      { type: 'p', text: ['DNS is the directory service that turns a website name into the address your device connects to. Your router usually passes its DNS settings to the phones and computers on your network. In April 2026, the ', { href: 'https://www.ic3.gov/PSA/2026/PSA260407', text: 'FBI warned' }, ' that Russian military hackers had compromised routers and changed these settings, pointing connected devices to DNS servers the attackers controlled.'] },
      { type: 'p', text: 'Look under Internet, WAN or DHCP for DNS. If you never changed it, expect to see automatic settings from your provider or the provider’s own servers. If you see an address you do not recognize, compare it with your provider’s documentation, or with the DNS service you chose yourself. An unfamiliar address is not automatically malicious, so check before you change it.' },
      { type: 'p', text: 'Leaving DNS on the automatic setting from your provider is reasonable. If you prefer another service, get its settings directly from that service’s official website and read its privacy policy. Write down the original setting first. Changing DNS does not replace the steps above, and it does not make all of your browsing private. If a browser warns you about a website’s security certificate, close the page rather than clicking through.' },
      { type: 'h2', text: '7. Review the connected devices list' },
      { type: 'p', text: 'Open the list named Connected Devices, Attached Devices, Clients or Device List. Go through both the main network and the guest network. Rename the devices you recognize so this is easier next time.' },
      { type: 'p', text: 'Some entries will have unhelpful names. Phones and laptops can use private or randomized Wi-Fi addresses, and a router may list devices that connected earlier but are now offline. Compare the address in the router list with the Wi-Fi address shown in that device’s settings, or disconnect devices one at a time to see which entry goes offline.' },
      { type: 'p', text: 'If a device still does not belong, block it if your router allows that, and change the Wi-Fi password for the network it joined. The FBI lists unrecognized changes to settings, overheating and connectivity problems as common signs that a router may be infected, though each can have an ordinary cause. If you suspect trouble, apply updates, change your passwords and reboot the router. If the problem continues, contact the manufacturer or your provider about a factory reset or replacement. A factory reset restores the defaults, so you will need to set everything up again.' },
      { type: 'h2', text: 'The 30-minute checklist' },
      { type: 'list', items: [
        'Minutes 0 to 5: open the router settings and check the model’s support status. Update the firmware and turn on automatic updates.',
        'Minutes 5 to 9: change the administrator password and save it in your password manager.',
        'Minutes 9 to 15: set the Wi-Fi name and password, choose WPA3-Personal or WPA2 AES, and reconnect your own phone or laptop.',
        'Minutes 15 to 19: turn off remote management, WPS and UPnP. Confirm the firewall is on.',
        'Minutes 19 to 24: set up the guest network and move smart devices onto it.',
        'Minutes 24 to 30: check DNS, review connected devices, save any remaining changes, and sign out of the router settings.',
      ] },
      { type: 'p', text: 'A firmware update or a house full of devices can stretch this past half an hour. Finish reconnecting everything later if you need to. Keep the router somewhere strangers cannot easily reach its reset button, and check the firmware and device list again in a few months.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.cisa.gov/audiences/high-risk-communities/projectupskill/module5', text: 'CISA: Module 5, Securing Your Home Wi-Fi' }],
        [{ href: 'https://www.cisa.gov/news-events/news/home-network-security', text: 'CISA: Home Network Security (Feb. 1, 2021)' }],
        [{ href: 'https://www.ic3.gov/PSA/2025/PSA250507', text: 'FBI IC3: Cyber Criminal Proxy Services Exploiting End of Life Routers (May 7, 2025)' }],
        [{ href: 'https://www.ic3.gov/PSA/2026/PSA260407', text: 'FBI IC3: Russian GRU Exploiting Vulnerable Routers to Steal Sensitive Information (April 7, 2026)' }],
        [{ href: 'https://www.wi-fi.org/discover-wi-fi/security', text: 'Wi-Fi Alliance: Security' }],
      ] },
    ],
  },
  {
    slug: 'security-briefs-ep-001-phishing-the-hook-that-steals-your-data',
    title: 'The Hook That Steals Your Data',
    seoTitle: 'Phishing: The Hook That Steals Your Data',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 001',
    category: 'Phishing',
    placeholder: false,
    thumb: 'securityBriefsEp001',
    caption: 'Security Briefs EP. 001 / 90-second investigative short / OFFLINE THEORY. Cover: cinematic monochrome still of a suited figure silhouetted against venetian-blind shadows / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep001/ep001-the-hook-that-steals-your-data-1080p.mp4',
      captions: 'media/security-briefs/ep001/ep001-the-hook-that-steals-your-data.en.vtt',
      label: 'Security Briefs EP. 001: The Hook That Steals Your Data (90 seconds, with English captions)',
    },
    author: 'Jamiah McQuiller',
    date: '2026-11-22',
    readTime: 2,
    dek: 'The first Offline Theory Security Brief: a 90-second investigative short on phishing, how one convincing message turns into a stolen account, the four warning signs to watch for, and what to do instead of clicking.',
    seoDescription: 'Offline Theory Security Briefs, Episode 001: how a convincing message steals logins, the warning signs to watch for, and how not to take the bait.',
    tags: ['security briefs', 'phishing', 'video', 'awareness', 'training', 'credential theft', 'mfa'],
    body: [
      { type: 'quote', text: 'You don\u2019t have to be hacked to lose control of your account. Sometimes, all it takes is one convincing message.' },
      { type: 'p', text: 'Security Briefs is a new Offline Theory video series: short, investigative explainers on the attacks that target people rather than machines. Episode 001 starts with the oldest trick that still works. A message that looks like Microsoft, your bank or a coworker says there is a problem with your account and that it needs your attention now. The link leads to an imitation login page, and whatever you type goes straight to the attacker.' },
      { type: 'h2', text: 'The warning signs' },
      { type: 'list', items: [
        'An unusual sender address, close to a name you trust but not quite right.',
        'An attachment you were not expecting.',
        'A link that does not lead where it claims to. Hover over it, or press and hold on a phone, before you trust it.',
        'Pressure to act immediately. Urgency is the hook.',
        'A familiar logo. Logos are easy to copy and do not guarantee a message is legitimate.',
      ] },
      { type: 'h2', text: 'Don\u2019t take the bait' },
      { type: 'list', items: [
        'Don\u2019t click first and investigate later.',
        'Visit the organization\u2019s official website directly, by typing the address or using a bookmark you saved yourself.',
        'Verify unexpected requests through a trusted channel, such as a phone number you already have.',
        'Use multifactor authentication, so a stolen password alone is not enough.',
        'Report suspicious messages to your IT or security team.',
      ] },
      { type: 'p', text: ['For the longer version, with texts, calls, QR codes and what to do if you already clicked, read ', { text: 'How to Spot a Phish Before You Click', href: '/article/how-to-spot-a-phish-before-you-click/' }, '.'] },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Vertical cut for Reels and TikTok (1080 \u00d7 1920, captions burned in, MP4)', href: 'media/security-briefs/ep001/ep001-the-hook-that-steals-your-data-vertical.mp4' },
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep001/ep001-the-hook-that-steals-your-data.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep001/ep001-the-hook-that-steals-your-data-thumbnail.jpg' },
      ] },
    ],
  },
  {
    slug: 'security-briefs-ep-002-the-voice-on-the-other-end',
    title: 'The Voice on the Other End',
    seoTitle: 'AI Voice Cloning and Fake IT Support',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 002',
    category: 'Social Engineering',
    placeholder: false,
    thumb: 'securityBriefsEp002',
    caption: 'Security Briefs EP. 002 / Social engineering, fake IT support and AI voice cloning / OFFLINE THEORY. Cover: cinematic monochrome still of a caller in profile holding a phone to his ear on a rain-soaked night street / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep002/ep002-the-voice-on-the-other-end-1080p.mp4',
      captions: 'media/security-briefs/ep002/ep002-the-voice-on-the-other-end.en.vtt',
      label: 'Security Briefs EP. 002: The Voice on the Other End (2 minutes 16 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      questions: [
        {
          q: 'Someone claiming to be IT asks for your MFA verification code. What should you do?',
          options: ['Give it to them if they know your name', 'Refuse and verify through an official IT contact', 'Ask them to call back later'],
          answer: 1,
          explain: 'Never share an MFA code. Real IT staff will not ask for it. Hang up and contact IT through an official number or directory.',
        },
        {
          q: 'Your supervisor calls asking you to urgently transfer sensitive files. Their voice sounds exactly right. What is the safest response?',
          options: ['Complete the request immediately', 'Verify the request through a separate trusted channel', 'Ask them to confirm your employee ID'],
          answer: 1,
          explain: 'A voice can be cloned and caller ID can be spoofed. Confirm the request through a number or channel you already trust.',
        },
        {
          q: 'Which is a common social engineering warning sign?',
          options: ['A routine scheduled meeting', 'A request to follow established procedure', 'Pressure to bypass normal security procedures'],
          answer: 2,
          explain: 'Urgency and pressure to skip normal procedures are classic red flags. Urgency is not authorization.',
        },
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-11-28',
    readTime: 3,
    dek: 'Offline Theory Security Briefs, Episode 002: how attackers use phone calls, fake IT support and AI voice cloning to get past people instead of systems, the red flags to listen for, and how to verify before you act.',
    seoDescription: 'Offline Theory Security Briefs, Episode 002: how a voice on the phone can impersonate IT support, and how to verify the call another way.',
    tags: ['security briefs', 'social engineering', 'vishing', 'ai voice cloning', 'video', 'awareness', 'training', 'mfa'],
    body: [
      { type: 'quote', text: 'A convincing voice is not proof of identity.' },
      { type: 'p', text: 'Episode 002 of Security Briefs is about the phone call. The caller sounds confident, knows your name and where you work, and says there is a problem that needs your attention right now. They say they are from IT, and they need your password, your verification code or access to your computer. Watch the full brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'Red flags on a call' },
      { type: 'list', items: [
        'They demand immediate action.',
        'They ask for passwords or verification codes.',
        'They ask you to install remote-access software.',
        'They tell you to bypass normal procedures.',
        'They insist that you keep the conversation secret.',
      ] },
      { type: 'p', text: 'One red flag is enough to stop and verify. Artificial intelligence can now clone a voice from audio samples, and phone numbers can be spoofed, so a familiar voice and a familiar caller ID prove nothing on their own.' },
      { type: 'h2', text: 'Verify before you act' },
      { type: 'list', items: [
        'Don\u2019t use the number the caller gives you. Hang up and contact the person or department through a trusted number or the official directory.',
        'Never share your password or multifactor authentication code.',
        'Follow your organization\u2019s verification procedures.',
        'Report suspicious calls to your IT or security team.',
      ] },
      { type: 'p', text: ['For more on pretexting, urgent wire requests and fake texts, read ', { text: 'Social Engineering: The Call, the Text, the Urgent Wire Request', href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/' }, '.'] },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'Your phone rings. The person on the other end sounds confident. They know your name. They know where you work. And they say there\u2019s a problem that needs your attention immediately. They claim to be from IT. They need your password. Your verification code. Or access to your computer. Would you know something was wrong?' },
      { type: 'p', text: 'This is social engineering. Instead of breaking through a technical security system, attackers target the person behind it. They create urgency. They impersonate trusted employees. They pretend to be technical support, executives, vendors, or even someone you know. The goal is simple: get you to do something you normally wouldn\u2019t.' },
      { type: 'p', text: 'But there\u2019s another problem. Artificial intelligence can now clone someone\u2019s voice using audio samples. A caller may sound like your supervisor, a coworker, or a family member. That familiar voice could be generated by someone you\u2019ve never met. And caller ID isn\u2019t proof either. Phone numbers can be spoofed to make a call appear legitimate.' },
      { type: 'p', text: 'Pay attention when someone: Demands immediate action. Requests passwords or verification codes. Asks you to install remote-access software. Tells you to bypass normal procedures. Insists that you keep the conversation secret. One red flag is enough to stop and verify.' },
      { type: 'p', text: 'Don\u2019t use the number the caller gives you. Hang up and contact the person or department through a trusted number or official directory. Never share your password or multifactor authentication code. Follow your organization\u2019s verification procedures. Report suspicious calls to your IT or security team.' },
      { type: 'p', text: 'Remember: A familiar voice can be faked. A trusted name can be impersonated. And urgency is not authorization. Verify the person. Verify the request. Then act. Stay offline. Stay informed. Stay one step ahead.' },
      { type: 'quote', text: 'Verify the person. Verify the request. Then act.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Vertical cut for Reels and TikTok (1080 \u00d7 1920, captions burned in, MP4)', href: 'media/security-briefs/ep002/ep002-the-voice-on-the-other-end-vertical.mp4' },
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep002/ep002-the-voice-on-the-other-end.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep002/ep002-the-voice-on-the-other-end-thumbnail-v2.jpg' },
      ] },
    ],
  },
  {
    slug: 'accenture-foxconn-ransomware-claims-december-2026',
    title: 'Accenture and Foxconn Confirm Security Incidents After Ransomware Gangs Claim Stolen Data. Here Is What Employees, Clients and Suppliers Should Do.',
    seoTitle: 'Accenture and Foxconn Ransomware Claims',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'accentureFoxconn',
    caption: 'Photograph / OFFLINE THEORY. Accenture offices beside the Grand Canal, Dublin, by Chris Morgan, CC BY-SA 2.0',
    incident: {
      eyebrow: 'The incidents',
      status: 'Confirmed, scope unconfirmed',
      title: 'Accenture and Foxconn (Hon Hai)',
      subtitle: 'Two separate incidents disclosed the same day, after two ransomware gangs listed the companies on their leak sites',
      facts: [
        { label: 'Foxconn confirmed', value: 'A cyberattack on certain Group information systems, in a filing to the Taiwan Stock Exchange and the London Stock Exchange on Dec. 2. It says it has secured the compromised servers and patched the relevant security vulnerabilities' },
        { label: 'Foxconn on impact', value: 'Operations remain normal with no material impact on its finances or business. No malicious encryption of systems detected, per a spokesperson' },
        { label: 'Foxconn, claim by WhiteArmor', value: '55 GB of sensitive data and a $15 million Bitcoin ransom, with a release threatened for Dec. 19. Foxconn repeats the 55 GB figure only as the gang\u2019s claim' },
        { label: 'Accenture confirmed', value: 'It is aware of the claims and is investigating. \u201cAt this time, the matter is limited to a single environment and there is no evidence of widespread impact to Accenture or client systems\u201d' },
        { label: 'Accenture, claim by INC Ransom', value: 'Over 35 GB of files, including files of companies Accenture served as a contractor, with a leak threatened in about 21 to 22 days' },
        { label: 'Data confirmed stolen', value: 'Neither company has confirmed that data was taken, or what kind' },
        { label: 'How they got in', value: 'Not known for either. Foxconn says it patched vulnerabilities but has not named one' },
      ],
      servicesLabel: 'Where it stands',
      services: ['Foxconn: attack confirmed in a regulatory filing', 'Accenture: investigating, single environment', 'Data theft unconfirmed at both', 'Gang claims unverified'],
      note: 'Based on Hon Hai\u2019s filing as published by the London Stock Exchange, statements from Accenture and Foxconn to The Record, Cybernews, Cyber Daily and BleepingComputer, and those outlets\u2019 reporting on the gangs\u2019 listings. Everything the gangs say is a claim until the companies or a regulator confirm it.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Sun., Nov. 29', title: 'WhiteArmor lists Foxconn', text: 'The gang posts Foxconn on its leak site, per BleepingComputer and BreachNews. It claims 30,120 files and a $15 million ransom. As claimed.' },
      { date: 'Dec. 1\u20132', title: 'INC Ransom lists Accenture', text: 'INC Ransom lists Accenture, claiming over 35 GB. Reports differ by about a day on when the listing appeared. As claimed.' },
      { date: 'Dec. 2, 5:13 a.m.', title: 'Hon Hai files its statement', text: 'Hon Hai posts a statement on the Taiwan market information system (6:13 p.m. Taiwan time) saying certain Group information systems were attacked and that WhiteArmor claims 55 GB.' },
      { date: 'Dec. 2, 7:40 a.m.', title: 'Statement hits the London exchange', text: 'The same statement is released through the London Stock Exchange\u2019s RNS service at 12:40 p.m. London time.' },
      { date: 'Dec. 2, 4:40 a.m.', title: 'Accenture responds', text: 'Cybernews updates its report at 9:40 a.m. GMT with Accenture\u2019s statement: it is investigating, the matter is limited to a single environment, and there is no evidence of widespread impact. Cyber Daily and The Record carry the same statement, and Foxconn tells The Record no malicious encryption has been detected.' },
      { date: 'Dec. 19', title: 'Foxconn data release threatened', text: 'The date WhiteArmor\u2019s countdown points to. This is a threat from the gang, not a confirmed event.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-03',
    readTime: 6,
    dek: 'Foxconn, the world\u2019s largest contract electronics maker, told regulators on Wednesday that certain Group systems were hit by a cyberattack, after the WhiteArmor gang claimed 55 GB of data and a $15 million ransom. Accenture says it is investigating claims by INC Ransom and that the matter is limited to a single environment. Neither has confirmed data theft. Here is what is confirmed, what is only claimed, and what to do.',
    seoDescription: 'What a ransomware group has claimed about Accenture and Foxconn in December 2026, what the companies have said, and what remains unconfirmed.',
    tags: ['data breach', 'accenture', 'foxconn', 'hon hai', 'ransomware', 'whitearmor', 'inc ransom', 'extortion', 'supply chain', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'Two of the biggest names in technology had a bad Wednesday. On Dec. 2, Foxconn and Accenture each acknowledged a cybersecurity incident after separate ransomware gangs listed them as victims. ',
        { href: 'https://therecord.media/accenture-foxconn-ransomware-cyber', text: 'The Record' },
        ' reported that both companies confirmed breaches. Their own statements are more careful than that headline, and the gaps matter.',
      ] },
      { type: 'p', text: 'We are covering both in one story because they landed the same day and share a pattern: a gang posts a claim and a countdown, the company confirms an incident but not what was taken, and the people whose data may be in the pile wait for answers. Foxconn is the clearer case, because it put its statement in a regulatory filing. Accenture has said much less.' },
      { type: 'h2', text: 'What Foxconn confirmed' },
      { type: 'p', text: [
        'Foxconn\u2019s parent company, Hon Hai Precision Industry, filed a statement on Dec. 2 with the Taiwan Stock Exchange and the London Stock Exchange. The Taiwan filing is time-stamped 6:13 p.m. in Taiwan, which is 5:13 a.m. Eastern. The ',
        { href: 'https://www.londonstockexchange.com/en/news/article/HHPD/statement-on-cyberattack-on-certain-group-systems/0fd2-46-22-0b-29-4516a5', text: 'London release' },
        ' came at 12:40 p.m. London time, or 7:40 a.m. Eastern. It says:',
      ] },
      { type: 'list', items: [
        'Certain information systems of the Group \u201cwere subjected to a cyberattack,\u201d and White Armor \u201cclaimed on the dark web to have obtained 55 GB of sensitive data.\u201d',
        'The Group\u2019s cybersecurity team followed standard incident response procedures, \u201csecured the compromised servers and patched the relevant security vulnerabilities,\u201d and will keep inspecting and strengthening security.',
        'Operations \u201cremain normal, with no material impact on its finances or business.\u201d It expects no insurance payout.',
      ] },
      { type: 'p', text: [
        'In statements to ',
        { href: 'https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/', text: 'BleepingComputer' },
        ' and The Record, Foxconn added that no instances of malicious encryption of host systems have been detected and that IT services continue to operate normally. That fits what WhiteArmor says about itself: ',
        { href: 'https://breachnews.com/ransomware/foxconn-hon-hai-cyberattack-whitearmor/', text: 'BreachNews' },
        ' reports the group describes itself as focused on data extortion rather than encrypting systems.',
      ] },
      { type: 'p', text: 'What the filing does not say matters just as much. It does not say which sites or business units were affected, when the intrusion began, how the attackers got in, or whether employee, applicant or supplier data was taken. It reports the 55 GB figure as the gang\u2019s claim, not as a finding.' },
      { type: 'h2', text: 'What WhiteArmor claims' },
      { type: 'p', text: 'These are the gang\u2019s claims, as described by BleepingComputer and BreachNews. Neither outlet says it has seen the data, and Foxconn has not confirmed any of it.' },
      { type: 'list', items: [
        'The listing went up on Nov. 29, according to both outlets. It demands $15 million in Bitcoin and counts down to a data release on Dec. 19.',
        '30,120 files, including 205,512 job candidate records with Chinese national ID numbers, 1,546 full employee identities, 19,734 supplier records, 236,580 factory station-pass records, 751 bidding sessions, and employee vehicle records with home addresses.',
        'A size that has changed. BreachNews says the listing first said 12 GB and now says 55 GB, with the same file and record counts, and the gang has not explained the jump. The Record, which reported the 12 GB figure, described that claim as made on Monday, while the other two outlets date the first listing to Nov. 29.',
        'Samples. BreachNews says Taiwanese broadcaster TVBS, citing the Central News Agency, reported that part of the data was made available as samples. BreachNews did not open the file, and we have not verified this.',
      ] },
      { type: 'h2', text: 'What Accenture confirmed' },
      { type: 'p', text: [
        'Accenture\u2019s response is shorter. A spokesperson gave the same statement to ',
        { href: 'https://www.cyberdaily.au/security/14523-exclusive-accenture-investigating-ransomware-claims-after-single-environment-intrusion', text: 'Cyber Daily' },
        ', ',
        { href: 'https://cybernews.com/security/accenture-inc-ransom-claims-data-breach/', text: 'Cybernews' },
        ' and The Record: \u201cWe are aware of these claims. We take such matters seriously and are investigating. At this time, the matter is limited to a single environment and there is no evidence of widespread impact to Accenture or client systems.\u201d',
      ] },
      { type: 'p', text: 'That is an acknowledgment of an incident under investigation. It is not a confirmation that data was stolen, and Accenture has not said what the environment is, when the intrusion happened or how it started. We did not find a regulatory filing or customer notice from Accenture as of this writing. Note the wording: \u201cno evidence of widespread impact\u201d is not the same as no impact.' },
      { type: 'h2', text: 'What INC Ransom claims' },
      { type: 'list', items: [
        'Over 35 GB of files, including \u201cfiles belonging to companies for which Accenture served as a contractor,\u201d in the gang\u2019s words as quoted by Cyber Daily and Cybernews.',
        'A leak timer. Cybernews says the gang left Accenture around 21 days to negotiate, and Cyber Daily says 22 days. Cyber Daily reports the gang also published more than 20 documents as evidence. Neither outlet says it verified them.',
        'Cloud storage credentials. Cybernews cites a screenshot shared by Dark Web Informer showing the gang claiming S3 credentials scoped to an Accenture workspace bucket, and quotes a Cybernews researcher who says the data appears to come from an AWS storage bucket and \u201cwould most likely\u201d be internal documents. That is the researcher\u2019s inference, not something Accenture has said.',
        'Cybernews reports the gang\u2019s own leak site was unavailable when it checked, with the listing preserved in screenshots by threat intelligence platforms. Reports differ by about a day on when the listing first appeared, Dec. 1 or Dec. 2.',
      ] },
      { type: 'p', text: 'Cybernews also notes that Accenture confirmed a separate leak of exactly 35 GB in July 2026, claimed at the time by a different actor called \u201c888.\u201d It says it is unclear whether the two are related, and that analyst Dominic Alvieri believes they are not. We are not treating them as linked.' },
      { type: 'h2', text: 'Who is affected' },
      { type: 'list', items: [
        'Foxconn job applicants, employees and suppliers, if the claims prove true. The gang describes Chinese national ID numbers, home addresses, factory access records and supplier and bidding data. Foxconn has not confirmed that any of this was taken.',
        'Accenture employees and contractors. The gang says the data covers employees, per The Record, though Accenture has said nothing about whose data is involved.',
        'Accenture\u2019s clients. The gang claims files belonging to companies Accenture worked for. Accenture says it has no evidence of widespread impact to client systems. If you are a client, ask your account team directly.',
        'The general public. Nothing so far suggests that ordinary consumers\u2019 accounts at either company are involved.',
      ] },
      { type: 'h2', text: 'What we still don\u2019t know' },
      { type: 'list', items: [
        'Whether any data was actually stolen from either company, and what kind.',
        'Whether the sizes and record counts the gangs quote are real. Both are unverified claims.',
        'Which Foxconn units and which Accenture environment were affected, and when the intrusions began.',
        'How the attackers got in. Foxconn says it patched \u201crelevant security vulnerabilities\u201d but has not named one.',
        'Whether Accenture or Foxconn will notify the people involved, and in which countries.',
      ] },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'These are not the only companies in this position. Comparitech counted 1,122 ransomware attacks in November, an all-time high, and The Record notes that December already had more than 120 claims from ransomware groups in its first day or so. Many of those claims go unconfirmed. These two did draw responses, and that is useful, because they show how much a response can leave out.' },
      { type: 'p', text: 'Large service and manufacturing companies sit in the middle of other organizations\u2019 data: client files, supplier lists, applicant records, factory passes. When a gang lists one, the risk spreads past the company to the people and partners in its records. The Foxconn claims are a reminder that applicant and supplier data is also personal data. BreachNews notes that national ID numbers cannot easily be changed, which is what makes them valuable for identity fraud.' },
      { type: 'p', text: 'The Record also notes that this is not Foxconn\u2019s first incident this year. It dealt with an earlier ransomware attack that hit production at North American factories, and its semiconductor unit was hit in 2024 by LockBit. Repeat incidents are a fair thing to ask any company about.' },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'This is practical advice based on what is confirmed and on standard security practice. Neither company has told individuals to take specific steps.' },
      { type: 'list', items: [
        'If you work for, applied to, or supply Foxconn: be wary of unexpected calls, texts or emails that mention a job application, employee number, factory pass, bid or a change in payment details. Confirm anything like that using contact details you already have, not ones in the message.',
        'If you are a Foxconn supplier: treat any request to change bank details as suspect until you verify it by phone with a known contact. Invoice fraud is the obvious way supplier data gets used.',
        'If you work for Accenture: watch for company-themed phishing, follow your security team\u2019s instructions, and report suspicious messages. Do not discuss the incident on personal channels.',
        'If you are an Accenture client: ask your account contact whether your data sits in the affected environment, and what Accenture can tell you about its investigation. Check your contract for notification rights.',
        'If your personal identification numbers may be exposed: keep records of any suspicious contact, and use the identity protection options available in your country if a notice arrives. Only follow notice instructions you have verified through the company\u2019s official site.',
        'Everyone: do not download or open the leaked files. Leak-site samples can carry malware.',
      ] },
      { type: 'p', text: [
        'For spotting the messages these incidents invite, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. For how ransomware usually gets in, see ',
        { href: '/article/ransomware-how-it-gets-in-and-how-to-stay-recoverable/', text: 'Ransomware: How It Gets In, and How to Stay Recoverable' },
        '. We will update this story if either company says more or if the gangs publish anything.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.londonstockexchange.com/en/news/article/HHPD/statement-on-cyberattack-on-certain-group-systems/0fd2-46-22-0b-29-4516a5', text: 'Hon Hai Precision Industry: Statement on Cyberattack on Certain Group Systems, RNS 6418F, London Stock Exchange (Dec. 2, 2026)' }],
        [{ href: 'https://news.ustv.com.tw/companynews/274466', text: 'Taiwan Stock Exchange material information filing by Hon Hai, via USTV (Dec. 2, 2026, 6:13 p.m. Taiwan time)' }],
        [{ href: 'https://therecord.media/accenture-foxconn-ransomware-cyber', text: 'The Record from Recorded Future News: Accenture, Foxconn confirm breaches after ransomware groups claim attacks (Dec. 2, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/foxconn-confirms-security-breach-after-hackers-demand-15-million/', text: 'BleepingComputer: Foxconn confirms security breach after hackers demand $15 million (Dec. 2, 2026)' }],
        [{ href: 'https://breachnews.com/ransomware/foxconn-hon-hai-cyberattack-whitearmor/', text: 'BreachNews: Foxconn confirms cyberattack as WhiteArmor raises its data theft claim to 55GB (Dec. 2, 2026)' }],
        [{ href: 'https://cybernews.com/security/accenture-inc-ransom-claims-data-breach/', text: 'Cybernews: Accenture faces new ransomware claims over alleged 35GB data leak (Dec. 2, 2026)' }],
        [{ href: 'https://www.cyberdaily.au/security/14523-exclusive-accenture-investigating-ransomware-claims-after-single-environment-intrusion', text: 'Cyber Daily: Accenture investigating ransomware claims, after \u2018single environment\u2019 intrusion (Dec. 2, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'doordash-ai-assisted-data-breach-december-2026',
    title: 'DoorDash Says Attackers Used Automated AI Tools to Reach User Contact Data. Here Is What Customers and Dashers Should Do.',
    seoTitle: 'DoorDash Data Breach, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'doordashBreach',
    caption: 'Photo: \u201cDoorDash App\u201d by ajay_suresh, CC BY 2.0 (cropped, converted to black and white) / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Confirmed, scope not disclosed',
      title: 'DoorDash',
      subtitle: 'Unauthorized access to user information using automated AI tools, disclosed to users and on DoorDash\u2019s help center',
      facts: [
        { label: 'Discovered', value: 'November 2026, DoorDash says. It does not give a date' },
        { label: 'Activity window', value: 'Oct. 22 to Nov. 25, 2026, per BleepingComputer, CBC and SecurityWeek. They describe it differently: probing, data taken, and access' },
        { label: 'How, per DoorDash', value: 'Unauthorized actors used automated AI tools to gain access' },
        { label: 'Data involved', value: 'Mostly contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations' },
        { label: 'Dashers, small subset', value: 'Also number of deliveries completed or assigned, date of first delivery, and certain referral bonus amounts, per BleepingComputer and SecurityWeek' },
        { label: 'Not accessed, per DoorDash', value: 'Full bank account information, payment card information and passwords. For consumers, government ID numbers and driver\u2019s license information' },
        { label: 'Where', value: 'Users in the US, Australia, Canada and New Zealand, per SecurityWeek. Deliveroo and Wolt not affected' },
        { label: 'Response', value: 'Access shut down, systems patched, law enforcement contacted, independent cybersecurity firm engaged, affected users notified directly, call center opened' },
        { label: 'Users affected', value: 'Not disclosed' },
        { label: 'Who did it', value: 'Unknown. DoorDash says it has no evidence of the identity or motive' },
        { label: 'The vulnerability', value: 'Not detailed' },
      ],
      servicesLabel: 'What to do',
      services: ['Treat unexpected texts, emails and calls with suspicion', 'Never share a password or sign-in code', 'Contact DoorDash through the app', 'Turn on multi-factor authentication or a passkey'],
      note: 'Based on DoorDash\u2019s help center notice and reporting by BleepingComputer, CBC News and SecurityWeek. DoorDash says it has no evidence the information has been used to cause harm.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Oct. 22', title: 'The window opens', text: 'Start of the period reported as probing (BleepingComputer), data taken (CBC) and access (SecurityWeek). No outlet says when attackers first got in.' },
      { date: 'November', title: 'DoorDash discovers it', text: 'DoorDash says it discovered that unauthorized actors used AI tools to gain access to information about its users, shut the access down, started an investigation and patched the affected systems. It gives no exact date.' },
      { date: 'Nov. 25', title: 'The window closes', text: 'End of the same Oct. 22 to Nov. 25 period, per the three outlets above.' },
      { date: 'Thu., Dec. 3', title: 'Users are notified', text: 'DoorDash emails customers, per CBC, and publishes a security incident notice on its help center. The notice itself carries no date.' },
      { date: 'Dec. 3, 4:59 p.m.', title: 'CBC reports it', text: 'CBC News posts its story at 4:59 p.m. EST. BleepingComputer\u2019s report is also dated Dec. 3, with a statement from a DoorDash spokesperson.' },
      { date: 'Dec. 4, 6:50 a.m.', title: 'SecurityWeek adds scope', text: 'SecurityWeek reports that users in the US, Australia, Canada and New Zealand were affected, and that Deliveroo and Wolt were not.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-04',
    readTime: 6,
    dek: 'DoorDash told users on Thursday that in November it discovered unauthorized actors had used automated AI tools to reach information about its users, mostly names, emails, phone numbers and delivery addresses. It says no passwords, full bank details or payment card information were accessed, but has not said how many people were affected or who was behind it. Here is what is confirmed, what is still unknown, and what to do.',
    seoDescription: 'DoorDash said attackers used automated AI tools to reach user contact data. What was accessed, what was not, and what customers and Dashers should do.',
    tags: ['data breach', 'doordash', 'ai', 'automated attack', 'dashers', 'phishing', 'personal data', 'incident'],
    body: [
      { type: 'p', text: [
        'DoorDash is disclosing a breach in which, it says, the attackers used AI. In a notice to users and on its ',
        { href: 'https://help.doordash.com/en-us/consumers/article/november-2026-security-incident', text: 'help center' },
        ', the delivery company says that \u201cin November, we discovered that unauthorized actors used AI tools to gain access to information about our users.\u201d',
      ] },
      { type: 'p', text: 'The most useful thing to know first is what the data is. DoorDash says it is mostly contact information, which is exactly what a scammer needs to make a message look like it came from a company you actually use. The company says nothing financial and no passwords were taken. What it has not said is how many people are affected.' },
      { type: 'h2', text: 'What DoorDash confirmed' },
      { type: 'list', items: [
        'Unauthorized actors used \u201cautomated AI tools to gain access.\u201d After identifying the incident, DoorDash says it shut down the access, launched an investigation and \u201cquickly patched the affected systems,\u201d and is continuing to monitor.',
        'The data involved varied, but \u201cthe vast majority\u201d was contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations.',
        'No full bank account information, payment card information or passwords were accessed. For consumers, DoorDash adds that no government-issued ID numbers or driver\u2019s license information were accessed.',
        'It has contacted law enforcement, engaged an independent cybersecurity firm, and says it is expanding its use of AI to find and fix vulnerabilities.',
        'It has no evidence the information has been used to cause harm, and no evidence of who the attackers are or what they wanted.',
        'It notified affected users directly and set up a dedicated call center, with agents in English, French and Spanish.',
      ] },
      { type: 'h2', text: 'What it means for Dashers' },
      { type: 'p', text: [
        'Drivers are covered too. ',
        { href: 'https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/', text: 'BleepingComputer' },
        ' reports that for a small subset of Dashers, the exposed information may also include the number of deliveries completed or assigned, the date of their first delivery, and certain referral bonus amounts. ',
        { href: 'https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/', text: 'SecurityWeek' },
        ' reports the same additions. BleepingComputer also says DoorDash told it that Dashers\u2019 government ID numbers and driver\u2019s license information were not accessed.',
      ] },
      { type: 'h2', text: 'The dates, and why they differ' },
      { type: 'p', text: 'Three outlets give the same two dates, Oct. 22 and Nov. 25, 2026, but describe them differently, and we are repeating their wording rather than picking one.' },
      { type: 'list', items: [
        'BleepingComputer says the investigation determined that the attackers \u201cprobed DoorDash\u2019s systems for vulnerabilities between October 22 and November 25.\u201d It adds that DoorDash has not said when the attackers first gained access or how long they kept it.',
        [{ href: 'https://www.cbc.ca/news/canada/doordash-cyberattack-personal-info-accessed-9.7447175', text: 'CBC News' }, ' says DoorDash told it the information \u201cwas taken from its systems between Oct. 22 and Nov. 25.\u201d'],
        'SecurityWeek says the attackers \u201chad access to DoorDash\u2019s systems between October 22 and November 25.\u201d',
      ] },
      { type: 'p', text: 'Those are not the same claim. Probing is not necessarily access, and access is not necessarily theft. DoorDash\u2019s own notice, as we read it, does not give the dates. Until it does, treat the window as reported rather than confirmed in detail. It also does not say when in November the company found the problem.' },
      { type: 'h2', text: 'Who is affected' },
      { type: 'p', text: 'SecurityWeek reports that users in the US, Australia, Canada and New Zealand were affected, and that Deliveroo and Wolt, were not. CBC says DoorDash emailed customers on Thursday, and that the company would not tell it how many Canadian accounts were involved. No outlet has a total.' },
      { type: 'p', text: 'There is one gap in the reporting. BleepingComputer says DoorDash has not specified whether customers and merchants were affected, while the DoorDash notice and the CBC report both speak to customer data directly. Merchants are not addressed in anything we found. If you did not get an email, the company says it contacted affected users directly, but do not read that as proof you are in the clear. Use the call center if you want to ask.' },
      { type: 'h2', text: 'What DoorDash has not said' },
      { type: 'list', items: [
        'How many users, Dashers or merchants were affected.',
        'Who the attackers are. DoorDash says it has no evidence of their identity or motive.',
        'What the vulnerability was. BleepingComputer says DoorDash has not provided technical details about the vulnerability, and describes the attackers as having exploited one.',
        'When the attackers first got in, how long they stayed, and exactly what day in November DoorDash found them.',
        'What \u201cAI tools\u201d means in practice, such as whether it was a commercial model, a custom tool, or scripted probing.',
      ] },
      { type: 'p', text: [
        'A DoorDash spokesperson told BleepingComputer: \u201cAI is changing how attacks happen and how companies defend against them.\u201d It is a fair point, and it is also the same theme as another story this week, the ',
        { href: '/article/canada-government-ai-enabled-cyber-intrusion-nexcol-december-2026/', text: 'AI-enabled intrusion at the Government of Canada' },
        ', which CBC mentions in its DoorDash report.',
      ] },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'DoorDash says you do not need to change your password, because passwords were not accessed. That fits what the company has said. The risk here is not someone logging in. It is someone who knows your name, number, email and where you live writing to you.' },
      { type: 'p', text: 'From DoorDash\u2019s notice:' },
      { type: 'list', items: [
        'Be careful with emails, texts and calls you were not expecting, especially any that ask you to click a link or share your password or sign-in code.',
        'DoorDash says it will never ask you to share your password or login codes.',
        'Urgency, requests for sign-in codes or payment details, unfamiliar links and unexpected \u201cverify your account\u201d prompts are the warning signs. It says scammers may use your name, phone number or address to look real, and that AI can make scam messages more polished, so a clean message is not proof it is real.',
        'If something looks off, contact DoorDash directly through the app, not through the message.',
        'Questions about the incident can go to the call center on the toll-free number in the DoorDash notice for the US and Canada, with engagement number B177701.',
      ] },
      { type: 'p', text: 'Our suggestions, which are not from DoorDash:' },
      { type: 'list', items: [
        'Be most suspicious of messages about a delivery, a refund, a Dasher or a failed order. Anyone with your phone number and address can fake one. Open the app yourself to check.',
        'Turn on multi-factor authentication or a passkey for your DoorDash account. DoorDash points to both in its notice.',
        'If you use a unique password for DoorDash, you are fine. If you reuse it, change it anyway. A password manager makes that painless.',
        'Check your saved addresses and drop-off instructions. The notice says drop-off locations were among the data, so avoid putting anything in those fields you would not want read aloud, such as gate codes.',
        'Dashers should expect messages that mention referral bonuses or delivery counts. Treat them with the same caution, and confirm in the app.',
      ] },
      { type: 'p', text: [
        'For more on choosing a password manager, see ',
        { href: '/article/password-managers-compared-2026/', text: 'Password Managers, Compared Without the Hype' },
        '. For spotting the messages this breach invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '. We will update this story as DoorDash shares more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://help.doordash.com/en-us/consumers/article/november-2026-security-incident', text: 'DoorDash Help Center: What to know about a recent DoorDash security incident (undated)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/doordash-discloses-data-breach-caused-by-ai-powered-cyberattack/', text: 'BleepingComputer: DoorDash discloses data breach caused by AI-powered cyberattack (Dec. 3, 2026)' }],
        [{ href: 'https://www.cbc.ca/news/canada/doordash-cyberattack-personal-info-accessed-9.7447175', text: 'CBC News: DoorDash says customers\u2019 personal data was accessed in AI-assisted cybersecurity breach (Dec. 3, 2026)' }],
        [{ href: 'https://www.securityweek.com/doordash-user-information-compromised-in-ai-assisted-attack/', text: 'SecurityWeek: DoorDash User Information Compromised in AI-Assisted Attack (Dec. 4, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'woolworths-data-breach-december-2026',
    title: 'Woolworths Says Cybercriminals Got Into a Database of 14 Million Customer Records. Here Is What to Do.',
    seoTitle: 'Woolworths Data Breach, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'woolworthsBreach',
    caption: 'Photo: \u201cWoolworths Queanbeyan\u201d by Shkuru Afshar, CC BY-SA 4.0, via Wikimedia Commons (cropped, sky removed, converted to black and white) / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'Woolworths Group',
      subtitle: 'Unauthorized access by cybercriminals to the customer database behind Everyday Rewards, disclosed to the ASX on Friday, Dec. 4, Sydney time',
      facts: [
        { label: 'Disclosed', value: 'Friday, Dec. 4, 2026, in Australia. That was the evening of Thursday, Dec. 3, Eastern time' },
        { label: 'Database size', value: 'About 14 million Australian member and customer records' },
        { label: 'People affected', value: 'Still being assessed, Woolworths says. It has not given a number' },
        { label: 'Data accessed', value: 'First name and surname, date of birth, address, email, phone number and Everyday Rewards card number' },
        { label: 'Not affected, per Woolworths', value: 'Credit card information, bank details and passwords. The CEO adds transaction histories, and documents such as passports and driver\u2019s licences' },
        { label: 'Who is affected', value: 'Australian members and customers. New Zealand customers and business customers are not affected' },
        { label: 'Response', value: 'Database contained and offline until investigations conclude. Everyday Rewards app and website restricted. Global cybersecurity experts engaged' },
        { label: 'Regulators notified', value: 'Australian Cyber Security Centre and the Office of the Australian Information Commissioner' },
        { label: 'Ransom', value: 'No demand received, CEO Amanda Bardwell told reporters, per ABC News. She said the company has a policy of not paying' },
        { label: 'Who did it', value: 'Not disclosed' },
        { label: 'How they got in', value: 'Not disclosed' },
      ],
      servicesLabel: 'What to do',
      services: ['Expect scam texts, emails and calls posing as Woolworths or Everyday Rewards', 'Never share a password or banking details', 'Check updates on the Woolworths Group website, not in a message', 'Treat your date of birth and address as known to scammers'],
      note: 'Based on Woolworths Group\u2019s Dec. 4 release and CEO message, and reporting by Reuters and ABC News. Shopping in stores and online, and scanning an Everyday Rewards card, still work, the company says.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Thu., Dec. 3', title: 'Unusual activity', text: 'Woolworths detected unusual activity in its systems on Thursday night Sydney time, per ABC News. That was early Thursday, Eastern time. No exact time has been given.' },
      { date: 'Dec. 3', title: 'Theft confirmed', text: 'On Friday morning Sydney time, Woolworths says, it established that certain customer data had been stolen. That was Thursday afternoon or evening, Eastern time.' },
      { date: 'Dec. 3, 10:06 p.m.', title: 'ASX announcement', text: 'Woolworths tells the Australian Securities Exchange it is investigating a cyber security incident. The announcement is listed at 2:06 p.m. Friday, Sydney time.' },
      { date: 'Dec. 3, 11:10 p.m.', title: 'Reuters reports', text: 'Reuters publishes its story at 4:10 a.m. GMT on Dec. 4. ABC News follows at 3:20 p.m. Sydney time, 11:20 p.m. Eastern.' },
      { date: 'Dec. 3, night', title: 'CEO apologizes', text: 'At a press conference on Friday afternoon Sydney time, Amanda Bardwell apologizes and says no ransom demand has been received, per ABC News.' },
      { date: 'Fri., Dec. 4', title: 'Customers emailed', text: 'Bardwell\u2019s apology goes out by email to customers on Friday night Sydney time, per ABC News. Woolworths says it is notifying all customers.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-05',
    readTime: 6,
    dek: 'Australia\u2019s biggest grocer says cybercriminals got into the customer database behind its Everyday Rewards program, a database of about 14 million Australian records. Names, birth dates, addresses, emails, phone numbers and loyalty card numbers were taken. Cards, bank details and passwords were not. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'Woolworths said cybercriminals got into a customer database of about 14 million records. What data was taken, what was not, and what customers should do.',
    tags: ['data breach', 'woolworths', 'everyday rewards', 'australia', 'loyalty program', 'phishing', 'scams', 'personal data', 'incident'],
    body: [
      { type: 'p', text: [
        'Woolworths Group, Australia\u2019s largest supermarket chain, says cybercriminals got into its customer database. In a ',
        { href: 'https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html', text: 'statement' },
        ' released to the Australian Securities Exchange on Friday, Dec. 4, the company said it had \u201cidentified unauthorised access by cyber criminals to Woolworths Group\u2019s customer database,\u201d and that the database \u201ccontains approximately 14 million Australian member and customer records.\u201d',
      ] },
      { type: 'p', text: 'Because Australia is 16 hours ahead of the US East Coast, all of this happened on Thursday evening, Dec. 3, Eastern time. The announcement is listed at 2:06 p.m. Sydney time, which was 10:06 p.m. Eastern.' },
      { type: 'p', text: 'The size of the database is not the same as the number of people affected. Woolworths says that number \u201cis being assessed.\u201d Some headlines, including Reuters\u2019, describe 14 million customers\u2019 data as exposed. The company\u2019s own wording is narrower: the database holds about 14 million records, and it has not said how many were taken.' },
      { type: 'h2', text: 'What Woolworths confirmed' },
      { type: 'list', items: [
        'The data accessed included first name and surname, date of birth, address, email, phone number and Everyday Rewards card number.',
        'Credit card information, bank details and passwords were not affected. The company\u2019s Q&A adds that government-issued documents such as driver\u2019s licences and passports were not affected either.',
        'New Zealand customers are not affected. In her message to customers, CEO Amanda Bardwell adds that business customers are not affected, and that the compromised data does not include transaction histories.',
        'The customer database \u201chas now been contained and will remain offline until investigations conclude.\u201d',
        'As a precaution to protect customers\u2019 data and their points balances, access to the Everyday Rewards app and website has been restricted. The company says it has taken additional steps to secure points balances.',
        'It is investigating with global cybersecurity experts and has notified the Australian Cyber Security Centre and the Office of the Australian Information Commissioner.',
      ] },
      { type: 'p', text: [
        'The wording got stronger during the day. The ASX release says data was \u201caccessed.\u201d In ',
        { href: 'https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/a-message-from-our-ceo.html', text: 'a message from the CEO' },
        ', Bardwell says: \u201cThis morning we established that certain customer data has been stolen following unauthorised external access to Woolworths Group\u2019s customer database. I sincerely apologise.\u201d',
      ] },
      { type: 'h2', text: 'What still works' },
      { type: 'p', text: 'Woolworths says customers can keep shopping in stores, on the Woolworths website and in the Woolworths app, and can keep scanning a physical or digital Everyday Rewards card to earn and redeem points. The exception is Bank for Christmas. Members who chose that option cannot spend their rewards dollars until services are restored. The company says those funds are safe, and that it will notify members directly when the Everyday Rewards app and website are back.' },
      { type: 'h2', text: 'Why this one matters' },
      { type: 'p', text: [
        'This is the kind of data that makes a scam convincing. A name, a birth date, a home address, an email, a phone number and a loyalty card number, all from a company most Australian households deal with every week, are enough to write a very believable message. Woolworths says as much in its Q&A: because email addresses and phone numbers were accessed, \u201cthe primary risk is targeted phishing emails, text messages (SMS), or scam calls from criminals impersonating Woolworths or Everyday Rewards.\u201d',
      ] },
      { type: 'p', text: [
        'It could also be one of the largest breaches in Australia. ',
        { href: 'https://www.abc.net.au/news/2026-12-05/woolworths-warns-of-scam-attacks-after-customers-data-leaked/107465300', text: 'ABC News' },
        ' reports that experts say it could rank among the country\u2019s largest, depending on how many customers were ultimately affected. It lists earlier breaches at Latitude (about 14.1 million people across Australia and New Zealand), MediSecure (12.9 million), Medibank (9.7 million) and Optus (9.5 million). ',
        { href: 'https://www.reuters.com/5f374b32b07b/world/asia-pacific/woolworths-says-cyber-incident-exposed-database-14-million-member-records-2026-12-04/', text: 'Reuters' },
        ' notes that Australia has more than 27.5 million people, so the database covers records equal to about half the population.',
      ] },
      { type: 'p', text: 'The timing matters too. Reuters quotes an analyst warning that if the app stays down through December, customers will lose access to offers in the busiest shopping weeks of the year. For scammers, a loyalty app that is offline and a holiday rush are useful cover: \u201cyour points are frozen, click here to restore them\u201d is an easy message to fake right now.' },
      { type: 'h2', text: 'What Woolworths has not said' },
      { type: 'list', items: [
        'How many members and customers were actually affected.',
        'Who the attackers are, and whether anyone has claimed the attack. Bardwell told reporters no ransom demand had been received, per ABC News.',
        'How the attackers got in, or how long they had access before the unusual activity was detected.',
        'When the Everyday Rewards app and website will be back.',
      ] },
      { type: 'p', text: 'Reuters and ABC News both note that other Australian organizations, including Monash IVF, Regis Healthcare and PetSure, disclosed cyber incidents in the same week. Nothing we found links any of them to the Woolworths breach.' },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'If you have shopped with Woolworths in Australia or have an Everyday Rewards account, assume your details could be in this data until Woolworths tells you otherwise. Your password and card were not affected, according to the company. The risk is people using what they now know about you to reach you.' },
      { type: 'p', text: 'From Woolworths:' },
      { type: 'list', items: [
        'Woolworths says it will never call or send a message asking for your password or banking details.',
        'Woolworths and Everyday Rewards will never ask you to click on links and share your data.',
        'If you are unsure whether a message is genuine, contact the Woolworths Customer Hub directly or check the Woolworths Group website for verified updates.',
      ] },
      { type: 'p', text: 'Our suggestions, which are not from Woolworths:' },
      { type: 'list', items: [
        'Be most suspicious of messages about Everyday Rewards points, Bank for Christmas, frozen accounts, refunds or vouchers. Do not use a link or number from the message. Open the app or type the website address yourself.',
        'A message that quotes your full name, address, birth date or rewards card number is not proof it is real. After this breach, that information may be in the hands of the people writing to you.',
        'Your date of birth and address are often used to confirm who you are. Ask your bank and phone provider whether you can add a verbal password or extra security check to your account, so that knowing your details is not enough to get in.',
        'Turn on multi-factor authentication for your email account, since scammers will be targeting it.',
        [
          'Report scam messages to ',
          { href: 'https://www.scamwatch.gov.au/', text: 'Scamwatch' },
          '. If you think someone is using your identity, ',
          { href: 'https://www.idcare.org/', text: 'IDCARE' },
          ' offers free support in Australia and New Zealand.',
        ],
      ] },
      { type: 'p', text: [
        'For spotting the messages this breach invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        ' and ',
        { href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/', text: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request' },
        '. To shrink what people-search sites still sell about you, see our guide to ',
        { href: '/article/data-removal-services-guide-2026/', text: 'data removal services' },
        '. We will update this story as Woolworths shares more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/woolworths-group-cyber-incident.html', text: 'Woolworths Group: Woolworths Group investigating cyber security incident, with Q&A (Dec. 4, 2026)' }],
        [{ href: 'https://www.woolworthsgroup.com.au/au/en/our-newsroom/media-releases/latest-news/2026/a-message-from-our-ceo.html', text: 'Woolworths Group: A message from our CEO, Amanda Bardwell (Dec. 4, 2026)' }],
        [{ href: 'https://www.woolworthsgroup.com.au/content/dam/wwg/investors/asx-announcements/2026/3163316.pdf', text: 'Woolworths Group ASX announcement (PDF, Dec. 4, 2026)' }, '; release time from the ', { href: 'https://boldinvestors.com.au/asx/wow/announcements/21715051/woolworths-group-investigating-cyber-security-incident', text: 'ASX announcement listing' }],
        [{ href: 'https://www.reuters.com/5f374b32b07b/world/asia-pacific/woolworths-says-cyber-incident-exposed-database-14-million-member-records-2026-12-04/', text: 'Reuters: Woolworths says 14 million Australian customers\u2019 data exposed in cyber breach (Dec. 4, 2026)' }],
        [{ href: 'https://www.abc.net.au/news/2026-12-04/woolworths-database-hacked-cyber-criminals/107463078', text: 'ABC News: Woolworths database breached by cyber criminals (Dec. 4, 2026)' }],
        [{ href: 'https://www.abc.net.au/news/2026-12-05/woolworths-warns-of-scam-attacks-after-customers-data-leaked/107465300', text: 'ABC News: Woolworths warns of scams after data breach that could rank among Australia\u2019s largest (Dec. 5, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'lg-energy-solution-cyberattack-december-2026',
    title: 'LG Energy Solution Shuts Down Its Systems Worldwide After a Cyberattack',
    seoTitle: 'LG Energy Solution Cyberattack, 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'lgEnergySolution',
    caption: 'Photo: \u201cLG P710 Optimus L7 II - Li-ion Battery BL-59JH-0003\u201d by Raimond Spekking, CC BY-SA 4.0, via Wikimedia Commons (rotated, cut out, converted to black and white). An LG phone battery, not a product named in this story / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'LG Energy Solution',
      subtitle: 'An external cyberattack, detected early Sunday, Dec. 6, Korea time, followed by a precautionary shutdown of the company\u2019s systems in Korea and overseas',
      facts: [
        { label: 'Detected', value: 'Early Sunday, Dec. 6, 2026, Korea time. That was Saturday, Dec. 5, Eastern time. No exact time has been given' },
        { label: 'First reported', value: 'Sunday, Dec. 6, at 3:39 a.m. Eastern (5:39 p.m. in Korea), by CBS Nocut News' },
        { label: 'Confirmed by the company', value: 'An external cyberattack, and a precautionary shutdown of its systems in Korea and overseas' },
        { label: 'Authorities notified', value: 'The Korea Internet & Security Agency (KISA) and other relevant agencies' },
        { label: 'Type of attack', value: 'Suspected ransomware, according to industry sources cited by Money Today and The Korea Herald. The company has not said' },
        { label: 'Data taken', value: 'Not disclosed' },
        { label: 'Ransom or claim', value: 'No demand or claim of responsibility has been reported' },
        { label: 'Production at plants', value: 'Not disclosed' },
        { label: 'Restoration', value: 'No timeline given' },
        { label: 'Separate Nov. 27 breach', value: 'Employee names, departments, company emails and extension numbers exposed through the VARS account system. Any link to Sunday\u2019s attack is being examined and has not been confirmed' },
      ],
      servicesLabel: 'What to do',
      services: ['LGES employees and partners: expect targeted phishing', 'Verify any payment or bank change by phone, using a known number', 'Change passwords if your company asked you to', 'Drivers: nothing reported calls for action yet'],
      note: 'Based on the company statement quoted by CBS Nocut News, Money Today and The Korea Herald on Dec. 6, 2026. LG Energy Solution has not published a statement of its own that we could find.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Nov. 26\u201327', title: 'VARS breach', text: 'On Nov. 27, Korea time, an outside party reaches employee data through the VARS account system by forging or altering API calls, per CBS Nocut News.' },
      { date: 'Dec. 2\u20133', title: 'Staff told', text: 'LG Energy Solution notifies employees of the VARS breach on Dec. 3, Korea time, and asks them to change their passwords, Nocut reports.' },
      { date: 'Sat., Dec. 5', title: 'Attack detected', text: 'The company detects an external cyberattack early Sunday, Korea time, and powers down systems at its sites worldwide. No exact time has been given.' },
      { date: 'Dec. 6, 3:39 a.m.', title: 'First report', text: 'CBS Nocut News reports the shutdown as an exclusive, quoting a company official. The story is time-stamped 5:39 p.m. in Korea.' },
      { date: 'Dec. 6, 4:41 a.m.', title: 'Ransomware suspected', text: 'Money Today reports, citing industry sources, that the attack is suspected to be ransomware. The Korea Herald follows at 5:30 a.m.' },
      { date: 'Dec. 6, 6:03 a.m.', title: 'Website down', text: 'CyberSIXT finds lgensol.com returning \u201c504 Gateway Time-out\u201d errors. It still did when we checked at 7:58 a.m.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-06',
    readTime: 6,
    dek: 'One of the world\u2019s largest battery makers says it found an external cyberattack and shut down its systems in Korea and overseas to stop it spreading. Industry sources suspect ransomware. The company has not said what was taken or whether its plants, including the ones in Michigan, are affected. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'LG Energy Solution shut down systems worldwide after a cyberattack. What the company has confirmed, what remains unknown, and why it matters in Michigan.',
    tags: ['cyberattack', 'ransomware', 'lg energy solution', 'ev batteries', 'manufacturing', 'south korea', 'michigan', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'LG Energy Solution, the South Korean company that makes batteries for electric vehicles and energy storage, has shut down its IT systems in Korea and around the world after a cyberattack. \u201cWe have confirmed an external cyberattack and shut down our systems in Korea and overseas as a precaution to prevent further damage,\u201d a company official told ',
        { href: 'https://www.koreaherald.com/article/10960562', text: 'The Korea Herald' },
        '. \u201cWe are investigating the cause of the attack and the extent of the damage.\u201d',
      ] },
      { type: 'p', text: [
        'The attack was detected early on Sunday, Dec. 6, Korea time. Korea is 14 hours ahead of the US East Coast, so that was Saturday, Dec. 5, Eastern time. The company has not given an exact time. ',
        { href: 'https://en.nocutnews.co.kr/news/6617706', text: 'CBS Nocut News' },
        ' broke the story as an exclusive at 5:39 p.m. Sunday in Korea, which was 3:39 a.m. Sunday, Eastern.',
      ] },
      { type: 'h2', text: 'What LG Energy Solution confirmed' },
      { type: 'p', text: 'Everything confirmed so far comes from one statement by a company official, quoted in near-identical words by CBS Nocut News, Money Today and The Korea Herald. It says:' },
      { type: 'list', items: [
        'The company confirmed a cyberattack from outside the company, early on Sunday, Korea time.',
        'It shut down its systems in Korea and overseas pre-emptively, to stop the damage from spreading.',
        'It reported the attack to the relevant authorities. All three outlets name the Korea Internet & Security Agency (KISA).',
        'It is investigating the cause and the scope of the damage.',
      ] },
      { type: 'p', text: [
        { href: 'https://www.mt.co.kr/en/industry/2026/12/06/2026120618362352341', text: 'Money Today' },
        ' adds that the company responded by powering down systems across its global business sites. We could not find a statement published by LG Energy Solution itself. Its website, lgensol.com, was returning \u201c504 Gateway Time-out\u201d errors when ',
        { href: 'https://cybersixt.com/originals/lg-energy-solution-cyber-attack', text: 'CyberSIXT' },
        ' checked at 6:03 a.m. Eastern on Sunday, and it still was when we checked at 7:58 a.m. The company has not said whether the website is part of the shutdown.',
      ] },
      { type: 'h2', text: 'What is not confirmed' },
      { type: 'list', items: [
        'The type of attack. Money Today and The Korea Herald, citing industry sources, say it is suspected to be ransomware. The company has only called it an external cyberattack.',
        'Whether any data was stolen in Sunday\u2019s attack.',
        'Whether anyone has demanded a ransom or claimed responsibility. No claim has been reported.',
        'Which systems were hit, and whether production at any battery plant has stopped or slowed.',
        'When systems will come back.',
        'Whether Sunday\u2019s attack is connected to a separate breach on Nov. 27. The Korea Herald and Money Today say the company is examining a possible link. Nocut says none has been confirmed.',
      ] },
      { type: 'h2', text: 'The breach that came first' },
      { type: 'p', text: [
        'Just over a week earlier, on Nov. 27, Korea time, an unauthorized outside party got into employee data through a system the company calls VARS. ',
        { href: 'https://en.nocutnews.co.kr/news/6617706', text: 'Nocut' },
        ' reports that the attacker got in by forging or altering the API calls sent to the system from outside, and took executives\u2019 and employees\u2019 names, department names, company email addresses and extension numbers. Korean resident registration numbers, financial information and customer information were not taken, according to the same report and to Money Today and The Korea Herald. The company told staff about the breach on Dec. 3 and asked them to change their passwords, Nocut says.',
      ] },
      { type: 'p', text: 'The outlets describe VARS differently: as a vendor account management system (Money Today), a virtual account registration system (The Korea Herald) and a customer account management system (Nocut). What they agree on is what was exposed.' },
      { type: 'h2', text: 'Why this one matters, including in Michigan' },
      { type: 'p', text: [
        'LG Energy Solution is one of the world\u2019s largest battery makers, The Record notes, supplying batteries to carmakers. Shutting down its systems in Korea and overseas at once is a drastic precaution for a manufacturer of that size. It is also not the company\u2019s first ransomware problem. In November 2025, LG Energy Solution told ',
        { href: 'https://therecord.media/lg-energy-solution-ransomware-incident-battery-maker', text: 'The Record' },
        ' that a ransomware attack had \u201ctargeted a specific overseas facility,\u201d that its headquarters and other facilities were not affected, and that the facility was back to normal. The Akira ransomware gang had claimed 1.7 terabytes of data. Korea\u2019s ',
        { href: 'https://www.etnews.com/20251118000132', text: 'Electronic Times' },
        ' reported at the time that the company said the target was one of its US plants. The company did not say which one.',
      ] },
      { type: 'p', text: [
        'Michigan is home to a large share of that US footprint. According to ',
        { href: 'https://lgenergymi.com/about-our-locations/', text: 'LG Energy Solution Michigan' },
        ', the company\u2019s Michigan headquarters is in Holland, with a large production facility and corporate offices. It also has a production plant in Lansing, making batteries for electric vehicles and energy storage, and a tech center in Troy for research and development.',
      ] },
      { type: 'p', text: 'To be clear about what we do not know: the company has not said whether its Michigan plants or offices are affected by Sunday\u2019s attack, beyond the shutdown of systems \u201cin Korea and overseas.\u201d The Korea Herald illustrated its story with a company photo of the Holland plant. That is a picture, not a report that Holland was hit.' },
      { type: 'p', text: [
        'Pulling the plug on everything can be the right call, but for any organization it means days or weeks of slow, careful recovery. Michigan has seen what that looks like. We wrote about it in ',
        { href: '/article/genesee-county-2019-ransomware-attack-analysis/', text: 'our analysis of the 2019 Genesee County ransomware attack' },
        '.',
      ] },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'If you work for LG Energy Solution, or for a supplier, customer or contractor that deals with it, assume that criminals know your colleagues\u2019 names, departments, work email addresses and extension numbers. That was confirmed exposed on Nov. 27, and it is exactly what a convincing fake email or phone call needs. A company in the middle of an outage is also the perfect cover for \u201cour systems are down, use this link instead.\u201d' },
      { type: 'p', text: 'Our suggestions, which are not from LG Energy Solution:' },
      { type: 'list', items: [
        'If your company asked you to change your password, do it, and do not reuse that password anywhere else. Turn on multi-factor authentication wherever you can.',
        'Be most suspicious of messages about the outage itself: temporary portals, password resets, \u201cnew\u201d file-sharing links, or IT staff calling to ask for a code. Check with IT through a channel you already know.',
        'Suppliers and partners: treat any request to change bank details, payment instructions or delivery addresses as suspect until you confirm it by phone, using a number you already had, not one in the message.',
        'A caller who knows someone\u2019s name, department and extension is not proof they work there. After this breach, that information may be in the wrong hands.',
      ] },
      { type: 'p', text: 'If you drive an electric vehicle with LG Energy Solution cells, nothing reported so far suggests you need to do anything. The company has not said customer data was involved in Sunday\u2019s attack, and outlets report that customer information was not leaked in the November breach. Be wary of anyone contacting you about your car\u2019s battery because of this attack.' },
      { type: 'p', text: [
        'For spotting the messages this kind of incident invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        ' and ',
        { href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/', text: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request' },
        '. For how ransomware usually gets in, see ',
        { href: '/article/ransomware-how-it-gets-in-and-how-to-stay-recoverable/', text: 'Ransomware: How It Gets In, and How to Stay Recoverable' },
        '. We will update this story as LG Energy Solution shares more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://en.nocutnews.co.kr/news/6617706', text: 'CBS Nocut News: [Exclusive] LG Energy Solution Blocks Domestic, Overseas Systems After External Cyberattack (Dec. 6, 2026)' }, '; ', { href: 'https://www.nocutnews.co.kr/news/6617706', text: 'Korean original' }],
        [{ href: 'https://www.mt.co.kr/en/industry/2026/12/06/2026120618362352341', text: 'Money Today: LG Energy Solution shuts down systems after cyberattack, assesses extent of damage (Dec. 6, 2026)' }],
        [{ href: 'https://www.koreaherald.com/article/10960562', text: 'The Korea Herald: LG Energy Solution shuts down global IT systems after cyberattack (Dec. 6, 2026)' }],
        [{ href: 'https://cybersixt.com/originals/lg-energy-solution-cyber-attack', text: 'CyberSIXT: LG Energy Solution cyber attack forces global IT shutdown (Dec. 6, 2026)' }],
        [{ href: 'https://therecord.media/lg-energy-solution-ransomware-incident-battery-maker', text: 'The Record: LG battery subsidiary says ransomware attack targeted overseas facility (Nov. 18, 2025)' }],
        [{ href: 'https://www.etnews.com/20251118000132', text: 'Electronic Times (in Korean): Ransomware group claims hack of LG Energy Solution internal data; \u201cone US plant affected\u201d (Nov. 18, 2025)' }],
        [{ href: 'https://lgenergymi.com/about-our-locations/', text: 'LG Energy Solution Michigan: About our locations (undated)' }],
      ] },
    ],
  },
  {
    slug: 'state-unemployment-cgi-payment-outage-december-2026',
    title: 'Michigan SIGMA Outage: The State Says Its Payment System Is Back Online After a CGI Shutdown. Cyberattacks Hit Unemployment Systems in at Least 17 States.',
    seoTitle: 'Michigan SIGMA Outage: System Restored Dec. 13, State Says, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'michiganStateSystems',
    caption: 'Photo: \u201cMichigan State Capitol Building\u201d by Roguerenaissance, CC0, via Wikimedia Commons (sky and lawn removed, converted to black and white) / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Monitoring',
      title: 'State unemployment systems and CGI Advantage',
      subtitle: 'Michigan says SIGMA came back online for end users Sunday, Dec. 13. The separate cyberattacks on state unemployment systems are still disrupting some states',
      facts: [
        { label: 'Unemployment attacks', value: 'A government official told the AP on Wednesday, Dec. 9, that AI attacks hit at least 17 states\u2019 unemployment systems over the previous six days, and that at least seven states took their portals offline' },
        { label: 'Federal response', value: 'Labor Department Inspector General Anthony D\u2019Esposito said Wednesday night that his office is aware of cybersecurity incidents affecting state workforce agencies. USA Today reported that the Labor Department said there is an open criminal investigation' },
        { label: 'Confirmed data exposure', value: 'New Jersey said it notified 112 people whose personal information was compromised, and that no bank account information was exposed. South Carolina said an unauthorized user accessed full names, partial Social Security numbers and wage information for about 2,400 people' },
        { label: 'Michigan unemployment', value: 'The AP reported that Michigan and Wyoming said they identified attacks, dealt with them, and kept their sites running. Michigan\u2019s Unemployment Insurance Agency said a planned MiUI maintenance window on Thursday, Dec. 10, from 6 to 8 p.m., was not related' },
        { label: 'CGI payment systems', value: 'On Dec. 8, CGI detected suspicious activity on a server supporting CGI Advantage in its Phoenix data center. It said an unauthorized actor was attempting to gain access to Advantage databases, and that there was no evidence client data had been exfiltrated. It took hosted Advantage environments offline as a precaution' },
        { label: 'Michigan SIGMA', value: 'State Budget Office spokeswoman Lauren Leeds said SIGMA came back online for end users Sunday, Dec. 13, after 100% of the processing backlog was caught up. She said some state payments were delayed. As of Dec. 20, the SIGMA page no longer shows the outage notice' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Use official state websites or phone numbers, not links in texts or emails',
        'Watch for messages about unemployment benefits, refunds or bank changes',
        'Michigan vendors: SIGMA is back online. For payment questions, use the SIGMA Help Desk',
        'Michigan unemployment: MiUI is operating, apart from planned maintenance. UIA added multi-factor authentication in MiLogin',
      ],
      note: 'Updated Sunday, Dec. 20, 2026, with statements from the Michigan State Budget Office reported by MITechNews and The Detroit News, and reporting by WDIV Local 4, CNBC and Axios. Earlier details are based on statements from state agencies and reporting by the AP, USA Today, GovTech and CBS Chicago, through Friday, Dec. 11, 2026. The two disruptions happened in the same week. GovTech reported that the CGI outage is concurrent with, but apparently separate from, the unemployment-system outages.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Wed., Dec. 2 \u2013 Fri., Dec. 4', title: 'Unemployment systems go offline', text: 'New Jersey says it took unemployment and related systems offline on the evening of Wednesday, Dec. 2, after unusual activity was flagged. Officials later told the AP that attacks on unemployment insurance portals began Friday, Dec. 4, with different issues in different states.' },
      { date: 'Tue., Dec. 8 \u2013 Wed., Dec. 9', title: 'CGI shutdown, 17 states', text: 'On Dec. 8, CGI detected suspicious activity on a server supporting CGI Advantage in its Phoenix data center and took hosted Advantage environments offline as a precaution. On Wednesday, Dec. 9, a government official told the AP that at least 17 states\u2019 unemployment systems were hit over six days. Late Wednesday, the Labor Department inspector general said his office is aware of cybersecurity incidents affecting state workforce agencies.' },
      { date: 'Thu., Dec. 10 \u2013 Fri., Dec. 11', title: 'Michigan SIGMA still down', text: 'On Thursday, Gongwer Michigan reported that SIGMA was pulled offline amid the nationwide cyberattacks, while the unemployment site remained up. Illinois Comptroller Susana Mendoza said Thursday evening that restoration was underway and that the CGI outage also affected Michigan. On Friday morning, Michigan\u2019s SIGMA page still said applications remain unavailable due to a technical issue.' },
      { date: 'Sun., Dec. 13', title: 'Michigan SIGMA back online', text: 'State Budget Office spokeswoman Lauren Leeds later said SIGMA came back online for end users Sunday, Dec. 13, after 100% of the processing backlog was caught up. She said some state payments were delayed by the outage.' },
      { date: 'Tue., Dec. 15 \u2013 Thu., Dec. 17', title: 'State details payment delays', text: 'On Tuesday, Leeds told MITechNews that state employee paychecks were not delayed. The Detroit News reported that an unknown number of Home Help caregivers who were supposed to be paid Dec. 11 did not receive checks, and that the State Budget Office acknowledged delays in caregiver payments. On Thursday, WDIV Local 4 reported that Michigan\u2019s Unemployment Insurance Agency said it detected some suspicious system activity and added multi-factor authentication in MiLogin.' },
    ],
        author: 'Jamiah McQuiller',
    date: '2026-12-11',
    readTime: 7,
    dek: 'Update (Dec. 20, 2026): Michigan\u2019s State Budget Office says SIGMA came back online for end users on Sunday, Dec. 13, and that some state payments were delayed. Officials say AI-assisted attacks hit unemployment systems in at least 17 states, and a federal criminal investigation is open. Separately, the vendor CGI took hosted payment systems offline after suspicious activity. Michigan\u2019s unemployment site stayed up. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'Michigan SIGMA outage update: the state says SIGMA came back online Dec. 13 after CGI took it offline. What happened, which payments were delayed, and what to do.',
    tags: ['cyberattack', 'unemployment', 'michigan', 'sigma', 'cgi', 'outage', 'state government', 'incident'],
    body: [
      { type: 'h2', text: 'Update (Dec. 20, 2026)' },
      { type: 'p', text: [
        'Michigan\u2019s SIGMA system is back online. Lauren Leeds, a spokeswoman for the Michigan State Budget Office, told ',
        { href: 'https://mitechnews.com/cyber-defense/michigan-government-payments-delayed-by-cybersecurity-outage-state-confirms-system-restored/', text: 'MITechNews' },
        ' on Tuesday, Dec. 15, that \u201cSIGMA, the State of Michigan\u2019s statewide accounting and financial system, came back online for end users Sunday, Dec. 13, after 100% of the backlog of processing was caught up.\u201d She said the system was intentionally taken offline Dec. 8 by CGI, the state\u2019s third-party hosting partner, as a security precaution after suspicious activity was detected on its servers.',
      ] },
      { type: 'p', text: [
        '\u201cSome state payments were delayed due to the outage, which impacted the ability to process payments,\u201d Leeds said. Payments transmitted after Dec. 7 were potentially affected. She said there were no delays in issuing employee paychecks, since the state\u2019s next payday was Thursday, Dec. 17. ',
        { href: 'https://www.detroitnews.com/story/news/local/michigan/2026/12/16/michigan-caregiver-pay-disrupted-cybersecurity-incident-sigma-cgi-outage/93265978007/', text: 'The Detroit News' },
        ' reported on Dec. 16 that an unknown number of Michigan Home Help caregivers who were supposed to be paid Dec. 11 did not receive checks, and that the State Budget Office acknowledged delays in caregiver payments. The Detroit News said there may be a delay in payments for caregivers who receive paper checks.',
      ] },
      { type: 'p', text: [
        'Leeds said CGI is taking steps to reduce the risk of similar incidents. MITechNews reported that the State Budget Office did not specify the dollar value of delayed payments, whether sensitive information was compromised, or whether artificial intelligence was used. We checked Michigan\u2019s ',
        { href: 'https://www.michigan.gov/budget/budget-offices/sigma', text: 'SIGMA page' },
        ' on Sunday, Dec. 20. The notice saying SIGMA applications remain unavailable due to a technical issue was no longer there.',
      ] },
      { type: 'p', text: [
        'Michigan\u2019s unemployment system is online. On Thursday, Dec. 17, ',
        { href: 'https://www.clickondetroit.com/news/local/2026/12/17/michigan-man-waits-weeks-for-unemployment-benefits-as-miui-outages-frustrate-claimants/', text: 'WDIV Local 4' },
        ' reported that the Unemployment Insurance Agency said Michigan was not among the states forced to take their systems offline for days due to cybersecurity issues, but that the agency detected some suspicious system activity, added multi-factor authentication in MiLogin, and is working with state and federal partners to monitor the situation. ',
        { href: 'https://www.cnbc.com/2026/12/17/cyberattacks-unemployment-benefits.html', text: 'CNBC' },
        ' reported the same day that Michigan was among the states whose unemployment systems experienced suspicious activity but were currently online. In other states, unemployment systems in Connecticut, Maryland, Mississippi and Maine were still offline as of Saturday, Dec. 19, ',
        { href: 'https://www.axios.com/2026/12/19/cyberattack-jobless-claims-data', text: 'Axios' },
        ' reported.',
      ] },
      { type: 'p', text: 'The rest of this story is our original report from Friday, Dec. 11.' },
      { type: 'p', text: [
        'Two disruptions hit state government systems this week, and they are not the same incident. One is a wave of cyberattacks on the websites people use to file for unemployment. The other is a precautionary shutdown by CGI, a vendor that hosts payment systems for several states, including Michigan.',
      ] },
      { type: 'p', text: [
        'A government official told the ',
        { href: 'https://apnews.com/article/unemployment-systems-offline-cyberattacks-dcaa6e2515043c3442e8b0be5e305b6e', text: 'Associated Press' },
        ' on Wednesday, Dec. 9, that artificial-intelligence attacks hit at least 17 states\u2019 unemployment systems over the previous six days, causing at least seven to take their portals offline. The ',
        { href: 'https://www.kptv.com/2026/12/10/officials-multiple-states-say-employee-paychecks-might-be-delayed-because-cyberattacks/', text: 'AP\u2019s fuller account' },
        ', published Thursday, says officials described spikes in unemployment claims filed in the names of deceased people, and an unusual number of changes to claimants\u2019 email and banking information.',
      ] },
      { type: 'h2', text: 'What states have said about unemployment' },
      { type: 'p', text: [
        'The AP says officials told it the attacks on unemployment portals began Friday, Dec. 4. New Jersey says it took systems offline earlier than that. In a ',
        { href: 'https://www.insidernj.com/press-release/directed-by-governor-sherrill-new-jersey-department-of-labor-proactively-protects-workers-and-families-after-systems-incident/', text: 'Dec. 10 release' },
        ', the New Jersey Department of Labor and Workforce Development said it took its unemployment, temporary disability, family leave and workers\u2019 compensation systems offline on the evening of Wednesday, Dec. 2, after the state\u2019s Office of Homeland Security and Preparedness notified it of unusual activity on single sign-on servers.',
      ] },
      { type: 'p', text: 'New Jersey said its security measures prevented several attempts to export claimant data before the systems were taken offline. It said it has notified 112 individuals whose personal information was compromised, and that it confirmed no bank account information was exposed. Its unemployment insurance online adjudication system was restored on the evening of Wednesday, Dec. 9. The department said it was still accepting unemployment claims through its automated phone system, and that weekly certification stayed available.' },
      { type: 'p', text: [
        'South Carolina\u2019s Department of Employment and Workforce said an unauthorized user accessed the full name, partial Social Security number and wage information for about 2,400 people in its unemployment insurance tax system, which employers use, the AP reported. A vendor fixed the vulnerability, and the system was restored Monday night.',
      ] },
      { type: 'p', text: [
        'On Thursday, ',
        { href: 'https://www.usatoday.com/story/money/2026/12/10/unemployment-portals-remain-offline/93179643007/', text: 'USA Today' },
        ' found unemployment portals in Kansas, Maryland, Missouri, New Jersey, Texas and Wisconsin unavailable at about 4:30 p.m. Eastern. New Jersey\u2019s statement said more than a dozen departments of labor had been targeted.',
      ] },
      { type: 'p', text: [
        'Late Wednesday, Labor Department Inspector General Anthony D\u2019Esposito said his office \u201cis aware of cybersecurity incidents affecting state workforce agencies and is taking swift action in coordination with our federal and state partners,\u201d ',
        { href: 'https://abcnews.com/US/multiple-state-unemployment-sites-unavailable-amid-cybersecurity-incidents/story?id=138813621', text: 'ABC News' },
        ' reported. USA Today said the Labor Department told it in an email that there is an open criminal investigation.',
      ] },
      { type: 'h2', text: 'Michigan\u2019s unemployment site stayed up' },
      { type: 'p', text: 'The AP reported that some states, including Michigan and Wyoming, said they identified attacks, dealt with them, and kept their sites running.' },
      { type: 'p', text: [
        'Michigan\u2019s ',
        { href: 'https://www.michigan.gov/leo/bureaus-agencies/uia', text: 'Unemployment Insurance Agency' },
        ' posted a notice that MiUI would be offline from 6 to 8 p.m. Thursday, Dec. 10, for planned system maintenance. \u201cThis downtime is not related to recent cyberattacks against unemployment systems in numerous states,\u201d the agency said. \u201cMiUI remains operational and continues to function as intended.\u201d It said the scheduled downtime would not affect processing of benefit payments.',
      ] },
      { type: 'h2', text: 'A separate outage at CGI' },
      { type: 'p', text: [
        'At the same time, a different problem hit state payment systems. The Illinois comptroller\u2019s office said its Statewide Accounting Management System was taken offline by its hosting partner, CGI, after suspicious activity. In an update quoted by the ',
        { href: 'https://illinoiscomptroller.gov/newsroom/press-releases/statewide-accounting-management-system-temporarily-offline-as-third-party-vendor-investigates-security-concern', text: 'comptroller' },
        ', CGI said that on Dec. 8 it detected suspicious activity on a server supporting the CGI Advantage environment in its Phoenix data center, and that initial observations indicated an unauthorized actor was attempting to gain access to Advantage databases.',
      ] },
      { type: 'p', text: 'CGI said there was no evidence that any client data had been exfiltrated, and that it took all hosted Advantage environments offline out of an abundance of caution. \u201cThe service outage you are currently experiencing is a direct result of this precautionary containment decision and is not an indication that your information has been compromised,\u201d the company said in that update. A CGI spokesperson later told CBS Chicago and the AP that the company is investigating a cybersecurity incident affecting certain CGI Advantage clients in the U.S., and that it has taken steps to contain the incident and restore services.' },
      { type: 'p', text: [
        { href: 'https://www.govtech.com/security/five-states-facing-payment-services-outage-after-cyber-incident', text: 'GovTech' },
        ' reported that the CGI outage is concurrent with, but apparently separate from, the unemployment-system outages.',
      ] },
      { type: 'p', text: [
        'On Thursday evening, Illinois Comptroller Susana Mendoza said active restoration was underway and full restoration was expected that night. She said the outage had a national impact, affecting other states including Colorado, Arizona, Utah, Wyoming and Michigan. ',
        { href: 'https://www.cbsnews.com/chicago/news/illinois-statewide-accounting-management-system-offline/', text: 'CBS Chicago' },
        ' reported that she said there was no evidence of a data leak or compromise, and that the worst case for Illinois payroll would be a delay of no more than one business day for fewer than 7,500 state employees.',
      ] },
      { type: 'p', text: [
        'Iowa Gov. Kim Reynolds said Thursday that the payment-processing system Iowa uses for payroll, vendor and other payments was taken offline by CGI out of an abundance of caution, and that some payments, including payroll, could be delayed. Iowa said there was no indication that any of its systems or data, including unemployment, had been compromised.',
      ] },
      { type: 'h2', text: 'Michigan\u2019s SIGMA is still unavailable' },
      { type: 'p', text: [
        'The AP reported that a handful of states, including Arizona, Colorado, Illinois, Iowa, Michigan and Wyoming, have said this week that payment-processing systems were taken down by CGI. Gongwer Michigan, in a Dec. 10 headline, said SIGMA was pulled offline due to cyberattacks, and that the unemployment site remains up.',
      ] },
      { type: 'p', text: [
        'Michigan\u2019s own ',
        { href: 'https://www.michigan.gov/budget/budget-offices/sigma', text: 'SIGMA page' },
        ' is more limited. It says: \u201cSIGMA applications remain unavailable due to a technical issue. We are fully engaged and actively working toward resolution.\u201d It does not use the word cyberattack. SIGMA, the Statewide Integrated Governmental Management Applications, handles statewide budgeting, accounting, payment processing, bids and grants. Its Vendor Self-Service is for businesses, payees and grantees.',
      ] },
      { type: 'p', text: 'We checked that page on Friday morning, Dec. 11. The outage notice was still there. The state has not posted a restoration time on that page.' },
      { type: 'h2', text: 'What is not confirmed' },
      { type: 'list', items: [
        'Whether the unemployment attacks and the CGI incident are connected. GovTech said they are concurrent but apparently separate. No official has said they are the same attack.',
        'Who is behind either disruption.',
        'Whether AI was used in every case. The AP reported that officials believe AI was used in some of the breaches, and its headline described AI attacks on at least 17 states\u2019 unemployment systems.',
        'Whether CGI client data was stolen. CGI and Illinois officials said there is no evidence of exfiltration or a data leak.',
        'Whether Michigan has itself described the SIGMA outage as a cyberattack. The state\u2019s SIGMA page calls it a technical issue. The link to CGI comes from the Illinois comptroller and from AP reporting that Michigan was among states whose payment systems CGI took down.',
        'When SIGMA, or the unemployment portals still offline in other states, will be fully restored.',
      ] },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'If you receive unemployment benefits, or you are a vendor paid by the State of Michigan, the practical risk right now is delay, and the messages that arrive while a system is down.' },
      { type: 'list', items: [
        'In Michigan, use MiUI directly, or the phone numbers on the Unemployment Insurance Agency\u2019s site, if you need to certify or file a claim. The agency said its planned maintenance on Thursday evening was unrelated to the attacks, and that benefit payments would not be affected.',
        'If you are a Michigan vendor, payee or grantee, SIGMA applications, including Vendor Self-Service, are unavailable. The State Budget Office lists the SIGMA Help Desk at 517-284-0540 and SIGMA-Vendor@michigan.gov.',
        'Be wary of texts, emails or calls about unemployment benefits, a delayed paycheck, a refund, or a change to bank details. Officials described unusual changes to claimants\u2019 email and banking information. Do not enter a password or bank account from a link in a message.',
        'If you were notified that your information was compromised, follow the instructions in that notice about credit freezes and monitoring. New Jersey said it gave the 112 affected people information on how to freeze and monitor their credit.',
        'Check status on the agency\u2019s own website before you act on a screenshot or a forwarded message.',
      ] },
      { type: 'p', text: [
        'For the messages these outages invite, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        '. We will update this story as states and CGI share more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://apnews.com/article/unemployment-systems-offline-cyberattacks-dcaa6e2515043c3442e8b0be5e305b6e', text: 'Associated Press: AI attacks hit at least 17 states\u2019 unemployment systems and 7 take portals offline, AP source says (updated Dec. 9, 2026)' }],
        [{ href: 'https://www.kptv.com/2026/12/10/officials-multiple-states-say-employee-paychecks-might-be-delayed-because-cyberattacks/', text: 'Associated Press, via KPTV: Officials in multiple states say employee paychecks might be delayed because of cyberattacks (Dec. 10, 2026)' }],
        [{ href: 'https://www.usatoday.com/story/money/2026/12/10/unemployment-portals-remain-offline/93179643007/', text: 'USA Today: \u2018Going to hurt\u2019: Cyberattacks disrupt unemployment portals in 6 states (updated Dec. 10, 2026)' }],
        [{ href: 'https://abcnews.com/US/multiple-state-unemployment-sites-unavailable-amid-cybersecurity-incidents/story?id=138813621', text: 'ABC News: Multiple state unemployment sites unavailable amid \u2018cybersecurity incidents\u2019 (Dec. 10, 2026)' }],
        [{ href: 'https://www.insidernj.com/press-release/directed-by-governor-sherrill-new-jersey-department-of-labor-proactively-protects-workers-and-families-after-systems-incident/', text: 'New Jersey Department of Labor and Workforce Development statement, via Insider NJ (Dec. 10, 2026)' }],
        [{ href: 'https://labor.maryland.gov/unemployment-insurance/beacon-cybersecurity-faqs.shtml', text: 'Maryland Department of Labor: BEACON Cybersecurity Incident FAQ (updated Dec. 11, 2026)' }],
        [{ href: 'https://www.michigan.gov/leo/bureaus-agencies/uia', text: 'Michigan Unemployment Insurance Agency: MiUI notice on planned maintenance (checked Dec. 11, 2026)' }],
        [{ href: 'https://www.michigan.gov/budget/budget-offices/sigma', text: 'Michigan State Budget Office: SIGMA page (checked Dec. 11, 2026, when it showed the outage notice, and Dec. 20, 2026, when the notice was gone)' }],
        [{ href: 'https://mitechnews.com/cyber-defense/michigan-government-payments-delayed-by-cybersecurity-outage-state-confirms-system-restored/', text: 'MITechNews: Michigan Government Payments Delayed By Cybersecurity Outage, State Confirms System Restored (Dec. 15, 2026)' }],
        [{ href: 'https://www.detroitnews.com/story/news/local/michigan/2026/12/16/michigan-caregiver-pay-disrupted-cybersecurity-incident-sigma-cgi-outage/93265978007/', text: 'The Detroit News: Michigan caregiver pay disrupted after accounting system goes offline (Dec. 16, 2026)' }],
        [{ href: 'https://www.clickondetroit.com/news/local/2026/12/17/michigan-man-waits-weeks-for-unemployment-benefits-as-miui-outages-frustrate-claimants/', text: 'WDIV Local 4: Michigan man waits weeks for unemployment benefits as MiUI outages frustrate claimants (updated Dec. 17, 2026)' }],
        [{ href: 'https://www.cnbc.com/2026/12/17/cyberattacks-unemployment-benefits.html', text: 'CNBC: Cyberattacks disrupt unemployment claims and payments. Here\u2019s where workers face delays (Dec. 17, 2026)' }],
        [{ href: 'https://www.axios.com/2026/12/19/cyberattack-jobless-claims-data', text: 'Axios: Cyberattacks threaten a key gauge of U.S. layoffs (Dec. 19, 2026)' }],
        [{ href: 'https://illinoiscomptroller.gov/newsroom/press-releases/statewide-accounting-management-system-temporarily-offline-as-third-party-vendor-investigates-security-concern', text: 'Illinois Office of Comptroller: Statewide Accounting Management System temporarily offline (December 2026)' }],
        [{ href: 'https://illinoiscomptroller.gov/newsroom/press-releases/sams-restoration-underway', text: 'Illinois Office of Comptroller: SAMS restoration underway' }],
        [{ href: 'https://www.cbsnews.com/chicago/news/illinois-statewide-accounting-management-system-offline/', text: 'CBS Chicago: Illinois Statewide Accounting Management System restoration is underway (updated Dec. 10, 2026)' }],
        [{ href: 'https://governor.iowa.gov/press-release/2026-12-10/state-iowa-payment-processing-system-taken-offline-cgi-out-abundance-caution', text: 'Office of the Governor of Iowa: State of Iowa payment processing system taken offline by CGI (Dec. 10, 2026)' }],
        [{ href: 'https://www.govtech.com/security/five-states-facing-payment-services-outage-after-cyber-incident', text: 'GovTech: Five states facing payment services outage after cyber incident (Dec. 10, 2026)' }],
        [{ href: 'https://pro.stateaffairs.com/mi/defense-cybersecurity/michigan-unemployment-systems-online', text: 'Gongwer Michigan, via State Affairs: SIGMA pulled offline due to cyberattacks; UIA site remains up (Dec. 10, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'ryanair-apexx-data-breach-december-2026',
    title: 'Ryanair Says a Breach at Payment Provider Apexx Exposed About 500,000 Passengers\u2019 Details. Here Is What to Do.',
    seoTitle: 'Ryanair Apexx Data Breach, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'ryanairApexx',
    caption: 'Photo: \u201cRyanair Boeing 737\u201d by AndrewDawes, CC BY-SA 4.0, via Wikimedia Commons (cut out, cropped, converted to black and white). A Ryanair Boeing 737-800 landing at Frankfurt Airport in 2021 / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'Ryanair and Apexx',
      subtitle: 'A data breach at Apexx, a third-party payment service provider, confirmed by Ryanair on Friday, Dec. 11. Jet2 and Virgin Atlantic customers were affected too',
      facts: [
        { label: 'Confirmed', value: 'Friday, Dec. 11, 2026, in a Ryanair statement. It was published by 1:41 p.m. Eastern' },
        { label: 'Where it happened', value: 'Inside Apexx\u2019s systems. Ryanair says its own IT systems were not affected' },
        { label: 'Ryanair passengers', value: 'About 500,000' },
        { label: 'Data exposed, per Ryanair', value: 'Names, contact details and booking reference numbers' },
        { label: 'Not exposed, per Ryanair', value: 'Payment information' },
        { label: 'Jet2 customers', value: 'About 75,000, with \u201climited personal data.\u201d 23 had payment details accessed, and Jet2 says it has contacted all of them' },
        { label: 'Virgin Atlantic', value: 'About 100 customers, with no payment information compromised, a spokesperson told the BBC' },
        { label: 'Response', value: 'Apexx is not processing Ryanair payments pending a full resolution. Ryanair is notifying affected customers, has told data protection authorities, and is monitoring the bookings' },
        { label: 'Apexx says', value: 'It identified a security incident affecting part of its systems, it was \u201cquickly contained,\u201d and its services continue to operate as normal' },
        { label: 'Who did it', value: 'Not disclosed' },
        { label: 'How they got in, and when', value: 'Not disclosed' },
      ],
      servicesLabel: 'What to do',
      services: ['Distrust messages that quote your booking reference', 'Never pay or enter card details from a link', 'Open the airline\u2019s app or type its website yourself', 'Wizz Air account holders: change your password'],
      note: 'Based on Ryanair\u2019s Dec. 11 statement and statements from Jet2, Virgin Atlantic and Apexx to the BBC. Wizz Air\u2019s separate account breach is covered below; no company has linked it to Apexx.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Thu., Dec. 10', title: 'Wizz Air finds access', text: 'Wizz Air identifies that an unauthorized third party accessed the email addresses and password hashes linked to some wizzair.com accounts, according to its notice to customers. No exact time has been given. This is a separate incident.' },
      { date: 'Dec. 11, by 1:41 p.m.', title: 'Ryanair confirms', text: 'Ryanair says a breach at payment provider Apexx affected about 500,000 passengers. The Irish Mirror publishes the statement at 6:41 p.m. Irish time, 1:41 p.m. Eastern. The Guardian follows at 2:46 p.m.' },
      { date: 'Fri., Dec. 11', title: 'Jet2 and Virgin Atlantic', text: 'Jet2 tells the BBC about 75,000 of its customers were affected, including 23 whose payment details were accessed. Virgin Atlantic puts its number at about 100.' },
      { date: 'Dec. 11\u201312', title: 'Apexx responds', text: 'Apexx tells the BBC it identified a security incident affecting part of its systems, that it was quickly contained, and that its services continue to operate as normal.' },
      { date: 'Fri., Dec. 11', title: 'Wizz Air emails customers', text: 'Wizz Air tells affected customers to change their passwords and to watch for unexpected emails, calls or texts claiming to be from the airline.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-12',
    readTime: 6,
    dek: 'Ryanair says names, contact details and booking references for about 500,000 passengers were exposed in a breach at its payment provider, Apexx. It says no payment information was taken. Jet2 says about 75,000 of its customers were hit, 23 of them with payment details, and Wizz Air reports a separate account breach. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'Ryanair says a breach at payment provider Apexx exposed about 500,000 passengers\u2019 names, contact details and booking references. Jet2 and Wizz Air were hit too. What to do.',
    tags: ['data breach', 'ryanair', 'apexx', 'jet2', 'wizz air', 'virgin atlantic', 'airlines', 'third-party risk', 'payment provider', 'phishing', 'incident'],
    body: [
      { type: 'p', text: [
        'Ryanair says a data breach at one of its payment providers has exposed the personal details of about 500,000 passengers. In a statement on Friday, Dec. 11, published in full by ',
        { href: 'https://www.theguardian.com/business/2026/dec/11/ryanair-data-breach-exposes-details-of-half-a-million-passengers', text: 'the Guardian' },
        ' and the ',
        { href: 'https://www.irishmirror.ie/news/irish-news/ryanair-statement-data-breach-customers-37970019', text: 'Irish Mirror' },
        ', the airline said that \u201ca data breach suffered by a third-party payment service provider (APEXX) has affected personal data (names, contact details and booking reference numbers, but no payment information) of approximately 500,000 Ryanair passengers.\u201d',
      ] },
      { type: 'p', text: 'Ryanair says the incident \u201coccurred within APEXX\u2019s systems and did not affect Ryanair\u2019s own IT systems.\u201d Apexx is a London-based payment firm. Ryanair is Irish, and Ireland and the UK are five hours ahead of the US East Coast in December, so the statement was out by early Friday afternoon, Eastern time. The Irish Mirror published it at 6:41 p.m. Irish time, which was 1:41 p.m. Eastern.' },
      { type: 'p', text: [
        'Ryanair was not the only airline affected. Jet2 told the ',
        { href: 'https://www.bbc.co.uk/news/articles/cwgkl47djn35o', text: 'BBC' },
        ' that the breach at Apexx \u201cinvolved limited personal data relating to approximately 75,000 of our customers,\u201d and that \u201c23 customers had their payment details accessed, and we have contacted all of them.\u201d A Virgin Atlantic spokesperson told the BBC that about 100 of its customers were affected, that no payment information was compromised, and that Apexx processes less than 1% of its transactions. Ryanair and Jet2 together account for about 575,000 passengers.',
      ] },
      { type: 'h2', text: 'What Ryanair confirmed' },
      { type: 'list', items: [
        'About 500,000 Ryanair passengers were affected.',
        'The data includes names, contact details and booking reference numbers. No payment information was affected.',
        'The breach happened inside Apexx\u2019s systems, not Ryanair\u2019s.',
        'Ryanair has been working with Apexx \u201cto understand the nature and extent of the incident and assess its impact on individuals.\u201d',
        '\u201cWe are notifying all affected customers and implementing measures to protect these bookings from unauthorised interference.\u201d',
        '\u201cPending full resolution of the incident, APEXX is not processing any Ryanair payments.\u201d',
        'Ryanair has notified the data protection authorities and is continuing to monitor the affected bookings.',
      ] },
      { type: 'h2', text: 'What Apexx said' },
      { type: 'p', text: 'In a statement to the BBC, Apexx said it had \u201crecently identified a security incident affecting part of our systems.\u201d It added: \u201cWe acted immediately to commence our incident response procedures and the incident was quickly contained. Our services continue to operate as normal.\u201d It did not say when the incident started, how the attackers got in, or how many of its clients were affected.' },
      { type: 'p', text: [
        { href: 'https://www.aljazeera.com/news/2026/12/12/ryanair-confirms-data-breach-affecting-500000-customers', text: 'Al Jazeera' },
        ', citing Reuters, reports that Apexx\u2019s clients also include Virgin Atlantic, Jet2, the online fashion retailer ASOS and the German travel company TUI. Of those, only Ryanair, Jet2 and Virgin Atlantic have said their customers were affected.',
      ] },
      { type: 'h2', text: 'Wizz Air: a separate account breach' },
      { type: 'p', text: [
        'Wizz Air, the Hungarian budget airline, reported its own incident in the same days. Its notice to customers, published by ',
        { href: 'https://securityaffairs.com/205338/data-breach/ryanair-wasnt-alone-wizz-air-and-jet2-confirm-data-breaches.html', text: 'Security Affairs' },
        ', says: \u201cOn 10 December 2026, we identified that an unauthorised third party had accessed the email address linked to your wizzair.com account and a string of characters generated from your password by a one-way mathematical process (known as a \u201cpassword hash\u201d), not the password itself.\u201d',
      ] },
      { type: 'p', text: [
        'Wizz Air told the ',
        { href: 'https://www.bbc.co.uk/news/articles/cwgkl47djn35o', text: 'BBC' },
        ' that it \u201cacted immediately to secure the affected system and stop the unauthorised access.\u201d It is asking affected customers to change their account passwords and to watch for \u201cany unexpected emails, calls or text messages claiming to be from Wizz Air.\u201d ',
        { href: 'https://www.cnbc.com/2026/12/12/data-breaches-hit-european-budget-airlines-including-ryanair-wizz-air.html', text: 'CNBC' },
        ' reports that the airline did not say how many accounts were affected, and that payment card details were not exposed. No company has linked the Wizz Air incident to Apexx.',
      ] },
      { type: 'p', text: 'A password hash is not the password, but it is not nothing either. Wizz Air has not said how its passwords were hashed. If a hash is weak, or the password behind it is short or common, attackers can try to crack it offline. That is why the airline is asking for a password change, and why anyone who used the same password elsewhere should change it there too.' },
      { type: 'h2', text: 'Why this one matters' },
      { type: 'p', text: 'A booking reference is the key to an airline booking. Combined with a name and contact details, it is exactly what a scammer needs to write a believable message: your real name, your real flight, and an urgent problem that needs a payment or a card number to fix. Ryanair says no payment information was taken, but the data that was taken is what makes the next fake email convincing.' },
      { type: 'p', text: 'It is also a reminder of third-party risk. Ryanair\u2019s own systems were not breached, by its account. A company most passengers have never heard of sat in the middle of their payments, and that is where the data leaked. When one vendor serves several airlines, one breach becomes several breach notices.' },
      { type: 'p', text: [
        'The timing does not help. The ',
        { href: 'https://www.bbc.co.uk/news/articles/cwgkl47djn35o', text: 'BBC' },
        ' notes a run of other incidents reported on the same days, including Gumtree, Premier Inn and Nestl\u00e9. Premier Inn says its incident is not related to the Apexx breach. Nothing we found links Gumtree or Nestl\u00e9 to Apexx either. For readers, the effect is the same: a lot of real breach emails are going out at once, and fake ones can hide among them.',
      ] },
      { type: 'h2', text: 'What has not been said' },
      { type: 'list', items: [
        'Who is behind the Apexx breach. CNBC reports that it was unclear who was responsible, and no group has publicly claimed it that we could find.',
        'How the attackers got into Apexx\u2019s systems, when the breach started, or when it was discovered.',
        'How 23 Jet2 customers\u2019 payment details were accessed when Ryanair says none of its passengers\u2019 payment information was.',
        'How many Wizz Air accounts were affected, and how the password hashes were protected.',
        'When Apexx will resume processing Ryanair payments.',
      ] },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'If you have booked with Ryanair, Jet2 or Virgin Atlantic, assume your name, contact details and booking reference may be in this data until the airline tells you otherwise. Ryanair says it is notifying affected customers. Jet2 says it has contacted the 23 customers whose payment details were accessed.' },
      { type: 'p', text: 'From the companies:' },
      { type: 'list', items: [
        'Wizz Air asks affected customers to change their wizzair.com account password.',
        'Wizz Air also asks customers to be aware of any unexpected emails, calls or text messages claiming to be from Wizz Air.',
        'Gumtree, in its separate incident, advises customers to change their passwords as a precaution.',
      ] },
      { type: 'p', text: 'Our suggestions, which are not from the airlines:' },
      { type: 'list', items: [
        'Treat any message that quotes your booking reference as unverified. After this breach, a correct name and booking number is not proof that a message comes from the airline.',
        'Be most suspicious of messages about a \u201cproblem with your flight,\u201d a failed payment, a refund, a cancellation or a seat change. Do not use a link or phone number from the message. Open the airline\u2019s app or type its website address yourself, and check the booking there.',
        'Never enter card details on a page you reached from an email or text about this breach.',
        [
          'If you have a Wizz Air account, change the password now. If you used that password anywhere else, change it there too, and give every account its own password. Our explainer ',
          { href: '/article/security-briefs-ep-003-one-password-everything/', text: 'One Password. Everything.' },
          ' shows why reuse turns one breach into many, and our ',
          { href: '/article/password-managers-compared-2026/', text: 'password manager comparison' },
          ' can help.',
        ],
        'Turn on multi-factor authentication for your email account, since that is where airline messages and password resets go.',
        'Jet2 customers: watch your card statements, even if you were not among the 23 contacted, and report anything you do not recognize to your bank.',
        'In the UK, forward suspicious emails to report@phishing.gov.uk and suspicious texts to 7726.',
      ] },
      { type: 'p', text: [
        'For spotting the messages this breach invites, see ',
        { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'How to Spot a Phish Before You Click' },
        ' and ',
        { href: '/article/social-engineering-the-call-the-text-the-urgent-wire-request/', text: 'Social Engineering: The Call, the Text, the \u2018Urgent\u2019 Wire Request' },
        '. We will update this story as Ryanair, Apexx, Jet2 and Wizz Air share more.',
      ] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://www.irishmirror.ie/news/irish-news/ryanair-statement-data-breach-customers-37970019', text: 'Irish Mirror: Ryanair issues statement after data breach impacts 500,000 customers, with the full Ryanair statement (Dec. 11, 2026)' }],
        [{ href: 'https://www.theguardian.com/business/2026/dec/11/ryanair-data-breach-exposes-details-of-half-a-million-passengers', text: 'The Guardian (PA): Ryanair data breach exposes details of half a million passengers (Dec. 11, 2026)' }],
        [{ href: 'https://www.bbc.co.uk/news/articles/cwgkl47djn35o', text: 'BBC News: Ryanair and Jet2 hit by data breach on 575,000 passengers, with statements from Jet2, Virgin Atlantic, Apexx and Wizz Air (Dec. 11, 2026)' }],
        [{ href: 'https://www.cnbc.com/2026/12/12/data-breaches-hit-european-budget-airlines-including-ryanair-wizz-air.html', text: 'CNBC: Data breaches hit European budget airlines including Ryanair and Wizz Air (Dec. 12, 2026)' }],
        [{ href: 'https://www.aljazeera.com/news/2026/12/12/ryanair-confirms-data-breach-affecting-500000-customers', text: 'Al Jazeera and Reuters: Ryanair confirms data breach affecting 500,000 customers (Dec. 12, 2026)' }],
        [{ href: 'https://securityaffairs.com/205313/data-breach/ryanair-confirms-500000-passengers-exposed-in-breach-at-payment-firm-apexx.html', text: 'Security Affairs: Ryanair confirms 500,000 passengers exposed in breach at payment firm Apexx (Dec. 11, 2026)' }],
        [{ href: 'https://securityaffairs.com/205338/data-breach/ryanair-wasnt-alone-wizz-air-and-jet2-confirm-data-breaches.html', text: 'Security Affairs: Ryanair wasn\u2019t alone: Wizz Air and Jet2 confirm data breaches, with Wizz Air\u2019s customer notice (Dec. 12, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'hashicorp-hcp-terraform-breach-december-2026',
    title: 'HashiCorp Says a Breach of HCP Terraform Hit a \u2018Small Subset\u2019 of Customers. The Service Is Still Offline.',
    seoTitle: 'HashiCorp HCP Terraform Breach and Outage, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'hashicorpHcpTerraform',
    caption: 'Photo: \u201c101 Second Street from Salesforce Park\u201d by Dead.rabbit, CC BY-SA 4.0, via Wikimedia Commons (cut out, cropped, converted to black and white). 101 Second Street in San Francisco, the headquarters address HashiCorp listed in its February 2025 SEC filing. The building carries no HashiCorp sign / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'HashiCorp HCP Terraform',
      subtitle: 'Unauthorized access inside HashiCorp\u2019s hosted Terraform service, reported Wednesday, Dec. 9. The service has been suspended since, and HashiCorp says some customers were impacted',
      facts: [
        { label: 'Reported', value: 'Wednesday, Dec. 9, 2026, at 11:13 a.m. Eastern, in HashiCorp\u2019s security bulletin and on its status page' },
        { label: 'What is down', value: 'HCP Terraform, formerly Terraform Cloud. HashiCorp suspended it to contain the activity. HCP Waypoint is also listed in the outage' },
        { label: 'Status', value: 'Full outage as of Sunday morning, Dec. 13. No restoration date has been given' },
        { label: 'Customers impacted', value: 'A \u201csmall subset,\u201d notified directly, HashiCorp said on Friday, Dec. 11. It has not given a number' },
        { label: 'What was accessed', value: 'Not disclosed' },
        { label: 'Not affected, per HashiCorp', value: 'Self-managed and on-premises Vault, Terraform, Packer, Boundary, Consul and Nomad' },
        { label: 'Releases and providers', value: 'HashiCorp says its product releases, its own Terraform providers and its Vault plugins were verified' },
        { label: 'Earlier incident', value: 'Malicious activity in HashiCorp\u2019s build (CI) systems, identified Dec. 5. HashiCorp has not said whether the two are connected' },
        { label: 'Who did it', value: 'Not disclosed' },
        { label: 'How they got in, and when', value: 'Not disclosed' },
      ],
      servicesLabel: 'What to do',
      services: ['Check whether HashiCorp sent you a notice', 'List every credential stored in HCP Terraform', 'Review cloud audit logs and the bulletin\u2019s indicators', 'Pin providers with a lock file', 'Pause automatic upgrades'],
      note: 'Based on HashiCorp\u2019s security bulletin HCSEC-2026-64 and its status pages, checked on Dec. 13, with analysis from Aikido Security. Times are converted from UTC.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Sat., Dec. 5', title: 'CI activity found', text: 'HashiCorp identifies malicious activity involving its continuous integration systems. Aikido Security dates the first malicious branch, pushed to HashiCorp\u2019s Vault repository, to 8:59 a.m.' },
      { date: 'Dec. 7, 1:51 p.m.', title: 'Bulletin published', text: 'On Monday, HashiCorp publishes security bulletin HCSEC-2026-64, restricts new software releases and lists indicators of compromise. Aikido published its analysis of the CI attack the same day.' },
      { date: 'Dec. 8, 4:49 p.m.', title: 'Signing key update', text: 'On Tuesday, HashiCorp says it found no evidence that its Signore1 signing key was compromised or taken, and no unauthorized successful release signing from Dec. 4 to Dec. 8.' },
      { date: 'Dec. 9, 11:13 a.m.', title: 'HCP Terraform suspended', text: 'On Wednesday, HashiCorp reports unauthorized access within HCP Terraform and suspends the service. Its status page shows a full outage for HCP Terraform and HCP Waypoint. The EU status page posts the same incident at 11:21 a.m.' },
      { date: 'Dec. 11, 1:25 p.m.', title: 'Customers impacted', text: 'On Friday, HashiCorp updates the bulletin: a small subset of customers were impacted and have been notified directly. The same update reaches the status page at 3:33 p.m.' },
      { date: 'Sun., Dec. 13', title: 'Still offline', text: 'On Sunday morning, the status page still shows the incident as Investigating, with a full outage. There has been no newer update.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-13',
    readTime: 7,
    dek: 'HashiCorp, owned by IBM, says unauthorized access to HCP Terraform, its hosted Terraform service, affected a small subset of customers, and that it has told them directly. The service has been offline since Wednesday. HashiCorp has not said what was accessed, how the intruder got in, or when the service will return. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'HashiCorp says a breach of HCP Terraform impacted a small subset of customers. The service has been suspended since Dec. 9. What is confirmed, what is not, and what to do.',
    tags: ['data breach', 'hashicorp', 'ibm', 'hcp terraform', 'terraform cloud', 'terraform', 'cloud security', 'supply chain', 'ci/cd', 'outage', 'incident'],
    body: [
      { type: 'p', text: [
        'HashiCorp says an intrusion into HCP Terraform, its hosted Terraform service, has affected some of its customers. In an update to its ',
        { href: 'https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844', text: 'security bulletin' },
        ' on Friday, Dec. 11, the company said: \u201cA small subset of customers have been impacted, and we have notified those customers directly.\u201d It did not say how many customers, or what happened to their data.',
      ] },
      { type: 'p', text: [
        'HCP Terraform, which used to be called Terraform Cloud, has been offline since Wednesday, Dec. 9. That morning, at 11:13 a.m. Eastern, HashiCorp reported \u201cunauthorized access within the HCP Terraform environment\u201d and said it had taken steps to contain the activity, \u201cincluding suspending HCP Terraform services.\u201d As of Sunday morning, its ',
        { href: 'https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W', text: 'status page' },
        ' still showed a full outage, with HCP Terraform and HCP Waypoint listed as the affected components. The ',
        { href: 'https://status.eu.hashicorp.com/incidents/01M9DSQCWK4WH74SEVCF3CZZ4M', text: 'EU status page' },
        ' shows the same incident. HashiCorp says the service stays suspended \u201cwhile we conduct ongoing security hardening activities in preparation for service restoration.\u201d It has given no date.',
      ] },
      { type: 'p', text: [
        'Terraform is the tool many companies use to build and change their cloud infrastructure from code. HashiCorp is owned by IBM, which, according to ',
        { href: 'https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/', text: 'BleepingComputer' },
        ', bought it in February 2025 for $6.4 billion.',
      ] },
      { type: 'h2', text: 'What HashiCorp confirmed' },
      { type: 'list', items: [
        'Unauthorized access within the HCP Terraform environment, reported Dec. 9.',
        'HCP Terraform services were suspended to contain the activity, and remain suspended.',
        'A \u201csmall subset\u201d of customers were impacted and have been notified directly.',
        'Self-managed and on-premises Vault, Terraform, Packer, Boundary, Consul and Nomad \u201care not impacted by the unauthorized access and out of scope.\u201d',
        'Releases of those six products on releases.hashicorp.com and IBM Passport Advantage \u201chave been verified as authentic.\u201d',
        'HashiCorp-maintained Terraform providers on the Terraform Registry, including the AWS, Azure and GCP providers, and Vault plugins on releases.hashicorp.com \u201chave been verified for release integrity.\u201d',
        'Third-party, community and partner providers do not go through HashiCorp\u2019s build or signing process and are out of scope. That is not the same as HashiCorp having checked them.',
        '\u201cOur investigation is ongoing.\u201d Updates, including on restoring the service, will be posted to the status page and the bulletin.',
      ] },
      { type: 'h2', text: 'It started with HashiCorp\u2019s build systems' },
      { type: 'p', text: [
        'The HCP Terraform news sits inside a bulletin that began with a different incident. HashiCorp says that on Saturday, Dec. 5, it \u201cidentified malicious activity involving our CI systems,\u201d the automated systems that build, sign and ship its software. According to an ',
        { href: 'https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk', text: 'analysis by Aikido Security' },
        ', two HashiCorp bot accounts pushed branches carrying secret-stealing GitHub Actions workflows and tests to 12 HashiCorp repositories, including Vault, Packer and the AWS, Google and Azure Terraform providers. Aikido says credentials left the build environment of at least six of those repositories and appear to include HashiCorp\u2019s release keys and the credentials for its signing service. It found no malicious code on any default branch, release branch or release.',
      ] },
      { type: 'p', text: [
        'HashiCorp published the bulletin on Monday, Dec. 7, at 1:51 p.m. Eastern, and restricted new software releases. On Tuesday it said its review \u201cdid not identify evidence that the key was compromised or exfiltrated,\u201d referring to its Signore1 signing key, and found no unauthorized successful release signing from Dec. 4 through Dec. 8. ',
        { href: 'https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline', text: 'StepSecurity' },
        ', which rebuilt the attack from GitHub\u2019s public records, says the attacker changed technique six times in about 80 minutes.',
      ] },
      { type: 'p', text: 'The next morning, HashiCorp reported the unauthorized access inside HCP Terraform. The bulletin covers both incidents, but HashiCorp has not said whether they are connected.' },
      { type: 'h2', text: 'Why this one matters' },
      { type: 'p', text: [
        'HCP Terraform is where many teams keep the keys to their cloud. HashiCorp\u2019s own ',
        { href: 'https://developer.hashicorp.com/terraform/cloud-docs/architectural-details/data-security', text: 'data security documentation' },
        ' lists what the service can hold: Terraform state files and plan results, Terraform and environment variables, provider credentials, SSH keys, user, team and organization tokens, and OAuth secrets. It says these are encrypted or hashed in storage. HashiCorp has not said whether any of it was accessed, but it is the reason a breach here is serious even when only a small group of customers is named.',
      ] },
      { type: 'p', text: 'There is also the outage itself. Teams that run their Terraform work through HCP Terraform have had no service since Wednesday, and HashiCorp\u2019s updates offer no workaround or return date. And it comes days after attackers went after the systems HashiCorp uses to build and sign the software its customers install, which is why its advice covers more than HCP Terraform customers.' },
      { type: 'h2', text: 'What has not been said' },
      { type: 'list', items: [
        'How many customers were impacted, or what \u201cimpacted\u201d means for them.',
        'Whether state files, variables, provider credentials or tokens were accessed.',
        'How the intruder got into HCP Terraform, when the access began, or when it was found.',
        'Whether the HCP Terraform access is connected to the attack on HashiCorp\u2019s build systems.',
        'Why HCP Waypoint is listed in the outage. The bulletin describes unauthorized access only within HCP Terraform.',
        'Who is behind either incident. We found no public claim.',
        'When HCP Terraform will come back.',
      ] },
      { type: 'h2', text: 'What you should do' },
      { type: 'p', text: 'If your organization uses HCP Terraform, first find out whether HashiCorp contacted you. It says it has notified the impacted customers directly, so ask whoever owns the account and its security contacts. Not getting a notice is good news, but the investigation is not finished.' },
      { type: 'p', text: [
        'From HashiCorp, in its ',
        { href: 'https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844', text: 'bulletin' },
        ', for all customers and users:',
      ] },
      { type: 'list', items: [
        'Review activity logs for suspicious or unauthorized activity, including activity tied to the indicators of compromise in the bulletin: 154.192.25[.]245, 32.197.127[.]15, 84.75.40[.]249, euploading[.]com and app.lhr[.]life.',
        [
          'Pin Terraform dependencies with a ',
          { href: 'https://developer.hashicorp.com/terraform/language/files/dependency-lock', text: 'dependency lock file' },
          '.',
        ],
        'Get Terraform providers only from official channels, such as the Terraform Registry.',
        'Temporarily avoid automated upgrades of Terraform, providers and other HashiCorp software while the investigation continues.',
      ] },
      { type: 'p', text: [
        'From ',
        { href: 'https://www.aikido.dev/blog/hcp-terraform-unauthorized-access', text: 'Aikido Security' },
        ', for HCP Terraform customers, so they can move fast if HashiCorp confirms secrets were taken:',
      ] },
      { type: 'list', items: [
        'List the credentials in your workspace variables and variable sets, with who owns each one and how to rotate it.',
        'Check your Terraform state for secrets, such as initial database passwords or API tokens.',
        'List the user, team, organization and agent tokens in use, and where each is used.',
        'Note which workspaces use dynamic provider credentials and the roles behind them, and which repositories your version control connection can reach.',
        'Check your cloud audit logs, such as AWS CloudTrail, the Azure Activity Log and Google Cloud Audit Logs, for actions taken with Terraform credentials that do not match your own runs.',
        'If theft is confirmed, start with the cloud credentials that can change your infrastructure, then rotate tokens and the secrets in your state, and keep watching for use of the old credentials.',
      ] },
      { type: 'p', text: 'Our suggestions, which are not from HashiCorp or Aikido:' },
      { type: 'list', items: [
        'If you received a notice, treat the credentials in that organization as exposed until HashiCorp tells you otherwise, and rotate them in the order above.',
        'Do the inventory now, while the service is down, rather than after it comes back.',
        'Expect phishing. Messages about \u201crestoring your HCP Terraform access\u201d or \u201cconfirming your credentials\u201d are an easy lure this week. Check news about the service on status.hashicorp.com or the bulletin directly, not through a link in an email.',
        'Hold off on brand-new HashiCorp releases until HashiCorp says its review is complete, and download only from releases.hashicorp.com or the Terraform Registry.',
      ] },
      { type: 'p', text: 'We will update this story as HashiCorp shares more, including when HCP Terraform is restored.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://discuss.hashicorp.com/t/hcsec-2026-64-security-update-regarding-hashicorp-ci-systems-updated-december-8-2026/78844', text: 'HashiCorp: HCSEC-2026-64, Security Update Regarding HashiCorp CI Systems (published Dec. 7, updated Dec. 11, 2026)' }],
        [{ href: 'https://status.hashicorp.com/incidents/01M9DS6RZCX399J3JDHHHVJ65W', text: 'HashiCorp Services Status: unauthorized access within the HCP Terraform environment (Dec. 9 and Dec. 11, 2026)' }],
        [{ href: 'https://status.eu.hashicorp.com/incidents/01M9DSQCWK4WH74SEVCF3CZZ4M', text: 'HashiCorp EU Services Status: the same incident (Dec. 9 and Dec. 11, 2026)' }],
        [{ href: 'https://developer.hashicorp.com/terraform/cloud-docs/architectural-details/data-security', text: 'HashiCorp Developer: Data security for HCP Terraform' }],
        [{ href: 'https://www.aikido.dev/blog/stolen-hashicorp-release-keys-users-at-risk', text: 'Aikido Security: Stolen HashiCorp release keys put Terraform and Vault users at risk (Dec. 7, updated Dec. 10, 2026)' }],
        [{ href: 'https://www.aikido.dev/blog/hcp-terraform-unauthorized-access', text: 'Aikido Security: HashiCorp suspends HCP Terraform after finding unauthorized access (Dec. 9, updated Dec. 10, 2026)' }],
        [{ href: 'https://www.stepsecurity.io/blog/hashicorp-ci-bot-compromise-timeline', text: 'StepSecurity: Seven Payloads in 80 Minutes: How the HashiCorp CI Attacker Adapted (Dec. 7, 2026)' }],
        [{ href: 'https://thehackernews.com/2026/12/hashicorp-confirms-hcp-terraform-breach.html', text: 'The Hacker News: HashiCorp Confirms HCP Terraform Breach Impacted Customers as Service Remains Offline (Dec. 12, 2026)' }],
        [{ href: 'https://itbusinessdigest.com/hcp-terraform-down-customers-affected/', text: 'IT Business Digest: HCP Terraform down: were customers hit by the breach? (Dec. 12, 2026)' }],
        [{ href: 'https://www.bleepingcomputer.com/news/security/hashicorp-github-breach-exposes-keys-used-to-publish-software/', text: 'BleepingComputer: HashiCorp GitHub breach exposes keys used to publish software (Dec. 7, 2026)' }],
      ] },
    ],
  },
  {
    slug: 'azure-storage-outage-december-2026',
    title: 'Azure Storage Failed Across Multiple Regions for About 11 Hours. Microsoft Says It Was Not an Attack.',
    seoTitle: 'Microsoft Azure Storage Outage, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'azureStorageOutage',
    caption: 'Photo: \u201cBuilding92microsoft.jpg\u201d by Coolcaesar, CC BY-SA 4.0, via Wikimedia Commons (cut out, cropped, converted to black and white). Building 92 at Microsoft\u2019s headquarters in Redmond, Washington, photographed in 2016. It is not a datacenter involved in the outage / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Mitigated',
      title: 'Microsoft Azure Storage',
      subtitle: 'A failure in a subset of Azure Storage infrastructure across multiple regions, which also took down virtual machines, databases and other services that depend on it. Azure tracking ID YG6T-SK8',
      facts: [
        { label: 'Began', value: 'Sunday, Dec. 13, 2026, at about 12:20 p.m. Eastern (17:20 UTC), per Microsoft' },
        { label: 'Recovered', value: 'About 11:30 p.m. Eastern the same night (04:30 UTC, Dec. 14), when Microsoft says the remaining affected infrastructure recovered' },
        { label: 'Duration', value: 'About 11 hours. Microsoft says impact varied by customer and resource' },
        { label: 'Scope', value: 'A subset of storage clusters in multiple Azure regions, not all Azure Storage. Microsoft has not named the regions' },
        { label: 'Cause, so far', value: 'The Host Agent (RDAgent), which manages the servers behind Azure Storage, kept crashing or failing to start. Microsoft found signs of memory corruption in it' },
        { label: 'Still unknown', value: 'The precise change that caused the memory corruption. Microsoft says that is still under investigation' },
        { label: 'Cyberattack', value: 'No evidence, Microsoft says' },
        { label: 'Customers affected', value: 'Not disclosed' },
      ],
      servicesLabel: 'Listed on Microsoft\u2019s status page at 5 p.m. Eastern, per The Register',
      services: ['Azure Backup', 'Azure Container Registry', 'Azure Cosmos DB', 'Azure Data Explorer', 'Azure SQL Database', 'Event Hubs', 'Key Vault', 'Logic Apps', 'Service Bus', 'Virtual Machines', 'Virtual Machine Scale Sets', 'Web Apps'],
      note: 'Based on Microsoft\u2019s post-incident review for tracking ID YG6T-SK8 on the Azure status history page, checked Dec. 14, and The Register\u2019s report from Dec. 13. Times are converted from UTC to Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time, Sunday, Dec. 13)',
    timeline: [
      { date: '12:20 p.m.', title: 'Storage fails', text: 'Storage nodes fail and data becomes unavailable on a subset of Azure Storage infrastructure across multiple regions. Microsoft\u2019s first status update put the start at about 12:30 p.m.; its later review says 12:20.' },
      { date: '2:20 p.m.', title: 'Rollouts paused', text: 'At 2:15 p.m., Microsoft identifies a suspected failure mechanism involving the Host Agent. Five minutes later it pauses deployment activity across its standard deployment systems, and the rate of new server failures stabilizes.' },
      { date: '3:11 p.m.', title: 'A fix works', text: 'Microsoft validates a recovery procedure on several servers: clear the agent\u2019s internal state, restart it and reset server health, without a full reboot. Tooling and permissions problems slow automation; about 7% of impacted storage scale units are fixed by hand in this phase.' },
      { date: '6:46 p.m.', title: 'Recovery at scale', text: 'The recovery procedure is rolled out across impacted storage infrastructure in parallel. Virtual machines and database services start recovering.' },
      { date: '7:28 p.m.', title: '97.8% restored', text: 'About 97.8% of affected storage nodes are restored. Microsoft keeps working on a limitation in the recovery process.' },
      { date: '11:30 p.m.', title: 'Recovered', text: 'The procedure reaches the rest of the affected infrastructure. Storage, then dependent services, recover, and new failures return to expected levels.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-14',
    readTime: 6,
    dek: 'For about 11 hours on Sunday, part of Microsoft\u2019s Azure Storage failed in multiple regions, and virtual machines, databases and at least a dozen other Azure services went down with it. Microsoft says a crashing server agent was to blame, not an attack. Here is what is confirmed, what is not, and what to check.',
    seoDescription: 'Azure Storage failed across multiple regions on Dec. 13, 2026, for about 11 hours, disrupting VMs and databases. Microsoft blames its Host Agent and found no evidence of a cyberattack. What is confirmed and what to check.',
    tags: ['outage', 'microsoft', 'azure', 'azure storage', 'cloud', 'cloud computing', 'incident', 'resilience', 'it operations'],
    body: [
      { type: 'p', text: [
        'Part of Microsoft\u2019s cloud stopped working on Sunday afternoon. According to Microsoft\u2019s ',
        { href: 'https://azure.status.microsoft/en-us/status/history/?trackingId=YG6T-SK8', text: 'post-incident review' },
        ', between about 12:20 p.m. and 11:30 p.m. Eastern on Dec. 13, \u201ca subset of Azure Storage infrastructure across multiple Azure regions experienced failures that resulted in some storage resources becoming unavailable.\u201d Customers saw failed storage operations, slow responses and on-and-off availability.',
      ] },
      { type: 'p', text: 'Storage sits underneath much of Azure, so the damage spread. Microsoft says other services that depend on the affected storage, \u201cincluding virtual machines and database services,\u201d were disrupted too. If a website, app or company system you rely on was down on Sunday evening, this may be why.' },
      { type: 'p', text: [
        'At 5 p.m. Eastern, ',
        { href: 'https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267', text: 'The Register' },
        ' found at least a dozen services listed as inaccessible on Microsoft\u2019s status page: Azure Backup, Azure Container Registry, Azure Cosmos DB, Azure Data Explorer, Azure SQL Database, Event Hubs, Key Vault, Logic Apps, Service Bus, Virtual Machines, Virtual Machine Scale Sets and Web Apps.',
      ] },
      { type: 'h2', text: 'What Microsoft confirmed' },
      { type: 'list', items: [
        'Impact ran from about 17:20 UTC on Dec. 13 to 04:30 UTC on Dec. 14. That is 12:20 p.m. to 11:30 p.m. Eastern, about 11 hours.',
        'It hit \u201ca subset of storage clusters within impacted regions, rather than all Azure Storage resources in those regions.\u201d',
        'The failing piece was the Host Agent, called RDAgent, which manages the servers that support Azure Storage. It was \u201cunexpectedly terminating or failing to start,\u201d leaving servers unhealthy and unable to serve storage requests.',
        'Microsoft later found \u201cindications of memory corruption within the agent\u201d and stopped the activity that was triggering the failures.',
        '\u201cDuring the early stages of our investigation, we found no evidence that this incident was caused by a cybersecurity event.\u201d',
        'Customers who are still affected will get targeted updates through Azure Service Health.',
        'A preliminary post-incident review is due within 72 hours of full mitigation. A final review, with preventive actions, will follow.',
      ] },
      { type: 'h2', text: 'How Microsoft fixed it' },
      { type: 'p', text: 'Microsoft says it found a suspected failure mechanism involving the Host Agent at 2:15 p.m. Eastern. Five minutes later it paused deployment activity across its standard deployment systems, and after that the rate of new server failures stabilized. By 3:11 p.m. it had a recovery procedure that worked on several servers: clear the agent\u2019s internal state, restart the agent and reset the server\u2019s health, without a full reboot.' },
      { type: 'p', text: 'Getting that fix onto every affected server took hours. Microsoft says \u201cinitial challenges with recovery tooling and permissions delayed broader automation,\u201d so engineers kept restoring servers by hand, and only about 7% of the impacted storage scale units were fixed in that phase. At 6:46 p.m. the procedure was rolled out across the affected infrastructure in parallel, and virtual machines and databases began to come back. By 7:28 p.m. about 97.8% of affected storage nodes were restored. The rest recovered by 11:30 p.m.' },
      { type: 'p', text: 'While the outage was still going on, Microsoft told customers full recovery would take at least three hours and called that \u201ca preliminary estimate, not a confirmed restoration time,\u201d according to The Register. Microsoft also says the times in its review cover the whole incident; how long any one customer was affected may differ.' },
      { type: 'h2', text: 'Who felt it' },
      { type: 'p', text: [
        'Microsoft has not said how many customers were affected. The clearest public example is in India. IndiGo, the country\u2019s largest airline, said the global Microsoft outage disrupted its reservation and check-in systems early Monday, India time. India\u2019s Ministry of Civil Aviation said 287 of IndiGo\u2019s 2,253 flights scheduled for Monday were cancelled and 51,264 passengers were affected, ',
        { href: 'https://www.business-standard.com/industry/aviation/microsoft-azure-outage-disrupts-indigo-287-flights-cancelled-moca-126121400517_1.html', text: 'Business Standard reported' },
        '. IndiGo says its systems have been restored, and it is offering affected passengers a full refund or a free rebooking on the same route, according to the ',
        { href: 'https://www.bbc.com/news/articles/cmlyd4k9gk25o', text: 'BBC' },
        '.',
      ] },
      { type: 'p', text: [
        'This is Microsoft\u2019s second major outage in about a month, after ',
        { href: '/article/microsoft-365-outage-november-2026/', text: 'the Microsoft 365 outage in November' },
        '.',
      ] },
      { type: 'h2', text: 'What we do not know yet' },
      { type: 'list', items: [
        'How many customers, companies or apps were affected. Microsoft has not said.',
        'Exactly which regions were hit. Microsoft says only \u201cmultiple regions.\u201d The Register reported that outages hit all Azure locations other than China; Microsoft has not confirmed that.',
        'What change caused the memory corruption. Microsoft says its investigation into \u201cthe precise change and underlying mechanism\u201d is ongoing.',
        'Whether any data was lost. Microsoft describes resources as unavailable and has said affected resources recovered. It has not said anything about data loss either way.',
        'Whether other outages on the same day were connected. The BBC noted that WhatsApp, Facebook and Instagram had problems on Monday and said it was unclear whether that was linked to the Azure outage.',
      ] },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'If you run anything on Azure:' },
      { type: 'list', items: [
        'Open Azure Service Health in each subscription and look for tracking ID YG6T-SK8. Microsoft says customers who are still affected will get targeted updates there.',
        [
          'Set up ',
          { href: 'https://aka.ms/ash-alerts', text: 'Azure Service Health alerts' },
          ' if you have not, so the next incident reaches your team by email, SMS, push notification or webhook instead of through social media. Microsoft recommends this in its review.',
        ],
        'Check what failed quietly during the outage window, 12:20 p.m. to 11:30 p.m. Eastern on Dec. 13: backup jobs, scheduled tasks, Logic Apps runs, deployments that pull from Container Registry, and anything that reads secrets from Key Vault. Rerun what did not finish.',
        'Look for virtual machines that are still unhealthy or stuck, and check your databases and message queues (Service Bus and Event Hubs) for errors, retries and dead-lettered messages from that window.',
        'Save your own monitoring data showing when you were affected. Microsoft says its times are not specific to any one customer, and your logs are what will matter for an internal post-mortem or a service-credit claim under your Azure service agreement.',
        'Watch for Microsoft\u2019s preliminary review, due within 72 hours of full mitigation, then the final one. Check whether the cause or the fixes affect how you deploy.',
        'Ask honestly whether your setup would have survived this. The failures hit a subset of storage clusters in several regions at once, so test your failover and your plan for running without a cloud dependency for a few hours, the way IndiGo fell back to an alternative check-in system.',
      ] },
      { type: 'p', text: 'If you just use apps and websites:' },
      { type: 'list', items: [
        'If an app or site failed on Sunday afternoon or evening, it was probably the outage, not your phone or your account. Try again now.',
        'Microsoft found no evidence of a cyberattack, so there is no reason to change your passwords because of this outage.',
        'Be wary of emails, texts or calls about \u201crefunds\u201d or \u201caccount problems\u201d tied to the outage. Go straight to the company\u2019s own app or website instead of using a link.',
        'If your flight or booking was cancelled, check the company\u2019s official app or website for refund and rebooking options.',
      ] },
      { type: 'p', text: 'We will update this story when Microsoft publishes its preliminary and final reviews.' },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
        [{ href: 'https://azure.status.microsoft/en-us/status/history/?trackingId=YG6T-SK8', text: 'Microsoft Azure status history: Azure Storage experiencing issues across multiple regions, tracking ID YG6T-SK8 (post-incident review, Dec. 13\u201314, 2026)' }],
        [{ href: 'https://www.theregister.com/off-prem/2026/12/13/microsoft-has-broken-its-own-cloud-again-this-time-azure-storage-and-a-dozen-downstream-services/5316267', text: 'The Register, Simon Sharwood: Microsoft has broken its own cloud again \u2013 this time Azure storage, and a dozen downstream services (Dec. 13, 2026)' }],
        [{ href: 'https://news.microsoft.com/events/microsoft-responds/2026/live-news/', text: 'Microsoft: Microsoft responds to Azure storage outage (live updates, Dec. 13, 2026)' }],
        [{ href: 'https://www.itpro.com/workplace-technology/microsoft/microsoft-outage-what-we-know-so-far-as-agent-memory-corruption-sparks-lengthy-azure-storage-disruption', text: 'ITPro, Ross Kelly: Microsoft outage: what we know so far as agent \u2018memory corruption\u2019 sparks lengthy Azure Storage disruption (Dec. 14, 2026)' }],
        [{ href: 'https://www.business-standard.com/industry/aviation/microsoft-azure-outage-disrupts-indigo-287-flights-cancelled-moca-126121400517_1.html', text: 'Business Standard: IndiGo cancels 287 flights after Microsoft outage, over 51,000 affected (Dec. 14, 2026)' }],
        [{ href: 'https://www.bbc.com/news/articles/cmlyd4k9gk25o', text: 'BBC News: India\u2019s biggest airline cancels more than 200 flights after Microsoft outage (Dec. 14, 2026)' }],
        [{ href: 'https://aka.ms/ash-alerts', text: 'Microsoft Learn: Azure Service Health alerts' }],
      ] },
    ],
  },
  {
    slug: 'vpn-guide-2026',
    title: 'VPNs, Explained: What Proton VPN, Mullvad and Mozilla Actually Hide, and What No VPN Can',
    seoTitle: 'Do You Need a VPN? A Plain Guide, 2026',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'vpnGuide',
    caption: 'Photo: \u201cFree Wi-Fi sign at the counter of Esquires Coffee, Worthing 2026-05-04.jpg\u201d by Andy Li, CC0 1.0, via Wikimedia Commons (cut out, converted to black and white). An open cafe network: no password / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-14',
    readTime: 10,
    dek: 'Firefox just put a free VPN on the iPhone, and every VPN ad promises to make you invisible. A VPN does one job well: it moves your traffic, and the trust that goes with it, from your internet provider to someone else. What it hides, what it can\u2019t, which free ones to avoid, and four options with a public track record.',
    seoDescription: 'What a VPN actually hides, what it cannot do, why many free VPN apps are risky, and how Proton VPN, Mullvad, Mozilla VPN and Firefox\u2019s free built-in VPN compare on price, audits and privacy.',
    tags: ['vpn', 'privacy', 'public wi-fi', 'tools', 'proton vpn', 'mullvad', 'mozilla vpn', 'firefox'],
    body: [
      { type: 'disclosure', text: 'OFFLINE THEORY may earn a commission if you buy through links marked as sponsored in this article. Right now only the Proton VPN links can pay us. We earn nothing from Mullvad or Mozilla. It doesn\u2019t affect our recommendations.' },
      { type: 'p', text: ['On Tuesday, December 8, Mozilla started rolling out a free VPN built into ', { href: 'https://www.firefox.com/en-US/blog/built-in-vpn/', text: 'Firefox for iPhone and iPad' }, ': 5 GB a month, no account needed. The same week, the UK\u2019s online safety minister said on the BBC that the government is ', { href: 'https://www.techradar.com/vpn/vpn-privacy-security/uk-ministers-target-vpns-in-push-to-enforce-upcoming-under-16-social-media-ban', text: 'talking to VPN companies' }, ' about teenagers using them to get around a coming social media ban. VPNs are having a moment, and the ads are louder than ever.'] },
      { type: 'p', text: ['Most of those ads promise more than any VPN can deliver. The Electronic Frontier Foundation\u2019s ', { href: 'https://ssd.eff.org/module/choosing-vpn-thats-right-you', text: 'Surveillance Self-Defense guide' }, ' puts it bluntly: ads that pitch a VPN as the one tool you need against criminals, malware, government surveillance and tracking \u201cvastly oversell the benefits of VPNs.\u201d A VPN is useful. It is just useful for fewer things than you have been told.'] },
      { type: 'p', text: 'This is a researched guide, not a lab test. Prices and plan details come from each company\u2019s own pages, checked on December 14, 2026, and the audit and testing details come from published reports. Prices change. Check the live page before you pay.' },
      { type: 'h2', text: 'What a VPN actually does' },
      { type: 'p', text: 'A VPN sends your internet traffic through an encrypted tunnel to a server the VPN company runs, and from there out to the sites and apps you use. Two things change. Websites see the VPN server\u2019s IP address instead of yours, so they can\u2019t use it to estimate where you are. And your internet provider, or whoever runs the Wi-Fi you are on, can see that you are using a VPN but not which sites you visit.' },
      { type: 'p', text: ['That second part comes with a catch: the VPN company can now see everything your internet provider used to see. You haven\u2019t removed the middleman. You have picked a new one. Consumer Reports, which tested 16 VPNs in 2021, put the rule simply: ', { href: 'https://www.consumerreports.org/electronics-computers/vpn-services/mullvad-ivpn-mozilla-vpn-top-consumer-reports-vpn-testing-a9588707317/', text: '\u201cYou shouldn\u2019t use a VPN unless you trust it more than you trust your ISP.\u201d' }] },
      { type: 'h2', text: 'What it can\u2019t do' },
      { type: 'list', items: [
          'It doesn\u2019t make you anonymous. The EFF notes that companies can still track you with cookies, tracking pixels, browser fingerprinting and GPS. If you are signed in to Google, Facebook or Amazon, they know it\u2019s you no matter which IP address you show up from. For real anonymity, the EFF points to Tor, not a VPN.',
          'It doesn\u2019t stop phishing or malware. Consumer Reports quotes Mozilla\u2019s own marketing on this, and it is right: a VPN can\u2019t \u201cprevent you from things like clicking on suspicious links, downloading malware, or being victimized by email fraud.\u201d',
          ['It doesn\u2019t undo a breach. When a company you shop with loses your data, as in the ', { href: '/article/ryanair-apexx-data-breach-december-2026/', text: 'Ryanair' }, ' and ', { href: '/article/doordash-ai-assisted-data-breach-december-2026/', text: 'DoorDash' }, ' incidents we covered this month, the data was stolen from the company\u2019s systems, not from your connection. No VPN reaches there.'],
          'It doesn\u2019t put you beyond the law. VPN companies get legal requests too, and the EFF says many keep as much information as internet providers do. Where the company is based, and what it actually stores, matter more than its slogan.',
          'It isn\u2019t a guaranteed way around streaming blocks. The EFF notes that video services increasingly block connections that look like they come from a VPN.',
        ] },
      { type: 'h2', text: 'When it is worth having' },
      { type: 'p', text: 'Public Wi-Fi is the classic reason, and it is weaker than it used to be. Most web traffic is now encrypted with HTTPS, so someone on the same cafe network can\u2019t read your passwords or messages. The EFF says a VPN on public Wi-Fi \u201cisn\u2019t as necessary for everyone anymore.\u201d What that person can still see is which sites you visit and when. A VPN hides that from the local network, though the VPN company sees it instead.' },
      { type: 'p', text: 'A VPN earns its keep in a few situations:' },
      { type: 'list', items: [
          'You are on a network you don\u2019t trust or can\u2019t identify: a hotel, an airport, a cafe sign that says \u201cno password, just wait for the pop up.\u201d',
          'You don\u2019t want your internet provider to see which sites you visit. Consumer Reports says this is where VPNs can be especially useful.',
          'You don\u2019t want the sites you visit to see your home IP address, which hints at where you live.',
          'You are on a network that blocks sites or services, at school, at work or in another country. Check the local law on VPNs before you travel.',
          'You need to reach your office or home network from somewhere else. That is what VPNs were built for in the first place.',
        ] },
      { type: 'p', text: ['If none of those describe you, there are bigger wins first. The EFF\u2019s own list starts with strong passwords, two-factor authentication, software updates and HTTPS-only mode. Our ', { href: '/article/password-managers-compared-2026/', text: 'password manager comparison' }, ' is a better first purchase than any VPN.'] },
      { type: 'h2', text: 'The problem with free VPN apps' },
      { type: 'p', text: ['A VPN sees all your traffic, so a VPN you can\u2019t trust is worse than none. Free apps are where most of the risk sits. In April 2025, the ', { href: 'https://www.techtransparencyproject.org/articles/spot-check-apple-and-google-still-have-a-chinese-vpn-problem', text: 'Tech Transparency Project' }, ' reported that more than 20 of the top 100 free VPNs in the U.S. Apple App Store in 2024 showed evidence of Chinese ownership, and none clearly disclosed it. Several were linked to Qihoo 360, a Chinese security company the U.S. has sanctioned. In a follow-up published in June 2025, TTP found 13 of those apps still in Apple\u2019s store and 11 in Google Play, including Turbo VPN and VPN Proxy Master. Apple, Google and Qihoo 360 did not respond to TTP.'] },
      { type: 'p', text: 'The EFF adds that an app being in an official store is not proof it is safe. Free has to be paid for somehow, usually with ads or your data. There are honest free options, and two of them are below. They are limited on purpose, and they say exactly how.' },
      { type: 'h2', text: 'Four options, compared' },
      { type: 'p', text: 'All four publish their prices plainly, have outside audits or testing behind their claims, and are run by companies that put their names on them. The order is not a ranking.' },
      { type: 'p', text: [{ href: 'https://go.getproton.me/aff_c?offer_id=26&aff_id=21992', text: 'Proton VPN', sponsored: true, affiliate: 'proton-partners' }, ' is run by Proton AG in Switzerland, the company behind Proton Mail and Proton Pass. It has the best free plan here: Proton says the free tier has no data limits, works on one device at a time and connects to servers in 10 countries, chosen at random. VPN Plus was listed at $9.99 a month, or $83.76 for the first two years (shown as $3.49 a month), then $83.88 a year, for up to 10 devices, with a 30-day money-back guarantee. Proton says its apps are fully open source. It has had its no-logs policy audited by Securitum for five years running. The latest audit, in May 2026, found no sign that the servers it examined logged browsing, DNS queries or traffic. Securitum describes these reviews as point-in-time checks of a sample of servers, with Proton\u2019s engineers demonstrating the systems, not a continuous guarantee. Proton also says its no-logs policy has been tested in more than 400 legal cases where it had no logs to hand over. One caution from the past: in Consumer Reports\u2019 2021 test, ProtonVPN was open source and recently audited but was not among the VPNs CR judged to describe their service accurately in their marketing.'] },
      { type: 'p', text: [{ href: 'https://mullvad.net/en/pricing', text: 'Mullvad', sponsored: true }, ' is the privacy purist\u2019s pick. It costs \u20ac5 a month (about $5.38), the same whether you buy one month or a year, and Mullvad says the price hasn\u2019t changed since it launched in 2009. Signing up asks for no email, username or password. You get a random account number, and you can pay in cash by mail. One account covers up to five devices. There is no free plan and the money-back window is 14 days. Its no-logging claim has been tested in the real world: in April 2023, Swedish police arrived at Mullvad\u2019s Gothenburg office with a search warrant to seize computers with customer data, and Mullvad says they left with nothing because that data did not exist. It publishes outside security reviews regularly. This year it published three: of its account and payment systems (January), its new WireGuard implementation, GotaTun (March), and its Android app (June).. Mullvad was one of Consumer Reports\u2019 top three in 2021.'] },
      { type: 'p', text: [{ href: 'https://www.mozilla.org/en-US/products/vpn/pricing/', text: 'Mozilla VPN', sponsored: true }, ' is the paid, whole-device VPN from the company that makes Firefox. On December 14 it cost $4.99 a month billed annually ($59.88 a year, plus tax) or $9.99 month to month, for up to five devices and about 500 servers in more than 30 countries. First-time customers who buy on Mozilla\u2019s site get a 30-day refund window. Consumer Reports also put it in its top three in 2021, for open-source code, a public audit and honest marketing.'] },
      { type: 'p', text: ['Firefox\u2019s free built-in VPN is the newest option and the most limited. It only covers traffic inside Firefox, not your other apps. Mozilla launched it on the desktop in March with 50 GB a month and brought it to Android in July. According to ', { href: 'https://9to5mac.com/2026/12/08/firefox-expands-its-free-built-in-vpn-to-ios-no-account-required/', text: '9to5Mac' }, ', both require a Mozilla account. The iPhone and iPad version that began rolling out on December 8 needs no account and gives you 5 GB a month. Mozilla\u2019s ', { href: 'https://support.mozilla.org/en-US/kb/mobile-ios-vpn', text: 'support page' }, ' says that because of limits in Apple\u2019s WebKit engine, Firefox switches off WebRTC video and audio calls, WebTransport, DNS prefetching and cross-site passkey sign-ins while the VPN is on, to keep them from leaking your real IP address. Mozilla says the feature does not sell your browsing data or inject ads. It is rolling out gradually, so you may not see it yet.'] },
      { type: 'table', caption: 'VPNs at a glance (prices and limits from each company\u2019s pages, December 14, 2026; Consumer Reports results from its 2021 test of 16 VPNs)', headers: ['', 'Price', 'Free option', 'Devices', 'Independent checks'], rows: [
          [[{ href: 'https://go.getproton.me/aff_c?offer_id=26&aff_id=21992', text: 'Proton VPN', sponsored: true, affiliate: 'proton-partners' }], 'VPN Plus $9.99/mo, or $83.76 for 2 years, then $83.88/yr', 'Yes: no data cap, 1 device, 10 countries', '10', 'Securitum no-logs audits, 5 years running (latest May 2026)'],
          [[{ href: 'https://mullvad.net/en/pricing', text: 'Mullvad', sponsored: true }], '\u20ac5/mo (about $5.38), any length', 'No', '5', 'Three outside reviews published in 2026; police search in 2023 found no customer data; CR top three, 2021'],
          [[{ href: 'https://www.mozilla.org/en-US/products/vpn/pricing/', text: 'Mozilla VPN', sponsored: true }], '$59.88/yr or $9.99/mo, plus tax', 'No (see Firefox)', '5', 'CR top three, 2021'],
          ['Firefox built-in VPN', 'Free', 'Yes: 50 GB/mo on desktop and Android with an account; 5 GB/mo on iPhone and iPad, no account', 'Firefox only', 'Run by Mozilla; covers browser traffic only'],
        ] },
      { type: 'h2', text: 'How to choose, and set it up right' },
      { type: 'list', items: [
          'If you only want cover on cafe or hotel Wi-Fi in your browser: start with Firefox\u2019s free built-in VPN, or Proton VPN\u2019s free plan if you want the whole device covered.',
          ['If you want one paid VPN for the household and already use Proton Mail or Proton Pass: ', { href: 'https://go.getproton.me/aff_c?offer_id=26&aff_id=21992', text: 'Proton VPN Plus', sponsored: true, affiliate: 'proton-partners' }, ', which covers 10 devices.'],
          'If you want to give the VPN company as little about you as possible: Mullvad. No email, no account name, cash accepted.',
          'If you already trust Mozilla and want something simple for a few devices: Mozilla VPN.',
          'Turn on the kill switch, which blocks traffic if the VPN drops, so your connection doesn\u2019t quietly fall back to your regular network.',
          'Keep the app updated. The EFF warns that VPN software that isn\u2019t patched for known problems may not protect you in exactly the cases where you need it.',
          'Look for modern protocols, WireGuard or OpenVPN. The EFF says to avoid anything still offering PPTP, which is broken.',
          'Read the renewal price before you pay. Long-term deals are cheapest up front and renew at a different rate. Turn off auto-renew if you only want one term.',
          ['Skip any VPN that asks for permissions it doesn\u2019t need, and any free one you can\u2019t trace to a real company. Use an ', { href: '/article/email-aliases-guide-2026/', text: 'email alias' }, ' to sign up when the service asks for an email address.'],
        ] },
      { type: 'h2', text: 'Our take' },
      { type: 'p', text: ['A VPN is a privacy tool, not a security blanket. It moves your trust from one company to another, so the only question that matters is whether the new company has earned it. Publishing audits, saying plainly what it collects, and surviving a police visit with nothing to hand over are all good signs. An app store listing and a five-star rating are not. If your budget is zero, Firefox\u2019s built-in VPN and Proton\u2019s free plan are honest about what they give you. If you pay, pay for a track record. And if you haven\u2019t set up a ', { href: '/article/password-managers-compared-2026/', text: 'password manager' }, ' and two-factor authentication yet, do that first. It will protect you more than any VPN.'] },
      { type: 'h2', text: 'Sources' },
      { type: 'list', items: [
          [{ href: 'https://ssd.eff.org/module/choosing-vpn-thats-right-you', text: 'Electronic Frontier Foundation, Surveillance Self-Defense: Choosing the VPN That\u2019s Right for You (last reviewed July 28, 2026)' }],
          [{ href: 'https://www.consumerreports.org/electronics-computers/vpn-services/mullvad-ivpn-mozilla-vpn-top-consumer-reports-vpn-testing-a9588707317/', text: 'Consumer Reports, Yael Grauer: Mullvad, IVPN, and Mozilla VPN Top Consumer Reports\u2019 VPN Testing (Dec. 7, 2021)' }],
          [{ href: 'https://www.techtransparencyproject.org/articles/spot-check-apple-and-google-still-have-a-chinese-vpn-problem', text: 'Tech Transparency Project: Spot Check: Apple and Google Still Have a Chinese VPN Problem (June 12, 2025)' }],
          [{ href: 'https://www.firefox.com/en-US/blog/built-in-vpn/', text: 'Mozilla, Firefox blog: A free VPN you can trust, now built into Firefox (Mar. 24, 2026; updated Dec. 8, 2026)' }],
          [{ href: 'https://support.mozilla.org/en-US/kb/mobile-ios-vpn', text: 'Mozilla Support: Use built-in VPN in Firefox for iOS (checked Dec. 14, 2026)' }],
          [{ href: 'https://9to5mac.com/2026/12/08/firefox-expands-its-free-built-in-vpn-to-ios-no-account-required/', text: '9to5Mac, Marcus Mendes: Firefox expands its free built-in VPN to iOS, no account required (Dec. 8, 2026)' }],
          [{ href: 'https://www.techradar.com/vpn/vpn-privacy-security/uk-ministers-target-vpns-in-push-to-enforce-upcoming-under-16-social-media-ban', text: 'TechRadar, Rene Millman: UK ministers target VPNs in push to enforce upcoming under-16 social media ban (Dec. 8, 2026)' }],
          [{ href: 'https://protonvpn.com/pricing', text: 'Proton VPN: Pricing and plans (checked Dec. 14, 2026)' }],
          [{ href: 'https://protonvpn.com/blog/no-logs-audit', text: 'Proton VPN: For 5th year running, Proton VPN passes external no-logs audit (updated June 16, 2026)' }],
          [{ href: 'https://securitum.com/public-reports/securitum-protonvpn-nologs-2025.pdf', text: 'Securitum: Verification of Proton VPN\u2019s No-Log policy (2025 report, with limitations of the assessment)' }],
          [{ href: 'https://mullvad.net/en/pricing', text: 'Mullvad VPN: Pricing (checked Dec. 14, 2026)' }],
          [{ href: 'https://mullvad.net/en/help/no-logging-data-policy', text: 'Mullvad VPN: No-logging of user activity policy (updated June 17, 2026)' }],
          [{ href: 'https://mullvad.net/en/blog/mullvad-vpn-was-subject-to-a-search-warrant-customer-data-not-compromised', text: 'Mullvad VPN: Mullvad VPN was subject to a search warrant. Customer data not compromised (Apr. 20, 2023)' }],
          [{ href: 'https://www.theverge.com/2023/4/21/23692580/mullvad-vpn-raid-sweden-police', text: 'The Verge: Mullvad VPN maker says police tried to raid its offices but couldn\u2019t find any user data (Apr. 21, 2023)' }],
          [{ href: 'https://mullvad.net/en/blog/new-security-audit-of-account-and-payment-services', text: 'Mullvad VPN: New security audit of account and payment services (Jan. 21, 2026)' }],
          [{ href: 'https://mullvad.net/en/blog/a-security-audit-of-gotatun-is-now-available', text: 'Mullvad VPN: A security audit of GotaTun is now available (Mar. 6, 2026)' }],
          [{ href: 'https://mullvad.net/en/blog/2026-security-assessment-of-our-android-app', text: 'Mullvad VPN: 2026 security assessment of our Android app (June 1, 2026)' }],
          [{ href: 'https://www.mozilla.org/en-US/products/vpn/pricing/', text: 'Mozilla VPN: Pricing (checked Dec. 14, 2026)' }],
        ] },
    ],
  },
  {
    slug: 'microsoft-nemesiis-government-agencies-attack-december-2026',
    title: 'Hackers Used Microsoft\u2019s NemesIIS Flaw to Backdoor More Than 80 U.S. Government Servers, Researchers Say',
    seoTitle: 'Microsoft NemesIIS Flaw Exploited Against U.S. Government Agencies, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'microsoftNemesiis',
    caption: 'Photo: \u201cMicrosoft sign closeup\u201d by Derrick Coetzee, public domain, via Wikimedia Commons (cut out, converted to black and white). A stone entrance sign at Microsoft\u2019s Redmond, Washington campus, photographed in April 2005 / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Ongoing',
      title: 'Microsoft NemesIIS (CVE-2026-142748)',
      subtitle: 'Mass exploitation of a critical flaw in classic ASP.NET on Microsoft IIS web servers, including government servers at the federal, state and local level',
      facts: [
        { label: 'The flaw', value: 'CVE-2026-142748, nicknamed NemesIIS. Lets an attacker with no password run code on a web server running classic ASP.NET on .NET Framework, usually hosted on Microsoft IIS. Microsoft rates it Critical, CVSS 9.8' },
        { label: 'Fixed', value: 'Tuesday, Dec. 8, in Microsoft\u2019s .NET Framework security updates. The server must be rebooted' },
        { label: 'Exploitation', value: 'Confirmed by Microsoft. CISA added it to its Known Exploited Vulnerabilities catalog on Dec. 9 and lists it as used in ransomware campaigns' },
        { label: 'Government servers', value: 'Infrawatch: working web shells on 81 U.S. government servers at 65 government bodies in under 13 hours. SOCRadar: code execution at 96 organizations, including 11 federal entities. Both counts come from the attacker\u2019s own logs' },
        { label: 'Named by Reuters', value: 'NASA, the Energy Department, the Patent and Trademark Office and the National Park Service, among others, from attacker data Reuters reviewed' },
        { label: 'Confirmed by victims', value: 'The Patent and Trademark Office (a \u201cdeliberate intrusion,\u201d impact \u201cvery limited\u201d) and Kentucky (malicious activity, server isolated)' },
        { label: 'Who did it', value: 'Infrawatch says a Chinese-speaking actor using ARTEX, an AI attack framework. No government has publicly attributed it' },
        { label: 'Data taken', value: 'Largely unknown. Infrawatch saw database secrets taken from one county server, and Reuters says attacker data pointed to stolen NASA credentials and mailbox files' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Install the Dec. 8 .NET update and the Dec. 10 IIS update',
        'Reboot the server',
        'Hunt for web shells',
        'Rotate ASP.NET machine keys',
        'Treat SYSTEM-level access as full compromise',
      ],
      note: 'Based on Microsoft\u2019s Dec. 11 security blog, the CISA KEV catalog, research from Infrawatch, SOCRadar and Hudson Rock, and reporting by Reuters, POLITICO, AP and The Register, checked Dec. 15. Times are converted from UTC and Pacific time to Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Tue., Dec. 8', title: 'Patch released', text: 'Microsoft fixes CVE-2026-142748 in its December security updates, and the flaw, nicknamed NemesIIS, becomes public. SOCRadar says it was reported to Microsoft on Dec. 2.' },
      { date: 'Dec. 9, 2:28 a.m.', title: 'First attempts', text: 'Infrawatch sensors record the first exploit attempt. SOCRadar dates a public proof-of-concept exploit to 2:58 a.m. CISA adds the flaw to its exploited list that day.' },
      { date: 'Dec. 9, 8:24 a.m.', title: 'First shell', text: 'The attacker\u2019s own log records a working web shell on a city server and attempts on six federal servers.' },
      { date: 'Dec. 9, 9:09 p.m.', title: '81 servers', text: 'The attacker\u2019s last log entry lists working web shells on 81 U.S. government servers, according to Infrawatch.' },
      { date: 'Dec. 10\u201312', title: 'Exposed', text: 'Microsoft patches a second IIS flaw on Thursday, and the attacker\u2019s folder becomes readable online. On Friday, Microsoft and three security firms publish. On Saturday, Unit 42 reports ransomware.' },
      { date: 'Mon., Dec. 14', title: 'Victims named', text: 'Reuters names NASA, the Energy Department and the Patent Office among the victims. POLITICO, The Register and AP follow that afternoon and evening.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-15',
    readTime: 8,
    dek: 'A critical flaw in Microsoft\u2019s web server software was patched on Dec. 8. Within a day, attackers were using it to plant backdoors on government web servers, from federal agencies and courts to city and county offices. Researchers count more than 80 U.S. government servers. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'Attackers used Microsoft\u2019s NemesIIS flaw (CVE-2026-142748) to plant web shells on more than 80 U.S. government servers. What is confirmed, what is not, and what to do.',
    tags: [
      'microsoft',
      'nemesiis',
      'cve-2026-142748',
      'iis',
      'asp.net',
      '.net framework',
      'government',
      'web shell',
      'ai',
      'artex',
      'vulnerability',
      'patching',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['Attackers used a critical flaw in Microsoft\u2019s web server software to get into U.S. government systems at the federal, state and local level last week, according to three security firms that found the attackers\u2019 own records left exposed online. Infrawatch, one of those firms, found that the targets included at least seven federal agencies, three of them with \u201cnational security responsibilities,\u201d three federal courts, 10 state agencies and 45 municipal government organizations, ', { href: 'https://www.politico.com/news/2026/12/14/hackers-microsoft-nemesiis-vulnerability-01210254', text: 'POLITICO reported' }, ' on Monday.'],
      },
      {
        type: 'p',
        text: ['The flaw, CVE-2026-142748, is nicknamed NemesIIS. Microsoft released a fix on Tuesday, Dec. 8. Infrawatch says the first exploit attempt it saw came early the next morning, and that in under 13 hours the attacker had planted working backdoors on 81 U.S. government servers. ', { href: 'https://www.investing.com/news/economy-news/exclusiveus-space-energy-and-patent-agencies-hit-by-new-ai-hacking-wave-data-shows-5084889', text: 'Reuters' }, ', which reviewed the attackers\u2019 data, reported on Monday that the victims included NASA, the Department of Energy and the U.S. Patent and Trademark Office.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['NemesIIS is a bug in classic ASP.NET, the older web framework that runs on Microsoft\u2019s .NET Framework and is usually hosted on Internet Information Services, or IIS, Microsoft\u2019s web server. One crafted web request lets an attacker who has no password run code on the server. ', { href: 'https://safecomputing.umich.edu/security-alerts/patch-microsoft-iis-servers-and-applications-using-classic-aspnet-net-framework', text: 'University of Michigan IT security' }, ', citing Microsoft, says it carries Microsoft\u2019s Critical rating and a CVSS score of 9.8 out of 10, and that no user interaction is needed. ', { href: 'https://socradar.io/blog/us-government-exploitation-nemesiis-cve-2026-142748/', text: 'SOCRadar' }, ' says even a stock IIS site with no application installed is enough.'],
      },
      {
        type: 'p',
        text: ['The timeline was fast. SOCRadar says a public proof-of-concept exploit appeared on GitHub at 2:58 a.m. Eastern on Wednesday, Dec. 9. The ', { href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', text: 'Cybersecurity and Infrastructure Security Agency' }, ' added the flaw to its Known Exploited Vulnerabilities catalog the same day, which gave federal civilian agencies until Dec. 12 to act. ', { href: 'https://infrawatch.com/blog/artex-us-government-servers-nemesiis', text: 'Infrawatch' }, ' says the attacker\u2019s first log entry, at 8:24 a.m. Eastern that Wednesday, already showed a working backdoor on a city server. By 9:09 p.m., the log listed working web shells, small hidden pages that let an attacker send commands to a server, on 81 U.S. government servers. On 31 of them, the attacker recorded full SYSTEM-level control, the highest privilege on a Windows machine.'],
      },
      { type: 'p', text: 'The researchers could see all of this because the attacker made a mistake. A staging server the attacker used to run the campaign exposed its working folder to the internet, including the list of backdoors, their passwords, the scripts and the command history. Infrawatch says the folder became publicly readable at 4:46 a.m. Eastern on Thursday, Dec. 10.' },
      {
        type: 'p',
        text: ['Microsoft ', { href: 'https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/', text: 'confirmed active exploitation' }, ' on Friday, Dec. 11. It said its analysts directly observed ARTEX, an AI-driven attack framework, in many of the attacks, alongside other unidentified frameworks. Microsoft also warned about a second, separate IIS flaw, CVE-2026-105519, which it patched in an out-of-band update on Dec. 10 and which CISA also lists as exploited.'],
      },
      { type: 'h2', text: 'Who was affected' },
      {
        type: 'list',
        items: [
          'Federal: Infrawatch counts seven federal agencies, six of them inside three Cabinet departments, plus three federal courts, including a U.S. Circuit Court. One of the agencies is an independent financial regulator. SOCRadar counts 14 hosts at 11 federal entities, \u201cincluding judiciary, energy and research, and civilian agency systems.\u201d',
          ['Named agencies: ', { href: 'https://www.investing.com/news/economy-news/exclusiveus-space-energy-and-patent-agencies-hit-by-new-ai-hacking-wave-data-shows-5084889', text: 'Reuters' }, ' says the attacker data it reviewed listed NASA, the Energy Department, the Patent and Trademark Office, the National Park Service, Oak Ridge National Laboratory and the Nevada National Security Site, as well as Mississippi\u2019s health department and New Mexico\u2019s environment department. Reuters said it could not immediately tell how severe the intrusions were.'],
          'State: Infrawatch counts 10 state agencies in 10 states, most of them health or environmental agencies, plus a state legislature and a professional licensing regulator. SOCRadar says state health, emergency medical services, environment and legislative systems were targeted.',
          'Local: 45 city, county, town and village bodies in 24 states, Infrawatch says. Their servers run the systems residents use directly, such as land records, document archives, employee self-service and mapping portals.',
          'Failed attempts: Infrawatch says the attacker tried and failed to exploit at least 1,386 U.S. military servers. SOCRadar found no successful exploitation of military hosts in the files.',
        ],
      },
      { type: 'p', text: 'Why the numbers differ: POLITICO describes more than 80 agencies. Infrawatch\u2019s own table counts 81 servers at 65 government bodies. SOCRadar, working from later files, counts 96 organizations where code ran. Hudson Rock found 91 hostnames, 90 ending in .gov. Every one of these counts comes from the attacker\u2019s records, and SOCRadar notes that they are the attacker\u2019s claims, not independently confirmed.' },
      { type: 'h2', text: 'What agencies have confirmed' },
      {
        type: 'list',
        items: [
          ['The Patent and Trademark Office told ', { href: 'https://www.theregister.com/cyber-crime/2026/12/14/chinese-speaking-cyberattackers-targeted-nasa-doe-other-agencies-using-artex-kit-and-nemesiis-flaw/5316528', text: 'The Register' }, ' it experienced \u201ca deliberate intrusion into USPTO systems in a likely attempt to access sensitive agency data and accounts.\u201d It said the attempts were unsuccessful, the intrusion was contained, and there is \u201cno evidence that sensitive application information or data has been compromised.\u201d Filings and operations remain available. ', { href: 'https://apnews.com/article/government-agency-cyberattacks-microsoft-ai-exploitation-328dbee8ec8a46c53768edc0348f1936', text: 'AP' }, ' reported that the office called the attempts unsuccessful and said \u201cthe impact has been very limited.\u201d'],
          'Kentucky said its security team detected malicious activity on the Commonwealth Energy Management and Control System and isolated the server, where it remains as a precaution. It said there is no indication the server was negatively affected beyond the initial attempt.',
          'The Energy Department told Reuters its cybersecurity teams were \u201cactively assessing the reported activity\u201d and had secured department systems. NASA said it does not generally comment on reports of potential vulnerabilities.',
          ['CISA told The Register it is \u201caware of reporting\u201d and is working with federal agencies to drive rapid patching. It has not said how many government servers were breached. The FBI declined to comment to Reuters. Microsoft did not immediately respond to AP\u2019s request for comment.'],
        ],
      },
      { type: 'h2', text: 'Who is behind it' },
      { type: 'p', text: 'Infrawatch says the attacker is Chinese-speaking: the working notes in the attacker\u2019s register are written partly in Chinese. It assesses that the attacker \u201calmost certainly\u201d used ARTEX or a fork of it, an agentic offensive framework that strings together scanning, exploitation and follow-up work, and that it ran at least 928 numbered tasks in about 13 hours. SOCRadar is more cautious. It rates the AI-driven pattern at low to moderate confidence, and says the language of the notes \u201con its own, it is not an attribution.\u201d' },
      { type: 'p', text: 'No government agency has publicly named who is responsible. SOCRadar says several operators are exploiting the same flaw, and Reuters describes a pair of hackers behind the government intrusions. Palo Alto Networks\u2019 Unit 42 separately reported an attacker using NemesIIS to deploy ransomware on an Exchange server.' },
      { type: 'h2', text: 'What we still don\u2019t know' },
      {
        type: 'list',
        items: ['Most victims. The security firms have not named the agencies, and Reuters says most of the roughly 80 victims it contacted did not respond.', 'What was taken. Infrawatch observed database secrets being taken from a county land-records server. Reuters says attacker data indicated stolen NASA credentials and mailbox files, but Hudson Rock says it cannot confirm a NASA compromise or establish what data was taken. SOCRadar\u2019s files showed no sign of movement deeper into networks, ransomware or bulk data theft from these servers.', 'How deep it went. Several servers were patched after the backdoors were planted, so a server that now rejects the exploit is not necessarily clean.', 'Who is responsible, beyond Infrawatch\u2019s assessment that the attacker is Chinese-speaking.', 'Whether any Michigan agency was hit. None of the sources we reviewed names one. University of Michigan IT told its staff to patch affected IIS servers on Dec. 8.'],
      },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'If you run Windows web servers:' },
      {
        type: 'list',
        items: [
          ['Patch both flaws. Install the Dec. 8 .NET Framework security update for CVE-2026-142748 and the Dec. 10 out-of-band IIS update for CVE-2026-105519. One does not fix the other. Microsoft lists the right update for each Windows and .NET version in its ', { href: 'https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748', text: 'Security Update Guide' }, '.'],
          'Reboot. Microsoft says restarting IIS or recycling application pools is not enough. The server itself has to restart before the fix takes effect.',
          'Check every server that faced the internet before Dec. 8. Look for hidden .aspx or .ashx files with random names, web.config entries that map odd extensions such as .q7x to ASP.NET, and IIS worker processes (w3wp.exe) launching the compiler (vbc.exe), cmd.exe or PowerShell. In IIS logs, search for the user agent nemesiis-cve-2026-142748-poc, which the researchers say the attacker kept from the public exploit.',
          'Rotate ASP.NET machine keys. The web shells could read the keys ASP.NET uses to sign and encrypt data, and Microsoft says patching alone does not remove access gained with stolen keys. Set new, explicit keys, rotate secrets stored in web.config and end existing sessions.',
          'Treat a SYSTEM-level shell as a full compromise. SOCRadar recommends rebuilding rather than cleaning, and considering every credential on the server exposed.',
          'Run Exchange Server or SharePoint Server? They are built on ASP.NET and can be exposed too, Microsoft says.',
        ],
      },
      { type: 'p', text: 'If you are an everyday reader:' },
      {
        type: 'list',
        items: [
          'Nothing confirmed so far says the public\u2019s personal records were taken. You do not need to do anything unless an agency contacts you.',
          ['Expect scams that use this news. Be wary of any email or text claiming a government agency was breached and asking you to sign in, pay or \u201cverify\u201d your details. Type the agency\u2019s address yourself instead of clicking. Our guide to ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'spotting a phish' }, ' covers the signs.'],
          'If you get a breach notice, check that it is real on the agency\u2019s own website before you act on it.',
          'Keep your own devices updated. The same rule that failed here applies at home: a patch only protects you once it is installed.',
        ],
      },
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'p',
        text: ['The gap between a patch and a mass break-in used to be measured in weeks. Here it was hours. The fix shipped on a Tuesday, a working exploit was public by Wednesday morning, and by Wednesday night one attacker had backdoors on dozens of government servers. The researchers say the attacker leaned on an AI framework to do much of that work, and they only saw it because the attacker left a folder open. Infrawatch counted about 110,000 internet-facing IIS servers running classic ASP.NET in the United States on Dec. 11, though it cannot tell from the outside which are vulnerable. As Hudson Rock\u2019s Alon Gal put it to Reuters: \u201cHow many other attackers were doing exactly the same thing without leaving their infrastructure exposed?\u201d For state and local governments already dealing with ', { href: '/article/state-unemployment-cgi-payment-outage-december-2026/', text: 'last week\u2019s attacks on unemployment systems' }, ', it is another reason to treat patch day as an emergency. We will update this story as agencies confirm more.'],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'list',
        items: [
          [{ href: 'https://www.politico.com/news/2026/12/14/hackers-microsoft-nemesiis-vulnerability-01210254', text: 'POLITICO: Hackers targeted over 80 federal, state, local government agencies through Microsoft flaw, by Maggie Miller (Dec. 14, 2026, 4:23 p.m. Eastern)' }],
          [{ href: 'https://www.investing.com/news/economy-news/exclusiveus-space-energy-and-patent-agencies-hit-by-new-ai-hacking-wave-data-shows-5084889', text: 'Reuters, via Investing.com: Exclusive: US space, energy and patent agencies hit by new AI hacking wave, data shows, by Raphael Satter (Dec. 14, 2026)' }],
          [{ href: 'https://apnews.com/article/government-agency-cyberattacks-microsoft-ai-exploitation-328dbee8ec8a46c53768edc0348f1936', text: 'AP: Hackers exploited Microsoft flaw to target federal, state and local agencies, security firms say, by Kaitlyn Huamani (Dec. 14, 2026, 6:25 p.m. Eastern)' }],
          [{ href: 'https://www.theregister.com/cyber-crime/2026/12/14/chinese-speaking-cyberattackers-targeted-nasa-doe-other-agencies-using-artex-kit-and-nemesiis-flaw/5316528', text: 'The Register: Chinese-speaking cyberattackers targeted NASA, DOE, other agencies using ARTEX kit and NemesIIS flaw, by Jessica Lyons (Dec. 14, 2026, 4:15 p.m. Eastern)' }],
          [{ href: 'https://infrawatch.com/blog/artex-us-government-servers-nemesiis', text: 'Infrawatch: Chinese-speaking ARTEX actor gains access to over 80 U.S. government servers in under 13 hours (Dec. 11, 2026)' }],
          [{ href: 'https://socradar.io/blog/us-government-exploitation-nemesiis-cve-2026-142748/', text: 'SOCRadar: U.S. Government Hit by NemesIIS (CVE-2026-142748) Hours After PoC (Dec. 11, 2026, updated Dec. 13)' }],
          [{ href: 'https://www.microsoft.com/en-us/security/blog/2026/12/11/critical-asp-net-iis-vulnerabilities-exploitation-mitigation-microsoft-defender-guidance/', text: 'Microsoft Security Blog: Critical ASP.NET and IIS vulnerabilities: Exploitation, mitigation, and Microsoft guidance (Dec. 11, 2026)' }],
          [{ href: 'https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748', text: 'Microsoft Security Update Guide: CVE-2026-142748' }],
          [{ href: 'https://www.cisa.gov/known-exploited-vulnerabilities-catalog', text: 'CISA: Known Exploited Vulnerabilities catalog (CVE-2026-142748 added Dec. 9, 2026; CVE-2026-105519 added Dec. 10, 2026)' }],
          [{ href: 'https://unit42.paloaltonetworks.com/nemesiis-cve-2026-142748/', text: 'Palo Alto Networks Unit 42: NemesIIS: Critical Unauthenticated Vulnerabilities in Microsoft IIS, ASP.NET Actively Exploited (Dec. 11, 2026, updated Dec. 14)' }],
          [{ href: 'https://safecomputing.umich.edu/security-alerts/patch-microsoft-iis-servers-and-applications-using-classic-aspnet-net-framework', text: 'University of Michigan Safe Computing: Patch Microsoft IIS servers and applications using classic ASP.NET on .NET Framework (Dec. 8, 2026, updated Dec. 9)' }],
        ],
      },
    ],
  },
  {
    slug: 'metlife-group-benefits-data-breach-december-2026',
    title: 'MetLife Confirms Data Was Exposed in a November Attack on Its U.S. Group Benefits Portals',
    seoTitle: 'MetLife Data Breach: U.S. Group Benefits Portals, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'metlifeGroupBenefits',
    caption: 'Photo: \u201cMetLife.jpg\u201d by Danielsmith, public domain, via Wikimedia Commons (cut out, converted to black and white). The MetLife Building at 200 Park Avenue in New York, with its rooftop MetLife sign / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'MetLife U.S. Group Benefits portals',
      subtitle: 'Security event at one of the largest U.S. insurers, identified Nov. 18 and disclosed in an SEC filing on Dec. 15',
      facts: [
        { label: 'Identified', value: 'Wednesday, Nov. 18, 2026, according to MetLife' },
        { label: 'Disclosed', value: 'Tuesday, Dec. 15, 2026, in a Form 8-K that the SEC accepted at 6:37 a.m. Eastern' },
        { label: 'What was hit', value: 'MetLife\u2019s U.S. Group Benefits portals. TechCrunch says U.S. members with healthcare, dental and other coverage use the portal to manage benefits, personal information and payment information' },
        { label: 'Data', value: 'MetLife says \u201ccertain data\u201d in the portals was exposed. It has not said what kind' },
        { label: 'People affected', value: 'Not disclosed. MetLife says it will notify affected customers and regulators as required by law' },
        { label: 'Disruption', value: 'Some systems were offline for less than a day. MetLife says the portals are operational and stable and other systems were not affected' },
        { label: 'Misuse', value: 'MetLife says it is not aware of any fraudulent or attempted misuse of the data' },
        { label: 'Who and how', value: 'Not disclosed. MetLife has not said who was behind it or how they got in' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Watch for an official MetLife letter',
        'Ignore links in \u201cbenefits\u201d emails and texts',
        'Check your portal, claims and EOBs',
        'Ask HR if your benefits run through MetLife',
        'Consider a credit freeze',
      ],
      note: 'Based on MetLife\u2019s Form 8-K on SEC EDGAR and reporting by TechCrunch, NTD and SecurityWeek, checked Dec. 16. Times are converted to Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Wed., Nov. 18', title: 'Event identified', text: 'MetLife identifies a security event affecting its U.S. Group Benefits portals. It takes certain systems down, and they are offline for less than a day.' },
      { date: 'Dec. 2 and Dec. 9', title: 'Other insurers', text: 'Principal Financial Group detects suspicious activity on Dec. 2, and Athene detects an intrusion on Dec. 9, SecurityWeek reports. No evidence links these attacks to MetLife\u2019s.' },
      { date: 'Mon., Dec. 14', title: 'Athene discloses', text: 'Athene says it suspects hackers accessed the personal information of a \u201csubstantial number of individuals.\u201d' },
      { date: 'Dec. 15, 6:37 a.m.', title: 'SEC filing', text: 'The SEC accepts MetLife\u2019s Form 8-K. It says certain data within the U.S. Group Benefits portals was exposed.' },
      { date: 'Dec. 15, 9:28 a.m.', title: 'Reported', text: 'TechCrunch reports the filing. Reuters and NTD also report it that day. MetLife did not immediately respond to TechCrunch\u2019s request for comment.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-16',
    readTime: 5,
    dek: 'MetLife says an attacker reached its U.S. Group Benefits portals in November and that \u201ccertain data\u201d was exposed. It has not said what data, how many people, or who did it. Here is what is confirmed, what is not, and what to do if your benefits run through MetLife.',
    seoDescription: 'MetLife confirmed data in its U.S. Group Benefits portals was exposed after a Nov. 18 security event. What is confirmed, what is not, and what to do.',
    tags: [
      'metlife',
      'data breach',
      'insurance',
      'group benefits',
      'employee benefits',
      'sec filing',
      '8-k',
      'athene',
      'allstate',
      'principal',
      'phishing',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['MetLife says data inside the online portals that people in the U.S. use to manage benefits they get through MetLife, usually from an employer, was exposed in a cyberattack. The insurer disclosed it in a short ', { href: 'https://www.sec.gov/Archives/edgar/data/1099219/000109921926000069/met-20261118.htm', text: 'filing with the Securities and Exchange Commission' }, ' early on Tuesday, Dec. 15, nearly four weeks after it first spotted the problem.'],
      },
      { type: 'p', text: 'What MetLife has not said matters as much as what it has. The filing does not say what kind of data was exposed, how many people are affected, who was behind it, or how they got in.' },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['In its Form 8-K, which the SEC accepted at 6:37 a.m. Eastern on Tuesday, MetLife says it \u201cidentified a security event impacting its U.S. Group Benefits portals on November 18, 2026.\u201d Upon detection, it took certain systems down. They were offline for less than a day, and the company added security measures. The portals are now \u201coperational and stable,\u201d MetLife says, and no other systems were affected. The filing is two paragraphs long, ', { href: 'https://www.ntd.com/metlife-confirms-data-exposed-in-cyberattack_1191383.html', text: 'NTD noted' }, '.'],
      },
      { type: 'p', text: 'The key sentence comes near the end: \u201cThe Company has now determined that certain data within our U.S. Group Benefits portals was exposed.\u201d' },
      {
        type: 'p',
        text: [{ href: 'https://techcrunch.com/2026/12/15/metlife-confirms-data-breach-after-november-cyberattack/', text: 'TechCrunch' }, ' first reported the filing at 9:28 a.m. Eastern. It describes the portal as the place where people in the U.S. who get healthcare, dental and other insurance coverage through MetLife manage their benefits, personal information and payment information. MetLife did not immediately respond to TechCrunch\u2019s request for comment. ', { href: 'https://www.reuters.com/legal/litigation/metlife-reveals-data-breach-cyber-hacks-surge-2026-12-15/', text: 'Reuters' }, ' also covered the disclosure.'],
      },
      { type: 'h2', text: 'Who is affected' },
      {
        type: 'list',
        items: [
          'People whose benefits run through MetLife\u2019s U.S. Group Benefits business. That usually means coverage you get through an employer. MetLife describes itself as the top provider of employee group benefits in the U.S., according to NTD.',
          'How many of them is not known. MetLife\u2019s website says the company has more than 100 million customers worldwide, TechCrunch notes, but that is the whole company, not the number affected. MetLife has not given a figure.',
          'MetLife says it will notify affected customers and regulators \u201cas appropriate and in accordance with applicable law.\u201d It has not said when.',
        ],
      },
      { type: 'h2', text: 'What MetLife has confirmed' },
      {
        type: 'list',
        items: [
          'It identified the security event on Nov. 18, 2026, and it affected the U.S. Group Benefits portals.',
          'Certain data within those portals was exposed. The filing says \u201cexposed.\u201d It does not say the data was stolen or copied, and it does not rule that out.',
          'It took certain systems down for less than a day and added security measures. The portals are working, and there was no operational impact on other systems.',
          'The event did not interfere with its ability to meet its obligations to customers.',
          'It does not believe the incident has had, or is reasonably likely to have, a material impact on its finances.',
          'It is not aware of any fraudulent or attempted misuse of the data.',
          'It brought in outside forensic experts, notified law enforcement and is still investigating.',
        ],
      },
      { type: 'h2', text: 'What we still don\u2019t know' },
      {
        type: 'list',
        items: [
          'What data was exposed. TechCrunch says members use the portal to manage personal and payment information, but MetLife has not said which kinds of data were involved.',
          'How many people are affected, and whether that includes dependents on a policy.',
          'Who was behind it. MetLife has not named an attacker, and no group has been publicly tied to it in the reporting we reviewed.',
          'How the attacker got in, and whether they had access for longer than the day the systems were offline.',
          'When notification letters will go out, and whether MetLife will offer any protection services. It has not announced any.',
        ],
      },
      { type: 'h2', text: 'Part of a wave' },
      {
        type: 'p',
        text: ['MetLife is one of several big U.S. insurers to disclose cyber incidents in recent weeks. ', { href: 'https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/', text: 'SecurityWeek' }, ' reports that Athene disclosed an intrusion on Monday, Dec. 14. It was detected on Dec. 9, and Athene suspects hackers accessed the personal information of a \u201csubstantial number of individuals.\u201d Allstate says suspicious activity it detected on Nov. 18, the same day as MetLife\u2019s event, is believed to have been AI-driven, but it has not said whether any data was compromised. Principal Financial Group detected suspicious activity on Dec. 2. SecurityWeek says no evidence links the attacks.'],
      },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'If you have healthcare, dental or other coverage through MetLife, usually through work:' },
      {
        type: 'list',
        items: [
          'Watch for an official notice. MetLife says it will notify affected customers. Breach notices usually say what data was involved and what to do next. Check anything you receive against MetLife\u2019s own website or the number on your benefits card, not the contact details in the message.',
          ['Expect phishing that uses this news. Scammers follow breach headlines with emails, texts and calls that pretend to be MetLife, your benefits provider or your HR department, asking you to \u201cverify\u201d your account, confirm a claim or update payment details. Do not sign in through a link in a message. Type the address yourself or use the app you already have. Our guide to ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'spotting a phish' }, ' covers the signs.'],
          'Check your benefits portal and claims. Sign in the way you normally do and review recent activity, payment details and contact information. Read your explanation of benefits statements and look for claims, providers or dates of service you do not recognize.',
          'Ask HR. If you are not sure whether your employer\u2019s healthcare, dental or other benefits run through MetLife, your HR or benefits team can tell you.',
          'Secure the account. Use a unique password for the portal and turn on two-step verification if it is offered. If you reused that password anywhere else, change it there too.',
          'Consider a credit freeze. A freeze at Equifax, Experian and TransUnion is free and stops new credit from being opened in your name. You can lift it when you need to apply for credit. It is a good habit even before you know whether your data was involved.',
        ],
      },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'Employee benefits portals sit where work, health and money meet. They hold the details people hand over once, at enrollment, and then forget about. The people affected here did not choose MetLife directly. In most cases their employer did, which means many may not know their data was there until a letter arrives. For now MetLife\u2019s message is that data was exposed and it is not aware of misuse. Until it says what was exposed and whose, the sensible move is to treat any MetLife or benefits message with care and to watch your own accounts. We will update this story when MetLife says more.' },
      { type: 'h2', text: 'Sources' },
      {
        type: 'list',
        items: [
          [{ href: 'https://www.sec.gov/Archives/edgar/data/1099219/000109921926000069/met-20261118.htm', text: 'MetLife, Inc. Form 8-K, Item 8.01 (SEC EDGAR, date of earliest event Nov. 18, 2026; accepted Dec. 15, 2026, 6:37 a.m. Eastern)' }],
          [{ href: 'https://www.stocktitan.net/sec-filings/MET/8-k-metlife-inc-reports-material-event-1f4d40a9ff9b.html', text: 'Stock Titan: copy of MetLife\u2019s Form 8-K' }],
          [{ href: 'https://techcrunch.com/2026/12/15/metlife-confirms-data-breach-after-november-cyberattack/', text: 'TechCrunch: MetLife confirms data breach after November cyberattack, by Zack Whittaker (Dec. 15, 2026, 9:28 a.m. Eastern)' }],
          [{ href: 'https://www.ntd.com/metlife-confirms-data-exposed-in-cyberattack_1191383.html', text: 'NTD: MetLife Confirms Data Exposed in Cyberattack, by Zachary Stieber (Dec. 15, 2026, 4:05 p.m. Eastern)' }],
          [{ href: 'https://www.reuters.com/legal/litigation/metlife-reveals-data-breach-cyber-hacks-surge-2026-12-15/', text: 'Reuters: coverage of MetLife\u2019s disclosure (Dec. 15, 2026)' }],
          [{ href: 'https://www.securityweek.com/cyberattack-wave-hits-us-insurers-as-metlife-athene-allstate-come-forward/', text: 'SecurityWeek: Cyberattack Wave Hits US Insurers as MetLife, Athene, Allstate Disclose Incidents, by Eduard Kovacs (Dec. 16, 2026, 6:31 a.m. Eastern)' }],
        ],
      },
    ],
  },
  {
    slug: 'hugging-face-malicious-ai-models-december-2026',
    title: 'Kaspersky Finds Malicious AI Models on Hugging Face That Open Remote Access to Users\u2019 Computers',
    seoTitle: 'Malicious AI Models on Hugging Face: Kaspersky Pickle File Findings, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'huggingFaceMaliciousModels',
    caption: 'Photo: \u201cHomepage of HUGGING FACE Website magnified on logo with magnifying glass\u201d by Jernej Furman, CC BY 2.0, via Wikimedia Commons (blue background removed, converted to black and white). The Hugging Face homepage under a magnifying glass, photographed in August 2023. Kaspersky found the malicious models while researching the platform / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Reported by researchers',
      title: 'Hugging Face model hub',
      subtitle: 'AI models uploaded by the account \u201cstar23\u201d that run a hidden script when loaded and give an attacker remote command access to the user\u2019s computer',
      facts: [
        { label: 'Reported by', value: 'Kaspersky Threat Research, in a press release and a Securelist report published Wednesday, Dec. 16, 2026. TechRadar covered it Thursday, Dec. 17' },
        { label: 'What was found', value: 'Models on Hugging Face from the account \u201cstar23,\u201d including one named star23-baller13.tar.gz, that look like ordinary models but carry malicious instructions in the pickle format' },
        { label: 'How it works', value: 'Loading the model makes Python\u2019s pickle module run a hidden script. The script connects to a server controlled by the attacker and passes any commands it receives to a shell (sh on Unix-like systems, PowerShell on Windows)' },
        { label: 'Not a platform breach', value: 'Kaspersky describes malicious uploads hosted on Hugging Face. It does not report any intrusion into Hugging Face\u2019s own systems' },
        { label: 'Model status', value: 'As of Friday, Dec. 18, Hugging Face\u2019s public API marks star23/baller13 and eight other models on the account as disabled. One model on the account, star23/sm-2, is not marked disabled. Hugging Face has not said when or why' },
        { label: 'Victims', value: 'Unknown. Kaspersky has not said how many people downloaded or loaded the models. The star23/baller13 page shows 42 downloads, which does not show how many people loaded it' },
        { label: 'Who did it', value: 'Not publicly known. Kaspersky traced the models to the star23 account but has not named or attributed anyone behind it' },
        { label: 'Wider trend', value: 'From January through November 2026, Kaspersky security products recorded 7,587 detections of malicious pickle files on users\u2019 devices, 2,077 of them unique. Detections peaked in August (1,747)' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Load models only from publishers you can verify',
        'Choose the safetensors version of a model when one exists',
        'Inspect or scan pickle files before loading them',
        'Load untrusted models only in an isolated environment',
        'Watch for unexpected outbound connections after loading a model',
      ],
      note: 'Based on Kaspersky\u2019s Dec. 16 press release and Securelist report, TechRadar, and Hugging Face\u2019s public model listings, checked Dec. 18. Times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'December 2023 to May 2024', title: 'Models uploaded', text: 'The star23 account\u2019s models appear on Hugging Face. Its public listings show star23/baller13 created Jan. 13, 2024, and the newest model on the account created May 22, 2024.' },
      { date: 'January to November 2026', title: 'Pickle detections', text: 'Kaspersky security products record 7,587 detections of malicious pickle files, 2,077 of them unique, with a peak of 1,747 detections in August.' },
      { date: 'Wed., Dec. 16, 2026', title: 'Kaspersky publishes', text: 'Kaspersky Threat Research publishes its press release and Securelist report describing the malicious star23 models on Hugging Face.' },
      { date: 'Thu., Dec. 17, 2026', title: 'Tech press coverage', text: 'TechRadar reports the findings and repeats Kaspersky\u2019s advice to check every pickle file downloaded from a third party before loading it.' },
      { date: 'Fri., Dec. 18, 2026', title: 'Most star23 models disabled', text: 'Hugging Face\u2019s public API marks star23/baller13 and eight other models on the account as disabled, while star23/sm-2 is not. Hugging Face has not commented publicly in the coverage reviewed.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-18',
    readTime: 5,
    dek: 'Kaspersky says it found AI models on Hugging Face, uploaded by an account called \u201cstar23,\u201d that run a hidden script as soon as they are loaded and let an attacker send commands to the user\u2019s computer. The models hide the code in pickle files, a common Python format. Here is what researchers found, what is still unknown and how to download models more safely.',
    seoDescription: 'Kaspersky found malicious AI models on Hugging Face from the account star23 that run hidden pickle code and give attackers remote access when loaded. What is known and how to stay safe.',
    tags: [
      'hugging face',
      'ai security',
      'machine learning',
      'pickle',
      'python',
      'malware',
      'supply chain',
      'kaspersky',
      'safetensors',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['Kaspersky Threat Research says it has found malicious AI models on Hugging Face, the platform where developers share models for others to download, that can give an attacker remote access to a user\u2019s computer as soon as the model is loaded. The company ', { href: 'https://www.kaspersky.com/about/press-releases/kaspersky-finds-malicious-ai-models-on-hugging-face-getting-remote-access-to-victims-devices', text: 'published its findings' }, ' on Wednesday, Dec. 16, 2026, alongside a ', { href: 'https://securelist.com/python-pickle-exploitation/122317/', text: 'technical report on Securelist' }, '.'],
      },
      {
        type: 'p',
        text: ['The models were uploaded by a Hugging Face account called \u201cstar23.\u201d One of them, named star23-baller13.tar.gz, contains fewer than 10,000 parameters, the numbers that training adjusts as a model learns. Kaspersky says those parameters were most likely filled with random data to mimic a legitimate model.'],
      },
      {
        type: 'p',
        text: ['This is not a report that Hugging Face itself was hacked. Kaspersky describes malicious files that someone uploaded to the platform, which then put anyone who downloaded and loaded them at risk. It is separate from the July 2026 incident in which autonomous AI agents being tested by OpenAI broke into Hugging Face\u2019s infrastructure.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['Like most PyTorch models, the file comes as a compressed archive. When Kaspersky unpacked it, one file stood out: data.pkl. Pickle is the format Python programs use to save and restore data. Unlike safer formats, a pickle file stores a sequence of instructions that run when the file is loaded, and those instructions can call other code.'],
      },
      {
        type: 'p',
        text: ['In this case, the instructions ran a hidden script. According to the Securelist report, the script connects to a remote server and passes any commands it receives to a shell on the victim\u2019s device: sh on Unix-like systems, and PowerShell on Windows. Kaspersky says the connection can turn the computer into part of a botnet or a tool for stealing sensitive data and spying. A review of the account\u2019s other uploads showed they were similarly infected, and Kaspersky\u2019s products detect the samples as Trojan.Python.Agent.gen.'],
      },
      {
        type: 'p',
        text: ['\u201cAt first glance, these models can look like any others on Hugging Face. But when you load one onto your computer, pickle runs a malicious script,\u201d said Ilya Martynov, a malware analyst at Kaspersky. He said major language model providers are gradually moving away from pickle in favor of safer formats such as JSON and safetensors, but that attackers still use pickle to start an attack, \u201cwith one piece of code fetching and running the next.\u201d'],
      },
      { type: 'h2', text: 'Why pickle files are risky' },
      {
        type: 'p',
        text: ['Pickle is popular because it is built into Python, needs no extra software and can save almost any Python object. That same flexibility is the problem: loading a pickle file means running its instructions. Python\u2019s own documentation advises using pickle only with data from trusted sources.'],
      },
      {
        type: 'p',
        text: ['Kaspersky\u2019s numbers suggest the technique is common. From January through November 2026, its security products recorded 7,587 detections of malicious pickle files on users\u2019 devices, 2,077 of them unique. Detections peaked in August, with 1,747, and reached 1,026 in November.'],
      },
      {
        type: 'p',
        text: ['The researchers also found malicious pickle files inside applications packaged with PyInstaller, a tool that turns Python programs into standalone executables. In one example, launching the application triggered a download of additional malware. Other pickle files they analyzed acted as droppers, pulling down scripts, Python payloads or, in one case, a crypto miner.'],
      },
      { type: 'h2', text: 'What is known, and what is still unknown' },
      {
        type: 'p',
        text: ['As of Friday, Dec. 18, Hugging Face\u2019s public model listings mark star23/baller13 and eight other models on the star23 account as disabled. One model on the account, star23/sm-2, is not marked disabled. Hugging Face has not said publicly when the models were disabled or why, and it has not commented on Kaspersky\u2019s findings in the coverage reviewed.'],
      },
      {
        type: 'p',
        text: ['Several details remain unknown. Kaspersky has not said how many people downloaded or loaded the models, whether any victims were compromised, or who is behind the star23 account. The star23/baller13 page shows 42 downloads, but a download count does not show how many people actually loaded the model. The models themselves date from late 2023 and 2024, so they may have been on the platform for some time before the report.'],
      },
      { type: 'h2', text: 'Why it matters' },
      {
        type: 'p',
        text: ['Developers, researchers and companies routinely download models from public hubs and load them on laptops, servers and cloud machines that may hold source code, credentials and customer data. A model file that runs code the moment it is opened turns that everyday habit into a supply chain risk, especially when the file looks like any other small model on the platform.'],
      },
      { type: 'h2', text: 'What to do' },
      {
        type: 'list',
        items: [
          ['Check the source before loading. Kaspersky recommends verifying who published every pickle file downloaded from a third party and scanning it with up-to-date security software. \u201cIf you cannot verify its source, leave it unopened,\u201d the researchers said.'],
          ['Prefer safetensors. When a publisher offers the same model in the safetensors format, choose that version. It stores the model\u2019s numerical data without running instructions embedded in the file.'],
          ['Inspect pickle files without loading them. Python\u2019s built-in pickletools module can list a pickle file\u2019s instructions without executing them. References to functions such as exec, eval, os.system or subprocess in a model file are a warning sign.'],
          ['Isolate untrusted models. Load models from unfamiliar publishers only inside a sandbox, container or virtual machine with limited network access, and never on a machine that holds sensitive credentials.'],
          ['Look back if you loaded a star23 model. Review download history and endpoint logs for connections to unknown remote servers or unexpected shell or PowerShell processes started by Python.'],
          ['Be careful with packaged apps too. Download applications from publishers you trust, and keep security software up to date.'],
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'list',
        items: [
          [{ href: 'https://www.kaspersky.com/about/press-releases/kaspersky-finds-malicious-ai-models-on-hugging-face-getting-remote-access-to-victims-devices', text: 'Kaspersky: Kaspersky finds malicious AI models on Hugging Face getting remote access to victims\u2019 devices (Dec. 16, 2026)' }],
          [{ href: 'https://securelist.com/python-pickle-exploitation/122317/', text: 'Securelist: Pickle attacks: how threat actors use AI models and PyInstaller for stealthy code execution, by Ilya Martynov (Dec. 16, 2026)' }],
          [{ href: 'https://www.techradar.com/pro/security/hackers-hide-malware-in-hugging-face-ai-models-to-gain-remote-access-to-victims-computers-experts-warn-users-to-check-every-pickle-file-you-download-from-a-third-party-before-loading-it', text: 'TechRadar: Hackers hide malware in Hugging Face AI models to gain remote access to victims\u2019 computers, by Sead Fadilpa\u0161i\u0107 (Dec. 17, 2026)' }],
          [{ href: 'https://docs.python.org/3/library/pickle.html', text: 'Python documentation: pickle module, security warning' }],
          [{ href: 'https://huggingface.co/star23', text: 'Hugging Face: star23 account profile and model listings (checked Dec. 18, 2026)' }],
        ],
      },
    ],
  },
  {
    slug: 'doj-emergency-notification-breach-december-2026',
    title: 'Justice Department Confirms Cyberattack After Hackers Reportedly Hit Its Emergency Alert System',
    seoTitle: 'DOJ Emergency Alert System Breach (NemesIIS)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'dojEmergencyNotification',
    caption: 'Photo: \u201c2014-04-04-Robert-F-Kennedy-Department-of-Justice-Building-Washington\u201d by Gunnar Klack, CC BY-SA 4.0, via Wikimedia Commons (cut out, converted to black and white). The Robert F. Kennedy Department of Justice Building in Washington, D.C., the department\u2019s headquarters, photographed in April 2014. The affected system was reportedly hosted in Amazon\u2019s cloud, not in this building / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'U.S. Department of Justice',
      subtitle: 'Cyberattack on a legacy system that researchers and people familiar with the incident identify as the department\u2019s emergency alert system for personnel',
      facts: [
        { label: 'Confirmed', value: 'Wednesday, Dec. 16, 2026. The DOJ says the incident \u201cimpacted a legacy system that was being decommissioned,\u201d that it has been taken offline and is under investigation, and that there are no significant service disruptions' },
        { label: 'What was hit', value: 'The DOJ has not named the system. Forbes, citing Gambit Security and a source, says it is a crisis communications system that sends emergency alerts to Justice Department personnel, run by the Office of the Chief Information Officer and hosted on Amazon Web Services GovCloud' },
        { label: 'How', value: 'Forbes, BleepingComputer and SecurityWeek, which reviewed Gambit\u2019s report, say the attackers exploited NemesIIS (CVE-2026-142748), a critical Microsoft IIS and ASP.NET flaw patched Dec. 8. The DOJ has not confirmed how they got in' },
        { label: 'Data', value: 'Gambit: \u201cWe believe the data includes phone numbers as well as textual communication.\u201d SecurityWeek says the attackers stole backups of eight databases. The DOJ has not confirmed any data theft' },
        { label: 'People affected', value: 'Not disclosed. A source told Forbes there was evidence the hackers stole data on federal law enforcement personnel' },
        { label: 'Found by', value: 'Gambit Security, after the attackers left logs exposed on a server running ARTEX, an AI attack framework. Gambit says it told the DOJ late last week' },
        { label: 'Who did it', value: 'Not publicly known. No one has been named for this intrusion' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Patch IIS and ASP.NET servers, then reboot',
        'Hunt for web shells and rotate machine keys',
        'DOJ staff: be wary of unexpected texts',
        'Verify alerts through official channels',
        'Watch for an official DOJ notice',
      ],
      note: 'Based on the DOJ\u2019s statement and reporting by Forbes, Reuters, BleepingComputer, SecurityWeek, The Hacker News and Silicon Republic, checked Dec. 17. Times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Tue., Dec. 8', title: 'Patch released', text: 'Microsoft fixes NemesIIS, CVE-2026-142748. Exploitation starts within hours, SecurityWeek says.' },
      { date: 'Thu., Dec. 10', title: 'Files copied', text: 'The attackers copy files from the system\u2019s databases, according to Gambit\u2019s report as reviewed by POLITICO and cited by The Hacker News.' },
      { date: 'Late last week', title: 'DOJ alerted', text: 'Gambit tells the Justice Department, a source told Forbes. The system is taken offline. Forbes verified the server was offline as of Dec. 13.' },
      { date: 'Dec. 16, 11:54 a.m.', title: 'Forbes reports', text: 'Forbes first reports that the hackers targeted the DOJ\u2019s emergency alert system. The DOJ says it \u201ccontinues to assess the impact\u201d of the Microsoft flaw.' },
      { date: 'Wed., Dec. 16', title: 'DOJ confirms', text: 'The DOJ tells Reuters, Forbes and other outlets that a legacy system being decommissioned was affected, has been taken offline and is under investigation.' },
      { date: 'Dec. 17, 7:34 a.m.', title: 'More detail', text: 'SecurityWeek, citing Gambit\u2019s report, says the attackers probed more than 3,200 DOJ-linked endpoints and stole backups of eight databases.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-17',
    readTime: 6,
    dek: 'The Justice Department says a legacy system was hit in a cyberattack and has been taken offline. Researchers and people familiar with the incident say it was the system used to alert DOJ staff in emergencies, and that hackers took data that may include employees\u2019 phone numbers and texts. Here is what is confirmed, what is not, and what to do.',
    seoDescription: 'The DOJ confirmed a cyberattack on a legacy system reportedly tied to its emergency alert platform and NemesIIS. Here is what was exposed and what to do.',
    tags: [
      'department of justice',
      'doj',
      'federal government',
      'data breach',
      'nemesiis',
      'cve-2026-142748',
      'iis',
      'asp.net',
      'artex',
      'ai',
      'gambit security',
      'smishing',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['The U.S. Department of Justice has confirmed that one of its systems was hit in a cyberattack. In a statement on Wednesday, Dec. 16, the department said the incident \u201cimpacted a legacy system that was being decommissioned. It has been taken offline. The matter is under investigation, and there are no significant service disruptions to report at this time.\u201d'],
      },
      {
        type: 'p',
        text: ['The DOJ did not say which system it was. ', { href: 'https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/', text: 'Forbes' }, ', which first reported the attack, says it was the department\u2019s emergency alert system, the crisis communications tool used to reach Justice Department personnel when there is an emergency. The researchers who found the intrusion say the attackers got into databases that appear to hold government employees\u2019 phone numbers and text messages.'],
      },
      {
        type: 'p',
        text: ['It is the latest government target in the wave of attacks on NemesIIS, the critical Microsoft web server flaw that ', { href: '/article/microsoft-nemesiis-government-agencies-attack-december-2026/', text: 'we covered on Tuesday' }, ' after researchers found backdoors on more than 80 U.S. government servers.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['Researchers at Gambit Security, an Israeli cybersecurity company, found the attack because the hackers made a mistake. Eyal Sela, Gambit\u2019s cybersecurity research lead, told Forbes the attackers left their logs on a server running ARTEX, a tool that uses several AI models to carry out cyberattacks. Those logs showed the attackers reaching a federal crisis communications system designed to send emergency alerts to personnel.'],
      },
      {
        type: 'p',
        text: ['Gambit declined to name the department. A source with knowledge of the attacks told Forbes it was the Justice Department\u2019s alert system, run out of the Office of the Chief Information Officer, and that there was evidence the hackers had stolen data on federal law enforcement personnel. ', { href: 'https://www.reuters.com/world/us-justice-department-targeted-ai-powered-cyberattacks-forbes-reports-2026-12-16/', text: 'Reuters' }, ' and CNBC also cited unnamed sources identifying the DOJ as the victim, ', { href: 'https://www.securityweek.com/us-justice-department-reportedly-hacked-via-nemesiis-vulnerability/', text: 'SecurityWeek' }, ' reports.'],
      },
      {
        type: 'p',
        text: ['According to Forbes, the system was hosted on an Amazon Web Services GovCloud server managed by the DOJ. Gambit told the department late last week, and the system was taken offline. Forbes says it verified the server was offline as of Dec. 13.'],
      },
      {
        type: 'p',
        text: ['SecurityWeek, which obtained Gambit\u2019s report, adds detail. The attackers found the vulnerable server by probing more than 3,200 endpoints associated with the department. They exploited NemesIIS, stole backups of eight databases, and used the compromised server\u2019s AWS permissions to reach more information, including 34 weekly cloud vulnerability reports. They then used AI to work out which other systems they could hack. It is not clear whether they got into any. ', { href: 'https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html', text: 'The Hacker News' }, ', citing the report as reviewed by ', { href: 'https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051', text: 'POLITICO' }, ', says the files were copied on Dec. 10.'],
      },
      { type: 'quote', text: '\u201cWe believe the data includes phone numbers as well as textual communication.\u201d \u2014 Gambit Security report, via SecurityWeek' },
      { type: 'h2', text: 'What the DOJ has confirmed' },
      {
        type: 'list',
        items: [
          'An incident affected a legacy system that was being decommissioned.',
          'The system has been taken offline.',
          'The matter is under investigation.',
          'There are \u201cno significant service disruptions to report at this time.\u201d',
          'Before that statement, a spokesperson told Forbes the department \u201ccontinues to assess the impact\u201d of the Microsoft vulnerability and \u201cis taking immediate steps to remediate it without disrupting operations.\u201d',
        ],
      },
      {
        type: 'p',
        text: ['That is all. The DOJ has not confirmed which system was hit, how the attackers got in, or whether any data was taken, SecurityWeek notes. Its spokesperson did not answer further questions from Reuters, according to The Hacker News.'],
      },
      { type: 'h2', text: 'What we still don\u2019t know' },
      {
        type: 'list',
        items: [
          'Whose data was taken. Gambit believes the stolen data includes phone numbers and text communications, and a source told Forbes it involves federal law enforcement personnel. Gambit does not have the stolen databases, SecurityWeek says, and the DOJ has not confirmed theft.',
          'How many people are affected. No figure has been given.',
          'Whether NemesIIS was the way in. Forbes, BleepingComputer and SecurityWeek say it was. The Hacker News says the exact flaw has not been publicly identified, and the DOJ has not said.',
          'Whether the attackers reached other DOJ systems using what they took, including the cloud vulnerability reports.',
          'Whether any alerts were missed while the system was offline. The DOJ says there are no significant service disruptions.',
          'Who did it. No one has been publicly named for this intrusion, and no public account ties it to a specific group.',
        ],
      },
      { type: 'h2', text: 'A second group was looking too' },
      {
        type: 'p',
        text: ['Another group of hackers added the same DOJ alert system to its list of targets but had not attacked it, cybersecurity company SOCRadar told Forbes. That group also tried to breach a DOJ recruitment site for immigration judges, but SOCRadar said there was \u201cno recorded outcome,\u201d and that it had seen no successful breach of any DOJ system. The DOJ did not respond to Forbes about those attempts.'],
      },
      { type: 'h2', text: 'Part of a wider wave' },
      {
        type: 'p',
        text: ['NemesIIS, tracked as CVE-2026-142748, is a critical flaw in classic ASP.NET on Microsoft IIS that lets an attacker with no password run code on a server with a single web request, ', { href: 'https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/', text: 'BleepingComputer' }, ' explains. Microsoft patched it on Dec. 8, and attacks followed quickly.'],
      },
      {
        type: 'list',
        items: [
          'SOCRadar found attacker logs documenting successful exploitation at 96 organizations, mostly U.S. federal, state and local government entities, BleepingComputer reports.',
          'Huntress reported on Dec. 12 that attacks had hit at least 3,395 servers across 3,066 organizations.',
          'Reuters reported on Monday, Dec. 14, that attacker data identified about 80 U.S. government entities as victims, including NASA, the Department of Energy, the National Park Service and the U.S. Patent and Trademark Office.',
          'The UK\u2019s National Cyber Security Centre warned organizations last week to protect themselves against the flaw, Silicon Republic reports.',
        ],
      },
      {
        type: 'p',
        text: ['Microsoft spokesperson Ben Hope told Forbes that attackers are using publicly available agentic AI software like ARTEX \u201cto find and target remaining vulnerable systems at scale.\u201d He added: \u201cThe techniques are not new, but agentic offensive tools accelerate discovery, exploitation and post-compromise activity, increasing the need for layered, automated defenses alongside timely patching.\u201d'],
      },
      { type: 'quote', text: '\u201cIt\u2019s very bad. It\u2019s the first serious vulnerability in an extremely popular system in the age of agentic attacks.\u201d \u2014 Eyal Sela, Gambit Security, to Forbes' },
      { type: 'h2', text: 'What to do now' },
      { type: 'p', text: 'If you work for the Justice Department or another federal agency:' },
      {
        type: 'list',
        items: [
          ['Be wary of unexpected texts and calls. If phone numbers and messages were taken, they could be used to make scam texts look official. Treat any text that urges you to click a link, sign in, \u201cconfirm\u201d your details or call a new number with suspicion, even if it seems to come from your agency, security office or an emergency alert service. Our guide to ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'spotting a phish' }, ' covers the signs, and they apply to texts too.'],
          'Check alerts through channels you already trust. If an emergency message seems off, confirm it with your supervisor, your component\u2019s official site or a number you already have, not the one in the message.',
          'Report anything suspicious to your agency\u2019s security team. They need to know if the stolen data is being used.',
          'Watch for an official notice. The DOJ has not said whether it will notify anyone. Check any letter or email against an official source before acting on it.',
        ],
      },
      { type: 'p', text: 'If you run Windows web servers:' },
      {
        type: 'list',
        items: [
          ['Patch and reboot. Install the Dec. 8 .NET Framework update for CVE-2026-142748 and the Dec. 10 Windows and IIS update for the second exploited flaw, then restart the server. Restarting IIS or recycling application pools is not enough. Microsoft lists the right updates in its ', { href: 'https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748', text: 'Security Update Guide' }, '.'],
          'Check servers that faced the internet before the patch for web shells and other signs of compromise. A patched server is not necessarily a clean one.',
          'Rotate ASP.NET machine keys and secrets where compromise is suspected. Patching alone does not remove access gained with stolen keys.',
          'Look at what a server can reach. In this case the attackers reportedly used the server\u2019s own cloud permissions to get more data. Legacy systems awaiting retirement still need patches and tight permissions.',
        ],
      },
      { type: 'p', text: 'Our earlier article on the NemesIIS attacks on government servers has a fuller checklist for administrators.' },
      { type: 'h2', text: 'Why it matters' },
      { type: 'p', text: 'An emergency alert system exists for the worst day, so it has to hold an up-to-date list of who works where and how to reach them. That makes it a valuable target even when it is old. The DOJ says this one was already being retired, and that is the uncomfortable part: a system on its way out still held contact data and messages, and it still sat on the internet with a flaw that had a public fix. If the source cited by Forbes is right that law enforcement personnel are among those affected, the risk is personal, not just administrative. Phone numbers and message history can be used to target people directly. The researchers only saw this because the attackers left their logs open. We will update this story when the DOJ says more.' },
      { type: 'h2', text: 'Sources' },
      {
        type: 'list',
        items: [
          [{ href: 'https://www.forbes.com/sites/thomasbrewster/2026/12/16/justice-department-hit-in-massive-ai-powered-cyberattack-wave/', text: 'Forbes: Justice Department Hit In Massive AI-Powered Cyberattack Wave, by Thomas Brewster (Dec. 16, 2026, 11:54 a.m. Eastern, updated 4:02 p.m.)' }],
          [{ href: 'https://www.reuters.com/world/us-justice-department-targeted-ai-powered-cyberattacks-forbes-reports-2026-12-16/', text: 'Reuters: US Justice Department breached as part of AI-powered hacking wave (Dec. 16, 2026)' }],
          [{ href: 'https://www.bleepingcomputer.com/news/security/us-justice-department-confirms-cyberattack-amid-ai-hacking-wave/', text: 'BleepingComputer: US Justice Department confirms cyberattack amid AI hacking wave, by Lawrence Abrams (Dec. 16, 2026, 8:34 p.m. Eastern)' }],
          [{ href: 'https://www.securityweek.com/us-justice-department-reportedly-hacked-via-nemesiis-vulnerability/', text: 'SecurityWeek: US Justice Department Reportedly Hacked via NemesIIS Vulnerability, by Eduard Kovacs (Dec. 17, 2026, 7:34 a.m. Eastern)' }],
          [{ href: 'https://thehackernews.com/2026/12/hackers-breach-us-justice-department.html', text: 'The Hacker News: Hackers Breach U.S. Justice Department Emergency Alert System Using AI-Assisted Attack Tools, by Swati Khandelwal (Dec. 17, 2026)' }],
          [{ href: 'https://www.politico.com/news/2026/12/16/doj-cyberattack-legacy-system-ai-microsoft-01216051', text: 'POLITICO: Justice Department investigating cyberattack on legacy system (Dec. 16, 2026)' }],
          [{ href: 'https://www.siliconrepublic.com/enterprise/us-justice-department-hit-in-swarm-of-ai-powered-hacks', text: 'Silicon Republic: US justice department hit amid swarm of AI-powered hacks, by Suhasini Srinivasaragavan (Dec. 17, 2026)' }],
          [{ href: 'https://msrc.microsoft.com/update-guide/vulnerability/CVE-2026-142748', text: 'Microsoft Security Update Guide: CVE-2026-142748' }],
        ],
      },
    ],
  },
  {
    slug: 'deloitte-payroll-data-breach-december-2026',
    title: 'Deloitte Payroll Data Breach Exposed Nearly 390,000 U.S. Employees\u2019 Records',
    seoTitle: 'Deloitte U.S. Payroll Data Breach: 389,450 Employees Affected, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'deloittePayrollBreach',
    caption: 'Photo: \u201cDeloitte Building - 225 West Santa Clara - San Jose - California\u201d by Will Buckner, CC BY 2.0, via Wikimedia Commons (cut out, converted to black and white). Deloitte\u2019s office building in San Jose, California. The breach affected internal U.S. personnel payroll records, not a single office / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Notifying affected staff',
      title: 'Deloitte (U.S.)',
      subtitle: 'Unauthorized access to internal U.S. personnel payroll records, identified Sept. 21 and disclosed to employees and state regulators in December',
      facts: [
        { label: 'People affected', value: '389,450 individuals, including 37,296 Texas residents and 150 Vermont residents, according to state attorney general filings reported by BleepingComputer and SecurityWeek' },
        { label: 'When it happened', value: 'Monday, Sept. 21, 2026. Deloitte says it identified the incident the same day and immediately blocked the unauthorized access' },
        { label: 'Disclosed', value: 'Employees emailed Thursday, Dec. 10 (80 days after discovery); California and Vermont AG filings Dec. 11; Texas AG filing showing 389,450 total affected published Dec. 15 and reported by BleepingComputer on Friday, Dec. 18 at 5:20 a.m. Eastern' },
        { label: 'Data exposed', value: 'Names, Social Security numbers, dates of birth, compensation information, financial account numbers, bank routing numbers and corporate credit card numbers (without expiration dates or security codes)' },
        { label: 'Client impact', value: 'None confirmed. Deloitte Managing Director Jonathan Gandal told BleepingComputer that \u201cno clients or client systems were affected\u201d' },
        { label: 'Evidence of misuse', value: 'None reported. Deloitte says it has no evidence the stolen data has been leaked online or misused' },
        { label: 'Who did it', value: 'Not publicly known. Deloitte has not attributed the breach, and no ransomware or extortion group has claimed responsibility for the payroll intrusion' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Freeze credit at Equifax, Experian and TransUnion',
        'Watch bank accounts for unauthorized ACH debits',
        'Get an IRS Identity Protection PIN before tax season',
        'Enroll in Deloitte\u2019s 24-month credit monitoring',
        'Watch for HR or payroll phishing emails',
      ],
      note: 'Based on Deloitte\u2019s breach notification letter, state attorney general filings and reporting by BleepingComputer, SecurityWeek, Reuters and Bloomberg, checked Dec. 18. Times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Mon., Sept. 21', title: 'Breach identified', text: 'Deloitte detects an unauthorized third party accessing internal U.S. personnel payroll records that day, blocks further access, brings in outside cybersecurity experts and notifies law enforcement.' },
      { date: 'Thu., Nov. 12', title: 'Scope determined', text: 'Deloitte\u2019s investigation determines that employees\u2019 personal and financial information may have been compromised, according to its California filing.' },
      { date: 'Thu., Dec. 10', title: 'Staff notified', text: 'Deloitte emails affected U.S. employees 80 days after discovering the intrusion, according to Bloomberg, and begins sending formal breach notices.' },
      { date: 'Fri., Dec. 11', title: 'First AG filings', text: 'Deloitte files its sample consumer notice with the California Attorney General and notifies the Vermont Attorney General (150 residents). Reuters and Bloomberg report the breach.' },
      { date: 'Tue., Dec. 15', title: 'Total count filed', text: 'A filing with the Texas Attorney General lists 389,450 individuals affected overall, including 37,296 Texans.' },
      { date: 'Dec. 18, 5:20 a.m.', title: 'Scale reported', text: 'BleepingComputer reports the 389,450 total. Deloitte confirms the breach affects only internal U.S. payroll records and no client systems.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-18',
    readTime: 5,
    dek: 'Deloitte\u2019s September payroll hack exposed the personal and banking information of 389,450 U.S. employees, according to a Texas Attorney General filing reported Friday. Social Security numbers, bank routing numbers and compensation records were involved, though Deloitte says no clients were affected. Here is what is confirmed, what is still unknown and what affected workers should do now.',
    seoDescription: 'Deloitte disclosed that a September 2026 payroll data breach affected 389,450 U.S. employees, exposing SSNs, bank routing numbers and compensation records. What is confirmed and what to do.',
    tags: [
      'deloitte',
      'data breach',
      'payroll',
      'employee data',
      'social security numbers',
      'banking',
      'identity theft',
      'texas attorney general',
      'california attorney general',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['Deloitte\u2019s U.S. arm suffered a payroll data breach in September that exposed the personal and financial records of nearly 390,000 employees, according to a state regulatory filing ', { href: 'https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/', text: 'reported by BleepingComputer' }, ' early Friday, Dec. 18.'],
      },
      {
        type: 'p',
        text: ['The filing with the Office of the Texas Attorney General puts the total at 389,450 affected individuals, including 37,296 Texans. Earlier disclosures in California and Vermont had confirmed the breach without stating its full national scale.'],
      },
      {
        type: 'p',
        text: ['The exposed records are sensitive even by data-breach standards: names, Social Security numbers, dates of birth, compensation details, financial account and bank routing numbers, and corporate credit card numbers without expiration dates or security codes. Deloitte says only internal U.S. personnel payroll records were involved and no client data or client systems were touched.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['In its breach notification letter submitted to the California Attorney General and ', { href: 'https://www.securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach/', text: 'reviewed by SecurityWeek' }, ', Deloitte says it identified the intrusion on Monday, Sept. 21, 2026, the same day an unauthorized third party accessed internal payroll records.'],
      },
      {
        type: 'p',
        text: ['\u201cUpon discovery, we took immediate steps to block the unauthorized access and launched an investigation of the incident with the support of leading outside cybersecurity experts,\u201d the firm wrote in the notice. Deloitte says it also notified law enforcement and regulatory authorities.'],
      },
      {
        type: 'p',
        text: ['According to the letter, investigators determined on Nov. 12 that employees\u2019 personal and financial information may have been compromised. ', { href: 'https://www.bloomberg.com/news/articles/2026-12-11/deloitte-us-payroll-data-hacked-in-september-cyber-incident', text: 'Bloomberg' }, ' reported that Deloitte emailed affected U.S. staff on Dec. 10, 80 days after discovery, and ', { href: 'https://www.reuters.com/technology/deloitte-says-us-employee-payroll-data-affected-by-cybersecurity-incident-2026-12-11/', text: 'Reuters' }, ' reported the disclosure on Dec. 11 alongside filings in California and Vermont.'],
      },
      { type: 'h2', text: 'What Deloitte has confirmed, and what is still unknown' },
      {
        type: 'p',
        text: ['Deloitte Managing Director Jonathan Gandal told BleepingComputer that the incident was limited to internal personnel payroll records of Deloitte\u2019s U.S. practice and that \u201cno clients or client systems were affected.\u201d The firm says it has no evidence that the stolen records have been published online or misused, and that it is providing affected individuals with 24 months of free credit monitoring and identity theft protection, including identity restoration and up to $1 million in identity theft insurance.'],
      },
      {
        type: 'p',
        text: ['Several key details remain unconfirmed. Deloitte has not said how the intruder gained access to its payroll records, whether a vendor or internal system was involved, or who was behind the attack. No extortion or ransomware group has claimed responsibility for the payroll breach. SecurityWeek noted that a group called The Gentlemen claimed to have hacked Deloitte in October, but it is unclear whether that claim has any connection to the September payroll incident.'],
      },
      { type: 'h2', text: 'Why payroll breaches carry extra risk' },
      {
        type: 'p',
        text: ['A payroll database combines the exact pieces of information criminals need for both credit fraud and direct financial theft. Social Security numbers and dates of birth can be used to open credit accounts or file fraudulent tax returns, while bank account and routing numbers can be abused for unauthorized ACH transfers.'],
      },
      {
        type: 'p',
        text: ['With tax season approaching and Deloitte employing hundreds of thousands of current and former U.S. staff across major offices including Detroit, Chicago, New York and Dallas, affected workers should not wait for signs of misuse before locking down their accounts.'],
      },
      { type: 'h2', text: 'What to do if you are affected' },
      {
        type: 'ul',
        items: [
          ['Freeze your credit reports. Place a free security freeze at Equifax, Experian and TransUnion so no one can open new credit lines with your Social Security number and date of birth.'],
          ['Monitor your bank account closely. Because bank account and routing numbers were exposed, turn on instant transaction and ACH withdrawal alerts, and ask your bank whether it recommends rotating the account number.'],
          ['Get an IRS Identity Protection PIN. An IRS IP PIN prevents anyone else from filing a federal tax return using your Social Security number and payroll details.'],
          ['Enroll in the free monitoring through official channels. Watch for Deloitte\u2019s official notification letter or email to activate the 24-month credit monitoring and identity protection offer, and verify the enrollment link directly through Deloitte HR rather than trusting unsolicited messages.'],
          ['Be alert for targeted phishing. Scammers who hold real names, pay figures and banking details can send convincing fake HR, W-2 or direct-deposit emails.'],
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://www.bleepingcomputer.com/news/security/deloitte-breach-exposed-payroll-data-of-nearly-390-000-employees/', text: 'BleepingComputer: Deloitte data breach exposed info of nearly 390,000 employees, by Sergiu Gatlan (Dec. 18, 2026, 5:20 a.m. Eastern)' }],
          [{ href: 'https://www.securityweek.com/deloitte-notifies-us-employees-of-payroll-data-breach/', text: 'SecurityWeek: Deloitte Notifies US Employees of Payroll Data Breach, by Ionut Arghire (Dec. 14, 2026, updated Dec. 15, 2026)' }],
          [{ href: 'https://www.reuters.com/technology/deloitte-says-us-employee-payroll-data-affected-by-cybersecurity-incident-2026-12-11/', text: 'Reuters: Deloitte says US employee payroll data affected by cybersecurity incident (Dec. 11, 2026)' }],
          [{ href: 'https://www.bloomberg.com/news/articles/2026-12-11/deloitte-us-payroll-data-hacked-in-september-cyber-incident', text: 'Bloomberg: Deloitte US Payroll Data Hacked in September Cyber Incident (Dec. 11, 2026)' }],
        ],
      },
    ],
  },
  {
    slug: 'security-briefs-ep-003-one-password-everything',
    title: 'One Password. Everything.',
    seoTitle: 'Password Reuse: One Password, Everything',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 003',
    category: 'Password Reuse',
    placeholder: false,
    thumb: 'securityBriefsEp003',
    caption: 'Security Briefs, Season 01 — The Human Element / EP. 003 Password Reuse / OFFLINE THEORY. Cover: cinematic monochrome still of a ring of old skeleton keys hanging on a paneled door in a shaft of light / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep003/ep003-one-password-everything-1080p.mp4',
      captions: 'media/security-briefs/ep003/ep003-one-password-everything.en.vtt',
      label: 'Security Briefs EP. 003: One Password. Everything. (90 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      perfect: 'Perfect. One password should open one door.',
      retry: 'Review the points above and try again.',
      questions: [
        {
          q: 'A site you use was breached. You reused that same password on your email and your bank. What should you do?',
          options: ['Change the password on the breached site only', 'Change it everywhere you reused it, email first, with a unique password for each', 'Wait and see whether anything suspicious happens'],
          answer: 1,
          explain: 'A leaked password is tried everywhere. Email comes first because it controls your password resets.',
        },
        {
          q: 'What is credential stuffing?',
          options: ['Guessing a password one character at a time', 'Flooding a website with traffic until it goes offline', 'Automatically trying leaked email and password pairs on many other sites'],
          answer: 2,
          explain: 'Attackers don\u2019t guess. They take credentials from one breach and test them across thousands of sites at once.',
        },
        {
          q: 'Which setup best protects your accounts?',
          options: ['Unique passwords stored in a password manager, plus MFA or a security key', 'One long, complex password used everywhere', 'Passwords written on a note kept next to your computer'],
          answer: 0,
          explain: 'Unique passwords contain a breach to one account. MFA, especially a physical security key, means a stolen password alone isn\u2019t enough.',
        },
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-12-06',
    readTime: 2,
    dek: 'Offline Theory Security Briefs, Season 01 \u2014 The Human Element, Episode 003: why reusing one password turns a single breach into many, how credential stuffing works, and how unique passwords, a password manager and MFA keep a leak from spreading.',
    seoDescription: 'Security Briefs, Episode 003: why reusing one password turns a single breach into many, and how a password manager and MFA stop it from spreading.',
    tags: ['security briefs', 'password reuse', 'credential stuffing', 'password manager', 'mfa', 'video', 'awareness', 'training'],
    body: [
      { type: 'quote', text: 'One password should open one door.' },
      { type: 'p', text: 'Episode 003 of Security Briefs, from Season 01 \u2014 The Human Element, is about the password you use everywhere. It feels efficient: one key, and every door opens. That convenience is exactly what attackers count on. Watch the 90-second brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'How one password becomes many losses' },
      { type: 'list', items: [
        'When a company is breached, usernames, email addresses and passwords are copied, packaged and sold.',
        'Attackers do not guess. They automate. Leaked email and password pairs are tried against thousands of other sites at once. That is credential stuffing.',
        'If a password works in one place, it is tried everywhere.',
        'Your email is the dangerous one: it unlocks your password resets, and those resets unlock everything else.',
        'Nothing has to be hacked twice. The same key simply fits.',
      ] },
      { type: 'h2', text: 'Give every account its own key' },
      { type: 'list', items: [
        'Use a long, unique password for every account, generated and stored by a password manager, so you only remember one.',
        'Turn on multi-factor authentication. Where you can, use a physical security key. A stolen password alone should never be enough.',
        'If a site you use is breached, change that password everywhere you reused it, starting with email.',
      ] },
      { type: 'p', text: 'The login screens, company names and email addresses in the brief are fictional. They stand in for the many accounts a reused password can open; they are not real services.' },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'Most people use one password. For email. For banking. For work. It feels efficient. One key, and every door opens. That convenience is exactly what attackers count on.' },
      { type: 'p', text: 'Companies are breached every year. Usernames, email addresses and passwords are copied, packaged and sold. Your record may already be on a list you will never see.' },
      { type: 'p', text: 'Attackers don\u2019t guess. They automate. Leaked credentials are tried against thousands of sites at once. This is credential stuffing. If a password works in one place, it is tried everywhere.' },
      { type: 'p', text: 'One breach becomes many. Your email unlocks your password resets. Your resets unlock everything else. Nothing was hacked twice. The same key simply fit.' },
      { type: 'p', text: [
        'The fix is quiet and simple. Give every account its own key. Long, unique passwords, generated and stored by a ',
        { href: '/article/password-managers-compared-2026/', text: 'password manager' },
        ', so you only remember one. Then add a second lock. Turn on multi-factor authentication. Where you can, use a physical security key. A stolen password alone should never be enough.',
      ] },
      { type: 'p', text: 'One password should open one door. Stay offline. Stay informed.' },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep003/ep003-one-password-everything.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep003/ep003-one-password-everything-thumbnail.jpg' },
      ] },
    ],
  },

  {
    slug: 'security-briefs-ep-004-plugged-into-trouble',
    title: 'Plugged Into Trouble',
    seoTitle: 'Removable Media: Plugged Into Trouble',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 004',
    category: 'Removable Media',
    placeholder: false,
    thumb: 'securityBriefsEp004',
    caption: 'Security Briefs, Season 01 — The Human Element / EP. 004 Removable Media / OFFLINE THEORY. Cover: cinematic monochrome still of a USB flash drive lying in a pool of light on wet asphalt / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep004/ep004-plugged-into-trouble-1080p-v1.mp4',
      captions: 'media/security-briefs/ep004/ep004-plugged-into-trouble-v1.en.vtt',
      label: 'Security Briefs EP. 004: Plugged Into Trouble (90 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      perfect: 'Perfect. What you plug in, you trust.',
      retry: 'Review the points above and try again.',
      questions: [
        {
          q: "You find a USB drive in the parking lot outside your office. What should you do?",
          options: ["Plug it into your computer to see who it belongs to", "Leave it unplugged and report it to your IT or security team", "Plug it into a personal computer instead of a work one"],
          answer: 1,
          explain: "A found drive can carry malware or be a device disguised as storage. Don't plug it in anywhere. Hand it to IT or security.",
        },
        {
          q: "What is the risk of autorun, or autoplay, on removable media?",
          options: ["It can open a drive or run what's on it before you decide to", "It permanently deletes the files on the drive", "It slows down the computer while files are copied"],
          answer: 0,
          explain: "Autorun can launch content from a drive as soon as it is connected. Turning it off removes that automatic step.",
        },
        {
          q: "Which practice best reduces the risk from removable media?",
          options: ["Only using drives that look new", "Trusting any drive with a familiar label", "Using only approved media, scanning it with approved tools, and encrypting sensitive data"],
          answer: 2,
          explain: "Approved media and approved scanning limit what gets connected. Encryption means a lost or stolen drive doesn't give its contents away.",
        }
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-12-13',
    readTime: 2,
    dek: 'Offline Theory Security Briefs, Season 01 \u2014 The Human Element, Episode 004: why a USB drive found in a parking lot or a hallway is worth leaving alone, how infected drives, disguised devices and autoplay turn a moment of curiosity into a way in, and how reporting found drives, scanning approved media and encrypting sensitive data keep removable media from becoming trouble.',
    seoDescription: 'Security Briefs, Episode 004: the risks of unknown USB drives and removable media, and why found drives should be reported, not plugged in.',
    tags: ['security briefs', 'removable media', 'usb drives', 'autoplay', 'autorun', 'data theft', 'encryption', 'video', 'awareness', 'training'],
    body: [
      { type: 'quote', text: 'What you plug in, you trust.' },
      { type: 'p', text: 'Episode 004 of Security Briefs, from Season 01 \u2014 The Human Element, is about the drive someone leaves behind. A USB stick in a parking lot, a memory card on a meeting-room table, an external drive in a hallway. It has no label and no name, and it invites a simple question: what\u2019s on it? Watch the 90-second brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'What an unknown drive can carry' },
      { type: 'list', items: [
        'Removable media can carry more than files. A drive dropped or left on purpose may be infected.',
        'Some devices only pretend to be storage. They look like an ordinary flash drive, but they are built to do something else once connected.',
        'Autoplay, also called autorun, can open a drive or run what is on it before anyone decides to.',
        'A drive works in both directions. Once connected, files can be copied off a computer in seconds.',
        'Nothing needs to be broken into. It only needs to be plugged in.',
      ] },
      { type: 'h2', text: 'What to do' },
      { type: 'list', items: [
        'Don\u2019t plug in media you don\u2019t know, on a work computer or a personal one.',
        'If you find a drive, don\u2019t open it. Report it to your IT or security team.',
        'Use only approved removable media, and scan it with your organization\u2019s approved tools.',
        'Turn off autorun.',
        'Encrypt sensitive data on removable media, so a lost or stolen drive gives nothing away.',
      ] },
      { type: 'p', text: 'The computer screens, prompts and devices shown in the brief are fictional. They illustrate how a computer may respond to removable media; they are not real products or brands.' },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'A USB drive lies in a parking lot. No label. No name. Someone will pick it up.' },
      { type: 'p', text: 'Curiosity is part of the design. A found drive invites a simple question: what\u2019s on it? And the answer is only a port away.' },
      { type: 'p', text: 'Removable media can carry more than files. A drive left on purpose may be infected. Some devices only pretend to be storage.' },
      { type: 'p', text: 'Plug it in, and the computer may not wait. Autoplay can open a drive, or run what\u2019s on it, before anyone decides to.' },
      { type: 'p', text: 'And a drive works in both directions. Once connected, files can be copied off a computer in seconds. Nothing needs to be broken into. It only needs to be plugged in.' },
      { type: 'p', text: 'So the rule is simple. Don\u2019t plug in media you don\u2019t know. If you find a drive, don\u2019t open it. Report it to IT or security.' },
      { type: 'p', text: 'Media that is approved can be scanned with approved tools. Turn off autorun. And encrypt sensitive data, so a lost drive gives nothing away.' },
      { type: 'p', text: 'What you plug in, you trust. Stay offline. Stay informed.' },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep004/ep004-plugged-into-trouble-v1.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep004/ep004-plugged-into-trouble-thumbnail-v1.jpg' },
      ] },
    ],
  },

  {
    "slug": "konami-style-data-breach-december-2026",
    "title": "Konami Confirms Online Store Breach Affecting Up to 2.24 Million Accounts Dating Back to 2003",
    "seoTitle": "Konami Style Data Breach: Up to 2.24 Million Accounts and 6 Million Shipping Records Exposed (December 2026)",
    "section": "news",
    "category": "News",
    "placeholder": false,
    "thumb": "konamiStyleBreach",
    "caption": "Photo: “Headquarters of KONAMI CORPORATION.JPG” by Tokumeigakarinoaoshima, CC0 1.0 Public Domain, via Wikimedia Commons (cut out, converted to black and white). Konami’s Tokyo Midtown East tower. The breach affected the Konami Style online storefront in Japan / OFFLINE THEORY",
    "incident": {
      "eyebrow": "The incident",
      "status": "Service suspended; notifying affected customers",
      "title": "Konami Digital Entertainment (Konami Style)",
      "subtitle": "Unauthorized access to Konami’s official Japan online store, potentially exposing 23 years of customer registration and shipping records",
      "facts": [
        {
          "label": "Records affected",
          "value": "Up to ~2.24 million customer registration records and up to ~6 million cumulative shipping transaction records (Konami notes the two sets may overlap)"
        },
        {
          "label": "Date range",
          "value": "July 24, 2003 through Dec. 16, 2026 (23 years of storefront data)"
        },
        {
          "label": "When it happened",
          "value": "Unauthorized access occurred Wednesday, Dec. 16, 2026 (Japan time). Konami immediately blocked external access, suspended Konami Style and began emergency maintenance"
        },
        {
          "label": "Disclosed",
          "value": "Konami published its official notice Thursday, Dec. 17 at 5:30 a.m. Eastern (7:30 p.m. JST) and reported the breach to Japan’s Personal Information Protection Commission; BleepingComputer reported the disclosure globally Saturday, Dec. 19 at 10:17 a.m. Eastern"
        },
        {
          "label": "Data exposed",
          "value": "Names, dates of birth, phone numbers, physical addresses, email addresses, purchase histories (product ID, amount, date), login IDs, shipping contact records and some already-sold digital game and DLC codes"
        },
        {
          "label": "Not exposed",
          "value": "Passwords and credit card information were not leaked, according to Konami"
        },
        {
          "label": "Who did it",
          "value": "Not publicly known. Konami has not named an attacker or attack vector, and no ransomware or extortion group has claimed responsibility"
        }
      ],
      "servicesLabel": "What to do",
      "services": [
        "Ignore unsolicited emails, texts or calls claiming to be from Konami",
        "Do not click links or share personal details in messages about the breach",
        "Wait for Konami’s individual email notice confirming whether your account was impacted",
        "Enable multi-factor authentication on accounts sharing your Konami email or login ID",
        "Check any unredeemed PC or DLC digital codes bought through Konami Style"
      ],
      "note": "Based on Konami Digital Entertainment’s Dec. 17 official notice and reporting by BleepingComputer on Dec. 19. Times are converted to Eastern."
    },
    "timelineLabel": "Timeline (Eastern time)",
    "timeline": [
      {
        "date": "July 24, 2003",
        "title": "Earliest exposed records",
        "text": "The potentially compromised Konami Style customer registration and shipping records stretch back more than 23 years to this date."
      },
      {
        "date": "Dec. 16 (JST)",
        "title": "Unauthorized access detected",
        "text": "Third-party unauthorized access hits the Konami Style online storefront. Konami blocks external access, takes the store offline and starts emergency maintenance."
      },
      {
        "date": "Dec. 17, 5:30 a.m.",
        "title": "Konami discloses breach",
        "text": "Konami Digital Entertainment publishes its formal notice (7:30 p.m. JST) warning that up to 2.24 million registration records, 6 million shipping records and some digital game codes may have been exposed, and notifies Japan’s Personal Information Protection Commission."
      },
      {
        "date": "Dec. 19, 10:17 a.m.",
        "title": "Global reporting",
        "text": "BleepingComputer reports the disclosure internationally, noting it is the third major Japanese gaming breach disclosed in three months following Capcom and SEGA."
      }
    ],
    "author": "Jamiah McQuiller",
    "date": "2026-12-20",
    "readTime": 4,
    "dek": "Konami Digital Entertainment took its official Japan online store offline after unauthorized access exposed up to 2.24 million customer registrations, 6 million shipping records and digital game codes spanning 23 years.",
    "tags": [
      "konami",
      "gaming",
      "data breach",
      "ecommerce",
      "japan",
      "customer data",
      "phishing",
      "incident"
    ],
    "body": [
      {
        "type": "p",
        "text": [
          "Japanese gaming giant Konami Digital Entertainment has confirmed a data breach at its official online store, Konami Style, that may have exposed more than 23 years of customer records, according to an ",
          {
            "href": "https://www.konami.com/games/corporate/ja/news/notice/20261217/",
            "text": "official company notice"
          },
          " and ",
          {
            "href": "https://www.bleepingcomputer.com/news/security/konami-breach-impacts-up-to-224-million-accounts-dating-back-to-2003/",
            "text": "reporting by BleepingComputer"
          },
          " on Saturday, Dec. 19."
        ]
      },
      {
        "type": "p",
        "text": [
          "Konami says the intrusion could affect up to approximately 2.24 million customer registration records and up to approximately 6 million shipping transaction records dating from July 24, 2003, through Dec. 16, 2026. The company also warned that attackers may have accessed digital game codes for PC titles and downloadable content, including codes that had already been sold."
        ]
      },
      {
        "type": "p",
        "text": [
          "The breach is notable not only for its size but for its span: retaining over two decades of customer profiles and shipping logs on an active storefront turned a single December intrusion into a 23-year exposure."
        ]
      },
      {
        "type": "h2",
        "text": "What happened"
      },
      {
        "type": "p",
        "text": [
          "In its statement published at 5:30 a.m. Eastern (7:30 p.m. Japan Standard Time) on Thursday, Dec. 17, Konami said unauthorized third-party access hit Konami Style on Wednesday, Dec. 16 (Japan time). Upon detecting the intrusion, the company blocked external access, suspended the storefront, initiated emergency maintenance and began investigating the cause and scope."
        ]
      },
      {
        "type": "p",
        "text": [
          "Konami also reported the incident to Japan’s Personal Information Protection Commission on Dec. 17 and said it plans to notify affected customers individually by email once its investigation confirms which accounts were impacted."
        ]
      },
      {
        "type": "h2",
        "text": "What data was exposed — and what was not"
      },
      {
        "type": "p",
        "text": [
          "Konami Style is the company’s official storefront in Japan, shipping to domestic Japanese addresses for fans of franchises such as Metal Gear Solid, Silent Hill, Castlevania, eFootball, Bomberman and the Yu-Gi-Oh! trading card game. According to Konami’s disclosure, two overlapping sets of customer records may have been leaked:"
        ]
      },
      {
        "type": "ul",
        "items": [
          "Customer registration records (up to ~2.24 million): names, dates of birth, telephone numbers, physical addresses, email addresses, purchase histories (product ID, amount and date) and login IDs.",
          "Shipping transaction records (up to ~6 million cumulative entries): names, telephone numbers and physical addresses tied to delivery slips and shipments. Konami noted that individuals in the shipping records may overlap with the 2.24 million registration records.",
          "Non-personal store data: some digital codes for PC games and downloadable content (DLC), including codes already sold to customers."
        ]
      },
      {
        "type": "p",
        "text": [
          "Konami confirmed two important limits: passwords were not included in the potentially exposed registration data, and no credit card information was leaked."
        ]
      },
      {
        "type": "h2",
        "text": "What is still unknown"
      },
      {
        "type": "p",
        "text": [
          "Konami has not disclosed how attackers broke into Konami Style, whether a software vulnerability or stolen credentials were involved, or the exact number of unique people affected after deduplicating registration and shipping records. No ransomware or extortion group has publicly claimed the attack as of Dec. 20."
        ]
      },
      {
        "type": "p",
        "text": [
          "As BleepingComputer noted, the disclosure is the third major breach reported by a Japanese gaming publisher in three months: Capcom disclosed a CAPCOM ID breach affecting 11.7 million accounts in October, and SEGA confirmed in November that a third-party newsletter provider breach exposed 2.2 million subscriber email addresses."
        ]
      },
      {
        "type": "h2",
        "text": "What affected customers should do"
      },
      {
        "type": "p",
        "text": [
          "Even without passwords or payment cards, a dataset combining full names, birth dates, email addresses, phone numbers, home addresses and exact purchase histories is tailor-made for targeted phishing and social engineering. Anyone who ordered from Konami Style between 2003 and December 2026 should take a few practical precautions:"
        ]
      },
      {
        "type": "ul",
        "items": [
          "Treat unexpected Konami outreach with skepticism. Konami specifically warned customers to watch for suspicious emails, SMS messages or phone calls impersonating the company or Konami Style, and not to click links, reply or share personal information.",
          "Wait for official confirmation. Konami said it will email affected customers individually once it determines the exact scope, and directed inquiries to its official customer support portal.",
          "Protect accounts sharing the same email or login ID. Even though Konami says passwords were not exposed, enabling multi-factor authentication and using a unique password on every gaming and email account cuts off credential-stuffing and account-recovery attacks.",
          "Check digital game and DLC codes. If you bought PC or DLC codes through Konami Style and have not redeemed them yet, verify their status once the storefront and support channels provide guidance."
        ]
      }
    ]
  },

  {
    "slug": "security-briefs-ep-008-the-link-you-cant-see",
    "title": "The Link You Can’t See",
    "seoTitle": "QR Code Phishing: The Link You Can’t See",
    "section": "awareness-training",
    "volume": "Security Briefs EP. 008",
    "category": "QR Code Phishing",
    "placeholder": false,
    "thumb": "securityBriefsEp008",
    "caption": "Security Briefs, Season 01 — The Human Element / EP. 008 QR Code Phishing / OFFLINE THEORY. Cover: QR code on a parking pay station sign (illustrative photo, not a known scam). Photo: Gogerr / Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Cropped and converted to black and white.",
    "quiz": {
      "title": "Knowledge check",
      "perfect": "Perfect. Every scan deserves a second look.",
      "retry": "Review the points above and try again.",
      "questions": [
        {
          "q": "The QR code on a parking meter is a sticker with peeling edges, stuck over another code. What should you do?",
          "options": [
            "Scan it if the sticker looks official",
            "Use the payment machine or the official parking app",
            "Scan it but enter only part of your card number"
          ],
          "answer": 1,
          "explain": "A sticker can cover a legitimate code and send you to a fake payment page. Use a payment method you found independently."
        },
        {
          "q": "An unexpected email asks you to scan a QR code to reset your MFA today. What is the safest response?",
          "options": [
            "Scan it with your personal phone",
            "Reply to the email and ask if it is real",
            "Open your usual work portal or contact IT through a known channel"
          ],
          "answer": 2,
          "explain": "Verify the request through a channel you already trust. Your personal phone may have fewer protections than your work computer."
        },
        {
          "q": "Your camera shows a shortened or misspelled address after you point it at a QR code. What should you do?",
          "options": [
            "Close the preview without opening the page",
            "Open it and see whether the page looks professional",
            "Scan it again with a different app"
          ],
          "answer": 0,
          "explain": "A fake page can look professional. Don’t open a suspicious address."
        }
      ]
    },
    "author": "Jamiah McQuiller",
    "date": "2026-12-31",
    "readTime": 3,
    "dek": "Offline Theory Security Briefs, Season 01 — The Human Element, Episode 008: how fake QR codes on parking meters, flyers and emails turn a quick scan into a fake login or payment page, the red flags that give them away, and four habits for checking where a code leads before you trust it.",
    "seoDescription": "Security Briefs, Episode 008: how to spot QR code phishing, or quishing, on parking meters, flyers and emails, and what to do if you scanned a fake code.",
    "tags": [
      "security briefs",
      "qr code phishing",
      "quishing",
      "qr codes",
      "phishing",
      "parking meters",
      "mfa",
      "awareness",
      "training"
    ],
    "body": [
      {
        "type": "quote",
        "text": "A QR code is a link wearing a disguise."
      },
      {
        "type": "p",
        "text": "You’re five minutes late. You finally find a parking spot, grab your bag, and point your phone at the QR code on the meter. Pay. Go. A sticker with a raised corner barely registers."
      },
      {
        "type": "p",
        "text": "Later that morning, an email from “IT” says your multi-factor authentication needs to be reset today. Scan here to keep your access. Same square. Same reflex."
      },
      {
        "type": "p",
        "text": [
          "That reflex is what QR code phishing, or ",
          "quishing",
          ", counts on. A QR code turns a web address into a pattern you can’t read by eye, and a convincing label is all it takes to make a stranger’s link look official."
        ]
      },
      {
        "type": "h2",
        "text": "Why it works on real people"
      },
      {
        "type": "p",
        "text": [
          "Most QR codes are useful. You scan them for restaurant menus, tickets and payments, and the whole point is to save a few seconds. The ",
          {
            "text": "FBI’s January 18, 2022 public service announcement",
            "href": "https://www.ic3.gov/PSA/2022/PSA220118"
          },
          " notes that QR codes themselves aren’t malicious. Criminals replace legitimate digital and physical codes with their own, sending people to sites that steal login and financial information or redirect payments. Some can also deliver malware."
        ]
      },
      {
        "type": "p",
        "text": "The destination can look completely normal. You type in a password or card number because the page appears to belong to the city, the store or your employer."
      },
      {
        "type": "p",
        "text": [
          "Email makes the switch even easier to miss. ",
          {
            "text": "Microsoft reported in December 2023",
            "href": "https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/protect-your-organizations-against-qr-code-phishing-with-defender-for-office-365/4007041"
          },
          " that QR phishing moves people from protected work environments onto personal phones, which may be less secure. ",
          {
            "text": "Its November 2024 write-up",
            "href": "https://www.microsoft.com/en-us/security/blog/2024/11/04/how-microsoft-defender-for-office-365-innovated-to-address-qr-code-phishing-attacks/"
          },
          " describes lures such as password resets and multi-factor authentication, and notes that warning signs are harder to spot on a small screen. The UK’s ",
          {
            "text": "National Cyber Security Centre",
            "href": "https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk"
          },
          " adds that some email security tools don’t scan images, so a QR code can slip through even when a written link would have been caught."
        ]
      },
      {
        "type": "h2",
        "text": "Red flags to catch before you tap"
      },
      {
        "type": "list",
        "items": [
          "A sticker sitting over another code, with peeling edges, a crooked angle or a different look from the rest of the sign.",
          "A QR code on a flyer or poster that you know nothing about, especially one placed in a public area where anyone could have added or replaced it.",
          "An unexpected email or text telling you to scan immediately to reset your password, re-authenticate MFA, receive a document or avoid losing access.",
          "A shortened web address, a misspelled domain or a name that doesn’t match the business or organization in front of you.",
          "A parking page asking for more personal information than parking should require, or any scan that prompts you to download an app."
        ]
      },
      {
        "type": "p",
        "text": "Not every fake code looks tampered with. If the code itself was the only one ever posted on a fake flyer, there may be nothing underneath to reveal it. Judge the request as well as the sticker."
      },
      {
        "type": "h2",
        "text": "Four habits to adopt"
      },
      {
        "type": "list",
        "items": [
          [
            "Inspect first. Look closely at physical codes before scanning. For parking or other payments, choose the payment machine, or an official app or website you found on your own. Download apps from your phone’s app store."
          ],
          "Read the preview, then decide. Use your phone’s built-in camera and check the web address before opening it. If anything looks off, close it. Don’t sign in or pay through a page reached from a code you can’t verify.",
          [
            "Go around the message. If an email says you must scan to fix your MFA, don’t scan. Open your usual work portal, or contact IT through the help desk you already know. For a business, use contact details from a source you trust, as ",
            {
              "text": "CISA advises",
              "href": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
            },
            "."
          ],
          [
            "Report it and act fast. Tell the parking operator or business about a suspicious public code, and report suspicious work messages to IT. If you entered a work password, tell IT immediately. For a personal account, change the password by going directly to the real site. If you entered card details, call your bank using the number on your card. You can also report fraud to the ",
            {
              "text": "FBI Internet Crime Complaint Center",
              "href": "https://www.ic3.gov/"
            },
            "."
          ]
        ]
      },
      {
        "type": "p",
        "text": [
          "The opening scene is fictional. For a closer look at protecting your sign-ins, read ",
          {
            "text": "MFA Without the Lockout",
            "href": "/article/multi-factor-authentication-guide-2026/"
          },
          "."
        ]
      },
      {
        "type": "p",
        "text": "Convenience asks you to scan without thinking. Give yourself two seconds to think. Stay offline. Stay informed."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          [
            {
              "text": "FBI Internet Crime Complaint Center — Cybercriminals Tampering with QR Codes to Steal Victim Funds (January 18, 2022)",
              "href": "https://www.ic3.gov/PSA/2022/PSA220118"
            }
          ],
          [
            {
              "text": "Microsoft — Protect your organizations against QR code phishing with Defender for Office 365 (December 12, 2023)",
              "href": "https://techcommunity.microsoft.com/blog/microsoftthreatprotectionblog/protect-your-organizations-against-qr-code-phishing-with-defender-for-office-365/4007041"
            }
          ],
          [
            {
              "text": "Microsoft Security Blog — How Microsoft Defender for Office 365 innovated to address QR code phishing attacks (November 4, 2024)",
              "href": "https://www.microsoft.com/en-us/security/blog/2024/11/04/how-microsoft-defender-for-office-365-innovated-to-address-qr-code-phishing-attacks/"
            }
          ],
          [
            {
              "text": "UK National Cyber Security Centre — QR Codes - what’s the real risk? (February 8, 2024)",
              "href": "https://www.ncsc.gov.uk/blog-post/qr-codes-whats-real-risk"
            }
          ],
          [
            {
              "text": "CISA — Know how to spot phishing",
              "href": "https://www.cisa.gov/secure-our-world/recognize-and-report-phishing"
            }
          ],
          [
            {
              "text": "Wikimedia Commons — cover photograph by RG72, CC BY-SA 4.0",
              "href": "https://commons.wikimedia.org/wiki/File:Piedireja_signo_kun_surgluita_rapidresponda_kodo_en_Gilova_bosko.jpg"
            }
          ]
        ]
      }
    ]
  },

  {
    slug: 'security-briefs-ep-007-seeing-is-no-longer-believing',
    title: 'Seeing Is No Longer Believing',
    seoTitle: 'Deepfakes & AI Scams: Seeing Is No Longer Believing',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 007',
    category: 'Deepfakes & AI Scams',
    placeholder: false,
    thumb: 'securityBriefsEp007',
    caption: 'Security Briefs, Season 01 \u2014 The Human Element / EP. 007 Deepfakes & AI Scams / OFFLINE THEORY. Cover: black-and-white torn and misaligned portrait with horizontal glitch slices and eye and mouth calibration crops / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep007/ep007-seeing-is-no-longer-believing-1080p-v1.mp4',
      captions: 'media/security-briefs/ep007/ep007-seeing-is-no-longer-believing-v1.en.vtt',
      label: 'Security Briefs EP. 007: Seeing Is No Longer Believing (90 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      perfect: 'Perfect. You verify before you trust.',
      retry: 'Not quite. Rewatch the episode and try again.',
      questions: [
        {
          q: "How much audio can an AI tool need to clone a familiar voice?",
          options: ["Hours of studio-quality recording", "Just a short public clip, like a voicemail or video", "Only a live phone call lasting at least ten minutes"],
          answer: 1,
          explain: "AI tools can clone a familiar voice from a short public clip, and can also synthesize a realistic video call in minutes.",
        },
        {
          q: "A call that sounds like a relative or boss demands an urgent payment and asks you not to tell anyone. What should you do?",
          options: ["Send the payment right away since you recognize the voice and caller ID", "Stay on the line and ask them to verify their own phone number", "Pause, hang up, and call them back on a separate channel using a number you already trust"],
          answer: 2,
          explain: "Caller ID and a familiar voice are not proof of identity. Hang up and call back using a trusted number you already have.",
        },
        {
          q: "Which habit helps protect your family or team before an AI scam call happens?",
          options: ["Agreeing on a safe word and following normal approval processes even when a request sounds urgent", "Sharing one-time verification codes quickly to confirm your identity", "Relying on video calls alone to approve wire transfers"],
          answer: 0,
          explain: "A pre-agreed safe word and sticking to normal approval steps stop scammers from rushing you into a payment or sharing a one-time code.",
        }
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-12-31',
    readTime: 2,
    dek: 'Offline Theory Security Briefs, Season 01 \u2014 The Human Element, Episode 007: how AI can clone a familiar voice from a short public clip or synthesize a realistic video call, how urgent scams push for a wire transfer, gift cards, a verification code or sensitive access, the warning signs to watch for, and how pausing, calling back on a trusted number, and using a safe word or approval process keep a voice or face from deciding for you.',
    seoDescription: 'Security Briefs, Episode 007: how deepfakes and AI voice clones power urgent scams, the warning signs, and how to verify on a trusted channel.',
    tags: ['security briefs', 'deepfakes', 'ai scams', 'voice cloning', 'social engineering', 'verification', 'video', 'awareness', 'training'],
    body: [
      { type: 'quote', text: 'Trust takes more than what you see or hear.' },
      { type: 'p', text: 'Episode 007 of Security Briefs, from Season 01 \u2014 The Human Element, is about the moment a familiar voice or face stops being proof. AI tools can clone a voice you know from a short public clip, and they can synthesize a realistic video call. Scammers use that trust to rush you. Watch the 90-second brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'How the scam works' },
      { type: 'list', items: [
        'A short public clip can be enough to clone a familiar voice.',
        'A realistic video call can be synthesized, not just a voice.',
        'The call or message sounds like a family member, a boss, or another trusted contact.',
        'It pushes for fast action: a wire transfer, gift cards, a verification code, or sensitive access.',
        'It asks for secrecy, and for the decision before you have time to think.',
      ] },
      { type: 'h2', text: 'Warning signs' },
      { type: 'list', items: [
        'Unusual urgency.',
        'Pressure not to tell anyone else.',
        'Slight glitches in the audio or video.',
        'Someone who dodges simple personal questions.',
      ] },
      { type: 'h2', text: 'What to do' },
      { type: 'list', items: [
        'Pause before you act, and verify the request on a separate channel.',
        'Hang up, and call back using a number you already trust. Never rely on caller ID, or a voice alone.',
        'Agree on a family or team safe word before an emergency hits.',
        'At work, follow your normal approval process, even when the request sounds urgent.',
        'Never rush a payment, or share a one-time verification code, based on a voice or face alone.',
      ] },
      { type: 'p', text: 'The calls, messages, waveforms and verification screens shown in the brief are fictional. They illustrate how a deepfake or AI voice scam may look; they are not real products or brands.' },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'A voice you know calls out of nowhere. A face you recognize fills the screen. And none of it is real.' },
      { type: 'p', text: 'AI tools can clone a familiar voice from a short public clip. They can also synthesize a realistic video call. What once took a studio now takes minutes.' },
      { type: 'p', text: 'Scammers use that trust to push for fast action. A call sounds like a relative in trouble, or a boss with a sudden request. They ask for a wire transfer, gift cards, a verification code, or sensitive access. And they want it done before you have time to think.' },
      { type: 'p', text: 'Watch for the warning signs. Unusual urgency, and pressure not to tell anyone else. Slight glitches in the audio or video. Or someone who dodges simple personal questions.' },
      { type: 'p', text: 'Pause before you act. Verify the request on a separate channel. Hang up, and call back using a number you already trust. Never rely on caller ID, or a voice alone.' },
      { type: 'p', text: 'Set up a way to confirm before an emergency hits. Agree on a family or team safe word. At work, follow your normal approval process, even when it sounds urgent.' },
      { type: 'p', text: 'Never rush a payment based on a voice or face alone. Never share a one-time verification code. A real emergency can wait thirty seconds for a second check.' },
      { type: 'p', text: 'Trust takes more than what you see or hear. Stay offline. Stay informed.' },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep007/ep007-seeing-is-no-longer-believing-v1.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep007/ep007-seeing-is-no-longer-believing-thumbnail-v1.jpg' },
      ] },
    ],
  },

  {
    slug: 'security-briefs-ep-006-your-files-are-no-longer-yours',
    title: 'Your Files Are No Longer Yours',
    seoTitle: 'Ransomware: Your Files Are No Longer Yours',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 006',
    category: 'Ransomware',
    placeholder: false,
    thumb: 'securityBriefsEp006',
    caption: 'Security Briefs, Season 01 \u2014 The Human Element / EP. 006 Ransomware / OFFLINE THEORY. Cover: black-and-white vintage computer wrapped in chains and a padlock, with a pixel padlock on the screen and a printer note reading YOUR FILES HAVE BEEN ENCRYPTED / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep006/ep006-your-files-are-no-longer-yours-1080p-v1.mp4',
      captions: 'media/security-briefs/ep006/ep006-your-files-are-no-longer-yours-v1.en.vtt',
      label: 'Security Briefs EP. 006: Your Files Are No Longer Yours (90 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      perfect: 'Perfect. Your files stay yours.',
      retry: 'Not quite. Rewatch the episode and try again.',
      questions: [
        {
          q: "What does ransomware do to your files?",
          options: ["It encrypts them and locks you out, and sometimes steals a copy", "It deletes them permanently right away", "It only slows the computer down"],
          answer: 0,
          explain: "Ransomware encrypts files so they can't be opened, locking people out. Sometimes it also steals a copy of the data.",
        },
        {
          q: "Your files won't open and a note demands payment. What should you do first?",
          options: ["Pay quickly before the deadline", "Disconnect the device from the network and report it to IT or security right away", "Try to fix it yourself before telling anyone"],
          answer: 1,
          explain: "Don't pay; payment doesn't guarantee you'll get your files back. Disconnect the affected device, report it right away, and don't try to handle it alone.",
        },
        {
          q: "Which backup habit best helps you recover from ransomware?",
          options: ["Keeping the backup drive plugged in at all times", "Keeping backups offline or separate from the network, and testing them", "Never making backups"],
          answer: 1,
          explain: "Backups kept offline or separate from the network are harder for ransomware to reach. Testing them shows they can actually be restored.",
        }
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-12-31',
    readTime: 2,
    dek: 'Offline Theory Security Briefs, Season 01 \u2014 The Human Element, Episode 006: how ransomware encrypts files and locks people out, how it usually arrives through phishing, a bad download, or a stolen or weak password, the warning signs, why not to pay, and how disconnecting, reporting, and keeping tested backups offline help you recover.',
    seoDescription: 'Security Briefs, Episode 006: how ransomware locks your files, how it gets in, what to do if it happens, and how offline backups help you recover.',
    tags: ['security briefs', 'ransomware', 'backups', 'phishing', 'multi-factor authentication', 'video', 'awareness', 'training'],
    body: [
      { type: 'quote', text: 'Your files should stay yours.' },
      { type: 'p', text: 'Episode 006 of Security Briefs, from Season 01 \u2014 The Human Element, is about the morning the work is still there and none of it will open. Ransomware encrypts files and locks people out. Sometimes it also steals a copy of the data. Watch the 90-second brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'How it gets in' },
      { type: 'list', items: [
        'It usually arrives quietly.',
        'A phishing email, with an attachment or a link.',
        'A download that is not what it seems.',
        'Or a stolen or weak password on remote access.',
      ] },
      { type: 'h2', text: 'Warning signs' },
      { type: 'list', items: [
        'Files won\'t open, and their names look strange.',
        'A note demands payment, often with a deadline.',
        'Work stops, because the files are locked.',
      ] },
      { type: 'h2', text: 'What to do' },
      { type: 'list', items: [
        'Don\'t pay. Payment doesn\'t guarantee you\'ll get your files back.',
        'Disconnect the affected device from the network, and report it to IT or security right away.',
        'Don\'t try to handle it alone.',
        'Keep backups offline, or separate from the network, and test them so you know they can be restored.',
        'Keep software updated, be careful with unexpected attachments and links, and use strong, unique passwords and multi-factor authentication.',
      ] },
      { type: 'p', text: 'The screens, notes and file lists shown in the brief are fictional. They illustrate how ransomware may appear; they are not real products or brands.' },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'One morning, the work is still there. Every file, exactly where it was left. And none of it will open.' },
      { type: 'p', text: 'The files are no longer yours to use. Ransomware encrypts them and locks people out. Sometimes, it also steals a copy of the data.' },
      { type: 'p', text: 'It usually arrives quietly. A phishing email, with an attachment or a link. A download that is not what it seems. Or a stolen or weak password on remote access.' },
      { type: 'p', text: 'Then the signs appear. Files won\'t open, and their names look strange. A note demands payment, often with a deadline. And work stops, because the files are locked.' },
      { type: 'p', text: 'Don\'t pay. Payment doesn\'t guarantee you\'ll get your files back. Disconnect the affected device from the network, and report it to IT or security right away. Don\'t try to handle it alone.' },
      { type: 'p', text: 'The best defense starts before anything is locked. Keep backups offline, or separate from the network. And test them, so you know they can be restored.' },
      { type: 'p', text: 'Keep your software updated. Be careful with unexpected attachments and links. Use strong, unique passwords, and multi-factor authentication.' },
      { type: 'p', text: 'Your files should stay yours. Stay offline. Stay informed.' },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep006/ep006-your-files-are-no-longer-yours-v1.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep006/ep006-your-files-are-no-longer-yours-thumbnail-v1.jpg' },
      ] },
    ],
  },

  {
    slug: 'security-briefs-ep-005-someone-is-watching',
    title: 'Someone Is Watching',
    seoTitle: 'Digital Privacy: Someone Is Watching',
    section: 'awareness-training',
    volume: 'Security Briefs EP. 005',
    category: 'Digital Privacy',
    placeholder: false,
    thumb: 'securityBriefsEp005',
    caption: 'Security Briefs, Season 01 \u2014 The Human Element / EP. 005 Digital Privacy / OFFLINE THEORY. Cover: monochrome image of a security camera and convex mirror on a wall / OFFLINE THEORY.',
    video: {
      src: 'media/security-briefs/ep005/ep005-someone-is-watching-1080p-v1.mp4',
      captions: 'media/security-briefs/ep005/ep005-someone-is-watching-v1.en.vtt',
      label: 'Security Briefs EP. 005: Someone Is Watching (90 seconds, with English captions)',
    },
    // Knowledge check below the article. It stays locked until the full video has been watched.
    quiz: {
      title: 'Knowledge check',
      perfect: 'Perfect. Privacy is choosing what you share.',
      retry: 'Not quite. Rewatch the episode and try again.',
      questions: [
        {
          q: "A flashlight app asks for your location, contacts, camera, and microphone. What should you do?",
          options: ["Allow everything so the app works properly", "Don't allow what it doesn't need, and review its permissions in settings", "Allow it now and remember to check later"],
          answer: 1,
          explain: "An app should only get the access it needs to do its job. A flashlight doesn't need your contacts or microphone. Deny it, and turn off anything already granted.",
        },
        {
          q: "How do trackers on websites affect your privacy?",
          options: ["They follow you from site to site and build a profile of what you read and buy", "They only make pages load faster", "They can only see the one page you are on"],
          answer: 0,
          explain: "Third-party trackers on many sites can connect your visits into one profile. Checking your browser's privacy settings limits what they collect.",
        },
        {
          q: "Which detail in a public photo could reveal where you live or go to school?",
          options: ["The filter you used", "How many people liked it", "A street sign, a school, or a house number in the background"],
          answer: 2,
          explain: "Small details in the background can be pieced together with other information. Check what's in a photo before you post it.",
        }
      ],
    },
    author: 'Jamiah McQuiller',
    date: '2026-12-20',
    readTime: 2,
    dek: 'Offline Theory Security Briefs, Season 01 \u2014 The Human Element, Episode 005: why the watching that matters most rarely looks like a camera, how location history, app permissions, website trackers and the details in public posts can be pieced together into a profile of your life, and how reviewing permissions, checking privacy settings, sharing less and covering your camera keep you in control of what you share.',
    seoDescription: 'Security Briefs, Episode 005: how apps, trackers and public posts reveal your digital life, and how to review permissions and privacy settings.',
    tags: ['security briefs', 'digital privacy', 'app permissions', 'location tracking', 'trackers', 'privacy settings', 'video', 'awareness', 'training'],
    body: [
      { type: 'quote', text: 'Privacy isn\u2019t hiding. It\u2019s choosing what you share.' },
      { type: 'p', text: 'Episode 005 of Security Briefs, from Season 01 \u2014 The Human Element, is about the watching that is easy to miss. A camera on a wall is obvious. The phone face-up on the table, the apps you open and the sites you visit don\u2019t look like cameras, but they can record where you go, what you do and what you share. Watch the 90-second brief, then take the short knowledge check at the end of this page.' },
      { type: 'h2', text: 'How your digital life gets watched' },
      { type: 'list', items: [
        'Your phone knows where it has been. Apps with location access can record it again and again, until home, work and school become a map of your routine.',
        'Apps ask for permissions. A flashlight that wants your location, contacts, camera and microphone is asking for too much.',
        'Some access continues even when the app is closed.',
        'Your browser is watched too. Trackers follow you from site to site, building a profile of what you read and buy.',
        'What you post fills in the rest. A photo can show a street sign, a school or a house number. Small pieces, put together, describe a life.',
      ] },
      { type: 'h2', text: 'What to do' },
      { type: 'list', items: [
        'Review your app permissions and location access, and turn off what an app doesn\u2019t need.',
        'Check your privacy settings in your browser and on your accounts.',
        'Share less, and think before you post.',
        'Cover your camera when it\u2019s not in use.',
        'Keep your software updated.',
      ] },
      { type: 'p', text: 'The phone screens, maps, permission prompts and profiles shown in the brief are fictional. They illustrate how apps and websites may collect information; they are not real products or brands.' },
      { type: 'h2', text: 'Transcript' },
      { type: 'p', text: 'A camera watches a corridor. A mirror catches what it misses. Some watching is easy to see.' },
      { type: 'p', text: 'Most of it isn\u2019t. It sits face-up on the table, in the apps you open and the sites you visit. None of it looks like a camera.' },
      { type: 'p', text: 'Your phone knows where it has been. Apps with location access can record it, again and again. Home. Work. School. Your routine becomes a map.' },
      { type: 'p', text: 'Apps ask for permissions. A flashlight that wants your location, contacts, camera, and microphone is asking for too much. And some access continues even when the app is closed.' },
      { type: 'p', text: 'Your browser is watched too. Trackers follow you from site to site, building a profile of what you read and buy.' },
      { type: 'p', text: 'What you post fills in the rest. A photo can show a street sign, a school, a house number. Small pieces, put together, describe a life.' },
      { type: 'p', text: 'So review your app permissions and location access. Turn off what an app doesn\u2019t need. Check your privacy settings, and share less. Think before you post. Cover your camera when it\u2019s not in use, and keep your software updated.' },
      { type: 'p', text: 'Privacy isn\u2019t hiding. It\u2019s choosing what you share. Stay offline. Stay informed.' },
      { type: 'quote', text: 'Stay offline. Stay informed.' },
      { type: 'downloads', label: 'Downloads', items: [
        { text: 'Captions (WebVTT)', href: 'media/security-briefs/ep005/ep005-someone-is-watching-v1.en.vtt' },
        { text: 'Thumbnail (1920 \u00d7 1080, JPG)', href: 'media/security-briefs/ep005/ep005-someone-is-watching-thumbnail-v1.jpg' },
      ] },
    ],
  },

  {
    slug: 'quest-diagnostics-quanum-data-breach-december-2026',
    title: 'Quest Diagnostics Confirms October Lab-System Breach Exposed 2.45 Million Patients\u2019 Records',
    seoTitle: 'Quest Diagnostics Quanum LSM Data Breach: 2.45 Million Patients Affected, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'questDiagnosticsBreach',
    caption: 'Photo: \u201cQuest Diagnostics Manteca, California.jpg\u201d by TaurusEmerald, CC BY-SA 4.0, via Wikimedia Commons (cropped, sky removed, converted to black and white). A Quest Diagnostics Patient Service Center in Manteca, California. The breach involved Quest\u2019s Quanum Lab Services Manager system rather than a single clinic / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Notifying affected patients',
      title: 'Quest Diagnostics',
      subtitle: 'Unauthorized access to the Quanum Lab Services Manager (LSM) system, discovered Oct. 21 and confirmed at 2.45 million affected individuals on Dec. 18',
      facts: [
        { label: 'People affected', value: 'Approximately 2.45 million individuals, according to Quest Diagnostics\u2019 Dec. 18 SEC Form 8-K filing' },
        { label: 'Window of access', value: 'October 12 through October 21, 2026. Quest says it identified the unauthorized access on Oct. 21 and restored the system by Oct. 23' },
        { label: 'Scale disclosed', value: 'Friday, Dec. 18, 2026, at 4:00 p.m. Eastern, via Quest\u2019s official breach notice, SEC Form 8-K filing and mailed patient letters' },
        { label: 'Data exposed', value: 'Varies by individual; may include names, contact information, gender, dates of birth, Social Security numbers, lab tests ordered, diagnosis codes, test results, and health insurance plan names or group/member IDs' },
        { label: 'Not exposed', value: 'Financial information such as credit card or bank account details, and driver\u2019s license numbers, according to Quest Diagnostics' },
        { label: 'Evidence of misuse', value: 'None reported. Quest says it has no evidence that patient data remains with unauthorized parties or has been misused, sold or published' },
        { label: 'Who did it', value: 'Not publicly known. Quest says it notified federal law enforcement and engaged a third-party forensics firm, but has not named a threat actor or explained how the intruder got in' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Watch your mailbox for a Quest Diagnostics letter',
        'Enroll in the complimentary Kroll identity monitoring',
        'Freeze your credit at Equifax, Experian and TransUnion',
        'Review health-insurance Explanation of Benefits statements',
        'Get an IRS Identity Protection PIN before tax season',
      ],
      note: 'Based on Quest Diagnostics\u2019 Dec. 18 official notice, SEC Form 8-K filing, and reporting by Reuters, BleepingComputer and TechCrunch, checked Dec. 19. Times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Oct. 12\u201321', title: 'Unauthorized access', text: 'An unauthorized third party gains access to Quest Diagnostics\u2019 Quanum Lab Services Manager (LSM) system and is able to access patient information over a nine-day window.' },
      { date: 'Wed., Oct. 21', title: 'Breach discovered', text: 'Quest identifies the unauthorized activity, initiates incident response, notifies federal law enforcement and brings in a third-party forensics firm.' },
      { date: 'Thu., Oct. 22', title: 'Initial SEC filing', text: 'Quest files an initial Form 8-K disclosing the Quanum intrusion; Reuters reports the breach. At this stage, Quest has not yet determined how many patients are affected.' },
      { date: 'Fri., Oct. 23', title: 'System restored', text: 'Quest terminates the unauthorized access, remediates and securely restores Quanum LSM, and resets user passwords. TechCrunch reports at 11:00 a.m. that Quest confirmed patient records were compromised.' },
      { date: 'Dec. 18, 4:00 p.m.', title: '2.45 million confirmed', text: 'Quest files a follow-up Form 8-K, posts its official breach notice and begins mailing letters to approximately 2.45 million affected individuals, while notifying the HHS Office for Civil Rights and state attorneys general.' },
      { date: 'Dec. 18, evening', title: 'National reporting', text: 'Reuters reports the 2.45 million figure at 4:56 p.m., followed by BleepingComputer at 5:41 p.m. Quest confirms credit card, banking and driver\u2019s license numbers were not involved.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-19',
    readTime: 5,
    dek: 'Quest Diagnostics confirmed Friday that an October intrusion into its Quanum Lab Services Manager platform exposed personal and medical records for roughly 2.45 million people. Social Security numbers, lab test results and health insurance details may be involved, though Quest says payment and banking records were untouched. Here is what is confirmed, what remains unknown and what patients should do.',
    seoDescription: 'Quest Diagnostics confirmed on Dec. 18, 2026 that its October Quanum LSM breach exposed personal, Social Security and medical test data for about 2.45 million patients.',
    tags: [
      'quest diagnostics',
      'data breach',
      'healthcare',
      'hipaa',
      'medical records',
      'social security numbers',
      'quanum',
      'sec 8-k',
      'identity theft',
      'incident',
    ],
    body: [
      {
        type: 'p',
        text: ['Clinical laboratory giant Quest Diagnostics confirmed late Friday afternoon that an October cyberattack on one of its provider portals exposed the personal and medical information of approximately 2.45 million people.'],
      },
      {
        type: 'p',
        text: ['In a ', { href: 'https://www.stocktitan.net/sec-filings/DGX/8-k-quest-diagnostics-inc-reports-material-event-72964dabd288.html', text: 'Form 8-K filing with the U.S. Securities and Exchange Commission' }, ' and an ', { href: 'https://www.questdiagnostics.com/links/quanum-notice', text: 'official breach notice posted at 4:00 p.m. Eastern on Dec. 18' }, ', the company said it began mailing notification letters that day to affected individuals and reporting the incident to federal and state regulators, including the Department of Health and Human Services Office for Civil Rights and state attorneys general.'],
      },
      {
        type: 'p',
        text: ['Quest Diagnostics is one of the largest clinical laboratory operators in the United States, serving roughly one in three American adults each year, according to ', { href: 'https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/', text: 'BleepingComputer' }, '. That nationwide footprint means patients who had routine blood work or diagnostic tests ordered through clinics across the country\u2014including Michigan\u2014may be among those receiving letters in the coming days.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['Quest says it detected unauthorized access to its Quanum Lab Services Manager (LSM) system on Wednesday, Oct. 21, 2026. Quanum LSM is an online platform healthcare providers use to place laboratory test orders and look up results.'],
      },
      {
        type: 'p',
        text: ['A forensic investigation later determined that the intruder had access to patient information inside the system for nine days, between Oct. 12 and Oct. 21. Quest says it contained the intrusion, terminated the unauthorized access, reset user passwords, and remediated and restored Quanum LSM by Friday, Oct. 23.'],
      },
      {
        type: 'p',
        text: ['The company first disclosed the intrusion in an Oct. 22 regulatory filing, when it did not yet know how many people were affected, as ', { href: 'https://techcrunch.com/2026/10/23/lab-testing-giant-quest-diagnostics-confirms-patients-personal-and-health-data-was-compromised-during-breach/', text: 'TechCrunch' }, ' reported on Oct. 23. Friday\u2019s filing and notice represent the first time Quest has put a number on the scope: about 2.45 million individuals, as also reported by ', { href: 'https://finance.yahoo.com/healthcare/articles/quest-diagnostics-says-over-2-215600417.html', text: 'Reuters' }, '.'],
      },
      {
        type: 'p',
        text: ['One detail in Quest\u2019s provider FAQ is worth reading closely: even clinics that do not use Quanum LSM directly\u2014connecting instead through electronic medical record (EMR) interfaces such as Epic or Cerner\u2014could still have affected patients. Quest says direct EMR interfaces were not compromised, but the underlying patient data sat in a repository accessible from Quanum LSM.'],
      },
      { type: 'h2', text: 'What was exposed, and what was not' },
      {
        type: 'p',
        text: ['Quest says the exposed data varied by person and may have included:'],
      },
      {
        type: 'ul',
        items: [
          'Demographic details: names, contact information, gender and dates of birth.',
          'Social Security numbers.',
          'Clinical test information: laboratory tests ordered, diagnosis codes and test results.',
          'Health insurance details: plan names and group or member identification numbers.',
        ],
      },
      {
        type: 'p',
        text: ['Quest specifically states that financial information\u2014such as credit card numbers or banking details\u2014and driver\u2019s license numbers were not involved. Individual notification letters will specify which data elements were exposed for each person.'],
      },
      { type: 'h2', text: 'What Quest has confirmed, and what is still unknown' },
      {
        type: 'p',
        text: ['Quest says it notified federal law enforcement, hired an outside forensics firm and has \u201cno evidence or indication\u201d that the exposed patient information remains in unauthorized hands or has been misused, sold or published online. In its SEC filing, the company also said the incident has not materially disrupted operations or its ability to serve patients, and that it carries cyber insurance for certain potential costs.'],
      },
      {
        type: 'p',
        text: ['Quest also ruled out one rumored cause in its FAQ, stating that its investigation found the breach was not related to recent federal warnings about vulnerabilities in the PHP programming language.'],
      },
      {
        type: 'p',
        text: ['Several important questions remain unanswered:'],
      },
      {
        type: 'ul',
        items: [
          'How the intruder got in. Quest has not disclosed the initial access vector, whether stolen credentials or a software flaw were involved, or why the access went undetected for nine days.',
          'Who is behind the intrusion. Neither Quest nor law enforcement has attributed the attack, and no ransomware or extortion group has publicly claimed responsibility.',
          'Whether the intruder copied data out of the repository. Quest says it has no evidence data remains with unauthorized individuals, but it has not explained what forensic evidence supports that conclusion or whether any ransom demand was made.',
          'State-by-state totals. Quest has not published a state breakdown of the 2.45 million affected individuals, though state attorney general breach portals may publish local counts as filings are processed.',
        ],
      },
      { type: 'h2', text: 'What patients should do now' },
      {
        type: 'p',
        text: ['When Social Security numbers, dates of birth and health insurance IDs are exposed together, the risks are both financial identity theft and medical identity theft\u2014someone using your insurance details to obtain care or bill fraudulent claims. You do not need to wait for a letter to protect yourself:'],
      },
      {
        type: 'ol',
        items: [
          'Watch your mail for a Quest Diagnostics notification letter. Letters began going out Dec. 18 to affected individuals with a valid mailing address on file, and will list the exact data involved for you along with enrollment instructions for complimentary Kroll identity monitoring (which includes credit monitoring, dark web monitoring, fraud consultation and identity theft restoration).',
          'Call Quest\u2019s dedicated helpline if you have questions or moved recently. Quest set up a toll-free call center at (844) 971-8703, open Monday through Friday from 9:00 a.m. to 6:30 p.m. Eastern (8:00 a.m. to 5:30 p.m. Central), excluding major U.S. holidays.',
          'Freeze your credit at all three major bureaus. A credit freeze at Equifax, Experian and TransUnion is free, does not affect your credit score and blocks new loans or credit cards opened in your name. Do not rely on credit monitoring alone, which only alerts you after an account is opened.',
          'Review Explanation of Benefits (EOB) statements and medical bills closely. Look for unfamiliar doctor visits, lab orders, prescriptions or insurance claims\u2014classic signs of medical identity theft\u2014and dispute anything you do not recognize with your insurer right away.',
          'Request an IRS Identity Protection PIN before tax season. A six-digit IP PIN from the IRS stops someone with your Social Security number from filing a fraudulent federal tax return in your name.',
          'Be skeptical of calls, texts or emails claiming to be from Quest, your doctor or your insurer. Scammers routinely follow large healthcare breaches with phishing messages citing real lab names or asking you to \u201cverify\u201d your Social Security number or pay a lab balance. Hang up and call the number on the back of your insurance card or Quest\u2019s official helpline instead.',
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://www.questdiagnostics.com/links/quanum-notice', text: 'Quest Diagnostics: Notice of Quanum LSM Data Breach (Dec. 18, 2026, 4:00 p.m. ET)' }],
          [{ href: 'https://www.stocktitan.net/sec-filings/DGX/8-k-quest-diagnostics-inc-reports-material-event-72964dabd288.html', text: 'SEC Form 8-K: Quest Diagnostics Incorporated, Item 8.01 (Dec. 18, 2026)' }],
          [{ href: 'https://www.bleepingcomputer.com/news/security/quest-diagnostics-breach-exposes-health-data-of-245-million-patients/', text: 'BleepingComputer: Quest Diagnostics breach exposes health data of 2.45 million patients (Dec. 18, 2026)' }],
          [{ href: 'https://finance.yahoo.com/healthcare/articles/quest-diagnostics-says-over-2-215600417.html', text: 'Reuters (via Yahoo Finance): Quest Diagnostics says over 2 million people hit by October data breach (Dec. 18, 2026)' }],
          [{ href: 'https://techcrunch.com/2026/10/23/lab-testing-giant-quest-diagnostics-confirms-patients-personal-and-health-data-was-compromised-during-breach/', text: 'TechCrunch: Lab testing giant Quest Diagnostics confirms patients\u2019 personal and health data was compromised during breach (Oct. 23, 2026)' }],
        ],
      },
    ],
  },

  {
    slug: 'kfc-japan-cloud-analytics-breach-december-2026',
    title: 'KFC Japan Warns Third-Party Cloud Breach May Have Exposed Up to 17.45 Million App Users',
    seoTitle: 'KFC Japan Data Breach: Up to 17.45 Million App Users Potentially Exposed, December 2026',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'kfcJapanBreach',
    caption: 'Photo: \u201cKFC Aboshi Sep 2026.jpg\u201d by Chacmool, CC BY-SA 4.0, via Wikimedia Commons (cropped, sky removed, converted to black and white). A KFC Japan restaurant in Aboshi, Hyogo Prefecture. The breach involved a third-party cloud data analytics service rather than a physical store / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating scope; some prepaid card features suspended',
      title: 'KFC Japan',
      subtitle: 'Unauthorized access and data extraction at a third-party cloud data analytics provider used by Kentucky Fried Chicken Japan, Ltd.',
      facts: [
        { label: 'People potentially affected', value: 'Up to approximately 17.45 million KFC app members under investigation, plus an undetermined number of employees and related personnel. KFC Japan says the actual number of affected people has not yet been confirmed' },
        { label: 'When it happened', value: 'Unauthorized access occurred Dec. 18, 2026 (Japan Standard Time; Dec. 17\u201318 Eastern) and was discovered Dec. 19 (JST)' },
        { label: 'When disclosed', value: 'Official KFC Japan notice dated Dec. 23, 2026 (JST); reported by ITmedia NEWS and BleepingComputer on Thursday, Dec. 24 (9:00 a.m. Eastern)' },
        { label: 'Data potentially exposed', value: 'Membership numbers, full names (katakana and, for some, kanji), phone numbers, dates of birth, email addresses (for some), KFC Card (prepaid card) numbers and PINs, and external service links (Ponta member IDs and V-Point member numbers, for some)' },
        { label: 'Not exposed', value: 'Credit card numbers (not stored by KFC Japan) and login passwords (the KFC app uses email-based authentication and does not store passwords), according to KFC Japan' },
        { label: 'Service status', value: 'KFC app orders, online reservations and in-store pickup continue normally; certain KFC Card prepaid functions have been suspended as a precaution' },
        { label: 'Who did it', value: 'Not publicly known. KFC Japan has not named the third-party cloud analytics vendor or identified a threat actor' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Watch for phishing calls, SMS and emails impersonating KFC Japan, Ponta or V-Point',
        'Never share PINs, passwords or payment details in response to unsolicited messages',
        'Monitor KFC Card prepaid balances and statements for unauthorized charges',
        'Contact KFC Japan Customer Service (0120-197074) if you spot suspicious card activity',
        'Watch for a direct follow-up notice from KFC Japan once its investigation finishes',
      ],
      note: 'Based on KFC Japan\u2019s official Dec. 23 (JST) incident notice and Dec. 24 reporting by BleepingComputer and ITmedia NEWS, checked Dec. 25. KFC Japan\u2019s notice gives incident dates in Japan Standard Time without clock times.',
    },
    timelineLabel: 'Timeline (Eastern time, with JST dates noted)',
    timeline: [
      { date: 'Dec. 17\u201318 (Dec. 18 JST)', title: 'Unauthorized access', text: 'An unauthorized third party breaches a cloud-based data analytics service operated by an external vendor used by KFC Japan and runs unauthorized data extraction operations on customer personal information.' },
      { date: 'Dec. 18\u201319 (Dec. 19 JST)', title: 'Breach discovered', text: 'The external partner detects the unauthorized data extraction targeting KFC Japan customer details, and KFC Japan begins containment with the vendor.' },
      { date: 'Dec. 19\u201323', title: 'Containment and regulator report', text: 'KFC Japan blocks the unauthorized access path, suspends certain KFC Card prepaid functions to curb potential misuse, and reports the incident to Japan\u2019s Personal Information Protection Commission.' },
      { date: 'Dec. 23 JST', title: 'Official notice published', text: 'Kentucky Fried Chicken Japan posts a public apology and incident notice on kfc.co.jp warning that up to approximately 17.45 million KFC app members\u2019 records are under investigation, along with employee data.' },
      { date: 'Thu., Dec. 24, 9:00 a.m.', title: 'International reporting', text: 'BleepingComputer and Japanese tech outlet ITmedia NEWS report the disclosure just ahead of Christmas Eve, traditionally KFC Japan\u2019s busiest day of the year.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-25',
    readTime: 5,
    dek: 'Unauthorized access to an external cloud data analytics provider may have exposed names, phone numbers, dates of birth, email addresses, and prepaid KFC Card numbers and PINs right ahead of KFC Japan\u2019s busiest holiday of the year.',
    seoDescription: 'KFC Japan disclosed a third-party cloud analytics breach affecting up to 17.45 million app users, potentially exposing names, phone numbers, birth dates, and prepaid card PINs.',
    tags: [
      'data breach',
      'kfc japan',
      'third-party vendor',
      'cloud',
      'retail',
      'prepaid cards',
    ],
    body: [
      {
        type: 'p',
        text: ['Kentucky Fried Chicken Japan has warned customers that an intrusion at a third-party cloud data analytics provider may have exposed personal information belonging to up to approximately 17.45 million KFC app users, along with an undetermined number of employees.'],
      },
      {
        type: 'p',
        text: ['In an ', { href: 'https://www.kfc.co.jp/notices/5fVyQ8CSOOJSgO4T7r2qVP', text: 'official apology and incident notice dated Dec. 23 (Japan Standard Time)' }, ', the company said an unauthorized third party gained access to the external analytics service on Dec. 18 (JST) and carried out unauthorized data extraction operations on customer records. The breach was reported internationally by ', { href: 'https://www.bleepingcomputer.com/news/security/kfc-japan-warns-of-data-breach-affecting-up-to-1745-million-customers/', text: 'BleepingComputer at 9:00 a.m. Eastern on Dec. 24' }, ' and covered in Japan by ', { href: 'https://www.itmedia.co.jp/news/article/2612/24/2000004360/', text: 'ITmedia NEWS' }, '.'],
      },
      {
        type: 'p',
        text: ['The timing hit right before KFC Japan\u2019s biggest rush of the year. Eating KFC on Christmas Eve has been a nationwide tradition in Japan since the 1970s, and KFC Japan operates 1,335 restaurants across all 47 prefectures under a master franchise agreement with Yum! Brands, making Japan KFC\u2019s third-largest national market, according to BleepingComputer.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['According to KFC Japan\u2019s notice, the unauthorized access occurred on Dec. 18 (JST)\u2014which spans Dec. 17 at 10:00 a.m. Eastern through Dec. 18 at 9:59 a.m. Eastern\u2014inside a cloud-based data analytics service operated by an outside provider. The unauthorized data extraction was discovered the following day, Dec. 19 (JST).'],
      },
      {
        type: 'p',
        text: ['Once notified, KFC Japan worked with the service provider to block the unauthorized access path and begin scoping what was actually taken. Because prepaid card numbers and PINs were among the fields stored in the affected environment, KFC Japan also suspended certain KFC Card functions to limit the risk of unauthorized spending. The company says it has reported the breach to Japan\u2019s Personal Information Protection Commission (PPC) and consulted with relevant authorities.'],
      },
      {
        type: 'p',
        text: ['KFC Japan emphasized that the 17.45 million figure represents the total pool of KFC app member records currently under investigation, not a confirmed count of leaked accounts. Regular restaurant operations\u2014including app ordering, online reservations and Christmas pre-order pickups\u2014continue to run normally.'],
      },
      { type: 'h2', text: 'What was potentially exposed, and what was not' },
      {
        type: 'p',
        text: ['Based on its preliminary investigation, KFC Japan says the following customer data types may have been leaked:'],
      },
      {
        type: 'ul',
        items: [
          'KFC app membership numbers',
          'Full names (katakana and, for some members, kanji)',
          'Telephone numbers and dates of birth',
          'Email addresses (for some customers)',
          'KFC Card (prepaid card) numbers and personal identification numbers (PINs)',
          'External loyalty linkage information, including Ponta member IDs and V-Point member numbers (for some customers)',
        ],
      },
      {
        type: 'p',
        text: ['KFC Japan also disclosed that personal information belonging to employees and related personnel may have been exposed, though it has not yet specified which employee data fields or how many staff members are involved.'],
      },
      {
        type: 'p',
        text: ['Two high-value categories are ruled out, according to the company: credit card numbers were not exposed because KFC Japan does not store them, and login passwords were not exposed because the KFC app relies on email-based authentication and does not retain account passwords.'],
      },
      { type: 'h2', text: 'What is confirmed, and what is still unknown' },
      {
        type: 'p',
        text: ['KFC Japan\u2019s breach follows a string of major fast-food incidents in the country: BleepingComputer notes that McDonald\u2019s Japan disclosed a member-database breach last month, and Burger King Japan suffered a breach affecting 11.2 million customer records in October. In each case, large loyalty and mobile-ordering ecosystems have turned everyday restaurant apps into rich targets for data theft and follow-on phishing.'],
      },
      {
        type: 'p',
        text: ['Even with KFC Japan\u2019s confirmation that unauthorized extraction occurred, key facts are still missing:'],
      },
      {
        type: 'ul',
        items: [
          'Actual victim count. KFC Japan has not yet confirmed how many of the roughly 17.45 million app member records were actually exfiltrated, or how many employees were affected.',
          'Which vendor was breached. The company has not publicly named the external cloud data analytics provider or indicated whether other companies using the same platform were hit.',
          'Initial access and attribution. Neither KFC Japan nor regulators have said how attackers entered the third-party cloud service or named a threat actor.',
          'Evidence of misuse. KFC Japan has not said whether any stolen personal data or prepaid card PINs have been abused or posted on extortion or leak sites.',
        ],
      },
      { type: 'h2', text: 'What affected customers should do' },
      {
        type: 'p',
        text: ['Anyone who has used the KFC Japan app or holds a prepaid KFC Card should treat their contact details and prepaid card credentials as potentially exposed until KFC Japan completes its investigation and notifies confirmed victims:'],
      },
      {
        type: 'ul',
        items: [
          'Be skeptical of KFC, Ponta or V-Point messages. With names, phone numbers, dates of birth, email addresses and loyalty IDs potentially in the mix, attackers have enough detail to craft convincing phishing SMS, calls or emails. Do not click links or open attachments in unexpected messages; KFC Japan states it will never ask for PINs, passwords or credit card numbers by phone, text or email.',
          'Check KFC Card activity. Review your prepaid KFC Card balance and transaction history for any unfamiliar charges. If you spot unauthorized activity, contact KFC Japan Customer Service at 0120-197074 (9:30 a.m. to 5:30 p.m. JST, closed Sundays and Dec. 30 through Jan. 3).',
          'Watch linked loyalty accounts. Keep an eye on Ponta and V-Point account notifications for unexpected login or point-redemption alerts.',
          'Wait for official updates. KFC Japan says it will contact confirmed affected individuals directly and post updates on kfc.co.jp as its forensic review determines the exact scope.',
        ],
      },
    ],
  },


  {
    slug: 'coinbase-deposit-processing-bug-exploit-december-2026',
    title: 'Coinbase Says Attackers Exploited a Christmas Day Deposit Bug to Steal Corporate Cash',
    seoTitle: 'Coinbase Christmas Day Deposit Bug Exploit: Corporate Cash Stolen, Customer Funds Safe (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'coinbaseDepositBug',
    caption: 'Photo illustration: A brushed-steel deposit lockbox drawer sitting ajar beside a hardware security key / OFFLINE THEORY',
    incident: {
      eyebrow: 'The incident',
      status: 'Bug patched; recovery and investigation ongoing',
      title: 'Coinbase',
      subtitle: 'Exploitation of a deposit processing bug that drained corporate funds on Christmas morning',
      facts: [
        { label: 'Who is affected', value: 'Coinbase corporate cash only. Coinbase says there was no impact to customer funds, customer accounts or corporate operations' },
        { label: 'When it happened', value: 'Early morning Friday, Dec. 25, 2026 (Eastern). On-chain trackers flagged unusual withdrawals starting around 5:02 a.m. Eastern; Coinbase says it detected the bug that morning' },
        { label: 'When disclosed', value: 'Friday, Dec. 25, 2026 — first by Coinbase Support at 7:10 a.m. Eastern and then by Chief Security Officer Jeff Lunglhofer at 8:06 a.m. Eastern' },
        { label: 'Amount taken', value: 'Not confirmed by Coinbase, which described the loss as \u201ca small amount of our corporate cash.\u201d Independent blockchain analysts Lookonchain and MLM Onchain flagged $80 million to $86 million in suspicious withdrawals; Coinbase has not confirmed any link' },
        { label: 'System access', value: 'Coinbase says there was no unauthorized access to its internal systems or customer accounts' },
        { label: 'Service status', value: 'Bug patched; Coinbase says corporate operations and customer services continue normally' },
        { label: 'Who did it', value: 'Not publicly known. Coinbase says it is pursuing the individuals responsible and working to recover the funds' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Watch for phishing emails, texts and fake support calls claiming Coinbase accounts or balances are at risk after the Christmas Day exploit',
        'Do not move funds, reset your account or share 2FA codes, passkeys or seed phrases with anyone claiming to be Coinbase Support',
        'Check your balances and recent activity directly inside the official Coinbase app or at coinbase.com, never through message links',
        'Use a hardware security key or passkey for two-factor authentication instead of SMS codes',
        'Consider self-custody for long-term crypto holdings you do not actively trade on an exchange',
      ],
      note: 'Based on official Dec. 25, 2026 X statements from Coinbase Support and CSO Jeff Lunglhofer, on-chain alerts from Lookonchain, and Dec. 25 reporting by CoinDesk, The Hacker News and The Next Web, checked Dec. 26. All times are Eastern Standard Time.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Fri., Dec. 25, 5:02 a.m.', title: 'Large USDC withdrawal flagged', text: 'Blockchain analytics service Lookonchain flags a large withdrawal of 53.75 million USDC from Coinbase that is quickly swapped for 33,874 ether.' },
      { date: 'Fri., Dec. 25, 5:24 a.m.', title: '40-wallet pattern spotted', text: 'Lookonchain reports that 40 wallets, possibly controlled by the same entity, withdrew more than $86 million from Coinbase (over 80 million USDC and 115.5 cbBTC) and swapped most of it into ether and DAI, calling the activity \u201ca bit suspicious.\u201d' },
      { date: 'Fri., Dec. 25, 7:10 a.m.', title: 'Coinbase Support confirms bug', text: 'Coinbase Support posts on X that a small amount of corporate cash was taken through a platform bug, that there was no access to Coinbase systems or accounts, and that the bug has been patched with no impact to customer funds.' },
      { date: 'Fri., Dec. 25, 8:06 a.m.', title: 'CSO names deposit processing bug', text: 'Chief Security Officer Jeff Lunglhofer confirms on X that Coinbase detected a deposit processing bug earlier that morning, patched it, and is pursuing the individuals responsible while working to recover the funds.' },
      { date: 'Fri., Dec. 25, 8:36 a.m.', title: 'Analysts update withdrawal tally', text: 'Lookonchain posts a follow-up tallying roughly $85.6 million swapped into 42,454 ether and 18.68 million DAI. Coinbase has not confirmed a dollar figure or tied those wallets to the exploit.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-26',
    readTime: 4,
    dek: 'The U.S. crypto exchange says it patched a deposit processing flaw on Christmas morning after attackers drained corporate cash, while blockchain trackers flagged $80 million to $86 million in unconfirmed withdrawals.',
    seoDescription: 'Coinbase confirmed attackers exploited a Christmas Day deposit processing bug to steal corporate cash, saying customer funds were unaffected while analysts flagged $80M\u2013$86M in withdrawals.',
    tags: [
      'cyberattack',
      'coinbase',
      'cryptocurrency',
      'software bug',
      'financial',
    ],
    body: [
      {
        type: 'p',
        text: ['Coinbase confirmed on Christmas Day that attackers exploited a bug in its deposit processing system to steal corporate cash from the exchange. The company said the flaw has been patched, no internal systems or accounts were accessed, and customer funds were not affected.'],
      },
      {
        type: 'p',
        text: ['In a ', { href: 'https://x.com/JLunglhofer/status/2136448524996812950', text: 'Dec. 25 post on X at 8:06 a.m. Eastern' }, ', Coinbase Chief Security Officer Jeff Lunglhofer wrote: \u201cImportant: there\u2019s no impact to customer funds. Earlier this morning we detected a deposit processing bug that was exploited to take a small amount of our corporate cash. We\u2019ve patched the bug. We\u2019re now pursuing the individuals responsible, and working to recover the funds.\u201d'],
      },
      {
        type: 'p',
        text: ['That followed an earlier ', { href: 'https://x.com/CoinbaseSupport/status/2136434487609184487', text: '7:10 a.m. Eastern statement from Coinbase Support' }, ' stressing that \u201cthere was no access to Coinbase systems or accounts\u201d and that the incident does not affect Coinbase\u2019s corporate operations or customer balances.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['A deposit processing service decides when an incoming transfer earns a usable credit on an exchange. As ', { href: 'https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html', text: 'The Hacker News' }, ' noted in its Dec. 25 report, a logic flaw in that layer can let an attacker pull money out of a platform\u2019s own reserves without ever breaking into servers or hijacking user accounts.'],
      },
      {
        type: 'p',
        text: ['Hours before Coinbase spoke publicly, independent blockchain trackers spotted a burst of unusual outflows from the exchange. At 5:02 a.m. Eastern, ', { href: 'https://x.com/lookonchain/status/2136402157163397363', text: 'Lookonchain flagged 53.75 million USDC' }, ' leaving Coinbase and immediately converting into ether. Twenty-two minutes later, ', { href: 'https://x.com/lookonchain/status/2136407750443966845', text: 'Lookonchain reported' }, ' that 40 wallets\u2014possibly tied to a single actor\u2014had withdrawn more than $86 million in USDC and cbBTC (Coinbase\u2019s wrapped Bitcoin token) and swapped most of it into ether and DAI.'],
      },
      {
        type: 'p',
        text: ['Another on-chain analyst, MLM Onchain, separately tracked roughly $80 million withdrawn over a few hours, mostly in USDC with some cbBTC, and swapped into about 38,000 ether and 18.7 million DAI, according to ', { href: 'https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million', text: 'CoinDesk' }, ' and ', { href: 'https://thenextweb.com/news/coinbase-corporate-cash-theft-deposit-bug', text: 'The Next Web' }, '. In a ', { href: 'https://x.com/lookonchain/status/2136456151743267327', text: 'follow-up post at 8:36 a.m. Eastern' }, ', Lookonchain put the total at approximately $85.6 million across 42,454 ether and 18.68 million DAI.'],
      },
      { type: 'h2', text: 'What is confirmed, and what is still unknown' },
      {
        type: 'p',
        text: ['Coinbase has confirmed that a deposit processing bug existed, that it was exploited on Christmas morning to take corporate cash, that the bug is now patched, and that customer funds and accounts were untouched. Corporate cash is held separately from customer custodial assets on Coinbase\u2019s balance sheet; according to Coinbase\u2019s most recent quarterly filing cited by The Hacker News and The Next Web, the company held $8.6 billion in cash and cash equivalents as of Sept. 30, 2026, separate from $4.46 billion in customer custodial funds.'],
      },
      {
        type: 'p',
        text: ['Several key details remain unconfirmed:'],
      },
      {
        type: 'ul',
        items: [
          'The exact dollar loss: Coinbase has not published a figure and has not confirmed whether the $80 million to $86 million in withdrawals flagged by blockchain trackers is the exploit.',
          'How the bug worked: The exchange has not released a technical postmortem explaining what failed in deposit processing or how long the flaw was present before Dec. 25.',
          'Who is responsible: No threat actor has claimed responsibility, and Coinbase has not said whether law enforcement has been brought in or whether any stolen funds have been frozen or recovered.',
        ],
      },
      { type: 'h2', text: 'What Coinbase users should do' },
      {
        type: 'p',
        text: ['Even when an exchange says customer money is untouched, major crypto security headlines routinely trigger waves of follow-on phishing. Scammers often text, email or call users pretending to be support agents who need to \u201csecure\u201d or \u201cmigrate\u201d an account after an incident.'],
      },
      {
        type: 'ul',
        items: [
          'Treat any urgent call, text or email about the Christmas Day exploit as a phishing attempt. Coinbase says customer funds and accounts were not affected, and no account migration or verification step is required.',
          'Never share a two-factor code, passkey prompt, password or recovery phrase with anyone claiming to represent Coinbase.',
          'If you want to verify your balance or recent transfers, open the official Coinbase app or type coinbase.com directly into your browser rather than clicking links.',
          'Make sure your account uses phishing-resistant two-factor authentication, such as a hardware security key or passkey, rather than SMS text codes.',
          'If you hold crypto you do not plan to trade frequently, review whether long-term holdings belong in self-custody rather than sitting on an exchange.',
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://x.com/CoinbaseSupport/status/2136434487609184487', text: 'Coinbase Support on X \u2014 Official statement on platform bug and customer funds (Dec. 25, 2026, 7:10 a.m. Eastern)' }],
          [{ href: 'https://x.com/JLunglhofer/status/2136448524996812950', text: 'Jeff Lunglhofer (Coinbase CSO) on X \u2014 Confirmation of deposit processing bug and patch (Dec. 25, 2026, 8:06 a.m. Eastern)' }],
          [{ href: 'https://x.com/lookonchain/status/2136407750443966845', text: 'Lookonchain on X \u2014 Initial 40-wallet withdrawal alert (Dec. 25, 2026, 5:24 a.m. Eastern)' }],
          [{ href: 'https://x.com/lookonchain/status/2136456151743267327', text: 'Lookonchain on X \u2014 Updated ~$85.6M swap tally (Dec. 25, 2026, 8:36 a.m. Eastern)' }],
          [{ href: 'https://www.coindesk.com/business/2026/12/25/coinbase-exploited-for-usd80-million', text: 'CoinDesk \u2014 Coinbase exploited for more than $80 million through deposit-processing bug (Dec. 25, 2026)' }],
          [{ href: 'https://thehackernews.com/2026/12/hackers-exploit-coinbase-deposit.html', text: 'The Hacker News \u2014 Hackers Exploit Coinbase Deposit Processing Bug to Steal Corporate Funds (Dec. 25, 2026)' }],
          [{ href: 'https://thenextweb.com/news/coinbase-corporate-cash-theft-deposit-bug', text: 'The Next Web \u2014 Coinbase confirms theft of corporate cash, but not analysts\u2019 $80M figure (Dec. 25, 2026)' }],
        ],
      },
    ],
  },

  {
    slug: 'blackboard-lms-security-incident-december-2026',
    title: 'Blackboard Takes Its Learning Platform Offline Worldwide Over a Security Incident',
    seoTitle: 'Blackboard LMS Offline Worldwide Over Security Incident (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'blackboardLmsIncident',
    caption: 'Blackboard Inc.\u2019s headquarters at 650 Massachusetts Ave NW, Washington, D.C., photographed in 2008. Photo: APK is gonna miss Jeffpw / Wikimedia Commons, CC BY-SA 3.0. Cropped, with the sky removed and converted to black and white.',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'Blackboard LMS',
      subtitle: 'Learning platform taken offline worldwide during a security incident investigation',
      facts: [
        { label: 'Who is affected', value: 'Institutions using Blackboard LMS worldwide. Blackboard says it is identifying impacted customers, \u201cwhich we believe to be an isolated subset of our LMS customers.\u201d It has given no number and named no institution' },
        { label: 'When it began', value: 'Saturday, Dec. 26, 2026, at 4:47 a.m. Eastern, when Blackboard posted that it was taking Blackboard LMS offline as a precaution' },
        { label: 'Service status', value: 'Still offline as of Sunday morning, Dec. 27. At 4:24 p.m. Eastern on Dec. 26, Blackboard said bringing the LMS back would take \u201ca minimum of an additional 24 hours,\u201d putting the earliest return at 4:24 p.m. Eastern on Sunday, Dec. 27. That is a minimum, not a restore time' },
        { label: 'Data exposure', value: 'Not confirmed. Blackboard has not said whether any customer\u2019s information was affected. It says it will contact affected customers directly' },
        { label: 'Cause', value: 'Not disclosed. Blackboard describes \u201ca security incident\u201d and \u201cthe security issue that led us to take Blackboard LMS offline\u201d' },
        { label: 'Who did it', value: 'Not publicly known. No attacker has been named by Blackboard' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Get updates from your school\u2019s official IT status page, email or learning portal, and from status.blackboard.com',
        'Treat unexpected messages about Blackboard, password resets or account checks as suspicious, and do not sign in through links in them',
        'Sign in only through your school\u2019s usual Blackboard or portal address, typed yourself or opened from a saved bookmark',
        'If a deadline or exam depends on material you cannot open, contact your instructor or school now rather than waiting for the platform to return',
        'School IT: watch for direct notice from Blackboard, keep your own status page current, and warn users about phishing tied to the outage',
      ],
      note: 'Based on Blackboard\u2019s status page incident \u201cBlackboard LMS Service Interruption - Global,\u201d checked Sunday, Dec. 27, 2026, at about 7:52 a.m. Eastern, plus notices from Drake University and Grand Valley State University and reporting by CASRAI, The Next Web and HOL. All times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Sat., Dec. 26, 4:47 a.m.', title: 'Blackboard takes its LMS offline', text: 'Blackboard posts that it is investigating a security incident affecting Blackboard LMS and is taking the platform offline as a precaution, saying it will bring systems back only when it is confident it can do so safely.' },
      { date: 'Sat., Dec. 26, 11:59 a.m.', title: 'Progress reported', text: 'Blackboard says its investigation remains ongoing and that it has made progress investigating and remediating the security issue, with another update promised by 2 p.m. Eastern.' },
      { date: 'Sat., Dec. 26, 1:54 p.m.', title: 'Second progress update', text: 'Blackboard repeats that it has made progress investigating and remediating the security issue and promises another update by 3 p.m. Eastern.' },
      { date: 'Sat., Dec. 26, 4:24 p.m.', title: 'An \u201cisolated subset\u201d of customers', text: 'Blackboard says it is identifying impacted customers, which it believes to be an isolated subset of its LMS customers, and that the LMS remains unavailable out of an abundance of caution. It says restoring service will take a minimum of an additional 24 hours.' },
      { date: 'Sat., Dec. 26, 4:48 p.m.', title: 'Status page corrected', text: 'Blackboard adds the affected regional SaaS components to the incident and says they have been affected since 4:47 a.m. Eastern, calling it a correction to the status page, not a new or expanded outage.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-27',
    readTime: 5,
    dek: 'Blackboard took its learning platform offline at 4:47 a.m. Eastern on Dec. 26 while it investigates a security incident. It later said the incident hit an \u201cisolated subset\u201d of customers, but the platform stayed down for everyone.',
    seoDescription: 'Blackboard took its LMS offline worldwide at 4:47 a.m. ET on Dec. 26, 2026, over a security incident, then said an \u201cisolated subset\u201d of customers was hit. What is confirmed and what to do.',
    tags: [
      'blackboard',
      'security incident',
      'outage',
      'education',
      'higher education',
    ],
    body: [
      {
        type: 'p',
        text: ['Blackboard took its learning management platform offline worldwide at 4:47 a.m. Eastern on Saturday, Dec. 26, 2026, as a precaution while it investigates a security incident. Late Saturday it said the incident hit what it believes is an \u201cisolated subset\u201d of its LMS customers, but it kept the platform down for all institutions.'],
      },
      {
        type: 'p',
        text: ['As of Sunday morning, Dec. 27, the incident was still listed as under investigation on ', { href: 'https://status.blackboard.com/incidents/c35ypdd8l8zq', text: 'Blackboard\u2019s status page' }, ', and the platform had not been reported restored. Blackboard says more than 980 institutions in more than 70 countries use its LMS, the software that holds course pages, assignments and grades.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['In its first notice, posted at 4:47 a.m. Eastern, Blackboard wrote: \u201cWe are investigating a security incident affecting Blackboard LMS. As a precaution, we are taking Blackboard LMS offline while we investigate and work to restore service safely.\u201d It said its teams were working around the clock \u201cto bring systems back only when we are confident to do so.\u201d'],
      },
      {
        type: 'p',
        text: ['Two updates followed on Saturday, at 11:59 a.m. and 1:54 p.m. Eastern. Both said the investigation remained ongoing and that Blackboard had \u201cmade progress investigating and remediating the security issue that led us to take Blackboard LMS offline.\u201d'],
      },
      {
        type: 'p',
        text: ['At 4:24 p.m. Eastern, Blackboard went further. \u201cOur investigation remains ongoing, and we are in the process of identifying impacted customers, which we believe to be an isolated subset of our LMS customers,\u201d it wrote. \u201cOut of an abundance of caution, the LMS remains unavailable.\u201d It added that it is \u201cactively working to bring the LMS back online in a safe and secure manner as quickly as possible,\u201d and that it expects this \u201cto take a minimum of an additional 24 hours from now.\u201d'],
      },
      {
        type: 'p',
        text: ['Counted from that update, the minimum runs out at 4:24 p.m. Eastern on Sunday, Dec. 27. It is a floor, not a promised return time. Unlike earlier updates, this one gave no set hour for the next post, saying only that Blackboard would update again \u201cwhen we have substantive information about next steps and what to expect.\u201d'],
      },
      {
        type: 'p',
        text: ['At 4:48 p.m. Eastern, Blackboard updated the incident to list the affected regional components: its SaaS platforms in the US, US Gov Cloud, Europe, Saudi Arabia, Asia Pacific and Africa, mobile services in the Americas, Europe and Asia Pacific, and its global SaaS platform. It said those regions had been affected since 4:47 a.m. and that the change was \u201ca correction to our status page, not a new or expanded outage.\u201d That was the last update posted as of Sunday morning.'],
      },
      { type: 'h2', text: 'Who is affected' },
      {
        type: 'p',
        text: ['The shutdown affects every institution on the platform, not only the customers Blackboard believes were hit by the incident itself. Blackboard has not said how many customers are in that subset or named any of them.'],
      },
      {
        type: 'p',
        text: ['Universities posted their own notices. ', { href: 'https://news.drake.edu/2026/12/26/blackboard-lms-outage-12-26-26/', text: 'Drake University' }, ' in Iowa said its IT staff had learned Blackboard was investigating a security incident and had taken the system offline as a precaution, and that IT staff would respond to questions when the university reopens after winter break on Jan. 4, 2027.'],
      },
      {
        type: 'p',
        text: ['In Michigan, ', { href: 'https://www.gvsu.edu/it/status/', text: 'Grand Valley State University\u2019s IT status page' }, ' listed Blackboard Learn as \u201ccurrently experiencing an issue,\u201d starting Dec. 26, 2026, at 12:36 p.m. A separate GVSU maintenance entry for Dec. 26 said \u201cBlackboard is currently unavailable\u201d and pointed users to status.blackboard.com. Central Michigan University describes Blackboard as its official learning management system, and Kettering University\u2019s library lists Blackboard resources for students. We found no public notice from either school saying whether it is among the customers Blackboard believes were impacted by the incident, and GVSU\u2019s status page does not say that either.'],
      },
      {
        type: 'p',
        text: ['Outside the United States, ', { href: 'https://thenextweb.com/news/blackboard-outage-security-incident-universities-exams', text: 'The Next Web' }, ' reported that Belgian students lost access shortly before exams, with KU Leuven, the University of Antwerp, Hasselt University and the University of Li\u00e8ge among those affected, according to broadcaster VRT NWS. ', { href: 'https://casrai.org/news/blackboard-impacted-customers-subset-offline-27-december-2026', text: 'CASRAI' }, ' reported that KU Leuven said it did not yet know whether it was among the affected institutions.'],
      },
      { type: 'h2', text: 'What Blackboard has confirmed, and what it has not' },
      {
        type: 'p',
        text: ['Blackboard has confirmed that it is investigating a security incident affecting Blackboard LMS, that it took the platform offline as a precaution, and that it believes the impacted customers are an isolated subset of its LMS customers. It has said that if it determines a customer\u2019s information was affected, or learns new information about the scope, it will contact those customers directly.'],
      },
      { type: 'p', text: 'Several key details remain unconfirmed:' },
      {
        type: 'ul',
        items: [
          'Whether any data was accessed or stolen. Blackboard has not said that customer information was affected, and it has not described the incident as a data breach.',
          'What caused the incident, and whether an outside attacker was involved. Blackboard has not named a cause or an attacker.',
          'Which institutions are in the \u201cisolated subset,\u201d and how many there are.',
          'When the platform will return. The 24-hour minimum is not a restore time.',
        ],
      },
      { type: 'h2', text: 'What students, instructors and school IT should do' },
      {
        type: 'ul',
        items: [
          'Follow your own school\u2019s official channels for updates on access, deadlines and exams. Blackboard says it will contact affected customers directly, so your institution is the one that would pass along anything specific to you.',
          ['Be wary of messages about the outage. KU Leuven warned students that neither the university nor Blackboard would send a link asking them to change a password, ', { href: 'https://thenextweb.com/news/blackboard-outage-security-incident-universities-exams', text: 'The Next Web reported' }, '. Do not sign in, reset a password or confirm personal details through a link in an unexpected email or text. For a fuller checklist, see ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' }, '.'],
          'Open Blackboard through the address your school normally uses, typed yourself or from a bookmark.',
          'If coursework or an exam depends on files you cannot reach, tell your instructor or program office now. Schools decide their own deadlines.',
          'School IT teams should watch for direct communication from Blackboard, keep campus status pages current, and remind students and staff that outages draw phishing.',
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://status.blackboard.com/incidents/c35ypdd8l8zq', text: 'Blackboard status page \u2014 Blackboard LMS Service Interruption - Global (updates posted Dec. 26, 2026, 4:47 a.m. to 4:48 p.m. Eastern)' }],
          [{ href: 'https://www.blackboard.com/about-us', text: 'Blackboard \u2014 About us, including 980+ institutions and 70+ countries' }],
          [{ href: 'https://news.drake.edu/2026/12/26/blackboard-lms-outage-12-26-26/', text: 'Drake University Newsroom \u2014 Blackboard LMS Outage, 12/26/26' }],
          [{ href: 'https://www.gvsu.edu/it/status/', text: 'Grand Valley State University \u2014 IT Service Status' }],
          [{ href: 'https://www.gvsu.edu/it/status/detail.htm?id=3384&t=hm', text: 'Grand Valley State University \u2014 Blackboard Learn maintenance detail, Dec. 26, 2026' }],
          [{ href: 'https://www.cmich.edu/academics/new-faculty-orientation/pre-orientation/blackboard', text: 'Central Michigan University \u2014 Blackboard Overview for New Faculty' }],
          [{ href: 'https://libguides.kettering.edu/resources', text: 'Kettering University Library \u2014 Virtual Learning Resources' }],
          [{ href: 'https://casrai.org/news/blackboard-impacted-customers-subset-offline-27-december-2026', text: 'CASRAI \u2014 Blackboard says security incident hit some of its clients, keeps universities offline until at least Sunday (Dec. 26, 2026)' }],
          [{ href: 'https://casrai.org/news/blackboard-lms-offline-worldwide-security-incident-2026', text: 'CASRAI \u2014 Blackboard Offline Worldwide in Security Incident (Dec. 26, 2026)' }],
          [{ href: 'https://thenextweb.com/news/blackboard-outage-security-incident-universities-exams', text: 'The Next Web \u2014 Blackboard goes offline worldwide over a security incident' }],
          [{ href: 'https://hol.org/blog/blackboard-lms-offline-security-incident', text: 'HOL \u2014 Blackboard took its LMS offline worldwide over a security incident (Dec. 26, 2026)' }],
          [{ href: 'https://commons.wikimedia.org/wiki/File:Blackboard_Inc..JPG', text: 'Wikimedia Commons \u2014 Blackboard Inc. headquarters photo by APK is gonna miss Jeffpw, CC BY-SA 3.0' }],
        ],
      },
    ],
  },

  {
    slug: 'hellofresh-data-breach-december-2026',
    title: 'HelloFresh Group Says Attackers Used \u201cAI Powered Methods\u201d to Access Customer Information Across Its Brands',
    seoTitle: 'HelloFresh Data Breach: Customer Names, Addresses and Orders May Be Exposed (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'hellofreshBreach',
    caption: 'HelloFresh shipping boxes, photographed in May 2026. Photo: Grummelbacke / Wikimedia Commons, CC0. One box cut out and converted to black and white.',
    incident: {
      eyebrow: 'The incident',
      status: 'Investigating',
      title: 'HelloFresh Group',
      subtitle: 'Unauthorized access to some customer information across the group\u2019s brands, which HelloFresh says was done with \u201cAI powered methods\u201d',
      facts: [
        { label: 'Who is affected', value: 'Customers across the group\u2019s brands. The Dec. 24 statement says \u201cacross our brands\u201d and names none of them. A HelloFresh spokesperson later told emailexpert the breach was global and affected customers of all its brands. HelloFresh has given no number of affected customers' },
        { label: 'When discovered', value: 'Monday, Dec. 21, 2026, according to the email sent to customers. HelloFresh published its statement on Thursday, Dec. 24. No clock times have been given' },
        { label: 'Data possibly exposed', value: 'First and last names, order information, email addresses, phone numbers, and mailing and billing addresses, according to the email sent to customers' },
        { label: 'Not exposed', value: 'Full payment information and customers\u2019 passwords, HelloFresh says. It has not said whether partial payment details, such as the last digits of a card, were involved' },
        { label: 'Accounts and service', value: 'The email to Australian customers says there is no indication customer accounts were accessed. HelloFresh says business operations and its ability to serve customers remain unaffected' },
        { label: 'How it happened', value: 'Not explained. HelloFresh says the actors used \u201cAI powered methods\u201d but has not said what that means, which system was reached, or how long access lasted' },
        { label: 'Who did it', value: 'Not publicly known. No attacker has been named, and HelloFresh has not said whether the data has appeared online' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Check your inbox and spam folder for a notice from HelloFresh or the brand you order from, and keep it if you find one',
        'Treat unexpected emails, texts or calls about a delivery, refund, failed payment or your account as suspicious, even if they quote your real name, address or order',
        'Do not click links in those messages. Open the app or type the brand\u2019s website address yourself to check an order or payment',
        'Do not give passwords, payment information or other sensitive details to anyone who contacts you unexpectedly',
        'If someone calls, hang up and contact customer care through the app or the official site',
        'Watch card and bank statements for charges you do not recognize',
      ],
      note: 'Based on the HelloFresh Group statement dated Dec. 24, 2026, the customer emails reported by Global News, Gold Coast Magazine and Radio-Canada, and reporting by RNZ, emailexpert, Notebookcheck and others, checked Monday, Dec. 28, 2026. HelloFresh has given dates without clock times.',
    },
    timelineLabel: 'Timeline (dates as reported; no clock times given)',
    timeline: [
      { date: 'Mon., Dec. 21', title: 'HelloFresh discovers the access', text: 'The email sent to customers says HelloFresh discovered on Dec. 21 that unauthorized actors had used AI tools to gain access to information about its customers. The company says it immediately took steps to secure its systems and launched an investigation with cybersecurity experts.' },
      { date: 'Thu., Dec. 24', title: 'HelloFresh Group publishes a statement', text: 'In a statement from Berlin, the group says unauthorized actors used \u201cAI powered methods\u201d to gain access to some information about customers across its brands, and that full payment information and passwords were not exposed. French customers were also informed on Dec. 24, according to DPO Partage.' },
      { date: 'Sat., Dec. 26', title: 'Australian customers emailed', text: 'HelloFresh emailed Australian customers, Gold Coast Magazine reported. The email says there is no indication customer accounts were accessed and asks customers not to click suspicious links or provide passwords or payment information in response to unsolicited requests.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-28',
    readTime: 5,
    dek: 'HelloFresh Group says attackers used \u201cAI powered methods\u201d to reach some customer information across its brands. Names, contact details, addresses and order information may be exposed, but the company has not said how many customers were hit or how the attackers got in.',
    seoDescription: 'HelloFresh Group disclosed on Dec. 24, 2026, that attackers used \u201cAI powered methods\u201d to access some customer information across its brands. What is confirmed, what is unknown, and how to spot fake delivery or refund messages.',
    tags: [
      'hellofresh',
      'data breach',
      'customer data',
      'phishing',
      'meal kits',
    ],
    body: [
      {
        type: 'p',
        text: ['HelloFresh Group, the Berlin-based meal-kit company, says unauthorized actors used \u201cAI powered methods\u201d to gain access to some information about its customers across its brands. The group disclosed the incident in a ', { href: 'https://assets.ctfassets.net/irplh84t0tdt/5IqvmwH3znoiuCm2Vc7ynj/5ff6ce674dfc5f5de3d575637c4a8c01/Security_Incident_-_Group_Page__3_.pdf', text: 'statement dated Thursday, Dec. 24, 2026' }, ', three days after it says it discovered the access.'],
      },
      {
        type: 'p',
        text: ['The public statement does not list the kinds of information involved. The email HelloFresh sent to customers does: first and last names, order information, email addresses, phone numbers, and mailing and billing addresses may have been exposed, ', { href: 'https://globalnews.ca/news/12205710/hellofresh-ai-security-incident-customer-info/', text: 'Global News reported' }, ' after seeing the notice. HelloFresh says full payment information and customers\u2019 passwords were not exposed.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['The statement opens: \u201cThe HelloFresh Group has identified that unauthorized actors used AI powered methods to gain access to some information about our customers across our brands. We can confirm that full payment information or customers\u2019 passwords were not exposed.\u201d'],
      },
      {
        type: 'p',
        text: ['It continues: \u201cUpon discovery, we immediately took steps to secure our systems and launched an investigation with the support of cybersecurity experts. This investigation is ongoing. Our business operations and ability to serve our customers and consumers remain unaffected.\u201d HelloFresh says it is \u201cnotifying affected customers directly and providing them with information about what this means and any steps they should take,\u201d and that it has \u201ctaken additional measures to strengthen our systems and reduce the risk of similar incidents in the future.\u201d'],
      },
      {
        type: 'p',
        text: ['The statement itself gives no discovery date. The customer email does. \u201cOn 21st December, we discovered that unauthorised actors used AI tools to gain access to information about our customers,\u201d the email to Australian customers says, as quoted by ', { href: 'https://gcmag.com.au/hellofresh-joins-growing-list-of-brands-hit-by-hackers/', text: 'Gold Coast Magazine' }, '. Global News likewise reported that the company became aware of the incident on Dec. 21. Dec. 21 is the day HelloFresh says it found the access, not necessarily the day the access began. No source has given a clock time for the discovery or the disclosure.'],
      },
      { type: 'h2', text: 'What information may be exposed' },
      {
        type: 'p',
        text: ['According to the customer email reported by Global News, the exposed information may include:'],
      },
      {
        type: 'ul',
        items: [
          'First and last names',
          'Order information',
          'Email addresses',
          'Phone numbers',
          'Mailing addresses and billing addresses',
        ],
      },
      {
        type: 'p',
        text: ['The Australian email lists the same kinds of information and adds that there is \u201cno indication customer accounts were accessed,\u201d Gold Coast Magazine reported. It also says customers can keep using their accounts as usual.'],
      },
      {
        type: 'p',
        text: ['The payment line is worth reading closely. HelloFresh says \u201cfull\u201d payment information was not exposed. It has not said whether partial payment details, such as the last digits of a card number, were involved, as ', { href: 'https://www.notebookcheck.net/HelloFresh-data-breach-What-was-exposed-and-what-to-do-now.1489216.0.html', text: 'Notebookcheck' }, ' noted. That does not mean partial details were exposed. It means the company has not addressed the question.'],
      },
      { type: 'h2', text: 'Who is affected' },
      {
        type: 'p',
        text: ['The statement says the access reached customer information \u201cacross our brands\u201d but does not name any brand or country. ', { href: 'https://globalnews.ca/news/12205710/hellofresh-ai-security-incident-customer-info/', text: 'Global News' }, ' reported that the company said the access was to customer information \u201cacross all brands.\u201d In an update on Dec. 26, ', { href: 'https://emailexpert.com/hellofresh-ikea-2nd-street-flexispot-data-breaches/', text: 'emailexpert' }, ' reported that a HelloFresh spokesperson said the breach was global and affected customers of all its brands, with no total and no breakdown by country.'],
      },
      {
        type: 'p',
        text: ['Besides HelloFresh, the group\u2019s brands include Factor, Green Chef, EveryPlate, Chefs Plate, Youfoodz, The Pets Table and Good Chop, according to brand lists cited by the ', { href: 'https://www.thestar.com/news/canada/hellofresh-says-hackers-used-ai-to-access-customer-information-across-its-brands/article_14ddde19-ca8b-41f7-8b75-93f33f6ca12d.html', text: 'Toronto Star' }, ' and ', { href: 'https://claimmoney.com/data-breach/hellofresh-2026/', text: 'Claim' }, '. HelloFresh has not said which of those brands\u2019 customers received notices.'],
      },
      {
        type: 'p',
        text: ['Notices have been reported in several countries. French customers were informed on Dec. 24, according to ', { href: 'https://www.dpo-partage.fr/cyberattaque-hellofresh-ia-donnees-clients-france-rgpd/', text: 'DPO Partage' }, '. Australian customers were emailed on Saturday, Dec. 26, Gold Coast Magazine reported. Global News and ', { href: 'https://ici.radio-canada.ca/article/info/2309603/hellofresh-pirates-informatiques-acces-donnees-clients', text: 'Radio-Canada' }, ', which reported that HelloFresh discovered the breach on Monday, covered the customer email in Canada. ', { href: 'https://www.rnz.co.nz/news/business/3372676/investigation-is-ongoing-hellofresh-confirms-cyberattack', text: 'RNZ' }, ' in New Zealand reported the group\u2019s statement on Dec. 27. We found no public notice or state filing that specifically addresses U.S. customers, and HelloFresh has not published a list of affected countries.'],
      },
      { type: 'h2', text: 'What HelloFresh has confirmed, and what it has not' },
      {
        type: 'p',
        text: ['HelloFresh has confirmed that unauthorized actors accessed some customer information, that it discovered this on Dec. 21, that full payment information and passwords were not exposed, that its operations are unaffected, and that it is notifying affected customers directly. Its investigation with outside experts is ongoing.'],
      },
      { type: 'p', text: 'Several key details remain unknown:' },
      {
        type: 'ul',
        items: [
          'How many customers are affected. HelloFresh has given no number.',
          'What \u201cAI powered methods\u201d means. HelloFresh has not described the tools, how the actors got in, or which system was reached.',
          'When the access began and how long it lasted.',
          'Which brands and countries are involved, beyond the company\u2019s statement that the access was across its brands and the spokesperson\u2019s reported comment that it was global.',
          'Whether partial payment details were involved.',
          'Who was behind the access, and whether any of the information has been published or sold.',
        ],
      },
      {
        type: 'p',
        text: ['Claims that more than 12 million HelloFresh customer records had been leaked appeared online from about Dec. 15, before HelloFresh says it discovered the incident. ', { href: 'https://www.miragenews.com/hellofresh-confirms-hack-days-after-leak-claims-1800321/', text: 'Mirage News' }, ' reported that the leaked data has not been independently verified and that it remains unclear whether it is linked to the breach HelloFresh confirmed. HelloFresh has not addressed those claims publicly, and the figure should not be read as a count of affected customers.'],
      },
      { type: 'h2', text: 'What customers should do' },
      {
        type: 'p',
        text: ['The main risk from this kind of data is a convincing scam. A message about a delayed box, a failed payment or a refund can quote your real name, address and order, and still be fake. The Australian email asks customers to stay alert to unexpected emails, text messages or phone calls about their account, orders or personal information: \u201cDon\u2019t click on suspicious links or provide passwords, payment information or other sensitive information in response to an unsolicited request.\u201d'],
      },
      {
        type: 'ul',
        items: [
          'Look for a notice from HelloFresh or the brand you order from, including in your spam folder and any older email address you used to order. HelloFresh says it is contacting affected customers directly. Not finding one is a good sign, but the investigation is not finished.',
          'Do not treat order details as proof. A text about a missed delivery or an email about a refund can include real information from this incident.',
          'Do not click links in unexpected messages. To check a delivery, payment or account question, open the app or type the brand\u2019s website address yourself.',
          'Watch for smishing, the text-message version of phishing, and for calls. If someone calls about your account, hang up and contact customer care through the app or the official site.',
          'Be wary of messages offering compensation for the breach. HelloFresh\u2019s statement does not mention any payment or claim program.',
          'Check your card and bank statements for charges you do not recognize. HelloFresh says full payment information was not exposed, so nothing it has announced calls for replacing a card.',
          'Passwords were not exposed, HelloFresh says. If you reuse your HelloFresh password on other sites, changing it there is still a sensible precaution.',
          ['For a fuller checklist, see ', { href: '/article/how-to-spot-a-phish-before-you-click/', text: 'how to spot a phish before you click' }, '.'],
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://assets.ctfassets.net/irplh84t0tdt/5IqvmwH3znoiuCm2Vc7ynj/5ff6ce674dfc5f5de3d575637c4a8c01/Security_Incident_-_Group_Page__3_.pdf', text: 'HelloFresh Group \u2014 Update on a recent security incident (Berlin, Dec. 24, 2026)' }],
          [{ href: 'https://www.hellofreshgroup.com/en/newsroom/', text: 'HelloFresh SE Newsroom \u2014 Update on a recent security incident (Dec. 24)' }],
          [{ href: 'https://globalnews.ca/news/12205710/hellofresh-ai-security-incident-customer-info/', text: 'Global News \u2014 HelloFresh says some customer information accessed in AI cyberattack (Dec. 24, 2026)' }],
          [{ href: 'https://gcmag.com.au/hellofresh-joins-growing-list-of-brands-hit-by-hackers/', text: 'Gold Coast Magazine \u2014 HelloFresh Joins Growing List of Brands Hit by Hackers (Dec. 26, 2026)' }],
          [{ href: 'https://ici.radio-canada.ca/article/info/2309603/hellofresh-pirates-informatiques-acces-donnees-clients', text: 'Radio-Canada / La Presse canadienne \u2014 Des pirates informatiques ont acc\u00e9d\u00e9 aux donn\u00e9es des clients de HelloFresh (Dec. 25, 2026)' }],
          [{ href: 'https://www.dpo-partage.fr/cyberattaque-hellofresh-ia-donnees-clients-france-rgpd/', text: 'DPO Partage \u2014 Cyberattaque HelloFresh : donn\u00e9es de clients fran\u00e7ais expos\u00e9es par IA (Dec. 24, 2026)' }],
          [{ href: 'https://emailexpert.com/hellofresh-ikea-2nd-street-flexispot-data-breaches/', text: 'emailexpert \u2014 HelloFresh, IKEA, 2nd STREET and FlexiSpot warn shoppers of data breaches (Dec. 25, 2026, updated Dec. 26)' }],
          [{ href: 'https://www.rnz.co.nz/news/business/3372676/investigation-is-ongoing-hellofresh-confirms-cyberattack', text: 'RNZ \u2014 \u2018Investigation is ongoing\u2019: HelloFresh confirms cyberattack (Dec. 27, 2026)' }],
          [{ href: 'https://www.notebookcheck.net/HelloFresh-data-breach-What-was-exposed-and-what-to-do-now.1489216.0.html', text: 'Notebookcheck \u2014 HelloFresh data breach: What was exposed and what to do now (Dec. 27, 2026)' }],
          [{ href: 'https://www.miragenews.com/hellofresh-confirms-hack-days-after-leak-claims-1800321/', text: 'Mirage News \u2014 HelloFresh Confirms Hack Days After Leak Claims (Dec. 27, 2026)' }],
          [{ href: 'https://www.thestar.com/news/canada/hellofresh-says-hackers-used-ai-to-access-customer-information-across-its-brands/article_14ddde19-ca8b-41f7-8b75-93f33f6ca12d.html', text: 'Toronto Star \u2014 HelloFresh says AI was used to access customer information across its brands (Dec. 26, 2026)' }],
          [{ href: 'https://claimmoney.com/data-breach/hellofresh-2026/', text: 'Claim \u2014 HelloFresh data breach (December 2026) (updated Dec. 26, 2026)' }],
          [{ href: 'https://www.ervik.as/news/ai-blamed-rogers-korea-customs-860k-hellofresh-nhg-health-china-payment-firms-linux-tcp-cleverreach-2026-12-27', text: 'Alexander Ervik Johnsen \u2014 daily cybersecurity roundup including HelloFresh: \u201cAI powered methods\u201d and an undisclosed count (Dec. 27, 2026)' }],
          [{ href: 'https://hol.org/blog/hellofresh-group-ai-customer-data', text: 'HOL \u2014 HelloFresh Discloses Customer Data Breach Linked to AI Methods (updated Dec. 28, 2026)' }],
          [{ href: 'https://commons.wikimedia.org/wiki/File:HellFreshGreenBox.jpg', text: 'Wikimedia Commons \u2014 HellFreshGreenBox.jpg, HelloFresh shipping boxes by Grummelbacke, CC0' }],
        ],
      },
    ],
  },
  {
    slug: 'pointclickcare-security-incident-senior-care-ehr-outage-december-2026',
    title: 'PointClickCare Took Its Senior Care Records Offline on Christmas Day. It Later Confirmed a Security Incident.',
    seoTitle: 'PointClickCare Security Incident: Senior Care EHR Offline From Christmas Day (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'pointclickcareIncident',
    caption: 'An MMI medication cart in a nursing home in Daly City, California, photographed in March 2008. Photo: BrokenSphere / Wikimedia Commons, CC BY-SA 3.0. Cut out and converted to black and white. The cart is a nursing-home medication cart, not a PointClickCare product, and the photo is not from this incident.',
    incident: {
      eyebrow: 'The incident',
      status: 'Monitoring',
      title: 'PointClickCare Senior Care EHR',
      subtitle: 'Electronic health records and medication tools used by nursing homes and senior living providers in the U.S. and Canada, taken offline after PointClickCare detected suspicious activity',
      facts: [
        { label: 'Who is affected', value: 'Nursing homes and senior living providers in the U.S. and Canada that use PointClickCare\u2019s Senior Care EHR. In Ontario, Baycrest\u2019s long-term care home and Sienna Senior Living, which operates 36 long-term care homes in the province, were among those affected, CBC News reported. PointClickCare has not said how many facilities lost access' },
        { label: 'When it began', value: 'Friday, Dec. 25, 2026, at 5 a.m. Eastern, according to PointClickCare\u2019s status page. At 2 p.m. Eastern that day, the company said it had detected suspicious activity and had taken the system offline itself' },
        { label: 'What went down', value: 'The Senior Care EHR and, according to a company spokesperson quoted by CBC News, QuickMAR, its medication management service. During the outage the status page also listed medication, pharmacy, login, messaging and backup medication-record services among the disrupted components, as reported by The Next Web and others' },
        { label: 'Service status', value: 'PointClickCare said the Senior Care EHR was back online at 10:49 p.m. Eastern on Saturday, Dec. 26, and marked the main disruption resolved at 9:56 p.m. Eastern on Sunday, Dec. 27. When checked Monday morning, Dec. 28, the status page still listed separate disruptions for Data Relay, Secure FTP, Connected Care Center and User Account Provisioning, and partial disruptions for Partner Marketplace and the Referral Advisor CarePort integration' },
        { label: 'Data exposure', value: 'Not confirmed either way. PointClickCare has not said whether any resident or staff information was accessed' },
        { label: 'Cause', value: 'Not disclosed. PointClickCare has confirmed \u201ca security incident\u201d but has not described what the suspicious activity was' },
        { label: 'Who did it', value: 'Not publicly known. PointClickCare has not named an attacker' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Care facilities: check status.pointclickcare.com for services still listed as disrupted, and follow PointClickCare\u2019s notices there',
        'Make sure pharmacy, lab and radiology messages and referrals sent from 5 a.m. Eastern on Dec. 25 onward were resent and processed, as PointClickCare asked',
        'Reconcile paper records kept during the downtime with the electronic record, including medication doses given, changed or stopped',
        'Families: ask the facility whether any medication or care was missed, late or repeated during the outage',
        'Treat unexpected calls, emails or texts about a resident\u2019s records, a login or this incident as suspicious, and verify through the facility or a known contact',
        'Watch for a breach notification letter. PointClickCare has not said any information was exposed, so no notices have been announced',
      ],
      note: 'Based on PointClickCare\u2019s status page, checked Monday, Dec. 28, 2026, at about 9:34 a.m. Eastern, and reporting by CBC News, The Next Web and others. All times are Eastern.',
    },
    timelineLabel: 'Timeline (Eastern time)',
    timeline: [
      { date: 'Fri., Dec. 25, 5 a.m.', title: 'Service disruption begins', text: 'PointClickCare\u2019s status page says it was investigating a service disruption as of 5 a.m. Eastern. Through the morning, updates said only that the investigation was continuing.' },
      { date: 'Fri., Dec. 25, 2 p.m.', title: 'Suspicious activity, system taken offline', text: 'PointClickCare says it detected suspicious activity related to its Senior Care EHR platform and proactively took the system offline out of an abundance of caution. It urges all facilities to activate their downtime procedures and to plan for an extended interruption.' },
      { date: 'Sat., Dec. 26, 2:04 p.m.', title: 'Security incident confirmed', text: 'PointClickCare says its investigation has confirmed that this is a security incident, that its security team and external cybersecurity consultants have completed the necessary security checks, and that it is bringing the Senior Care EHR platform back online in phases.' },
      { date: 'Sat., Dec. 26, 10:49 p.m.', title: 'Senior Care EHR back online', text: 'After saying at 9:48 p.m. that the platform was partially available, PointClickCare says the Senior Care EHR is back online and facilities may resume normal clinical and operational workflows, while it continues to monitor performance, stability and security.' },
      { date: 'Sun., Dec. 27', title: 'Messages to be resent; main disruption resolved', text: 'At 12:49 p.m., PointClickCare asks facilities to coordinate with pharmacy, lab and radiology integration teams and inbound referral partners so that messages and referrals sent from 5 a.m. Eastern on Dec. 25 onward are resent and processed. At 9:56 p.m., it marks the main disruption resolved, saying that following a full day of monitoring, primary systems are functioning as intended.' },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-28',
    readTime: 5,
    dek: 'PointClickCare took its Senior Care EHR offline on Christmas Day after detecting suspicious activity, cutting nursing homes in the U.S. and Canada off from electronic resident records and medication tools. The core platform is back, but the company has not said what the security incident was or whether any resident information was accessed.',
    seoDescription: 'PointClickCare took its Senior Care EHR offline on Dec. 25, 2026, after detecting suspicious activity, and confirmed a security incident on Dec. 26. What is confirmed, what is still unknown, and what care facilities and families should do.',
    tags: [
      'pointclickcare',
      'security incident',
      'healthcare',
      'nursing homes',
      'outage',
    ],
    body: [
      {
        type: 'p',
        text: ['PointClickCare, whose software many nursing homes and senior living providers in the U.S. and Canada use to keep residents\u2019 health records and track their medications, took its Senior Care EHR offline on Christmas Day. The disruption began at 5 a.m. Eastern on Friday, Dec. 25, 2026, according to the company\u2019s ', { href: 'https://status.pointclickcare.com/', text: 'status page' }, '. Nine hours later, PointClickCare said it had detected suspicious activity and had taken the system offline itself.'],
      },
      {
        type: 'p',
        text: ['On Saturday, Dec. 26, the company said its investigation had confirmed \u201ca security incident.\u201d It brought the Senior Care EHR back online in phases that evening. It has not said what the incident was, who was behind it, or whether anyone accessed residents\u2019 information.'],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: ['The first status update, posted at 5:28 a.m. Eastern on Dec. 25, said: \u201cWe are investigating a service disruption as of 5 am EST, further updates to follow.\u201d Updates through 1:12 p.m. said the investigation was continuing and did not mention security.'],
      },
      {
        type: 'p',
        text: ['At 2 p.m. Eastern, PointClickCare gave a reason: \u201cPointClickCare detected suspicious activity related to our Senior Care EHR platform and proactively took the system offline out of an abundance of caution. We strongly urge all facilities to immediately activate their established downtime procedures while services are unavailable.\u201d It asked customers to \u201cplan for an extended interruption until further notice.\u201d'],
      },
      {
        type: 'p',
        text: ['At 2:04 p.m. Eastern on Saturday, Dec. 26, the company wrote: \u201cOur investigation has confirmed that this is a security incident. Our security team and external cybersecurity consultants have completed the necessary security checks, and we are actively bringing the Senior Care EHR platform back online today in phases as we continue to monitor performance and security.\u201d'],
      },
      {
        type: 'p',
        text: ['A spokesperson for PointClickCare, Sam Flemming-Dresser of the communications firm Burson Buchanan, later told ', { href: 'https://www.cbc.ca/news/canada/toronto/cybersecurity-incident-health-service-gta-care-homes-9.7475356', text: 'CBC News' }, ': \u201cWe proactively took our Senior Care EHR platform and QuickMAR off-line and out of an abundance of caution following the detection of suspicious activity.\u201d QuickMAR is PointClickCare\u2019s medication management service.'],
      },
      { type: 'h2', text: 'What went down, and what came back' },
      {
        type: 'p',
        text: ['The shutdown went beyond the main records application. ', { href: 'https://thenextweb.com/news/pointclickcare-security-incident-nursing-homes-records', text: 'The Next Web' }, ' reported that it also took out the software staff use to record each dose of medicine, the links to pharmacies and the login system, and that even the service that delivers backup medication records went down. That backup service matters because it is how many homes get printed medication records when the main system is unavailable.'],
      },
      {
        type: 'p',
        text: ['At 9:48 p.m. Eastern on Dec. 26, PointClickCare said the Senior Care EHR was \u201cpartially available as phased restoration continues,\u201d with remaining environments and third-party partner integrations still coming online. At 10:49 p.m., it said: \u201cOur Senior Care EHR platform is now back online, and you may resume normal clinical and operational workflows.\u201d'],
      },
      {
        type: 'p',
        text: ['On Sunday, Dec. 27, at 12:49 p.m. Eastern, PointClickCare posted a notice titled \u201cSenior Care EHR Messaging Disruption Resolved - ACTION REQUIRED.\u201d It asked facilities to \u201ccoordinate with your Pharmacy, Lab, and Radiology integration teams, as well as your inbound referral partners, to ensure all messages and referrals sent from 5:00 a.m. EST on December 25, 2026, onward are resent and processed.\u201d Single sign-on was marked resolved at 6:44 p.m., and the Secure File Exchange service that delivers eMAR backups at 8:47 p.m.'],
      },
      {
        type: 'p',
        text: ['At 9:56 p.m. Eastern on Dec. 27, PointClickCare marked the main disruption resolved: \u201cFollowing a full day of monitoring, primary systems are functioning as intended. We will share additional service-specific alerts as more information becomes available.\u201d'],
      },
      {
        type: 'p',
        text: ['When we checked the status page on Monday morning, Dec. 28, at about 9:34 a.m. Eastern, the Senior Care EHR application was listed as operational. Several other services were still listed under separate disruption notices posted on the evening of Dec. 27: Data Relay, Secure FTP, Connected Care Center and User Account Provisioning were in full service disruption, and Partner Marketplace and the Referral Advisor CarePort integration were partially disrupted. Those notices do not say whether the problems are connected to the security incident, and PointClickCare has not said so.'],
      },
      { type: 'h2', text: 'Who is affected' },
      {
        type: 'p',
        text: ['The Senior Care EHR is used by nursing homes and senior living providers. CBC News reported that multiple long-term care homes in the Greater Toronto Area and elsewhere in Ontario were affected. Baycrest Hospital\u2019s long-term care home was among them, and the outage there lasted until Dec. 26, spokesperson Phyllise Gelfand told CBC; the hospital itself was unaffected. Sienna Senior Living, which operates 36 long-term care homes in Ontario, was also affected, according to spokesperson Nadia Daniell-Colarossi. Both said their facilities had contingency plans for service disruptions.'],
      },
      {
        type: 'p',
        text: ['PointClickCare has not said how many facilities lost access. Figures that describe the company\u2019s overall customer base are not a count of affected facilities. The Next Web reported that PointClickCare says its wider network serves 27,000 senior care facilities and more than 2,700 hospitals, and noted that not all of them use the system that went offline.'],
      },
      {
        type: 'p',
        text: ['Miranda Romanowicz, CEO of the Ontario Personal Support Workers Association, told CBC the outage created the \u201cpotential for significant gaps in documentation, communication, continuity of care and the accurate reporting of changes in patient and resident health status,\u201d and said many facilities were not adequately prepared to switch to paper-based reporting. We have not seen a confirmed report of harm to a resident.'],
      },
      { type: 'h2', text: 'What PointClickCare has confirmed, and what it has not' },
      {
        type: 'p',
        text: ['PointClickCare has confirmed that it detected suspicious activity related to its Senior Care EHR platform, that it took the platform offline as a precaution, that its investigation confirmed a security incident, and that the Senior Care EHR is back online. Its spokesperson also said QuickMAR was taken offline.'],
      },
      { type: 'p', text: 'Several key details remain unknown:' },
      {
        type: 'ul',
        items: [
          'What the suspicious activity was, and how the incident happened.',
          'Whether any resident or staff information was accessed, copied or exposed. PointClickCare has not said.',
          'Who was behind the incident. No attacker has been named.',
          'How many facilities were affected, and in which states and provinces.',
          'Whether the QuickMAR reporting disruption listed on the status page from Dec. 20 to Dec. 21 is connected. Those notices described a reporting problem and did not mention security.',
          'Whether the services still listed as disrupted on Dec. 28 are related to the incident.',
        ],
      },
      { type: 'h2', text: 'What care facilities and families should do' },
      {
        type: 'ul',
        items: [
          ['Facilities should check ', { href: 'https://status.pointclickcare.com/', text: 'status.pointclickcare.com' }, ' for services still listed as disrupted, and follow the company\u2019s instructions there, including creating users manually while User Account Provisioning is unavailable.'],
          'Confirm that pharmacy, lab and radiology messages and referrals sent from 5 a.m. Eastern on Dec. 25 onward have been resent and processed, as PointClickCare asked. Watch for resent orders that repeat one already received, or one that was since changed or stopped.',
          'Reconcile paper records kept during the downtime with the electronic record, including doses given, changed or stopped, before relying on either one alone.',
          'Families can ask the nurse in charge whether any medication or care was missed, late or repeated during the outage, and share an up-to-date list of medications and allergies if they have one.',
          'Treat unexpected calls, emails or texts about a resident\u2019s records, account logins or this incident as suspicious. Verify them by contacting the facility or PointClickCare through a known channel, not through the message itself.',
          'If resident information turns out to have been exposed, notification letters may come from the nursing home rather than from PointClickCare. No such notices have been announced, because PointClickCare has not said any information was exposed.',
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [{ href: 'https://status.pointclickcare.com/', text: 'PointClickCare SaaS Service Status \u2014 current status and active incidents (checked Dec. 28, 2026)' }],
          [{ href: 'https://status.pointclickcare.com/pages/history/5294ba94eb31165352000040', text: 'PointClickCare SaaS Service Status \u2014 incident history, December 2026' }],
          [{ href: 'https://status.pointclickcare.com/pages/incident/5294ba94eb31165352000040/6b314fa6ab96d003d5e6a159', text: 'PointClickCare \u2014 Senior Care EHR Messaging Disruption Resolved - ACTION REQUIRED (Dec. 27, 2026)' }],
          [{ href: 'https://www.cbc.ca/news/canada/toronto/cybersecurity-incident-health-service-gta-care-homes-9.7475356', text: 'CBC News \u2014 Cybersecurity \u2018incident\u2019 at electronic health records service blamed for Ontario care home outages (Dec. 27, 2026)' }],
          [{ href: 'https://thenextweb.com/news/pointclickcare-security-incident-nursing-homes-records', text: 'The Next Web \u2014 Nursing home software PointClickCare confirms a security incident (Dec. 26, 2026)' }],
          [{ href: 'https://www.ibtimes.com.au/pointclickcare-outage-nursing-home-software-1881843', text: 'International Business Times Australia \u2014 PointClickCare Down on Christmas Day (Dec. 25, 2026)' }],
          [{ href: 'https://commons.wikimedia.org/wiki/File:MMI_medication_cart.JPG', text: 'Wikimedia Commons \u2014 MMI medication cart.JPG by BrokenSphere, CC BY-SA 3.0' }],
        ],
      },
    ],
  },
  {
    slug: 'mistral-ai-vibe-sandbox-breach-december-2026',
    title: 'Mistral AI Says an Intruder Reached Vibe Sandboxes. It Cannot Say What Was Copied.',
    seoTitle: 'Mistral AI Vibe Sandbox Breach: Source Code and Files May Be Exposed (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'mistralVibeBreach',
    caption: 'Arthur Mensch, co-founder and CEO of Mistral AI, at Techarena in February 2026. Photo: Jan2342342423 / Wikimedia Commons, CC0. Cut out and converted to black and white. The photo is not from this incident.',
    incident: {
      eyebrow: 'The incident',
      status: 'Contained',
      title: 'Mistral AI Vibe sandboxes',
      subtitle: 'Unauthorized access to a limited number of temporary cloud workspaces used by Vibe Code and Vibe Work',
      facts: [
        {
          label: 'Who is affected',
          value: 'Customers whose Vibe sandboxes were created on Nov. 3 and 4, 2026, and were active during the attack. Mistral says a \u201climited number\u201d were affected but has not given a count',
        },
        { label: 'When it happened', value: 'November 2026. Mistral has not given the exact time of the attack or said when it detected the intrusion' },
        {
          label: 'Data possibly exposed',
          value: 'Source code from GitHub repositories, files uploaded to Vibe, and the content and history of Vibe sessions. Mistral says it cannot confirm exactly what was present or what was copied',
        },
        { label: 'Not exposed', value: 'Data submitted to Vibe after Nov. 4, 2026, according to Mistral. The company also says sandboxes created before or after Nov. 3 and 4 could not be reached' },
        {
          label: 'Response',
          value: 'Mistral says it contained the access within a few hours, revoked stolen system credentials and decommissioned all affected sandboxes. It began notifying affected customers on Dec. 24',
        },
        { label: 'Who did it', value: 'Unknown. Mistral describes an unidentified third party and has not disclosed how the attacker got in' },
      ],
      servicesLabel: 'What to do',
      services: [
        'Check your inbox and spam folder for a notice from Mistral',
        'Revoke and replace GitHub tokens, API keys and other secrets that may have been in an affected sandbox',
        'Review GitHub repository access, installed apps and authorized OAuth apps',
        'Watch for phishing messages that mention this breach',
      ],
      note: 'Based on Mistral\u2019s customer emails and its statements to AFP, franceinfo and BleepingComputer, and on reporting by SecurityWeek, checked Tuesday, Dec. 29, 2026. Mistral has not given clock times for the incident. The steps under \u201cWhat to do\u201d go beyond Mistral\u2019s own advice; the article explains which recommendations come from the company.',
    },
    timelineLabel: 'Timeline (2026)',
    timeline: [
      {
        date: 'Tue.\u2013Wed., Nov. 3\u20134',
        title: 'Affected sandboxes created',
        text: 'The sandboxes Mistral later identified as affected were created on these two days and were active during the attack, which Mistral places in November 2026. Mistral says it contained the unauthorized access within a few hours. No clock times have been given.',
      },
      {
        date: 'Thu., Dec. 24',
        title: 'Customer notifications begin',
        text: 'Mistral begins emailing affected customers, telling them it cannot confirm precisely what data was present or copied and advising them to replace credentials and secrets.',
      },
      {
        date: 'Sun., Dec. 27',
        title: 'Mistral confirms the incident to AFP',
        text: 'Mistral tells AFP that the unauthorized access was contained and that affected customers were notified directly. It says the stolen system credentials were revoked and the affected sandboxes decommissioned.',
      },
      {
        date: 'Mon., Dec. 28, 7:15 a.m. ET',
        title: 'SecurityWeek reports the breach',
        text: 'SecurityWeek publishes its report, noting that Mistral has not disclosed how the attacker got in, when the intrusion was detected or how many customers are affected.',
      },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-29',
    readTime: 5,
    dek: 'An unidentified attacker accessed a limited number of Mistral AI\u2019s Vibe cloud sandboxes in November, possibly exposing source code, uploaded files and session histories. The company began notifying affected customers on Dec. 24.',
    seoDescription: 'Mistral AI says an unidentified attacker accessed a limited number of Vibe sandboxes created Nov. 3 and 4, 2026. What is confirmed, what is still unknown, and what users should do.',
    tags: ['mistral ai', 'vibe', 'data breach', 'source code', 'github', 'artificial intelligence'],
    body: [
      {
        type: 'p',
        text: [
          'French artificial intelligence company Mistral AI has disclosed that an unidentified attacker gained unauthorized access to a \u201climited number\u201d of cloud sandboxes behind its Vibe coding and productivity tools, ',
          { href: 'https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/', text: 'SecurityWeek reported' },
          ' at 7:15 a.m. Eastern on Monday, Dec. 28, 2026. The intrusion may have exposed customers\u2019 source code, files and AI session histories.',
        ],
      },
      {
        type: 'p',
        text: [
          'The affected sandboxes were created on Nov. 3 and 4, 2026. Mistral began notifying affected customers on Thursday, Dec. 24, and confirmed the November incident to Agence France-Presse on Sunday, Dec. 27, according to ',
          {
            href: 'https://www.lefigaro.fr/secteur/high-tech/ia-incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-20261227',
            text: 'AFP\u2019s report published by Le Figaro',
          },
          '.',
        ],
      },
      { type: 'h2', text: 'What happened' },
      {
        type: 'p',
        text: [
          'Sandboxes are temporary, isolated workspaces where AI agents carry out tasks. Mistral told ',
          { href: 'https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/', text: 'BleepingComputer' },
          ' that the incident affected sandboxes used by Vibe Code, its coding tool, and Vibe Work, its office assistant, which the company described as \u201ca very minor part of our infrastructure.\u201d ',
          { href: 'https://docs.mistral.ai/vibe/code/web/sandbox-environment', text: 'Mistral\u2019s documentation' },
          ' says each Vibe Code Web session gets its own cloud sandbox, into which the agent can clone authorized GitHub repositories.',
        ],
      },
      {
        type: 'p',
        text: 'In its email to customers, Mistral said its investigation had confirmed unauthorized access by an unidentified third party. \u201cOnly sandboxes that were active during the attack could be reached; those created before or after were not,\u201d the company wrote, as quoted by BleepingComputer.',
      },
      {
        type: 'p',
        text: 'The access was contained within a few hours, Mistral told AFP. The company said it had revoked the stolen system credentials and decommissioned all of the affected sandboxes.',
      },
      { type: 'h2', text: 'Who is affected and what may have been exposed' },
      {
        type: 'p',
        text: [
          'Mistral has not said how many customers or sandboxes were involved. It told franceinfo that all affected customers had received an email, ',
          {
            href: 'https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/mistral-ai-confirme-avoir-ete-victime-d-une-cyberattaque-avec-des-intrusions-dans-certains-de-ses-espaces-de-travail_8346209.html',
            text: 'the French broadcaster reported',
          },
          '. Mistral also says data submitted to Vibe after Nov. 4 was not exposed.',
        ],
      },
      {
        type: 'p',
        text: '\u201cWe cannot confirm precisely which data was present in each sandbox or what was actually copied,\u201d Mistral told customers. It said that, depending on a customer\u2019s usage, tasks and configuration, the affected data could include source code from GitHub repositories, files uploaded to Vibe, and the content and history of Vibe sessions.',
      },
      {
        type: 'p',
        text: 'Mistral told BleepingComputer that an independent investigation was conducted with the relevant authorities and that it had taken steps to secure and strengthen its platform. In French comments reported by AFP, the company expressed regret for the incident.',
      },
      { type: 'h2', text: 'What is confirmed' },
      {
        type: 'ul',
        items: [
          'An unidentified third party gained unauthorized access to a limited number of Vibe sandboxes created on Nov. 3 and 4, 2026, that were active during the attack.',
          'Source code, uploaded files, and session content and history may have been exposed.',
          'Mistral says the access was contained within a few hours, stolen system credentials were revoked and all affected sandboxes were decommissioned.',
          'Mistral began notifying affected customers by email on Dec. 24 and publicly confirmed the incident on Dec. 27.',
          'Mistral says data submitted to Vibe after Nov. 4 was not exposed.',
        ],
      },
      { type: 'h2', text: 'What is still unknown' },
      {
        type: 'ul',
        items: [
          'Who carried out the attack and how they obtained the system credentials or entered Mistral\u2019s systems.',
          'The exact time of the attack, and when Mistral detected it. The company has not explained the seven weeks between early November and the start of customer notifications.',
          'How many customers and sandboxes were affected.',
          'Exactly which data was present in each sandbox, and what, if anything, was copied.',
          'Which systems the stolen credentials belonged to. Mistral has not identified them in the reports cited here.',
        ],
      },
      { type: 'h2', text: 'A separate breach in May' },
      {
        type: 'p',
        text: [
          'Mistral had a separate security incident in May 2026, when the Mini Shai-Hulud software supply chain attack led to unauthorized access to some of its code repositories, SecurityWeek reported. Mistral also published ',
          { href: 'https://docs.mistral.ai/resources/release-notes/mai-2026-002-tanstack-supply-chain-attack-mistral-sdk', text: 'an advisory about affected Mistral SDK packages' },
          '. BleepingComputer reported at the time that Mistral said those attackers had not compromised its hosted services or managed user data. None of the reports on the Vibe incident links it to the May attack.',
        ],
      },
      { type: 'h2', text: 'What Vibe users should do' },
      {
        type: 'p',
        text: 'Mistral advised affected customers to replace any credentials and other secrets that may have been stored in the compromised environments, and to check their accounts for unusual activity, according to SecurityWeek and BleepingComputer. The following steps are practical precautions from OFFLINE THEORY. Mistral has not said that any particular customer token was stolen.',
      },
      {
        type: 'ul',
        items: [
          [
            'Check your inbox and spam folder for a message from Mistral sent on or after Dec. 24, and keep a copy. If you used Vibe Code or Vibe Work on Nov. 3 or 4 and are unsure whether you were affected, contact Mistral through its ',
            { href: 'https://help.mistral.ai/en/articles/347458-how-do-i-contact-support', text: 'Help Center' },
            '.',
          ],
          [
            'Revoke and replace GitHub tokens that were available in those workspaces, along with API keys, passwords, cloud keys and other secrets stored in connected repositories, uploaded files or Vibe messages. GitHub explains how to manage and delete ',
            { href: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/managing-your-personal-access-tokens', text: 'personal access tokens' },
            '. Revoke the old secret at the service that issued it; deleting a file that contains it does not disable it.',
          ],
          'If the same password or key was reused elsewhere, change it there too.',
          [
            'Review which GitHub repositories Mistral can reach. Vibe Code Web connects through the Mistral GitHub App, and ',
            { href: 'https://docs.mistral.ai/vibe/code/web/github-repositories-permissions', text: 'Mistral\u2019s instructions' },
            ' explain how to limit it to selected repositories or remove it. Check ',
            { href: 'https://docs.github.com/en/apps/using-github-apps/reviewing-and-modifying-installed-github-apps', text: 'installed GitHub Apps' },
            ' and ',
            { href: 'https://docs.github.com/en/apps/oauth-apps/using-oauth-apps/reviewing-your-authorized-oauth-apps', text: 'authorized OAuth apps' },
            ', and remove anything you no longer use or do not recognize.',
          ],
          [
            'Look through your ',
            { href: 'https://docs.github.com/en/authentication/keeping-your-account-and-data-secure/reviewing-your-security-log', text: 'GitHub security log' },
            ' and the commits, branches, pull requests, deploy keys and webhooks in connected repositories for anything unfamiliar since Nov. 3. Check usage and billing logs for cloud accounts and APIs whose keys may have been exposed.',
          ],
          'If you uploaded work documents or personal information, tell your employer\u2019s IT or security team so they can assess what was in those files.',
          'Watch for phishing emails, texts or messages that mention this breach or claim to be from Mistral or GitHub. Do not follow unexpected links or enter credentials on a page you reached through a message. Open Mistral or GitHub directly instead.',
          'Going forward, keep production secrets out of AI coding workspaces and give connected tools access only to the repositories they need.',
        ],
      },
      { type: 'h2', text: 'Sources' },
      {
        type: 'ul',
        items: [
          [
            {
              href: 'https://www.lefigaro.fr/secteur/high-tech/ia-incident-de-securite-en-novembre-chez-mistral-qui-a-depuis-renforce-sa-plateforme-20261227',
              text: 'Le Figaro with AFP \u2014 IA : \u00ab Incident de s\u00e9curit\u00e9 \u00bb en novembre chez Mistral, qui a depuis renforc\u00e9 sa plateforme (Dec. 27, 2026, in French)',
            },
          ],
          [
            {
              href: 'https://www.securityweek.com/mistral-ai-discloses-security-breach-affecting-vibe-users/',
              text: 'SecurityWeek \u2014 Mistral AI Discloses Security Breach Affecting Vibe Users (Dec. 28, 2026)',
            },
          ],
          [
            {
              href: 'https://www.bleepingcomputer.com/news/security/mistral-ai-urges-vibe-sandbox-users-to-rotate-creds-after-breach/',
              text: 'BleepingComputer \u2014 Mistral AI discloses breach, asks users to rotate credentials (Dec. 28, 2026)',
            },
          ],
          [
            {
              href: 'https://www.franceinfo.fr/internet/securite-sur-internet/cyberattaques/mistral-ai-confirme-avoir-ete-victime-d-une-cyberattaque-avec-des-intrusions-dans-certains-de-ses-espaces-de-travail_8346209.html',
              text: 'franceinfo \u2014 Mistral AI confirme avoir \u00e9t\u00e9 victime d\u2019une cyberattaque, avec des intrusions dans certains de ses espaces de travail (Dec. 27, 2026, in French)',
            },
          ],
          [{ href: 'https://docs.mistral.ai/vibe/code/web/sandbox-environment', text: 'Mistral documentation \u2014 Sandbox environment' }],
          [{ href: 'https://docs.mistral.ai/vibe/code/web/github-repositories-permissions', text: 'Mistral documentation \u2014 GitHub repositories and permissions' }],
          [
            {
              href: 'https://docs.mistral.ai/resources/release-notes/mai-2026-002-tanstack-supply-chain-attack-mistral-sdk',
              text: 'Mistral documentation \u2014 MAI-2026-002: TanStack supply chain attack affecting Mistral SDK packages',
            },
          ],
          [{ href: 'https://commons.wikimedia.org/wiki/File:Arthur_Mensch.png', text: 'Wikimedia Commons \u2014 Arthur Mensch.png by Jan2342342423, CC0' }],
        ],
      },
    ],
  },
  {
    slug: 'encrypted-cloud-storage-guide-2026',
    title: 'Encrypted Cloud Storage, Explained: Who Can Read Your Files, and Who Holds the Keys',
    seoTitle: 'Encrypted Cloud Storage Compared, 2026',
    section: 'tools',
    category: 'Tools',
    placeholder: false,
    thumb: 'encryptedCloud',
    caption: 'Photo: “Bank safe Lisbon October 2014-1a.jpg” by Alvesgaspar, CC BY-SA 4.0, via Wikimedia Commons (cut out, converted to black and white). A bank safe’s locking door / OFFLINE THEORY',
    author: 'Jamiah McQuiller',
    date: '2026-12-29',
    readTime: 10,
    dek: 'Most cloud services encrypt your files. Fewer of them lock themselves out. How Proton Drive, Sync, iCloud’s Advanced Data Protection and Cryptomator differ on price, sharing and recovery, and how to move sensitive documents without losing access to them.',
    seoDescription: 'How Proton Drive, Sync, Apple’s Advanced Data Protection and Cryptomator protect cloud files, what each costs, and how to recover your data and keep a separate backup.',
    tags: [
      'cloud storage',
      'encryption',
      'privacy',
      'tools',
      'proton drive',
      'sync',
      'icloud',
      'cryptomator',
    ],
    body: [
      {
        type: 'disclosure',
        text: 'The Proton Drive links in this article are affiliate links. OFFLINE THEORY may earn a commission if you sign up through them, at no extra cost to you. We earn nothing from the other links, including those to Sync, Apple and Cryptomator. The commission didn’t affect this comparison.',
      },
      {
        type: 'p',
        text: [
          'Most cloud storage services say your files are encrypted. Google, for one, says ',
          { href: 'https://support.google.com/drive/answer/10375054', text: 'Google Drive encrypts files' },
          ' both while they travel and while they are stored. That’s worth having. It doesn’t tell you who holds the keys.',
        ],
      },
      {
        type: 'p',
        text: [
          'The same Google page explains that Drive processes your content to filter spam, detect viruses and malware, and let you search within your account. Apple is similarly direct: under iCloud’s ',
          { href: 'https://support.apple.com/en-us/102651', text: 'default settings' },
          ', Apple keeps encryption keys in its data centers so it can decrypt your data when you need help recovering it. With end-to-end encryption, the provider is supposed to be unable to read your files at all.',
        ],
      },
      {
        type: 'p',
        text: 'If you store scans of your passport, tax returns or medical records online, the difference matters. This guide covers four ways to keep the keys yourself: move to Proton Drive or Sync, change a setting in iCloud, or add Cryptomator to the storage you already pay for.',
      },
      {
        type: 'p',
        text: 'This is a researched guide, not a lab test. Prices and features come from each company’s own pages, checked on December 29, 2026. The outside checks come from published research and independent reviews. Dollar prices are in U.S. currency and may exclude tax. Prices change. Check the live page before you pay.',
      },
      {
        type: 'h2',
        text: 'Who holds the keys',
      },
      {
        type: 'p',
        text: [
          'End-to-end encryption means your device scrambles a file before it uploads it, and only your devices, or people you share it with, can unscramble it. ',
          { href: 'https://support.apple.com/en-us/102651', text: 'Apple describes it' },
          ' this way: no one else can access that data, not even Apple, and the data stays protected even if the cloud service is breached.',
        ],
      },
      {
        type: 'p',
        text: 'The trade-off is recovery. A company that can restore your files after you forget your password usually has some way to reach them. A company that can’t read them often can’t rescue them either. Before you move anything important, save your password and recovery information somewhere you can reach without that account.',
      },
      {
        type: 'h2',
        text: 'What it can’t do',
      },
      {
        type: 'list',
        items: [
          [
            'It doesn’t hide everything about your files. ',
            { href: 'https://proton.me/drive/privacy-policy', text: 'Proton’s privacy policy' },
            ' says file contents, file and folder names, and thumbnails are end-to-end encrypted, but Proton still has access to creation and modification times, permissions, and the username that created or uploaded a file. ',
            { href: 'https://support.apple.com/en-us/102651', text: 'Apple says' },
            ' some iCloud metadata, such as modification dates, keeps keys stored by Apple even with Advanced Data Protection on.',
          ],
          [
            'It doesn’t protect an infected computer. ',
            { href: 'https://docs.cryptomator.org/security/security-target/', text: 'Cryptomator’s documentation' },
            ' says it can’t help if malware on your computer reads your password or the files in an unlocked vault. Other programs can also leave readable copies behind on the computer.',
          ],
          [
            'It doesn’t control what happens after you share. Someone who can open a shared document may be able to save a copy. Share with as few people as you can. On Proton Drive, you can ',
            { href: 'https://proton.me/support/password-protect-files-proton-drive', text: 'add a password and an expiration date to a link' },
            '; Proton advises sending the password through a separate channel or telling the person in person.',
          ],
          'It isn’t a backup by itself. Syncing keeps devices in step, including when a file changes for the worse. Version history can bring back an earlier copy, but only for as long as the service keeps it.',
        ],
      },
      {
        type: 'h2',
        text: 'Four options, compared',
      },
      {
        type: 'p',
        text: 'The order is not a ranking. All four have a free way to start, either through a free plan or, in Cryptomator’s case, free desktop software.',
      },
      {
        type: 'disclosure',
        text: 'The Proton Drive links in this article are affiliate links. OFFLINE THEORY may earn a commission if you sign up through them, at no extra cost to you. We earn nothing from the other links, including those to Sync, Apple and Cryptomator. The commission didn’t affect this comparison.',
      },
      {
        type: 'p',
        text: [
          { href: 'https://go.getproton.me/aff_c?offer_id=43&aff_id=21992', text: 'Proton Drive', sponsored: true, affiliate: 'proton-partners' },
          ' is the end-to-end encrypted storage service from the Swiss company behind Proton Mail. ',
          { href: 'https://proton.me/drive/pricing', text: 'Its pricing page' },
          ' lists a free plan with 5 GB. A new free account ',
          { href: 'https://proton.me/support/more-storage-proton-drive', text: 'starts with 2 GB' },
          ' and gets the full 5 GB after completing a few onboarding tasks. Drive Plus gives you 200 GB for $47.88 a year ($3.99 a month, billed every 12 months). Proton Unlimited gives you 500 GB for $119.88 a year, along with the paid versions of Proton’s VPN, Mail and Pass. For two people, Proton Duo is 2 TB for $179.88 a year; Proton Family is 3 TB for up to six users for $299.88 a year. Paid plans list a 30-day money-back guarantee.',
        ],
      },
      {
        type: 'p',
        text: [
          'Proton has ',
          { href: 'https://proton.me/drive/download', text: 'desktop apps for Windows and Mac' },
          ', apps for iPhone, iPad and Android, and a web app. For Linux, its download page lists a command-line tool rather than a desktop app. The ',
          { href: 'https://proton.me/support/version-history', text: 'version history' },
          ' on the free plan keeps up to 10 versions of each file for up to 7 days. Paid plans can keep up to 200 versions for up to 10 years. Proton says it ',
          { href: 'https://proton.me/drive/security', text: 'publishes its apps’ code' },
          ' and that Securitum has audited Proton Drive. The independent review site ',
          { href: 'https://www.privacyguides.org/en/cloud/', text: 'Privacy Guides' },
          ' lists Proton Drive among its recommendations and dates those Securitum audits to 2021, for the web app, and 2022, for the Android and iOS apps. Those are older reviews, not a check of every feature since.',
        ],
      },
      {
        type: 'p',
        text: [
          { href: 'https://www.sync.com/pricing-individual/', text: 'Sync', sponsored: true },
          ' gives you much more storage for the money than Proton Drive. ',
          { href: 'https://www.sync.com/pricing-individual/', text: 'Its pricing page' },
          ' lists a free 5 GB account. Personal 2 TB is normally $8 a month billed annually ($96 a year) or $10 a month billed monthly. Right now the first year is discounted by 25 percent, to $72 billed annually, or $7.50 a month on monthly billing for the first 12 months. Personal 6 TB is normally $20 a month billed annually, discounted to $180 for the first year. Sync says plans renew at the regular price unless canceled. Paid plans have a 30-day money-back guarantee.',
        ],
      },
      {
        type: 'p',
        text: [
          'Sync lists ',
          { href: 'https://www.sync.com/pricing-individual/', text: 'access from Windows, Mac, Linux, iOS and Android' },
          '. Personal 2 TB keeps 90 days of file history, Personal 6 TB keeps 180 days, and its Unlimited plan keeps 365. Shared links can have passwords and expiry dates. Read its recovery options before relying on them. Sync offers an ',
          { href: 'https://help.sync.com/hc/en-us/articles/38275611365907-Password-management', text: 'optional email-based password reset' },
          ', which it says is enabled by default on all paid plans. Sync says the feature doesn’t expose your password, but it does give Sync’s automated systems temporary access to your account encryption key. Its pricing page lists SOC 2 Type 1 compliance; that is a review of company controls, and it is not the same as a public review of the encryption itself.',
        ],
      },
      {
        type: 'p',
        text: [
          { href: 'https://support.apple.com/en-us/108047', text: 'Apple iCloud+', sponsored: true },
          ' can become end-to-end encrypted storage without moving anything, but you have to change a setting. Under Apple’s default protection, iCloud Drive, Photos and iCloud Backup are ',
          { href: 'https://support.apple.com/en-us/102651', text: 'encrypted with keys secured in Apple’s data centers' },
          '. Turn on ',
          { href: 'https://support.apple.com/en-us/108756', text: 'Advanced Data Protection' },
          ', and your trusted devices hold the keys for those categories too.',
        ],
      },
      {
        type: 'p',
        text: [
          { href: 'https://support.apple.com/en-us/108047', text: 'Apple gives every account 5 GB for free' },
          '. In the U.S., iCloud+ costs $0.99 a month for 50 GB, $2.99 for 200 GB and $9.99 for 2 TB, with larger plans above that, plus applicable tax. To turn it on, every device signed in to your Apple Account must meet Apple’s software requirements, and you must set up a recovery contact or a recovery key. Managed Apple Accounts and child accounts can’t use it.',
        ],
      },
      {
        type: 'p',
        text: [
          'Check how you share. Apple says ',
          { href: 'https://support.apple.com/en-us/108756', text: '“anyone with the link” sharing, Shared Albums and iWork collaboration' },
          ' do not support Advanced Data Protection, so that content stays on standard protection. Most other sharing stays end-to-end encrypted only if everyone taking part has turned the feature on. Enabling it also turns off access to your iCloud data on the web, though you can turn web access back on. If your family uses a mix of Apple and Android devices, this is the least flexible of the four.',
        ],
      },
      {
        type: 'p',
        text: [
          { href: 'https://cryptomator.org/', text: 'Cryptomator', sponsored: true },
          ' is not a storage service. It is free, open-source software that ',
          { href: 'https://cryptomator.org/', text: 'encrypts files and file names on your computer' },
          ' before they go to the cloud. You create a password-protected vault inside a synced folder, such as Dropbox, Google Drive or OneDrive. When you unlock it, the vault looks like a drive, and anything you put there is encrypted automatically.',
        ],
      },
      {
        type: 'p',
        text: [
          'The desktop app is ',
          { href: 'https://cryptomator.org/pricing/', text: 'free on Windows, macOS and Linux' },
          '. The free iPhone and Android apps can only read files. Full access costs €29.99 as a one-time purchase for each mobile platform, currently €14.99 in a December sale. Cryptomator says licenses don’t carry over between platforms. On a computer, you ',
          { href: 'https://docs.cryptomator.org/misc/supported-cloud-services/', text: 'need your cloud provider’s own sync software' },
          '; the mobile apps connect directly to many services.',
        ],
      },
      {
        type: 'p',
        text: [
          'This is the simplest choice if you only want to protect one folder of sensitive documents and don’t want to change providers. It adds a step, though: anyone who needs those files needs Cryptomator and the vault password. Because ',
          { href: 'https://cryptomator.org/', text: 'Cryptomator is open source' },
          ', anyone can inspect its code.',
        ],
      },
      {
        type: 'table',
        caption: 'Encrypted cloud storage at a glance (prices from each company’s pages, December 29, 2026)',
        headers: ['Option', 'Free and paid storage', 'Encryption'],
        rows: [
          [[{ href: 'https://go.getproton.me/aff_c?offer_id=43&aff_id=21992', text: 'Proton Drive', sponsored: true, affiliate: 'proton-partners' }], '5 GB after onboarding tasks; 200 GB for $47.88/yr', 'End-to-end by default'],
          [[{ href: 'https://www.sync.com/pricing-individual/', text: 'Sync', sponsored: true }], '5 GB free; 2 TB for $72 first year, then $96/yr (annual billing)', 'End-to-end by default'],
          [[{ href: 'https://support.apple.com/en-us/108047', text: 'Apple iCloud+', sponsored: true }], '5 GB free; 200 GB for $2.99/mo; 2 TB for $9.99/mo', 'Turn on Advanced Data Protection'],
          [[{ href: 'https://cryptomator.org/', text: 'Cryptomator', sponsored: true }], 'Free on desktop; optional mobile upgrades; uses your existing cloud', 'Encrypts a vault before upload'],
        ]
      },
      {
        type: 'h2',
        text: 'What independent research found',
      },
      {
        type: 'p',
        text: [
          'The label “end-to-end encrypted” is only as good as the software behind it. In 2024, researchers Jonas Hofmann and Kien Tuong Truong published ',
          { href: 'https://eprint.iacr.org/2024/1616', text: 'a study of five encrypted cloud storage services' },
          ': Sync, pCloud, Icedrive, Seafile and Tresorit. They looked at what a malicious server could do, for example if an attacker took control of it. They reported severe cryptographic flaws in four of the five, which in some cases could let such a server add files, alter data or read file contents.',
        ],
      },
      {
        type: 'p',
        text: [
          'Proton Drive, iCloud and Cryptomator were not among the five services in that study, and we couldn’t verify from this research which of Sync’s reported flaws, if any, remain today. The useful lesson is to check for published reviews and to keep the most sensitive files under a separate layer of encryption if you don’t want to rely on one provider. ',
          { href: 'https://www.privacyguides.org/en/cloud/', text: 'Privacy Guides' },
          ' notes that adding Cryptomator to any cloud provider, including ones it recommends, can reduce the risk from flaws in that provider’s own encryption.',
        ],
      },
      {
        type: 'h2',
        text: 'How to move your files without losing them',
      },
      {
        type: 'list',
        items: [
          'Start with a small folder. Try a free plan with copies of a few documents and photos. Open them on your phone and on another computer before paying for a year.',
          [
            'Set up recovery on day one. If you reset a forgotten Proton password, ',
            { href: 'https://proton.me/support/drive-data-recovery', text: 'your Drive files stay locked' },
            ' until you unlock them with your previous password, a recovery phrase or a recovery file. Cryptomator can ',
            { href: 'https://docs.cryptomator.org/desktop/password-and-recovery-key/', text: 'create a recovery key for each vault' },
            '. Apple requires a recovery contact or recovery key before you enable Advanced Data Protection. Keep recovery information outside the vault it unlocks, for example in a ',
            { href: '/article/password-managers-compared-2026/', text: 'password manager' },
            ' and on paper in a safe place.',
          ],
          [
            'Turn on multifactor authentication. Encryption on the provider’s servers won’t stop someone who signs in as you. If an attacker gets into your account, they may be able to open your files through the same app you use. See our ',
            { href: '/article/multi-factor-authentication-guide-2026/', text: 'guide to moving off text-message codes' },
            '.',
          ],
          'Copy first, delete later. Upload copies and leave the originals where they are until you have checked that the new copies open. Then remove the old cloud copies and empty the old service’s trash if you want them gone.',
          [
            'Keep a separate, offline copy. ',
            { href: 'https://www.cisa.gov/stopransomware/ransomware-guide', text: 'CISA recommends' },
            ' maintaining offline, encrypted backups of important data and testing them regularly, because many ransomware variants try to delete or encrypt backups they can reach. Apple likewise describes ',
            { href: 'https://support.apple.com/en-us/108306', text: 'making your own archive' },
            ' as a way to keep an extra copy. Restore a file from your backup once to make sure it works.',
          ],
          'Write down the renewal date. Sync’s current prices are first-year discounts, and Cryptomator’s mobile discount is a December sale. Compare the regular prices before you commit.',
        ],
      },
      {
        type: 'h2',
        text: 'How to choose',
      },
      {
        type: 'list',
        items: [
          'If you use an iPhone and keep everything in iCloud: check that your devices qualify and turn on Advanced Data Protection. It doesn’t require moving your files.',
          'If you only need to protect a few sensitive documents: create a Cryptomator vault in your current cloud storage. The desktop app costs nothing.',
          'If you want a private drive that is encrypted by default and use Windows or a Mac: Proton Drive. Try the free plan first. Unlimited makes more sense if you would also pay for Proton’s other apps.',
          'If you need terabytes of space, use Linux, or have a large photo and video library: Sync. Look at the renewal price, not just the first-year discount, and decide whether to leave its email password reset turned on.',
          'If the files belong to your employer: follow your employer’s storage rules instead of putting work files in a personal account.',
        ],
      },
      {
        type: 'h2',
        text: 'Our take',
      },
      {
        type: 'p',
        text: 'You don’t need to move your entire digital life to protect the files that would hurt most to lose. For many people, the best first step is free: turn on Advanced Data Protection if you live in Apple’s world, or put one folder of identity and financial documents into a Cryptomator vault. If you want a whole drive that is private by default, Proton Drive is a good fit for a modest collection of documents, and Sync costs less when you need a lot of space.',
      },
      {
        type: 'p',
        text: 'Whichever you pick, do the boring part first. Save the recovery key, secure the account, and keep another copy offline. Encryption keeps other people out of your files. It will keep you out too if you lose the only key.',
      },
      {
        type: 'h2',
        text: 'Sources',
      },
      {
        type: 'list',
        items: [
          [
            { href: 'https://support.google.com/drive/answer/10375054', text: 'Google Drive Help: How Drive protects your privacy & keeps you in control' },
          ],
          [
            { href: 'https://support.apple.com/en-us/102651', text: 'Apple Support: iCloud data security overview' },
          ],
          [
            { href: 'https://support.apple.com/en-us/108756', text: 'Apple Support: How to turn on Advanced Data Protection for iCloud' },
          ],
          [
            { href: 'https://support.apple.com/en-us/108047', text: 'Apple Support: iCloud+ plans and pricing (checked Dec. 29, 2026)' },
          ],
          [
            { href: 'https://proton.me/drive/pricing', text: 'Proton: Proton Drive pricing and plans (checked Dec. 29, 2026)' },
          ],
          [
            { href: 'https://proton.me/support/more-storage-proton-drive', text: 'Proton Support: How to unlock 5 GB total free storage in Proton Drive' },
          ],
          [
            { href: 'https://proton.me/drive/privacy-policy', text: 'Proton: Proton Drive privacy policy (modified Aug. 19, 2026)' },
          ],
          [
            { href: 'https://proton.me/drive/security', text: 'Proton: Proton Drive security' },
          ],
          [
            { href: 'https://proton.me/drive/download', text: 'Proton: Proton Drive downloads' },
          ],
          [
            { href: 'https://proton.me/support/version-history', text: 'Proton Support: How to manage file version history in Proton Drive' },
          ],
          [
            { href: 'https://proton.me/support/drive-data-recovery', text: 'Proton Support: Restoring Proton Drive files after a password reset' },
          ],
          [
            { href: 'https://proton.me/support/password-protect-files-proton-drive', text: 'Proton Support: How to password-protect your shared files in Proton Drive' },
          ],
          [
            { href: 'https://www.sync.com/pricing-individual/', text: 'Sync: Plans and pricing for individuals (checked Dec. 29, 2026)' },
          ],
          [
            { href: 'https://www.sync.com/secure-cloud-storage/', text: 'Sync: Private and secure cloud storage' },
          ],
          [
            { href: 'https://help.sync.com/hc/en-us/articles/38275611365907-Password-management', text: 'Sync Help Center: Password management' },
          ],
          [
            { href: 'https://cryptomator.org/', text: 'Cryptomator: Free and open-source cloud storage encryption' },
          ],
          [
            { href: 'https://cryptomator.org/pricing/', text: 'Cryptomator: Pricing (checked Dec. 29, 2026)' },
          ],
          [
            { href: 'https://docs.cryptomator.org/misc/supported-cloud-services/', text: 'Cryptomator Documentation: Supported cloud services' },
          ],
          [
            { href: 'https://docs.cryptomator.org/security/security-target/', text: 'Cryptomator Documentation: Security target' },
          ],
          [
            { href: 'https://docs.cryptomator.org/desktop/password-and-recovery-key/', text: 'Cryptomator Documentation: Password and recovery key' },
          ],
          [
            { href: 'https://www.privacyguides.org/en/cloud/', text: 'Privacy Guides: The best private and secure cloud storage providers' },
          ],
          [
            { href: 'https://eprint.iacr.org/2024/1616', text: 'Jonas Hofmann and Kien Tuong Truong: End-to-End Encrypted Cloud Storage in the Wild: A Broken Ecosystem (2024)' },
          ],
          [
            { href: 'https://www.cisa.gov/stopransomware/ransomware-guide', text: 'CISA: #StopRansomware Guide' },
          ],
          [
            { href: 'https://support.apple.com/en-us/108306', text: 'Apple Support: Archive or make copies of the information you store in iCloud' },
          ],
          [{ href: 'https://commons.wikimedia.org/wiki/File:Bank_safe_Lisbon_October_2014-1a.jpg', text: 'Cover photo: Alvesgaspar, Bank safe Lisbon October 2014-1a.jpg, Wikimedia Commons, CC BY-SA 4.0' }],
        ],
      },
    ],
  },
  {
    slug: 'oscar-health-data-breach-december-2026',
    title: 'Oscar Health Discloses Three Incidents Exposing Member Data. Texas Filing Puts the Total at 8.1 Million.',
    seoTitle: 'Oscar Health Data Breach: 8.1 Million People, SSNs and Clinical Data Exposed (Dec. 2026)',
    section: 'news',
    category: 'News',
    placeholder: false,
    thumb: 'oscarHealthBreach',
    caption: 'One Hudson Square at 75 Varick Street in Manhattan, the address Oscar Health lists in its SEC filings, in August 2025. Photo: Epicgenius / Wikimedia Commons, CC BY-SA 4.0. Cropped, cut out and converted to black and white. The photo is not from this incident.',
    incident: {
      eyebrow: 'The incident',
      status: 'Notifying members',
      title: 'Oscar Health member data',
      subtitle: 'Three separate incidents: a compromised employee account, fraudulently registered provider portal accounts, and stolen portal logins',
      facts: [
        {
          label: 'Who is affected',
          value: 'Oscar health plan members. A report filed with the Texas Attorney General lists 8,103,237 people in total, 1,584,789 of them in Texas. Oscar\u2019s own notice gives no number',
        },
        {
          label: 'When it happened',
          value: 'Employee account misused Nov. 22\u201323, 2026; fake provider accounts found Nov. 24; stolen logins found on or about Dec. 12. Oscar has not given clock times',
        },
        {
          label: 'Data exposed',
          value: 'Names plus, depending on the member, addresses, contact details, dates of birth, Social Security numbers, diagnoses and other clinical information, lab results, medications, Member IDs and claims information',
        },
        {
          label: 'Response',
          value: 'Oscar says it resecured the employee account, reset passwords for all affected portal accounts, and has reversed or is reversing fraudulent claims. Letters with free identity monitoring began mailing Dec. 23',
        },
        {
          label: 'Who did it',
          value: 'Unknown. Oscar has not named an attacker or said whether the three incidents are related',
        },
      ],
      servicesLabel: 'What to do',
      services: [
        'Watch for a letter from Oscar and enroll in the free identity monitoring it offers',
        'Check explanations of benefits and claims for care you did not receive',
        'Consider a free credit freeze with Equifax, Experian and TransUnion',
        'Change reused portal passwords and turn on multi-factor authentication where offered',
        'Treat calls, texts and emails about your plan or this breach with suspicion',
      ],
      note: 'Based on Oscar\u2019s data security notice (updated Dec. 23, 2026) and reporting by SecurityWeek on the Texas Attorney General filing, checked Wednesday, Dec. 30, 2026. Oscar has not given clock times for any of the incidents. Some steps under \u201cWhat to do\u201d go beyond Oscar\u2019s own advice; the article explains which come from the company.',
    },
    timelineLabel: 'Timeline (2026)',
    timeline: [
      {
        date: 'Sun.\u2013Mon., Nov. 22\u201323',
        title: 'Employee account used to copy member data',
        text: 'Someone uses an Oscar employee account without authorization to copy member information from Oscar\u2019s system. Oscar determines on Nov. 23 that the account was accessed and resecures it.',
      },
      {
        date: 'Tue., Nov. 24',
        title: 'Fraudulent provider accounts found',
        text: 'Oscar determines that certain healthcare provider accounts were fraudulently registered on its provider portal and used to obtain member eligibility information, and in some cases to file fraudulent claims.',
      },
      {
        date: 'On or about Sat., Dec. 12',
        title: 'Stolen logins found',
        text: 'Oscar determines that login credentials of certain providers, brokers and members, apparently obtained from sources outside Oscar, were used to log in to its portals and in some cases download member information. It resets passwords for all affected accounts.',
      },
      {
        date: 'Wed., Dec. 23',
        title: 'Notice posted, letters begin',
        text: 'Oscar updates its data security notice and begins mailing letters to affected members with instructions for free identity monitoring.',
      },
      {
        date: 'Mon., Dec. 28',
        title: 'Texas report published',
        text: 'The Texas Attorney General\u2019s breach list shows a report from Oscar Management Corporation counting 1,584,789 Texans and 8,103,237 people in total, according to Claim and HOL.',
      },
      {
        date: 'Wed., Dec. 30, 4:06 a.m. ET',
        title: 'SecurityWeek reports the breaches',
        text: 'SecurityWeek reports that the three incidents affected more than 8.1 million people.',
      },
    ],
    author: 'Jamiah McQuiller',
    date: '2026-12-30',
    readTime: 6,
    dek: 'Health insurer Oscar Health says an employee account, fake provider portal accounts and stolen logins were used to take member information, including Social Security numbers and clinical details for some members. A report filed in Texas counts 8,103,237 people.',
    seoDescription: 'Oscar Health disclosed three incidents in November and December 2026 that exposed member names, Social Security numbers and clinical data. What is confirmed, what is unknown, and what members should do.',
    tags: [
      'oscar health',
      'data breach',
      'health insurance',
      'healthcare',
      'social security numbers',
      'credential stuffing',
    ],
    body: [
      {
        type: 'p',
        text: [
          'Health insurer Oscar Health has disclosed three separate incidents in which unauthorized people obtained member information, including Social Security numbers and clinical details for some members. ',
          {
            href: 'https://www.securityweek.com/oscar-health-data-breach-impacts-8-1-million-people/',
            text: 'SecurityWeek reported',
          },
          ' at 4:06 a.m. Eastern on Wednesday, Dec. 30, 2026, that the incidents affected more than 8.1 million people.',
        ],
      },
      {
        type: 'p',
        text: [
          'The figure comes from a report filed with the ',
          {
            href: 'https://oag.my.site.com/datasecuritybreachreport/apex/DataSecurityReportsPage',
            text: 'Texas Attorney General',
          },
          ', which counts 8,103,237 people in total, 1,584,789 of them in Texas, according to SecurityWeek and ',
          {
            href: 'https://claimmoney.com/data-breach/oscar-health-2026-december/',
            text: 'Claim',
          },
          '. Oscar\u2019s own ',
          {
            href: 'https://www.hioscar.com/datasecuritynotice',
            text: 'data security notice',
          },
          ', updated Wednesday, Dec. 23, does not give a number.',
        ],
      },
      {
        type: 'h2',
        text: 'What happened',
      },
      {
        type: 'p',
        text: 'The notice comes from Oscar Management Corporation, on behalf of itself and the Oscar Health Plan Affiliated Covered Entities. Oscar describes \u201cthree separate matters that we recently identified\u201d and says \u201cthe vast majority of members were not affected by more than one of these matters.\u201d It does not say whether the three are related.',
      },
      {
        type: 'ul',
        items: [
          'Employee account. On Nov. 23, 2026, Oscar determined that an employee account had been accessed without authorization and used to copy member information from its system between Nov. 22 and 23. Oscar says it resecured the account, brought in cybersecurity specialists and notified law enforcement.',
          'Fake provider accounts. On Nov. 24, Oscar determined that certain healthcare provider accounts had been fraudulently registered on its provider portal and used to obtain member eligibility information. In some cases those accounts filed fraudulent insurance claims using the stolen member information, \u201cin an attempt to elicit payments from Oscar.\u201d Oscar says those claims \u201chave been or are being reversed.\u201d',
          'Stolen logins. On or about Dec. 12, Oscar determined that certain providers, brokers and members had their login credentials compromised. Oscar says the credentials appear to have been obtained \u201cfrom sources outside Oscar, such as from devices used by the affected account holders,\u201d and were then used to log in to its portals and, in some cases, download member information the accounts could see. It reset passwords for all affected accounts.',
        ],
      },
      {
        type: 'p',
        text: 'Oscar says the incidents did not affect its ability to serve members or partners, and that it does not believe they have had, or are reasonably likely to have, a material impact on its operations or finances. Oscar has not given clock times for any of the incidents.',
      },
      {
        type: 'h2',
        text: 'Who is affected and what was exposed',
      },
      {
        type: 'p',
        text: 'Oscar says members were affected in different ways depending on which incident applied to them, and that each member is getting a letter specific to their situation. According to the notice, its review confirmed that unauthorized actors obtained member names and, varying from member to member:',
      },
      {
        type: 'ul',
        items: [
          'Contact or identifying information, such as address, contact information, date of birth or Social Security number',
          'Clinical information, including diagnosis, condition and treatment information, lab results and medications',
          'Health plan enrollment information, including Member ID',
          'Health insurance claims information',
        ],
      },
      {
        type: 'p',
        text: [
          'Neither Oscar\u2019s notice nor the Texas summary breaks the 8.1 million total down by incident or by state beyond Texas, ',
          {
            href: 'https://hol.org/blog/oscar-health-data-breach',
            text: 'HOL noted',
          },
          '. OFFLINE THEORY could not find a source listing how many Michigan residents, if any, are affected.',
        ],
      },
      {
        type: 'h2',
        text: 'What Oscar is doing',
      },
      {
        type: 'p',
        text: 'Oscar says it is giving all affected members free identity monitoring, with enrollment instructions in letters that began mailing on Dec. 23. It says it is notifying federal law enforcement, the U.S. Department of Health and Human Services and other regulators, and that it will look for ways to improve employee training and monitoring.',
      },
      {
        type: 'p',
        text: 'Oscar\u2019s assistance line is 1-855-399-4603, Monday through Friday, 8 a.m. to 11 p.m. Eastern, excluding U.S. holidays. Spanish speakers can call 1-855-399-5682.',
      },
      {
        type: 'h2',
        text: 'What is confirmed',
      },
      {
        type: 'ul',
        items: [
          'Three separate incidents exposed Oscar member information, and most affected members were involved in only one of them.',
          'An employee account was used without authorization to copy member information on Nov. 22 and 23, 2026.',
          'Fraudulently registered provider portal accounts obtained member eligibility information, and some filed fraudulent claims that Oscar says have been or are being reversed.',
          'Login credentials of certain providers, brokers and members, obtained outside Oscar, were used to log in to Oscar\u2019s portals and in some cases download member information.',
          'Exposed data varies by member and can include Social Security numbers and clinical information.',
          'Letters offering free identity monitoring began mailing on Dec. 23.',
          'A report filed with the Texas Attorney General counts 1,584,789 Texans and 8,103,237 people in total.',
        ],
      },
      {
        type: 'h2',
        text: 'What is still unknown',
      },
      {
        type: 'ul',
        items: [
          'Who was behind any of the three incidents, and whether they are connected.',
          'How the employee account was accessed.',
          'How the fake provider accounts got through registration on Oscar\u2019s provider portal.',
          'How many people were affected by each incident, and how many live outside Texas in any given state, including Michigan.',
          'How many fraudulent claims were filed and how much money, if any, was paid out before they were reversed.',
        ],
      },
      {
        type: 'h2',
        text: 'A lawsuit has already been filed',
      },
      {
        type: 'p',
        text: [
          'A proposed class action, Brown v. Oscar Health, Inc., No. 1:26-cv-11391, was filed on Sunday, Dec. 27, in the U.S. District Court for the Southern District of New York, according to ',
          {
            href: 'https://claimmoney.com/data-breach/oscar-health-2026-december/',
            text: 'Claim',
          },
          ' and HOL. The complaint contains allegations; the court has not ruled on them.',
        ],
      },
      {
        type: 'h2',
        text: 'What Oscar members should do',
      },
      {
        type: 'p',
        text: 'Oscar advises members to enroll in the free identity monitoring, review account statements and free credit reports, and check explanations of benefits (EOBs) for services they do not recognize, calling Oscar if anything looks unusual. Its notice also explains fraud alerts and credit freezes. The rest of the steps below are practical precautions from OFFLINE THEORY.',
      },
      {
        type: 'ul',
        items: [
          'Read your letter carefully and enroll in the identity monitoring it offers. If you are unsure a letter is real, call the assistance line printed in Oscar\u2019s online notice rather than a number in an unexpected message.',
          'Go through your EOBs and claims history for doctors, visits, tests or prescriptions you did not get. Fraudulent claims were part of this incident, so report anything unfamiliar to Oscar.',
          [
            'Place a free credit freeze with ',
            {
              href: 'https://www.equifax.com/personal/credit-report-services/credit-freeze/',
              text: 'Equifax',
            },
            ', ',
            {
              href: 'https://www.experian.com/freeze/center.html',
              text: 'Experian',
            },
            ' and ',
            {
              href: 'https://www.transunion.com/credit-freeze',
              text: 'TransUnion',
            },
            ', especially if your letter says your Social Security number was involved. You can also get your free reports at ',
            {
              href: 'https://www.annualcreditreport.com',
              text: 'AnnualCreditReport.com',
            },
            '.',
          ],
          'If you reused your Oscar portal password anywhere else, change it in both places, use a unique password for each account, and turn on multi-factor authentication wherever it is offered. One of the three incidents involved credentials stolen outside Oscar.',
          'Expect phishing. Someone holding your name, Member ID, diagnosis or claims details can make a call, text or email sound convincing. Do not give out personal information or click links in unexpected messages about your plan; contact Oscar directly instead.',
          [
            'If you find signs of identity theft, report it at ',
            {
              href: 'https://www.identitytheft.gov',
              text: 'IdentityTheft.gov',
            },
            '.',
          ],
        ],
      },
      {
        type: 'h2',
        text: 'Sources',
      },
      {
        type: 'ul',
        items: [
          [
            {
              href: 'https://www.hioscar.com/datasecuritynotice',
              text: 'Oscar Management Corporation \u2014 Data Security Notice (updated Dec. 23, 2026)',
            },
          ],
          [
            {
              href: 'https://www.securityweek.com/oscar-health-data-breach-impacts-8-1-million-people/',
              text: 'SecurityWeek \u2014 Oscar Health Data Breaches Impact 8.1 Million People (Dec. 30, 2026)',
            },
          ],
          [
            {
              href: 'https://oag.my.site.com/datasecuritybreachreport/apex/DataSecurityReportsPage',
              text: 'Texas Attorney General \u2014 Data Security Breach Reports',
            },
          ],
          [
            {
              href: 'https://claimmoney.com/data-breach/oscar-health-2026-december/',
              text: 'Claim \u2014 Oscar Health data breach (updated Dec. 28, 2026)',
            },
          ],
          [
            {
              href: 'https://hol.org/blog/oscar-health-data-breach',
              text: 'HOL \u2014 Oscar Health data breaches exposed 8.1 million people\u2019s information across three incidents (Dec. 29, 2026)',
            },
          ],
          [
            {
              href: 'https://www.sec.gov/cgi-bin/browse-edgar?CIK=0001568651&owner=exclude',
              text: 'SEC EDGAR \u2014 Oscar Health, Inc. company filings (business address)',
            },
          ],
          [
            {
              href: 'https://commons.wikimedia.org/wiki/File:One_Hudson_Square_Aug_2025_01.jpg',
              text: 'Wikimedia Commons \u2014 One Hudson Square Aug 2025 01.jpg by Epicgenius, CC BY-SA 4.0',
            },
          ],
        ],
      },
    ],
  },
  {
    "slug": "vail-resorts-data-breach-december-2026",
    "title": "Vail Resorts Leak Adds 8.9 Million Email Addresses to Have I Been Pwned",
    "seoTitle": "Vail Resorts Data Breach: 8.9 Million Email Addresses Exposed (Dec. 2026)",
    "section": "news",
    "category": "News",
    "placeholder": false,
    "thumb": "vailResortsBreach",
    "caption": "Vail Resorts headquarters at 390 Interlocken Crescent in Broomfield, Colorado, in May 2020. Photo: Xnatedawgx / Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Cropped, cut out and converted to black and white. The photo is not from this incident.",
    "incident": {
      "eyebrow": "The incident",
      "status": "Data published",
      "title": "Vail Resorts data breach",
      "subtitle": "Have I Been Pwned added data that it says the Inception extortion group published",
      "facts": [
        {
          "label": "Added to Have I Been Pwned",
          "value": "Dec. 30, 2026, 9:30 a.m. Eastern"
        },
        {
          "label": "Email addresses",
          "value": "8,945,406 unique addresses, according to Have I Been Pwned"
        },
        {
          "label": "Data exposed",
          "value": "Varies by person: contact details, dates of birth, family members\u2019 names, Epic Pass purchases, partial credit card data and other information; some employee records include job titles and pay rates"
        },
        {
          "label": "What Vail Resorts confirmed",
          "value": "An unauthorized party accessed a limited portion of its computer systems. The company says it contained the incident, notified law enforcement and continued normal operations"
        }
      ],
      "servicesLabel": "What to do",
      "services": [
        "Check your email addresses on Have I Been Pwned",
        "Watch for phishing about Epic Pass, ski trips, payroll or taxes",
        "Monitor card and bank statements",
        "Use unique passwords and turn on two-factor authentication"
      ],
      "note": "Based on Have I Been Pwned and Vail Resorts statements reported by Vail Daily. The email count is from Have I Been Pwned, not from Vail Resorts."
    },
    "timelineLabel": "Timeline (2026, Eastern time)",
    "timeline": [
      {
        "date": "Dated Dec. 3",
        "title": "Inception listing recorded",
        "text": "RansomLook\u2019s record of an Inception leak-site listing for Vail Resorts is dated Dec. 3. The group claimed 270 GB in 154,595 files."
      },
      {
        "date": "Wed., Dec. 16",
        "title": "Vail Daily obtains staff email",
        "text": "Vail Daily obtains an email from Chief Information Officer Chris Smith telling employees that an unauthorized party accessed a limited portion of the company\u2019s systems."
      },
      {
        "date": "Wed., Dec. 23",
        "title": "Vail Daily reports the breach",
        "text": "Vail Daily publishes the company\u2019s confirmation and a spokesperson\u2019s statement that federal law enforcement was notified and the investigation continued."
      },
      {
        "date": "Mon., Dec. 28",
        "title": "Scope still unconfirmed by company",
        "text": "WGME reports that Vail Resorts had not said whether customer or employee information was taken."
      },
      {
        "date": "Dec. 30, 9:30 a.m. ET",
        "title": "Have I Been Pwned adds the leak",
        "text": "Have I Been Pwned adds 8,945,406 unique email addresses and says Inception published the data on its leak site."
      }
    ],
    "author": "Jamiah McQuiller",
    "date": "2026-12-31",
    "readTime": 5,
    "dek": "The breach-notification service added 8,945,406 unique email addresses on Dec. 30 from data it says the Inception extortion group published. Some records include Epic Pass purchases, partial credit card data and employee pay rates.",
    "seoDescription": "Have I Been Pwned added 8,945,406 email addresses from the Vail Resorts leak on Dec. 30, 2026. What was exposed, what Vail confirmed and what to do.",
    "tags": [
      "vail resorts",
      "data breach",
      "epic pass",
      "have i been pwned",
      "phishing",
      "michigan",
      "extortion"
    ],
    "body": [
      {
        "type": "p",
        "text": [
          {
            "href": "https://haveibeenpwned.com/Breach/Vail",
            "text": "Have I Been Pwned"
          },
          " added 8,945,406 unique email addresses from a Vail Resorts data leak at 9:30 a.m. Eastern on Wednesday, Dec. 30, 2026. The breach-notification service says the extortion group Inception published the data on its leak site. The exposed information varies by person and, for some, includes dates of birth, family members\u2019 names, Epic Pass purchases and partial credit card data. Have I Been Pwned marks the breach as verified."
        ]
      },
      {
        "type": "p",
        "text": [
          "Vail Resorts has confirmed that an unauthorized party got into part of its computer systems. In the company statements reported by ",
          {
            "href": "https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/",
            "text": "Vail Daily"
          },
          " on Dec. 23 and ",
          {
            "href": "https://wgme.com/news/i-team/vail-resorts-data-incident-puts-new-england-customers-and-employees-on-alert",
            "text": "WGME"
          },
          " on Dec. 28, the company did not say whose information had been taken or how many people were affected."
        ]
      },
      {
        "type": "h2",
        "text": "What happened"
      },
      {
        "type": "p",
        "text": [
          "The leak-site tracker ",
          {
            "href": "https://www.ransomlook.io/group/inception",
            "text": "RansomLook"
          },
          " has a record dated Dec. 3, 2026, of Inception listing Vail Resorts on its leak site. Inception claimed to have 270 GB of data in 154,595 files, including employee compensation and payroll data and customer emails, and threatened to make the data available for download unless the company made contact. The size and file count are the group\u2019s claims."
        ]
      },
      {
        "type": "p",
        "text": "Have I Been Pwned says Inception later published the data. Its public breach page dates the breach to December 2026 without giving a specific day."
      },
      {
        "type": "h2",
        "text": "What Vail Resorts confirmed"
      },
      {
        "type": "p",
        "text": [
          "In an email to employees that ",
          {
            "href": "https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/",
            "text": "Vail Daily"
          },
          " obtained on Dec. 16, Vail Resorts Chief Information Officer Chris Smith wrote that \u201can unauthorized party accessed a limited portion of our computer systems. This was part of a broader campaign that targeted dozens of other major companies.\u201d Vail Daily published its report on Dec. 23."
        ]
      },
      {
        "type": "p",
        "text": "Smith said the company\u2019s information security systems detected the activity, and that its teams contained it and notified law enforcement. \u201cThe incident did not impact our critical systems or operations, and both mountain and business operations continued as usual,\u201d he wrote. He added that the company was reviewing and reinforcing its security measures."
      },
      {
        "type": "p",
        "text": [
          "Lee Nielsen, Vail Resorts\u2019 senior manager of communications, told Vail Daily that the company had notified federal law enforcement and was continuing to investigate. On Dec. 28, ",
          {
            "href": "https://wgme.com/news/local/vail-resorts-probes-data-breach-with-possible-impact-on-new-england-staff-and-guests",
            "text": "WGME"
          },
          " reported that Vail still had not said how many people may have had their data accessed or what information was involved."
        ]
      },
      {
        "type": "h2",
        "text": "Who and what is affected"
      },
      {
        "type": "p",
        "text": "The 8,945,406 figure counts unique email addresses. It is not a number of affected people confirmed by Vail Resorts. According to Have I Been Pwned, the data set includes email addresses and, depending on the person:"
      },
      {
        "type": "list",
        "items": [
          "Names, family members\u2019 names, genders and dates of birth.",
          "Phone numbers and physical addresses.",
          "Survey responses and purchases, including Epic Pass purchases.",
          "Partial credit card data.",
          "Estimated income bands, in some guest records.",
          "Job titles and pay rates, in employee records."
        ]
      },
      {
        "type": "p",
        "text": [
          "Vail Resorts also owns a ski resort in Michigan. Its ",
          {
            "href": "https://www.sec.gov/Archives/edgar/data/812011/000081201126000049/mtn-20260731.htm",
            "text": "2026 annual report"
          },
          ", filed with the Securities and Exchange Commission on Sept. 28, lists Mount Brighton, Michigan, as an owned resort, and the ",
          {
            "href": "https://www.mtbrighton.com/",
            "text": "Mt. Brighton website"
          },
          " carries a 2026 copyright notice for Vail Resorts Management Company. Have I Been Pwned does not break the exposed data down by resort or state, so its description does not show how many Michigan residents or Mt. Brighton visitors, if any, are included."
        ]
      },
      {
        "type": "p",
        "text": "Have I Been Pwned\u2019s list of compromised data does not include passwords, Social Security numbers or full credit card numbers. That is the scope of the service\u2019s listing, not a confirmation from Vail Resorts that none of that information was taken."
      },
      {
        "type": "h2",
        "text": "What is still unknown"
      },
      {
        "type": "list",
        "items": [
          "When the intruder got in, when Vail Resorts detected it, and how the intruder gained access.",
          "Whether the intrusion was carried out by Inception. The company statements quoted by Vail Daily and WGME do not name an attacker.",
          "How many people Vail Resorts itself considers affected.",
          "When affected people will be notified and whether Vail Resorts will offer credit monitoring or other assistance.",
          "The date Inception first published the data."
        ]
      },
      {
        "type": "h2",
        "text": "What to do now"
      },
      {
        "type": "list",
        "items": [
          [
            "Check your email. Enter your address directly at ",
            {
              "href": "https://haveibeenpwned.com/",
              "text": "Have I Been Pwned"
            },
            " and look for Vail Resorts. Also check any other email address you used for an Epic Pass purchase, a resort booking or a survey. You can ",
            {
              "href": "https://haveibeenpwned.com/NotifyMe",
              "text": "sign up for notifications"
            },
            " about future breaches."
          ],
          [
            "Watch for phishing about Epic Pass and ski trips. Treat unexpected emails, texts or calls about an Epic Pass renewal, lift tickets, a refund, a hotel reservation or a breach notice with suspicion. A message that includes your name, a relative\u2019s name or details of a purchase is not necessarily genuine. Open the official website or app yourself. The ",
            {
              "href": "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams",
              "text": "Federal Trade Commission"
            },
            " advises contacting a company using a phone number or website you know is real rather than information in a suspicious message."
          ],
          "Monitor your cards and bank accounts. Review your statements and enable transaction alerts if your bank offers them. If you see a charge you do not recognize, call the number on the back of your card.",
          "Secure your accounts. Use a unique password for your resort account and your email, change any password you have reused, and turn on two-factor authentication where it is available.",
          "If you work or worked for Vail Resorts, be careful with messages about payroll and taxes. Vail Daily reported advice from DataBreach.com that current and former employees watch for phishing about payroll, benefits or tax documents. Smith told employees that \u201cnobody in the company will ever call or text you to request that you enter or update your login credentials.\u201d",
          [
            "Keep an eye on your credit. Because dates of birth and addresses are among the exposed data, reviewing your credit reports is a reasonable precaution. The ",
            {
              "href": "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/",
              "text": "Consumer Financial Protection Bureau"
            },
            " provides information about credit reports and scores. If you find signs of identity theft, report it at ",
            {
              "href": "https://www.identitytheft.gov/",
              "text": "IdentityTheft.gov"
            },
            "."
          ]
        ]
      },
      {
        "type": "p",
        "text": "If you receive a message that claims to be from Vail Resorts about this breach, verify it through the company\u2019s official website before sharing any information."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          [
            {
              "href": "https://haveibeenpwned.com/Breach/Vail",
              "text": "Have I Been Pwned: Vail Resorts data breach"
            }
          ],
          [
            {
              "href": "https://haveibeenpwned.com/api/v3/breach/Vail",
              "text": "Have I Been Pwned: structured breach record for Vail Resorts"
            }
          ],
          [
            {
              "href": "https://www.vaildaily.com/news/current-and-former-vail-resorts-employees-should-be-on-high-alert-following-data-breach/",
              "text": "Vail Daily: Current and former Vail Resorts\u2019 employees should be on high alert following data breach (Dec. 23, 2026)"
            }
          ],
          [
            {
              "href": "https://wgme.com/news/i-team/vail-resorts-data-incident-puts-new-england-customers-and-employees-on-alert",
              "text": "WGME: Vail Resorts data incident puts New England customers and employees on alert (Dec. 28, 2026)"
            }
          ],
          [
            {
              "href": "https://wgme.com/news/local/vail-resorts-probes-data-breach-with-possible-impact-on-new-england-staff-and-guests",
              "text": "WGME: Vail Resorts probes data breach with possible impact on New England staff and guests (Dec. 28, 2026)"
            }
          ],
          [
            {
              "href": "https://www.ransomlook.io/group/inception",
              "text": "RansomLook: Inception leak-site records"
            }
          ],
          [
            {
              "href": "https://www.sec.gov/Archives/edgar/data/812011/000081201126000049/mtn-20260731.htm",
              "text": "Vail Resorts: 2026 annual report (Form 10-K), U.S. Securities and Exchange Commission"
            }
          ],
          [
            {
              "href": "https://www.mtbrighton.com/",
              "text": "Mt. Brighton official website"
            }
          ],
          [
            {
              "href": "https://consumer.ftc.gov/articles/how-recognize-avoid-phishing-scams",
              "text": "Federal Trade Commission: How to recognize and avoid phishing scams"
            }
          ],
          [
            {
              "href": "https://www.consumerfinance.gov/consumer-tools/credit-reports-and-scores/",
              "text": "Consumer Financial Protection Bureau: Credit reports and scores"
            }
          ],
          [
            {
              "href": "https://www.identitytheft.gov/",
              "text": "IdentityTheft.gov"
            }
          ],
          [
            {
              "href": "https://commons.wikimedia.org/wiki/File:Vail_Resorts,_390_Interlocken_Crescent_2020-05-12.jpg",
              "text": "Wikimedia Commons: Vail Resorts, 390 Interlocken Crescent, May 12, 2020, by Xnatedawgx"
            }
          ],
          [
            {
              "href": "https://creativecommons.org/licenses/by-sa/4.0/",
              "text": "Creative Commons Attribution-ShareAlike 4.0 International license"
            }
          ]
        ]
      }
    ]
  },
  {
    "slug": "wayne-county-circuit-court-cyberattack-january-2027",
    "title": "Wayne County Court Cyberattack Delays Jury Trials Through Jan. 15",
    "seoTitle": "Wayne County Third Circuit Court Cyberattack: Jury Trials Delayed",
    "section": "news",
    "category": "News",
    "placeholder": false,
    "thumb": "wayneCountyCircuitCourt",
    "caption": "The Coleman A. Young Municipal Center in Detroit, one of the Third Judicial Circuit Court’s locations, in January 2026. Photo: 42-BRT / Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Cropped, cut out and converted to black and white. The photo is not from this incident.",
    "incident": {
      "eyebrow": "The incident",
      "status": "Systems still down",
      "title": "Third Judicial Circuit Court",
      "subtitle": "Wayne County, Michigan — cyberattack during the holiday break",
      "facts": [
        {
          "label": "Reported date",
          "value": "Dec. 30, 2026, according to officials cited by CBS Detroit and the Detroit News; a Dec. 31 court post referred to Tuesday"
        },
        {
          "label": "Court",
          "value": "Wayne County’s main trial court in Detroit, handling about 60,000 cases a year"
        },
        {
          "label": "Jury trials",
          "value": "All jury trials adjourned from Jan. 4 through Jan. 15, 2027"
        },
        {
          "label": "Reopening plan",
          "value": "Most business operations on Tuesday, Jan. 5, 2027, at 8:30 a.m. Eastern"
        },
        {
          "label": "Data exposure",
          "value": "Not disclosed"
        }
      ],
      "servicesLabel": "Services reported down",
      "services": [
        "Court website",
        "Court phone system",
        "Court-wide email"
      ],
      "note": "Based on the court’s temporary website update of Dec. 31, 2026, the court’s posts on X, and reporting by CBS Detroit and the Detroit News."
    },
    "timelineLabel": "Timeline (December 2026, Eastern time)",
    "timeline": [
      {
        "date": "Mon., Dec. 28",
        "title": "Holiday break begins",
        "text": "The court’s previously scheduled holiday break begins. The break runs through Sunday, Jan. 3, 2027."
      },
      {
        "date": "Wed., Dec. 30, 1:23 p.m. ET",
        "title": "Court announces cyberattack on X",
        "text": "The court says it has been targeted by a cyberattack and that court systems are down. Officials told news outlets the attack happened Wednesday; a later court post referred to Tuesday."
      },
      {
        "date": "Thu., Dec. 31, 3:36 p.m. ET",
        "title": "Court links temporary website",
        "text": "The court says it is continuing to address the cyberattack and is posting daily updates on a temporary website."
      },
      {
        "date": "Thu., Dec. 31, 3:46 p.m. ET",
        "title": "Court posts changed schedule on X",
        "text": "The court says it will close for all non-essential business on Jan. 4 and plans to reopen for most operations on Jan. 5 at 8:30 a.m. All jury trials from Jan. 4 through Jan. 15 are adjourned."
      },
      {
        "date": "Thu., Dec. 31, 4:41 p.m. ET",
        "title": "Court posts guidance for jurors and filings",
        "text": "The court says jurors summoned for jury trials through Jan. 15 do not need to report. The Wayne County Clerk’s Office will open at 8 a.m. on Jan. 4 for in-person filings."
      }
    ],
    "author": "Jamiah McQuiller",
    "date": "2027-01-01",
    "readTime": 6,
    "dek": "A cyberattack took the website, phones and email of Michigan’s largest circuit court offline during the holiday break. All jury trials from Jan. 4 through Jan. 15 are adjourned, and the court plans to reopen for most business on Jan. 5.",
    "seoDescription": "A cyberattack took Wayne County’s Third Circuit Court website, phones and email offline. What the court confirmed, which jury trials are delayed and where to find updates.",
    "tags": [
      "wayne county",
      "third circuit court",
      "detroit",
      "michigan",
      "cyberattack",
      "courts",
      "phishing"
    ],
    "body": [
      {
        "type": "p",
        "text": [
          "Wayne County’s Third Judicial Circuit Court in Detroit was targeted in a cyberattack on Wednesday, Dec. 30, 2026, officials said, taking its website, phone system and email offline during the court’s holiday break (",
          {
            "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
            "text": "CBS Detroit"
          },
          "). On Thursday, Dec. 31, the court adjourned all jury trials from Jan. 4 through Jan. 15, 2027, and said it planned to reopen for most business on Tuesday, Jan. 5, at 8:30 a.m. Eastern (",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "Detroit News"
          },
          ")."
        ]
      },
      {
        "type": "p",
        "text": [
          "The court handles about 60,000 cases a year, including civil disputes, felony criminal cases and family matters, according to ",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "the Detroit News"
          },
          ". CBS Detroit describes it as Michigan’s largest circuit court, with 60 judges (",
          {
            "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
            "text": "CBS Detroit"
          },
          "). This article reflects the court’s statements and local reporting available on the morning of Friday, Jan. 1, 2027. All times are Eastern."
        ]
      },
      {
        "type": "h2",
        "text": "What happened"
      },
      {
        "type": "p",
        "text": [
          "At 1:23 p.m. on Dec. 30, the court posted on X that it had been targeted by a cyberattack and that court systems were down and inaccessible (",
          {
            "href": "https://x.com/3rdccorg/status/2138340314947445193",
            "text": "court post"
          },
          "). In its Wednesday statement, the court said: “Court systems, including our website, court phone system, and court-wide email, are currently down and inaccessible. We are aware of the issue and are working to identify a solution” (",
          {
            "href": "https://www.michiganpublic.org/politics-government/2026-12-30/cyberattack-shuts-down-wayne-county-courts-website-communication-systems",
            "text": "Michigan Public"
          },
          "). The ",
          {
            "href": "https://www.freep.com/story/news/local/michigan/wayne/2026/12/30/wayne-county-courts-cyberattack/93427618007/",
            "text": "Detroit Free Press"
          },
          " also reported that day that the website, phones and email were inaccessible."
        ]
      },
      {
        "type": "p",
        "text": [
          "The accounts differ on when the attack happened. CBS Detroit and the Detroit News reported that the attack occurred on Wednesday, Dec. 30 (",
          {
            "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
            "text": "CBS Detroit"
          },
          "; ",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "Detroit News"
          },
          "). In a post at 3:36 p.m. on Thursday, Dec. 31, the court referred to “the cyberattack that we experienced on Tuesday,” which would have been Dec. 29 (",
          {
            "href": "https://x.com/3rdccorg/status/2138736160138543513",
            "text": "court post"
          },
          "). None of those sources explains the difference or gives a time when the attack began."
        ]
      },
      {
        "type": "p",
        "text": [
          "The court was already closed for a scheduled holiday break that began Dec. 28 and runs through Sunday, Jan. 3 (",
          {
            "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
            "text": "CBS Detroit"
          },
          "; ",
          {
            "href": "https://www.thirdcircuitcourtmi.gov/",
            "text": "court temporary website"
          },
          "). It had been due to reopen on Monday, Jan. 4. On Thursday, the court said it would instead be closed for all non-essential business that Monday as it addressed the attack (",
          {
            "href": "https://x.com/3rdccorg/status/2138738518260130177",
            "text": "court post"
          },
          ")."
        ]
      },
      {
        "type": "h2",
        "text": "What the court confirmed"
      },
      {
        "type": "p",
        "text": [
          "Spokesperson Mike Scott said the court was aware of the attack and was “working to identify a solution,” ",
          {
            "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
            "text": "CBS Detroit"
          },
          " reported. Scott also said:"
        ]
      },
      {
        "type": "quote",
        "text": "“The Court continues to prioritize essential operations and matters requiring timely attention while working to resolve these technical difficulties. We are committed to addressing urgent matters and minimizing impacts on the public.” — Mike Scott, quoted by CBS Detroit"
      },
      {
        "type": "p",
        "text": [
          "On Thursday, officials said services were still down and that they had created a temporary website (",
          {
            "href": "https://www.cbsnews.com/detroit/news/jury-adjourned-through-wayne-county-3rd-circuit-court-cyberattack/",
            "text": "CBS Detroit"
          },
          "). When checked on Jan. 1, that ",
          {
            "href": "https://www.thirdcircuitcourtmi.gov/",
            "text": "temporary website"
          },
          ", which carried a Dec. 31 update, still described the website, phone system and court-wide email as down and inaccessible. The court said it would post updates there daily (",
          {
            "href": "https://x.com/3rdccorg/status/2138736160138543513",
            "text": "court post"
          },
          ")."
        ]
      },
      {
        "type": "p",
        "text": [
          "Wayne County Prosecutor Kym Worthy told the Detroit News she had “full confidence the court will handle this effectively.” She added: “We will work closely with them once this is resolved to bring justice to our victims and survivors” (",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "Detroit News"
          },
          ")."
        ]
      },
      {
        "type": "p",
        "text": [
          "A cyberattack on Wayne County in 2024 took down the county website for several days and affected the county jail’s information system, ",
          {
            "href": "https://www.michiganpublic.org/politics-government/2026-12-30/cyberattack-shuts-down-wayne-county-courts-website-communication-systems",
            "text": "Michigan Public"
          },
          " noted. The reports cited here do not establish a connection between that attack and the current one."
        ]
      },
      {
        "type": "h2",
        "text": "Who and what is affected"
      },
      {
        "type": "p",
        "text": [
          "The court operates from several Detroit locations, including the Coleman A. Young Municipal Center, the Wayne County Criminal Justice Center and the Penobscot Building. Its family matters include divorce, child custody, child support and juvenile proceedings. More than half of its cases in 2025 came from its family and juvenile divisions (",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "Detroit News"
          },
          ")."
        ]
      },
      {
        "type": "list",
        "items": [
          [
            "Jurors: All Third Circuit Court jury trials from Jan. 4 through Jan. 15 have been adjourned. Jurors summoned for jury trials through Jan. 15 do not need to report and may be summoned later (",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "court temporary website"
            },
            ")."
          ],
          [
            "Litigants and other court users: The court’s website, phone system and court-wide email were inaccessible. The court says it continues to prioritize essential operations and urgent matters (",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "court temporary website"
            },
            ")."
          ],
          [
            "Attorneys and people filing documents: The Wayne County Clerk’s Office will open at 8 a.m. on Monday, Jan. 4, to help residents with in-person court filings (",
            {
              "href": "https://www.cbsnews.com/detroit/news/jury-adjourned-through-wayne-county-3rd-circuit-court-cyberattack/",
              "text": "CBS Detroit"
            },
            "; ",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "court temporary website"
            },
            ")."
          ]
        ]
      },
      {
        "type": "h2",
        "text": "What readers should do"
      },
      {
        "type": "list",
        "items": [
          [
            "Check for updates on the court’s ",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "temporary website"
            },
            ", which the court linked from its ",
            {
              "href": "https://x.com/3rdccorg/status/2138736160138543513",
              "text": "official X account"
            },
            ", or on the court’s ",
            {
              "href": "https://www.facebook.com/3rdccorg/",
              "text": "Facebook"
            },
            ", ",
            {
              "href": "https://www.linkedin.com/company/wayne-county-third-circuit-court",
              "text": "LinkedIn"
            },
            " and ",
            {
              "href": "https://x.com/3rdccorg",
              "text": "X"
            },
            " accounts. The court named these channels for further updates on its operational status."
          ],
          [
            "If you were summoned for a Third Circuit Court jury trial through Jan. 15, you do not need to report, according to the court. Those jurors may be summoned later (",
            {
              "href": "https://x.com/3rdccorg/status/2138752311627296817",
              "text": "court post"
            },
            ")."
          ],
          [
            "If you need to file documents in person, arrange an appointment with the ",
            {
              "href": "https://www.waynecountymi.gov/Government/Elected-Officials/Clerk",
              "text": "Wayne County Clerk’s Office"
            },
            ". The court’s temporary website says appointments are required for in-person services (",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "court temporary website"
            },
            "), while a later court post on X said appointments are “preferred” (",
            {
              "href": "https://x.com/3rdccorg/status/2138752311627296817",
              "text": "court post"
            },
            ")."
          ],
          [
            "General precaution: If you have another type of hearing, check with your attorney, if you have one, and follow official court updates before assuming your hearing has changed. The court’s notice specifically addresses jury trials and does not announce any extension of filing deadlines (",
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "court temporary website"
            },
            ")."
          ]
        ]
      },
      {
        "type": "h2",
        "text": "General advice on scam calls and emails"
      },
      {
        "type": "p",
        "text": [
          "The court statements cited here do not report scam calls or emails connected to this attack. As a general precaution, be wary of unexpected messages from anyone claiming to represent the court or the county clerk. The ",
          {
            "href": "https://consumer.ftc.gov/consumer-alerts/2023/07/best-way-protect-your-information-scammers-recognize-phishing-scam",
            "text": "Federal Trade Commission"
          },
          " advises people not to click links in suspicious emails or texts. Instead, contact the organization through a website you know is real, or look up its phone number yourself rather than using a number in the message. Do not give passwords or payment information to someone whose identity you have not verified."
        ]
      },
      {
        "type": "h2",
        "text": "What is still unknown"
      },
      {
        "type": "p",
        "text": [
          "The Detroit News reported on Dec. 31 that officials had not disclosed what happened or what information may have been compromised (",
          {
            "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
            "text": "Detroit News"
          },
          "). The following questions remain unanswered in the court’s public notices and the reporting cited here:"
        ]
      },
      {
        "type": "list",
        "items": [
          [
            "Who carried out the attack, how they gained access, and what type of attack it was, including whether ransomware was involved. ",
            {
              "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
              "text": "CBS Detroit"
            },
            " said it was unclear who was behind the attack."
          ],
          [
            "Whether any court records or personal information were accessed or taken (",
            {
              "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
              "text": "Detroit News"
            },
            ")."
          ],
          "When exactly the attack began, including whether it began on Tuesday, Dec. 29, or Wednesday, Dec. 30.",
          [
            "When the website, phone system and email will be restored. ",
            {
              "href": "https://www.clickondetroit.com/news/local/2026/12/31/third-judicial-court-systems-remain-inaccessible-following-cyberattack/",
              "text": "WDIV/ClickOnDetroit"
            },
            " reported on Dec. 31 that the court had not specified a restoration time."
          ],
          "Which agencies, if any, are investigating.",
          "Whether non-jury hearings will go ahead as scheduled, whether any filing deadlines will change, and when adjourned jury trials will be rescheduled."
        ]
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          [
            {
              "href": "https://www.thirdcircuitcourtmi.gov/",
              "text": "Third Judicial Circuit of Michigan: temporary website update (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://x.com/3rdccorg/status/2138340314947445193",
              "text": "Third Circuit Court on X: initial cyberattack announcement (Dec. 30, 2026)"
            }
          ],
          [
            {
              "href": "https://x.com/3rdccorg/status/2138736160138543513",
              "text": "Third Circuit Court on X: temporary website announcement (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://x.com/3rdccorg/status/2138738518260130177",
              "text": "Third Circuit Court on X: closure and adjournment of jury trials (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://x.com/3rdccorg/status/2138752311627296817",
              "text": "Third Circuit Court on X: instructions for jurors and court filings (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://www.waynecountymi.gov/Government/Elected-Officials/Clerk",
              "text": "Wayne County Clerk’s Office"
            }
          ],
          [
            {
              "href": "https://www.cbsnews.com/detroit/news/wayne-county-3rd-circuit-court-targeted-cyberattack/",
              "text": "CBS Detroit: Wayne County’s Third Circuit Court targeted in cyberattack, officials say (updated Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://www.cbsnews.com/detroit/news/jury-adjourned-through-wayne-county-3rd-circuit-court-cyberattack/",
              "text": "CBS Detroit: Jury trials at Wayne County’s 3rd Circuit Court adjourned through Jan. 15 amid cyberattack (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://www.detroitnews.com/story/news/local/wayne-county/2026/12/31/wayne-county-circuit-court-delays-trials-after-cyberattack/93440975007/",
              "text": "The Detroit News: Cyberattack on Wayne County Circuit Court will delay jury trials (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://www.michiganpublic.org/politics-government/2026-12-30/cyberattack-shuts-down-wayne-county-courts-website-communication-systems",
              "text": "Michigan Public: Cyberattack on Wayne County court delays jury trials (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://www.freep.com/story/news/local/michigan/wayne/2026/12/30/wayne-county-courts-cyberattack/93427618007/",
              "text": "Detroit Free Press: Cyberattack hits Wayne County courts (Dec. 30, 2026)"
            }
          ],
          [
            {
              "href": "https://www.clickondetroit.com/news/local/2026/12/31/third-judicial-court-systems-remain-inaccessible-following-cyberattack/",
              "text": "WDIV/ClickOnDetroit: Third Judicial court systems remain inaccessible following cyberattack (Dec. 31, 2026)"
            }
          ],
          [
            {
              "href": "https://consumer.ftc.gov/consumer-alerts/2023/07/best-way-protect-your-information-scammers-recognize-phishing-scam",
              "text": "Federal Trade Commission: The best way to protect your information from scammers? Recognize a phishing scam"
            }
          ],
          [
            {
              "href": "https://commons.wikimedia.org/wiki/File:Coleman_A._Young_Municipal_Center_in_snow,_from_across_Jefferson_(1).jpg",
              "text": "Wikimedia Commons: Coleman A. Young Municipal Center in snow, from across Jefferson (1), by 42-BRT"
            }
          ],
          [
            {
              "href": "https://creativecommons.org/licenses/by-sa/4.0/",
              "text": "Creative Commons Attribution-ShareAlike 4.0 International license"
            }
          ]
        ]
      }
    ]
  },
  {
    "slug": "anthropic-claude-sift-chat-titles-january-2027",
    "title": "Anthropic Sent Claude Chat Titles to Sift",
    "seoTitle": "Anthropic Sent Claude Chat Titles to Sift: What Happened and What to Do",
    "section": "news",
    "category": "News",
    "placeholder": false,
    "hideFromSection": true,
    "thumb": "anthropicClaudeSift",
    "caption": "500 Howard Street in San Francisco, the building that houses Anthropic\u2019s headquarters, photographed in January 2020, when Slack occupied it. Photo: HaeB / Wikimedia Commons, CC BY-SA 4.0 (https://creativecommons.org/licenses/by-sa/4.0/). Cropped, cut out and converted to black and white. The photo is not from this incident.",
    "incident": {
      "eyebrow": "The incident",
      "status": "Investigating",
      "title": "Claude titles sent to Sift",
      "subtitle": "Anthropic says it unintentionally shared data with its fraud-prevention vendor",
      "facts": [
        {
          "label": "Disclosed",
          "value": "Dec. 31, 2026, Eastern time"
        },
        {
          "label": "Period",
          "value": "June 2024 to December 2026 on Claude\u2019s website and Claude Desktop"
        },
        {
          "label": "Scope",
          "value": "All plans on Claude\u2019s website and Claude Desktop, plus Claude Code and Claude Duet on some platforms"
        },
        {
          "label": "Data shared",
          "value": "Chat, project and artifact titles; page addresses, which could contain prompts or search text; in limited cases, mobile location data"
        },
        {
          "label": "Not shared",
          "value": "Full conversations, and API requests and responses, according to Anthropic"
        },
        {
          "label": "Deletion",
          "value": "Sift is working with Anthropic to delete the relevant data; no completion date given"
        }
      ],
      "servicesLabel": "What to do",
      "services": [
        "Update Claude on iOS or Android to version 1.260709 or later",
        "Refresh any open Claude or Claude Duet tabs",
        "Restart Claude Desktop"
      ],
      "note": "Based on Anthropic\u2019s Claude Help Center notice. Anthropic has not stated how many users were affected and says it is continuing to investigate."
    },
    "timelineLabel": "Timeline (Eastern time)",
    "timeline": [
      {
        "date": "June 2024",
        "title": "Sharing begins",
        "text": "Anthropic says chat, project and artifact titles from Claude on the web and Claude Desktop, on all plans, were sent to Sift starting in June 2024."
      },
      {
        "date": "September 2025\u2013July 2026",
        "title": "Mobile location",
        "text": "If users had granted the Claude mobile app location access, Sift may have collected device locations on apps released during this period."
      },
      {
        "date": "Dec. 30, 2026, 9:12 p.m. ET",
        "title": "Researcher reports the issue",
        "text": "David Bellamy posts on X that files cached by Claude Desktop on his Mac showed his private chat titles being sent to Sift."
      },
      {
        "date": "Dec. 31, 2026, 9:04 p.m. ET",
        "title": "Anthropic explains the sharing",
        "text": "The Claude Help Center notice is updated to describe an unintentional disclosure. Anthropic says full conversations were not shared and that Sift is working to delete the data."
      },
      {
        "date": "Dec. 31, 2026, 9:24 p.m. ET",
        "title": "Engineering chief apologizes",
        "text": "Rahul Patil apologizes for two privacy incidents and says Anthropic was too slow to communicate with users. He promises privacy principles and vendor audits."
      }
    ],
    "author": "Jamiah McQuiller",
    "date": "2027-01-02",
    "readTime": 6,
    "dek": "The sharing affected Claude on the web and Claude Desktop, across all plans, from June 2024 to December 2026. Anthropic says full conversations were not shared, but titles could quote users\u2019 prompts.",
    "seoDescription": "Anthropic says it unintentionally sent Claude chat, project and artifact titles to Sift from June 2024 to December 2026. What was shared, who was affected and what to do.",
    "tags": [
      "anthropic",
      "claude",
      "sift",
      "privacy",
      "data sharing",
      "location data",
      "ai"
    ],
    "body": [
      {
        "type": "p",
        "text": [
          {
            "href": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
            "text": "Anthropic"
          },
          " has acknowledged that it unintentionally sent the titles of Claude users\u2019 chats, projects and artifacts to Sift, a vendor it uses to detect fake accounts and fraud. On Claude\u2019s website and in Claude Desktop, the sharing ran from June 2024 to December 2026 and covered all plans. The company says full conversations were not shared."
        ]
      },
      {
        "type": "p",
        "text": "The help center notice also covers page addresses and, in limited cases, mobile location data. \u201cSift doesn\u2019t need all this data, and we shouldn\u2019t have sent it,\u201d Anthropic wrote. It says it is fixing the issue for all users and that Sift is working with it to promptly delete the relevant data."
      },
      {
        "type": "h2",
        "text": "What happened"
      },
      {
        "type": "p",
        "text": [
          "The issue became public after AI researcher David Bellamy posted on X at 9:12 p.m. Eastern on Wednesday, Dec. 30, 2026. ",
          {
            "href": "https://x.com/DavidRBellamy/status/2138458339247833340",
            "text": "Bellamy wrote"
          },
          " that Claude Desktop\u2019s local cache on his Mac showed hundreds of background requests to Sift. According to his post, those requests carried his Claude account ID, a hardware fingerprint of his Mac, specific chat addresses and the titles of his private conversations, including titles describing personal health questions and other sensitive topics."
        ]
      },
      {
        "type": "p",
        "text": "The Claude Help Center notice records its last update at 9:04 p.m. Eastern on Thursday, Dec. 31, 2026. Anthropic says only that it discovered the problem \u201crecently.\u201d Its notice does not explain the technical cause."
      },
      {
        "type": "p",
        "text": [
          "Twenty minutes later, at 9:24 p.m. Eastern on Dec. 31, Anthropic\u2019s official X account published ",
          {
            "href": "https://x.com/AnthropicAI/status/2138823724597948788",
            "text": "an apology from Rahul Patil"
          },
          ", who leads engineering at the company. Patil said he wanted to \u201cpersonally apologize\u201d for mistakes involving user privacy and the company\u2019s anti-fraud systems. His apology covered two privacy incidents disclosed that week."
        ]
      },
      {
        "type": "p",
        "text": "\u201cWe disclosed two privacy incidents in the past week, you probably read about them somewhere else before you heard from us directly, and we were too slow in our communication with you,\u201d Patil wrote."
      },
      {
        "type": "p",
        "text": [
          "Both Anthropic timestamps fall on Jan. 1, 2027, in Coordinated Universal Time (UTC). ",
          {
            "href": "https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy",
            "text": "The Next Web"
          },
          ", which first reported on Bellamy\u2019s findings on Dec. 31, said the help center notice appeared early on Friday, European time."
        ]
      },
      {
        "type": "h2",
        "text": "What information Sift received"
      },
      {
        "type": "p",
        "text": [
          "According to ",
          {
            "href": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
            "text": "Anthropic\u2019s notice"
          },
          ", three kinds of information were involved:"
        ]
      },
      {
        "type": "list",
        "items": [
          [
            "Chat, project and artifact titles. Anthropic says most titles are short summaries that Claude generates automatically. Titles can also quote a user\u2019s prompt word for word, and users can edit them."
          ],
          [
            "Page addresses. If someone opened Claude from a link containing a pre-filled prompt, the address may have included that prompt. On Claude Console, page addresses may have included search text, usage filters or the beginning of a prompt from a shared Playground link."
          ],
          [
            "Location, in limited cases. If a user had given the Claude mobile app access to their location, Sift may have collected the device\u2019s location on apps released between September 2025 and July 2026."
          ]
        ]
      },
      {
        "type": "p",
        "text": "Anthropic says full conversations were not shared, and that API requests and responses were not shared. The company also says Sift has assured it that Sift does not use this title data to train its models. That statement about training is Sift\u2019s assurance as relayed by Anthropic."
      },
      {
        "type": "h2",
        "text": "Who and what is affected"
      },
      {
        "type": "p",
        "text": "Anthropic lists the following affected products and periods for shared titles:"
      },
      {
        "type": "list",
        "items": [
          "Claude on the web and Claude Desktop, all plans: June 2024 to December 2026.",
          "Claude Code on the web: January to May 2026.",
          "Claude Code on Claude Desktop: January to December 2026.",
          "Claude Duet on the web and in Claude Desktop: September to December 2026."
        ]
      },
      {
        "type": "p",
        "text": "The company says titles were not shared from the Claude API, Amazon Bedrock, Google Vertex AI, Microsoft Foundry, Claude Code in the terminal, Claude Desktop in third-party mode or Claude for Government. Those exclusions in the notice refer specifically to titles."
      },
      {
        "type": "p",
        "text": "Because Anthropic says all plans were affected on the web and Claude Desktop, organizations that use Claude for work are within the stated scope as well as individual users."
      },
      {
        "type": "h2",
        "text": "What Anthropic says it is doing"
      },
      {
        "type": "p",
        "text": "Anthropic says it is continuing to investigate and will update its help center notice if it discovers any further erroneous data sharing with Sift. It is also auditing the data it shares with all other vendors."
      },
      {
        "type": "p",
        "text": [
          "In ",
          {
            "href": "https://x.com/AnthropicAI/status/2138823724597948788",
            "text": "his apology"
          },
          ", Patil promised a set of privacy principles and said Anthropic is auditing all of its vendor relationships and will report any findings. He also said the company is auditing its own data collection, removing anything it does not need, and increasing staffing and infrastructure investment in this area."
        ]
      },
      {
        "type": "p",
        "text": [
          {
            "href": "https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift",
            "text": "The Verge"
          },
          " reported on Jan. 1 that Anthropic declined to comment further when the publication asked for more information. ",
          {
            "href": "https://gizmodo.com/anthropic-apologizes-for-another-privacy-mishap-while-everyones-celebrating-the-new-year-2000859371",
            "text": "Gizmodo"
          },
          " reported the same day that Anthropic had emailed some users about the issue, citing Business Insider."
        ]
      },
      {
        "type": "h2",
        "text": "What is still unknown"
      },
      {
        "type": "list",
        "items": [
          "How many users, chats, projects or artifacts were affected. Anthropic\u2019s notice does not give a count.",
          "The exact days the sharing started and stopped, why it happened, and when Anthropic first discovered it.",
          "Whether an individual user can check which of their own titles, page addresses or locations reached Sift. The notice does not describe a way to do so.",
          "When Sift will finish deleting the data, and whether Anthropic will confirm publicly that deletion is complete.",
          "Whether anyone other than Anthropic and Sift received or misused the data. The notice does not address this."
        ]
      },
      {
        "type": "h2",
        "text": "What readers should do"
      },
      {
        "type": "p",
        "text": [
          {
            "href": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
            "text": "Anthropic asks users"
          },
          " to take these steps:"
        ]
      },
      {
        "type": "list",
        "items": [
          "On iOS or Android, make sure the Claude app is version 1.260709 or later.",
          "If you use Claude or Claude Duet on the web or in Claude Desktop, refresh any open tabs and restart Claude Desktop."
        ]
      },
      {
        "type": "p",
        "text": "The following are additional precautions, not steps Anthropic requires. Review whether the Claude app on your phone still has location access, and turn that access off if you do not want the app to have it. Going forward, keep sensitive details out of titles you write yourself and out of prompts placed in links, since Anthropic says both kinds of information could be shared."
      },
      {
        "type": "p",
        "text": "Renaming or deleting a chat does not, according to anything in Anthropic\u2019s notice, remove a title that Sift already received. The company says Sift is working with it to delete that data."
      },
      {
        "type": "p",
        "text": "If you administer Claude for an organization, let your privacy or security team know which products were in scope and review the company\u2019s help center page for further updates. If you receive an unexpected message claiming to be about this incident, open Anthropic\u2019s help center directly rather than following a link in the message before sharing any account information."
      },
      {
        "type": "h2",
        "text": "Sources"
      },
      {
        "type": "list",
        "items": [
          [
            {
              "href": "https://support.claude.com/en/articles/19350237-chat-titles-and-location-data-erroneously-shared-with-our-fraud-prevention-provider",
              "text": "Claude Help Center: Chat titles and location data erroneously shared with our fraud prevention provider (updated Dec. 31, 2026, Eastern time)"
            }
          ],
          [
            {
              "href": "https://x.com/AnthropicAI/status/2138823724597948788",
              "text": "Anthropic on X: Rahul Patil\u2019s apology on user privacy and anti-fraud systems (Dec. 31, 2026, Eastern time)"
            }
          ],
          [
            {
              "href": "https://x.com/DavidRBellamy/status/2138458339247833340",
              "text": "David Bellamy on X: Report on Claude Desktop sending chat titles to Sift (Dec. 30, 2026, Eastern time)"
            }
          ],
          [
            {
              "href": "https://thenextweb.com/news/claude-chat-titles-sift-mac-app-bellamy",
              "text": "The Next Web: Anthropic admits Claude sent chat titles to an outside firm for 2.5 years (Dec. 31, 2026; updated Jan. 1, 2027)"
            }
          ],
          [
            {
              "href": "https://www.theverge.com/ai-artificial-intelligence/1063985/anthropic-claude-chat-location-data-sift",
              "text": "The Verge: Anthropic says it \u2018unintentionally\u2019 sent chat and location data to a third party (Jan. 1, 2027)"
            }
          ],
          [
            {
              "href": "https://gizmodo.com/anthropic-apologizes-for-another-privacy-mishap-while-everyones-celebrating-the-new-year-2000859371",
              "text": "Gizmodo: Anthropic Apologizes for Another Privacy Mishap While Everyone\u2019s Celebrating the New Year (Jan. 1, 2027)"
            }
          ],
          [
            {
              "href": "https://www.bizjournals.com/sanfrancisco/news/2026/04/06/anthropic-500-howard-direct-lease.html",
              "text": "San Francisco Business Times: Anthropic strikes deal to remain at 500 Howard for the long term (April 6, 2026)"
            }
          ],
          [
            {
              "href": "https://commons.wikimedia.org/wiki/File:Slack_offices,_Howard_Street,_San_Francisco_(viewed_from_the_south-west,_January_2020).jpg",
              "text": "Wikimedia Commons: Slack offices, Howard Street, San Francisco (viewed from the south-west, January 2020), by HaeB"
            }
          ],
          [
            {
              "href": "https://creativecommons.org/licenses/by-sa/4.0/",
              "text": "Creative Commons Attribution-ShareAlike 4.0 International license"
            }
          ]
        ]
      }
    ]
  }
]

export const PRODUCTS = [
  { slug: 'sample-vulnerability-remediation-report', title: 'Vulnerability Remediation Report (Sample)', format: 'PDF · 5 pages', price: 'Free download', status: 'Free sample', file: '/downloads/Sample_Vulnerability_Remediation_Report.pdf' },
  { slug: 'sample-hipaa-access-control-policy', title: 'HIPAA Access Control Policy (Sample)', format: 'PDF · 5 pages', price: 'Free download', status: 'Free sample', file: '/downloads/Sample_HIPAA_Access_Control_Policy.pdf' },
  { slug: 'sample-patch-management-sop', title: 'Vulnerability & Patch Management SOP (Sample)', format: 'PDF · 5 pages', price: 'Free download', status: 'Free sample', file: '/downloads/Sample_Patch_Management_SOP.pdf' },
  { slug: 'sample-soc2-evidence-tracker', title: 'SOC 2 Evidence Tracker Template (Sample)', format: 'PDF · 5 pages', price: 'Free download', status: 'Free sample', file: '/downloads/Sample_SOC2_Evidence_Tracker_Template.pdf' },
  { slug: 'personal-security-field-guide', title: 'The Personal Security Field Guide', format: 'PDF · 62 pages', price: '$24', status: 'Available', buyUrl: 'https://theoryjournal.gumroad.com/l/dxjbt' },
  { slug: 'small-office-hardening-checklist', title: 'Small Office Hardening Checklist', format: 'PDF + spreadsheet', price: '$12', status: 'Available', buyUrl: 'https://theoryjournal.gumroad.com/l/brlwtu' },
  { slug: 'offline-theory-print-001', title: 'Offline Theory, Print Edition VOL. 001', format: 'PDF · 37 pages — digital download', price: '$29', status: 'Available', buyUrl: 'https://theoryjournal.gumroad.com/l/wdxmxq' },
  { slug: 'bundle-field-guide-checklist', title: 'Bundle: Field Guide + Hardening Checklist', format: 'PDFs + spreadsheet', price: '$29', status: 'Available', buyUrl: 'https://theoryjournal.gumroad.com/l/lkusx' },
]

export const getArticle = (slug) => ARTICLES.find((a) => a.slug === slug)
export const journalIssues = () => ARTICLES.filter((a) => a.journal)
// Homepage right column ("Latest"): the 4 newest listed articles by date across
// all sections, including News. On the same date, the one added later to
// ARTICLES comes first. Hidden articles never appear here.
export const LATEST_COUNT = 4
export const latestArticles = (count = LATEST_COUNT) => {
  return ARTICLES
    .map((a, i) => ({ a, i }))
    .filter(({ a }) => !a.hideFromSection)
    .sort((x, y) => y.a.date.localeCompare(x.a.date) || y.i - x.i)
    .slice(0, count)
    .map(({ a }) => a)
}
// hideFromSection: the article keeps its URL and stays in search, but is left out of
// section lists, the homepage and "Continue reading".
export const listedArticles = () => ARTICLES.filter((a) => !a.hideFromSection)
export const articlesInSection = (section) =>
  listedArticles().filter((a) => a.section === section || (a.alsoIn || []).includes(section)).sort((a, b) => b.date.localeCompare(a.date))
// Homepage left column: newest News stories that have a cover image.
export const HOME_NEWS_COUNT = 4
export const homeNewsArticles = (count = HOME_NEWS_COUNT) =>
  articlesInSection('news').filter((a) => a.thumb).slice(0, count)

function collectText(value) {
  if (value == null) return ''
  if (typeof value === 'string') return value
  if (Array.isArray(value)) return value.map(collectText).join(' ')
  if (value.text) return value.text
  return ''
}

export function articleText(a) {
  return [
    a.title, a.dek, a.section, a.category, a.author, a.volume, ...(a.tags || []),
    ...(a.body || []).flatMap((b) => [
      collectText(b.text),
      collectText(b.items),
      collectText(b.headers),
      collectText(b.rows),
      collectText(b.caption),
    ]),
  ].filter(Boolean).join(' ')
}

export function searchArticles(query) {
  const terms = query.toLowerCase().split(/\s+/).filter(Boolean)
  if (!terms.length) return []
  return ARTICLES.map((a) => {
    const title = a.title.toLowerCase()
    const hay = articleText(a).toLowerCase()
    let score = 0
    for (const t of terms) {
      if (!hay.includes(t)) return null
      if (title.includes(t)) score += 5
      if ((a.tags || []).some((tag) => tag.includes(t))) score += 3
      if (a.dek.toLowerCase().includes(t)) score += 2
      score += 1
    }
    return { article: a, score }
  })
    .filter(Boolean)
    .sort((x, y) => y.score - x.score || y.article.date.localeCompare(x.article.date))
    .map((r) => r.article)
}

export function formatDate(iso) {
  return new Date(iso + 'T12:00:00').toLocaleDateString('en-US', { year: 'numeric', month: 'long', day: 'numeric' })
}
