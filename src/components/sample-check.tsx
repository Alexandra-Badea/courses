'use client'

import { useState } from 'react'
import { Result } from '@/app/[locale]/verify/verify-form'
import { getDictionary } from '@/content/dictionary'
import { useCertificate } from '@/lib/certificates'
import type { Locale } from '@/lib/i18n'

/**
 * The verification check, run on the sample certificate's code: the same lookup as the verify page,
 * so what visitors see here is what anyone sees when they check a real certificate.
 */
export function SampleCheck({ locale, code }: { locale: Locale; code: string }) {
  const t = getDictionary(locale)
  const [checked, setChecked] = useState(false)
  const lookup = useCertificate(checked ? code : null)

  return (
    <div className="card p-5 shadow-[0_18px_40px_-30px_rgb(23_37_31/0.5)] sm:p-7">
      <h3 className="text-xl font-bold">{t.certificate.tryTitle}</h3>
      <p className="mt-2 text-ink-soft">{t.certificate.tryText}</p>
      <div className="mt-5 flex gap-2">
        <label htmlFor="sample-code" className="sr-only">
          {t.verify.label}
        </label>
        <input
          id="sample-code"
          readOnly
          value={code}
          className="h-12 w-0 min-w-0 flex-1 rounded-full border-2 border-line bg-paper px-4 font-semibold tracking-wide sm:px-5"
        />
        <button type="button" onClick={() => setChecked(true)} disabled={checked} className="btn btn-ink h-12 shrink-0 px-6 disabled:opacity-60">
          {t.verify.button}
        </button>
      </div>
      <div aria-live="polite" className="mt-5 empty:mt-0">
        {lookup.state === 'loading' && <p className="text-ink-soft">{t.verify.checking}</p>}
        {(lookup.state === 'missing' || lookup.state === 'error') && (
          <p className="rounded-2xl border-2 border-warn/30 bg-[#fbf1e6] p-5 text-warn">{t.verify.error}</p>
        )}
        {lookup.state === 'found' && <Result locale={locale} record={lookup.record} />}
      </div>
    </div>
  )
}
