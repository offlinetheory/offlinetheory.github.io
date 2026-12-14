// Service catalog for the "Is it down?" pages. The list itself lives in
// status-api/lib/services.js so the API and the site never disagree on
// slugs, names or official feeds. This file adds page copy: titles,
// descriptions and the FAQ, used by React and by the prerender in vite.config.js.
import { STATUS_SERVICES, REPORT_CATEGORIES, getStatusService } from '../../status-api/lib/services.js'

export { STATUS_SERVICES, REPORT_CATEGORIES, getStatusService }

export const STATUS_INDEX_TITLE = 'Is It Down? Security Service Status'
export const STATUS_INDEX_DESC = 'Live status for password managers, VPNs, identity, cloud and collaboration services: the official status from each provider plus problem reports from readers.'

export const statusCategories = () => [...new Set(STATUS_SERVICES.map((s) => s.category))]

export const statusTitle = (s) => 'Is ' + s.name + ' down? Live status and outage reports'
export const statusDescription = (s) => 'Is ' + s.name + ' down right now? See the official ' + s.name + ' status, recent incidents, reader reports from the last hour and what to do during an outage.'

export const LEVEL_LABEL = {
  operational: 'Operational',
  maintenance: 'Maintenance',
  degraded: 'Degraded',
  partial: 'Partial outage',
  major: 'Major outage',
  unknown: 'Unknown',
}

/** FAQ shown on each service page and emitted as FAQPage JSON-LD. Plain strings only. */
export function statusFaq(s) {
  return [
    {
      q: 'Is ' + s.name + ' down right now?',
      a: 'The verdict at the top of this page combines ' + s.name + "'s official status page with problem reports from readers. It says Down only when " + s.name + ' itself reports a major outage. If readers report far more problems than normal but ' + s.name + ' has not confirmed anything, the page says so separately.',
    },
    {
      q: 'Where does the official ' + s.name + ' status come from?',
      a: 'From ' + s.name + "'s public status page at " + s.statusUrl + ', read about once a minute. Offline Theory does not change or estimate it. If the feed cannot be read, the page shows the status as unknown.',
    },
    {
      q: 'How are reader reports counted?',
      a: 'Each "I have a problem too" click is counted once per network every 10 minutes. The page compares the last hour with the normal hourly rate over the past week. Until at least 24 hours of reports have been collected there is no baseline, and reports are shown without affecting the verdict.',
    },
    {
      q: 'Why does ' + s.name + ' work for me when others report problems?',
      a: 'Outages are often partial: one region, one app, one login method or one network. Check the components and incident notes below, and try another network or device before changing any settings.',
    },
    {
      q: 'What should I do while ' + s.name + ' is down?',
      a: s.whatToDo.join(' '),
    },
    {
      q: 'Does an outage mean my ' + s.name + ' data was breached?',
      a: 'No. An outage means a service is unavailable; it is not evidence of a breach. Rely on ' + s.name + "'s official status page and announcements, and ignore emails or messages that use an outage as a reason to ask for your password or codes.",
    },
  ]
}

export function statusFaqJsonLd(s, url) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    url,
    mainEntity: statusFaq(s).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  }
}
