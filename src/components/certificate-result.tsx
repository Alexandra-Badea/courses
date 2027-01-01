import Link from 'next/link'
import { getDictionary } from '@/content/dictionary'
import type { CertificateRecord } from '@/lib/certificates'
import { formatDate, href, type Locale } from '@/lib/i18n'

/*
 * No course texts in here: the caller passes the course title, so the home page's sample check
 * doesn't load every course into the browser.
 */

/** A certificate that was found: who it was issued to, for what, and a link to open it */
export function Result({ locale, record, courseTitle }: { locale: Locale; record: CertificateRecord; courseTitle: string }) {
  const t = getDictionary(locale)
  const rows = [
    { k: t.verify.issuedTo, v: record.name },
    { k: t.verify.course, v: courseTitle },
    { k: t.verify.period, v: `${formatDate(record.start, locale)} – ${formatDate(record.end, locale)}` },
    { k: t.verify.hours, v: t.verify.hoursValue(record.hoursLive, record.hoursPractice) },
    { k: t.verify.issuedBy, v: t.verify.issuedByValue },
    { k: t.verify.issuedOn, v: formatDate(record.issued, locale) },
  ]
  return (
    <div className="card overflow-hidden">
      <div className="flex items-center gap-3 bg-ok px-6 py-4 text-white">
        <svg aria-hidden="true" viewBox="0 0 20 20" className="size-6">
          <path d="M4 10.5l4 4 8-9" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
        <p className="text-lg font-bold">
          {t.verify.valid}: <span className="tracking-wide">{record.code}</span>
        </p>
      </div>
      {record.sample && <p className="border-b border-line bg-highlight/40 px-6 py-3 text-sm font-semibold">{t.verify.example}</p>}
      <dl className="divide-y divide-line px-6">
        {rows.map((r) => (
          <div key={r.k} className="grid gap-1 py-3 sm:grid-cols-[10rem_1fr]">
            <dt className="text-ink-soft">{r.k}</dt>
            <dd className="font-semibold">{r.v}</dd>
          </div>
        ))}
      </dl>
      <div className="border-t border-line px-6 py-4">
        <Link href={`${href(locale, 'certificate')}?code=${encodeURIComponent(record.code)}`} className="link">
          {t.verify.view}
        </Link>
      </div>
    </div>
  )
}
