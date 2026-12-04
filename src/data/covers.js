// Share-image metadata for articles that have a unique cover (not a reused list thumb).
// filePrefix is the un-hashed Vite asset basename, used at build time to find the
// emitted file in dist/assets for Open Graph / Twitter / JSON-LD tags.

export const SEO_COVERS = {
  msOutage: {
    filePrefix: 'cover-microsoft-outage-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the headline “What the Microsoft 365 Outage Actually Broke, and What to Do Now,” a “News / Outages / Productivity” label, a laptop showing a Microsoft 365 service-outage screen, floating Outlook, Teams and cloud app icons, a Microsoft office building, a rust-orange sun in the clouds, and a checklist reading “What broke / Impact / What to do now,” with the last item checked.',
  },
  genesee: {
    filePrefix: 'cover-genesee-1536',
    width: 1536,
    height: 865,
    type: 'image/webp',
    alt: 'Cover collage: the Genesee County Administration Building with its \u201cGenesee County Administration Bldg.\u201d sign, the Genesee County, Michigan seal, torn red paper, and the headline \u201cGenesee County: Inside the 2019 Ransomware Attack\u201d.',
  },
  mclaren: {
    filePrefix: 'cover-mclaren-1536',
    width: 1536,
    height: 1182,
    type: 'image/webp',
    alt: 'Cover collage: the McLaren Flint hospital building with a red \u201cEmergency\u201d sign, a hooded figure in front of a red sun behind a laptop showing a padlock, and a pinned note reading \u201c2023: Ransomware attack (ALPHV/BlackCat), ~2.2 million people affected\u201d and \u201c2024: Second cyberattack, ~740,000 people affected\u201d.',
  },
  jonathanJames: {
    filePrefix: 'cover-jonathan-james-1448',
    width: 1448,
    height: 1086,
    type: 'image/webp',
    alt: 'Cover collage: a black-and-white photo of Jonathan James in front of a red sun, with the headline \u201cJonathan James\u201d and his handle \u201cc0mrade\u201d, the NASA Marshall Space Flight Center building, the International Space Station above Earth, a Defense Threat Reduction Agency seal, a beige 1990s computer, and labels reading \u201c1999, age 15\u201d, \u201c13 NASA computers\u201d and \u201cSix-month detention sentence \u00b7 2000\u201d.',
  },
  vendorBreach: {
    filePrefix: 'cover-vendor-breach-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the headline “Chase, Visa and Mastercard Data Leaked Through Their Vendors,” a “News / Security / Data Breach” label, branded Chase, Visa and Mastercard payment cards, a “Vendor Breach” warning with a barcode, a torn card form with blank name and card-number fields, and a hooded figure behind a laptop showing a padlock on a red screen, with a globe and a building in the background.',
  },
  fbiNcic: {
    filePrefix: 'cover-fbi-ncic-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with a masthead reading “NEWS / SECURITY / LAW ENFORCEMENT,” the headline “The FBI Is Investigating a Reported Breach of Its National Crime Database,” a rust-red torn-paper banner behind the words National Crime Database, a vintage CRT monitor showing a fingerprint file and an “UNAUTHORIZED ACCESS” warning, a Department of Justice Federal Bureau of Investigation seal, a government office building under a rust-red sun with a silhouetted figure, and a torn contact sheet of mugshot-style portraits and a fingerprint.',
  },
  entraHealth: {
    filePrefix: 'cover-entra-connect-health-1536',
    width: 1536,
    height: 864,
    type: 'image/webp',
    alt: 'Cover collage with the Microsoft logo, the headline \u201cEntra Connect Health Flaw\u201d and the line \u201cExposed Admin Emails and Tenant Data,\u201d a cracked tablet screen labeled Microsoft Entra Connect Health with cards for Admin Emails and Tenant Data and a red warning triangle, torn rust-red paper, clouds, and a building along the bottom.',
  },
  onePasswordIncident: {
    filePrefix: 'cover-1password-incident-1536',
    width: 1536,
    height: 865,
    type: 'image/webp',
    alt: 'Cover collage in rust red, black and cream: the headline \u201c1Password Says a Hacked Employee GitHub Account Led to Stolen Customer Account Data,\u201d a padlock in front of an office building, a \u201cCustomer Data\u201d ID card, overlapping screens labeled 1Password and GitHub with a warning triangle, and cards for Account Details, Access Tokens and Customer Info, with a globe and red network lines in the background.',
  },
  emailAliases: {
    filePrefix: 'cover-email-aliases-1536',
    width: 1536,
    height: 864,
    type: 'image/webp',
    alt: 'Cover collage on cream paper: at top left, the Offline Theory wordmark with a plug icon and the label \u201cPrivacy / Email / Identity / Opsec.\u201d The headline \u201cEmail Aliases, Explained:\u201d sits in large black condensed type, with the rust-orange subhead \u201cGive Every Site Its Own Address and Switch Off the One That Leaks.\u201d on a torn strip. At right, an open metal mailbox against a rust-orange sun holds four address cards: shopping@alias.me, travel@alias.me, banking@alias.me and leaked@alias.me, the last struck through in rust. A Disable Alias toggle is switched on, with a cursor clicking it. A fingerprint and padlock sit on the mailbox, and a cropped halftone eye appears at the top right. At lower left, a small CRT-style screen lists Create Alias, Use for Each Site, Detect a Leak and Turn It Off.',
  },
  runescapeJagex: {
    filePrefix: 'cover-runescape-jagex-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage on aged ivory paper: at left, the headline \u201cChange Your Password.\u201d in large black and rust condensed type under the label \u201cData breach / Jagex / Nov. 28, 2026,\u201d above a torn black strip reading \u201cEmails, hashed passwords and authenticator data may have been accessed.\u201d Below it, oversized halftone keyboard keys W, A, S and D, with the S in rust, and an Esc key sit on a torn gray halftone scrap. At right, a torn paper \u201cAccount Login\u201d card with email and password fields, a black Log In button and a rust \u201cReset\u201d stamp lies on a large cobalt circle, a black padlock with its shackle open overlaps its corner, and a torn rust strip below reads \u201cVerification code sent by email\u201d over six empty code boxes.',
  },
  dataRemoval: {
    filePrefix: 'cover-data-removal-1536',
    width: 1536,
    height: 864,
    type: 'image/webp',
    alt: 'Cover collage on cream paper: at top left, the Offline Theory wordmark with a plug icon and the label \u201cPrivacy / Data / Tools.\u201d The headline \u201cData Removal Services, Explained:\u201d sits in large black condensed type, with the rust-orange subhead \u201cWhat Incogni, DeleteMe and Optery Can Take Down, and What They Can\u2019t\u201d on a torn strip. At center, a rust-orange sun sits behind a fingerprint and a classical stone bust with a rust bar across the eyes. Three stacked browser windows list Incogni, DeleteMe and Optery, with a cursor pointing at Optery. At right, a \u201cCan remove\u201d checklist (people-search listings, data-broker profiles, contact details, some marketing and background-site data) sits above a \u201cCan\u2019t remove\u201d list (government records, court and criminal records, credit reports, your own online posts, data already shared publicly). A torn identification card with a silhouetted portrait is at lower left, two surveillance cameras are at upper right, and at lower right a crosswalk of silhouettes has one figure boxed in rust orange.',
  },
  collegeBoard: {
    filePrefix: 'cover-college-board-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage on aged ivory paper: a standardized-test answer sheet headed \u201cAnswer Sheet\u201d and \u201cUse a No. 2 pencil only,\u201d with mostly black filled bubbles and a few in rust, lies over a large cobalt circle and a torn halftone photo scrap. A rust No. 2 pencil rests across it. Below, a torn manila form titled \u201cFinancial Aid Application, Household information\u201d with blank fields is stamped \u201cTemporarily Unavailable\u201d in rust. At right, the headline \u201cCollege Board\u201d under the label \u201cData breach / Disclosed Nov. 27, 2026,\u201d a torn cobalt strip reading \u201cAccount details accessed. CSS Profile taken offline.\u201d and an open envelope labeled \u201cPassword Reset\u201d with a black skeleton key lying across it.',
  },
  canadaAiIntrusion: {
    filePrefix: 'cover-canada-ai-intrusion-1536',
    width: 1536,
    height: 865,
    type: 'image/webp',
    alt: 'Cover collage on cream paper: at top left, the Offline Theory wordmark with a plug icon and the label \u201cNews / Threats / Government / AI.\u201d The headline \u201cCanada Says Hackers Using AI-Enabled Tools Got Into Federal Networks.\u201d sits in large black condensed type, with the rust-orange subhead \u201cSome Government Web Pages May Go Offline.\u201d on a torn strip. Behind a rust-orange sun, the Parliament of Canada\u2019s Peace Tower flies a Canadian flag. At right, a hooded figure in a halftone texture has a rust \u201cAI\u201d label in targeting brackets over the face, against a dark background of code. In the foreground, a laptop shows a Government of Canada / Gouvernement du Canada page reading \u201cService Unavailable,\u201d with a warning triangle and a loading bar; a second browser window at lower left shows a globe icon crossed out.',
  },
  airForceCloudOne: {
    filePrefix: 'cover-air-force-cloud-one-1536',
    width: 1536,
    height: 865,
    type: 'image/webp',
    alt: 'Cover collage in rust red, black and cream: the headline \u201cHackers Reportedly Breached the Air Force\u2019s Cloud One Platform.\u201d and, on a torn red strip, \u201cThe Pentagon Isn\u2019t Confirming It.\u201d A laptop shows the U.S. Air Force Cloud One logo and a warning triangle, a fighter jet, the Pentagon, a satellite dish, and a tag reading \u201cPentagon / No Confirmation,\u201d with a \u201cSecurity / Government / Cloud\u201d label.',
  },
  bleuprint: {
    filePrefix: 'cover-bleuprint-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the headline “BLEUPRINT: The Metro Detroit Tool for Getting Found and Chosen,” a halftone portrait of a smiling woman with long dark hair and a dark sleeveless top, a laptop showing the Bleuprint site with the line “Be the one customers choose,” a Michigan map, the Detroit skyline, a “Made in Metro Detroit” badge, and a checklist reading “Get found / Get booked / Get paid.”',
  },
  guidePhishing: {
    filePrefix: 'cover-guide-phishing-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the headline \u201cPhishing: The Hook That Steals Your Data,\u201d a fishing hook piercing an \u201cAccount Login\u201d form with email and password fields and a Log In button, a hooded figure at a laptop beside a warning triangle, an envelope on a browser window, and a checklist titled \u201cLook for the signs\u201d: urgent requests, unexpected links, login page lookalikes, suspicious senders, and requests for sensitive information.',
  },
  guideSocialEngineering: {
    filePrefix: 'cover-guide-social-engineering-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the label \u201cSecurity / Human Risk / Awareness\u201d and the headline \u201cSocial Engineering: How Attackers Manipulate People, Not Systems,\u201d a halftone portrait of a woman with a rust-orange strip across her eyes, a fishing hook holding an envelope, a laptop showing a sign-in form, silhouetted figures walking, and a checklist reading phishing, pretexting, baiting, vishing and tailgating.',
  },
  guideRansomware: {
    filePrefix: 'cover-guide-ransomware-1536',
    width: 1536,
    height: 1024,
    type: 'image/webp',
    alt: 'Cover collage with the headline \u201cRansomware: How It Locks Your Data, Disrupts Operations, and Extorts a Payout,\u201d a rust-red padlock on an opened hard drive, a torn note reading \u201cYour data has been encrypted. Pay in 72 hours or lose access,\u201d office buildings, and a row of old computer monitors, one showing a warning triangle.',
  },
  securityBriefsEp001: {
    filePrefix: 'cover-security-briefs-ep001-1536',
    width: 1536,
    height: 864,
    type: 'image/webp',
    alt: 'Thumbnail for Offline Theory Security Briefs EP. 001 \u2014 Phishing: the headline \u201cThe Hook That Steals Your Data\u201d in black and rust-orange type on cream paper, beside a screen-print illustration of a fishing hook piercing a browser login window with an envelope icon, username and password fields and a sign-in button, rising out of black ink waves in front of a rust-orange sun.',
  },
  securityBriefsEp002: {
    filePrefix: 'cover-security-briefs-ep002-1536',
    width: 1536,
    height: 864,
    type: 'image/webp',
    alt: 'Thumbnail for Offline Theory Security Briefs EP. 002 \u2014 The Voice on the Other End: the headline in black serif type on cream paper with a rust-orange torn banner reading \u201cSocial Engineering, Fake IT Support, and AI Voice Cloning,\u201d a clipped checklist of impersonation calls, fake IT support and AI voice cloning, a halftone face speaking into sound waves, and an office desk phone showing an incoming call from \u201cIT Support (internal).\u201d',
  },
}

export function getSeoCover(thumbKey) {
  return (thumbKey && SEO_COVERS[thumbKey]) || null
}
