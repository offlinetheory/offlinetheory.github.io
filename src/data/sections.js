export const SECTIONS = [
  {
    slug: 'news',
    name: 'News',
    title: 'News',
    seoTitle: 'Cybersecurity News',
    kicker: 'Dispatches',
    description: 'Cybersecurity news and industry developments, reported plainly and without the panic.',
    seoDescription: 'Cybersecurity news and breach reports, written plainly: what happened, what is confirmed, and what to do.',
  },
  {
    slug: 'analysis',
    name: 'Analysis',
    title: 'Analysis',
    seoTitle: 'Cybersecurity Analysis',
    kicker: 'Long-form',
    description: 'Long-form articles, research, and security commentary on the systems we build and trust.',
    seoDescription: 'Long-form cybersecurity analysis, including Michigan ransomware cases and the systems we build and trust.',
  },
  {
    slug: 'tools',
    name: 'Tools',
    title: 'Tools',
    seoTitle: 'Cybersecurity Tools and Reviews',
    kicker: 'Field-tested',
    description: 'Cybersecurity tools, software reviews, and recommendations we actually use.',
    seoDescription: 'Password managers, email aliases, data-removal services and other security tools, compared in plain language.',
  },
  {
    slug: 'guides',
    name: 'Guides',
    title: 'Guides',
    seoTitle: 'Cybersecurity Guides',
    kicker: 'Awareness & Training',
    // The description stays in the page's search/share metadata but is not shown on the page.
    hideDescription: true,
    description: 'Plain-language guides to the attacks that target people, from phishing to ransomware, and the habits that stop them.',
    seoDescription: 'Plain-language guides to phishing, social engineering and ransomware, and the habits that stop them.',
  },
  {
    slug: 'awareness-training',
    name: 'Awareness & Training',
    title: 'Cybersecurity Awareness & Training',
    kicker: 'Security Briefs',
    description: 'Short investigative video briefs and training on the attacks that target people, starting with the Offline Theory Security Briefs series.',
  },
  {
    slug: 'learn',
    name: 'Learn',
    title: 'Learn',
    seoTitle: 'Cybersecurity Guides and Training',
    kicker: 'Guides and Security Briefs',
    description: 'Plain-language guides and Security Briefs training videos on the attacks that target people, and the habits that stop them.',
    seoDescription: 'Cybersecurity guides and Security Briefs training videos: phishing, social engineering, ransomware, and practical habits that stop them.',
  },
]

export const getSection = (slug) => SECTIONS.find((s) => s.slug === slug)
