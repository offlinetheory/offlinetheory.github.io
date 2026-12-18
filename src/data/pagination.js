/**
 * Section list pagination (e.g. /news/, /news/page/2/).
 * A section with SECTION_PAGE_SIZE or fewer stories is one page and shows no
 * pagination bar. Page 1 always lives at the section's own address.
 */
export const SECTION_PAGE_SIZE = 8

export const sectionPageCount = (total, size = SECTION_PAGE_SIZE) => Math.max(1, Math.ceil(total / size))

/** Address of page n of a section, with trailing slash. Page 1 is /<slug>/. */
export const sectionPagePath = (slug, n) => (n <= 1 ? `/${slug}/` : `/${slug}/page/${n}/`)
