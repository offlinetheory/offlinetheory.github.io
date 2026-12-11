// Answer-first blocks for articles (plan item 14).
//
// quickAnswer: two or three sentences shown at the top of the article body,
//   under a "Quick answer" label, so readers, search snippets, voice search
//   and AI answer tools get the core facts first.
// faq: question-and-answer pairs shown near the end of the article under
//   "Questions readers ask", and labeled for search engines (FAQPage schema).
//   The schema text is generated from these same strings, so what Google and
//   AI tools read is exactly what readers see.
//
// Every sentence restates facts already in that article's own text and
// sources, as of the article's latest update. Nothing new is reported here.
// When an article is updated, update its entry here too.

export const ANSWERS = {
  'state-unemployment-cgi-payment-outage-december-2026': {
    quickAnswer: 'Two separate things happened this week. Officials say AI-assisted attacks hit unemployment systems in at least 17 states, and at least seven took their portals offline. Separately, the vendor CGI took hosted payment systems offline after suspicious activity, which Illinois says also affected Michigan. Michigan’s unemployment site, MiUI, stayed up; its SIGMA payment system was still unavailable when we checked on Friday morning, Dec. 11.',
    faq: [
      {
        q: 'Was Michigan’s unemployment system hacked?',
        a: 'The AP reported that Michigan said it identified attacks, dealt with them and kept its site running. The Unemployment Insurance Agency says MiUI remains operational, and that its planned maintenance on Thursday, Dec. 10, from 6 to 8 p.m., was not related to the attacks and would not affect benefit payments.',
      },
      {
        q: 'Why is Michigan’s SIGMA system down?',
        a: 'The State Budget Office says SIGMA applications remain unavailable due to a technical issue, and its page does not use the word cyberattack. The Illinois comptroller said an outage at the vendor CGI, which took its hosted Advantage environments offline after detecting suspicious activity on Dec. 8, also affected Michigan.',
      },
      {
        q: 'Was my personal information taken?',
        a: 'Only two states have described data exposure. New Jersey said it notified 112 people whose personal information was compromised, with no bank account information exposed, and South Carolina said about 2,400 people’s names, partial Social Security numbers and wage information were accessed. CGI said there was no evidence client data was exfiltrated. If you were notified, follow the steps in that notice.',
      },
      {
        q: 'What should I do?',
        a: 'Use official state websites or phone numbers, not links in texts or emails, and be wary of messages about benefits, a delayed paycheck, a refund or a change to bank details. Michigan vendors, payees and grantees can reach the SIGMA Help Desk at 517-284-0540 or SIGMA-Vendor@michigan.gov.',
      },
    ],
  },

  'lg-energy-solution-cyberattack-december-2026': {
    quickAnswer: 'LG Energy Solution says it found an external cyberattack early on Sunday, Dec. 6, Korea time (Saturday, Dec. 5, Eastern), and shut down its systems in Korea and overseas as a precaution. Industry sources suspect ransomware; the company has not said so. It has not said what was taken, or whether its Michigan sites in Holland, Lansing and Troy are affected.',
    faq: [
      {
        q: 'Are LG Energy Solution’s Michigan plants affected?',
        a: 'The company has not said. It has confirmed only that it shut down its systems “in Korea and overseas.” According to LG Energy Solution Michigan, its Michigan headquarters and a large production facility are in Holland, with a production plant in Lansing and a tech center in Troy.',
      },
      {
        q: 'Was it ransomware?',
        a: 'Money Today and The Korea Herald, citing industry sources, say ransomware is suspected. The company has only called it an external cyberattack, and no ransom demand or claim of responsibility has been reported.',
      },
      {
        q: 'Was customer or employee data taken?',
        a: 'The company has not said whether any data was taken in the Dec. 6 attack. In a separate breach on Nov. 27, employee names, departments, company email addresses and extension numbers were exposed, and outlets report customer information was not. Whether the two incidents are linked has not been confirmed.',
      },
      {
        q: 'What should employees and suppliers do?',
        a: 'Assume criminals know colleagues’ names, departments, work email addresses and extensions. Be most suspicious of messages about the outage itself, such as temporary portals, password resets or IT staff asking for a code, and confirm any change to bank or payment details by phone, using a number you already had.',
      },
    ],
  },

  'doordash-ai-assisted-data-breach-december-2026': {
    quickAnswer: 'DoorDash says that in November it found unauthorized actors had used automated AI tools to reach user information, mostly names, email addresses, phone numbers and delivery addresses. It says no passwords, full bank account details or payment card information were accessed. It has not said how many people were affected. The main risk is convincing scam messages, not someone logging in to your account.',
    faq: [
      {
        q: 'Was I affected by the DoorDash data breach?',
        a: 'DoorDash says it notified affected users directly, but it has not said how many people were affected. SecurityWeek reports that users in the US, Australia, Canada and New Zealand were affected. Not getting an email is not proof you are in the clear; you can ask the dedicated call center, using engagement number B177701.',
      },
      {
        q: 'What information was taken in the DoorDash breach?',
        a: 'DoorDash says the vast majority was contact information: names, email addresses, phone numbers, and delivery addresses or drop-off locations. For a small subset of Dashers, BleepingComputer reports it may also include delivery counts, the date of their first delivery and certain referral bonus amounts. DoorDash says no passwords, full bank account or payment card information were accessed.',
      },
      {
        q: 'Do I need to change my DoorDash password?',
        a: 'DoorDash says no, because passwords were not accessed. If you reuse your DoorDash password on other sites, change it anyway, and turn on multi-factor authentication or a passkey for your account.',
      },
      {
        q: 'What should I do now?',
        a: 'Be careful with emails, texts and calls you were not expecting, especially about a delivery, a refund or a failed order. DoorDash says it will never ask for your password or login codes. If something looks off, open the app yourself instead of using the message.',
      },
    ],
  },

  'data-removal-services-guide-2026': {
    quickAnswer: 'A data removal service can save you time, but it does not guarantee results. In the one large independent test, by Consumer Reports, only 35 percent of profiles were gone after four months for people using a service, while doing it by hand worked best, at about 70 percent. No service can remove data already stolen in a breach, or public records. Do the free steps first, and pay only if you want the re-checking handled for you.',
    faq: [
      {
        q: 'Is a data removal service worth it?',
        a: 'Only if your time is worth more than the fee. In Consumer Reports’ test, Optery’s top tier removed 68 percent of profiles and EasyOptOuts, at $19.99 a year, removed 65 percent; DeleteMe removed 27 percent. Incogni was not tested. Doing it yourself worked best, at about 70 percent.',
      },
      {
        q: 'What can’t a data removal service remove?',
        a: 'It can’t take back data already stolen in a breach, delete public records, make a company delete data you gave it directly, or clean up search engines on its own. Profiles also come back, which is why every service re-scans.',
      },
      {
        q: 'How do I remove my information myself for free?',
        a: 'Search people-search sites for your name, phone number or address, use each site’s opt-out link, and check back every three or four months. PeopleConnect’s Suppression Center covers several big sites in one request, Google’s Results about you can remove search results, and California residents can file a DROP request.',
      },
      {
        q: 'Can Michigan residents make data brokers delete their information?',
        a: 'Not by law. Michigan has no law that makes data brokers delete your information when you ask; Senate Bill 359 was reported out of committee in June 2025 and has not passed the Senate. Opting out depends on what each site offers, and paid services still work for Michigan residents.',
      },
    ],
  },
}
