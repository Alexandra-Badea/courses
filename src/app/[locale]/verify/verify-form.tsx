'use client'

import { useState, type FormEvent } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { getCourse } from '@/content/courses'
import { getDictionary } from '@/content/dictionary'
import { normalizeCode, useCertificate } from '@/lib/certificates'
import { href, type Locale } from '@/lib/i18n'
import { Result } from '@/components/certificate-result'

export function VerifyForm({ locale }: { locale: Locale }) {
  const t = getDictionary(locale)
  const router = useRouter()
  const fromUrl = normalizeCode(useSearchParams().get('code') ?? '')
  const [input, setInput] = useState(fromUrl ?? '')
  const [invalid, setInvalid] = useState(false)
  const lookup = useCertificate(fromUrl)

  const submit = (event: FormEvent) => {
    event.preventDefault()
    const code = normalizeCode(input)
    setInvalid(!code)
    if (code) router.replace(`${href(locale, 'verify')}?code=${encodeURIComponent(code)}`, { scroll: false })
  }

  return (
    <>
      <form onSubmit={submit} className="mt-8 flex flex-col gap-3 sm:flex-row" noValidate>
        <label htmlFor="code" className="sr-only">
          {t.verify.label}
        </label>
        <input
          id="code"
          name="code"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder={t.verify.placeholder}
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={invalid || undefined}
          className="h-13 w-full rounded-full border-2 border-line bg-card px-5 text-lg font-semibold tracking-wide uppercase placeholder:font-normal placeholder:normal-case placeholder:tracking-normal placeholder:text-ink-soft/70 focus:border-ink focus:outline-none"
        />
        <button type="submit" className="btn btn-ink h-13 shrink-0 px-7 text-base">
          {t.verify.button}
        </button>
      </form>

      <div aria-live="polite" className="mt-8">
        {lookup.state === 'loading' && <p className="text-ink-soft">{t.verify.checking}</p>}
        {lookup.state === 'missing' && (
          <p className="rounded-2xl border-2 border-warn/30 bg-[#fbf1e6] p-5 text-warn">{t.verify.notFound(lookup.code)}</p>
        )}
        {lookup.state === 'error' && <p className="rounded-2xl border-2 border-warn/30 bg-[#fbf1e6] p-5 text-warn">{t.verify.error}</p>}
        {lookup.state === 'found' && <Result locale={locale} record={lookup.record} courseTitle={getCourse(lookup.record.course)?.title[locale] ?? lookup.record.course} />}
      </div>
    </>
  )
}
