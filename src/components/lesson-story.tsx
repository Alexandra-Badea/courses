'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'

export interface Frame {
  photo: string
  position?: string
  alt: string
  text: string
}

const tilts = [-1.2, 0.9, -0.6, 1.1, -0.9, 0.7]
const printShadow = 'shadow-[0_1px_1px_rgb(23_37_31/0.08),6px_18px_30px_-18px_rgb(23_37_31/0.5)]'

/**
 * A lesson in a few real photos, each taped to the page like a print, with a sentence or two under
 * it. On phones they simply follow one another. On wide screens the photo stays in place while the
 * sentences scroll past, and it changes to the one for the sentence in the middle of the screen.
 */
export function LessonStory({ frames }: { frames: Frame[] }) {
  const [active, setActive] = useState(0)
  const steps = useRef<(HTMLLIElement | null)[]>([])

  useEffect(() => {
    const wide = window.matchMedia('(min-width: 64rem)')
    let observer: IntersectionObserver | undefined
    const watch = () => {
      observer?.disconnect()
      observer = undefined
      if (!wide.matches) return
      // A band across the middle of the screen: the sentence inside it picks the photo
      observer = new IntersectionObserver(
        (entries) => {
          for (const e of entries) if (e.isIntersecting) setActive(Number((e.target as HTMLElement).dataset.step))
        },
        { rootMargin: '-45% 0px -45% 0px' },
      )
      for (const el of steps.current) if (el) observer.observe(el)
    }
    watch()
    wide.addEventListener('change', watch)
    return () => {
      observer?.disconnect()
      wide.removeEventListener('change', watch)
    }
  }, [])

  return (
    <div className="mt-10 lg:mt-0 lg:grid lg:grid-cols-[1.15fr_1fr] lg:gap-16">
      {/* Wide screens: one print that stays in place; the photos are described in the list for screen readers */}
      <div aria-hidden="true" className="hidden lg:block">
        <div className="sticky top-[max(5.5rem,calc(50vh-14rem))] py-10">
          <div className={`relative -rotate-1 bg-white p-3 ${printShadow}`}>
            <span className="tape z-10" />
            <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
              {frames.map((f, i) => (
                <Image
                  key={f.photo}
                  src={f.photo}
                  alt=""
                  fill
                  sizes="36rem"
                  className={`object-cover transition-opacity duration-500 motion-reduce:transition-none ${i === active ? 'opacity-100' : 'opacity-0'}`}
                  style={{ objectPosition: f.position }}
                />
              ))}
            </div>
          </div>
        </div>
      </div>

      <ol className="space-y-12 sm:space-y-16 lg:space-y-0">
        {frames.map((f, i) => (
          <li
            key={f.photo}
            data-step={i}
            ref={(el) => {
              steps.current[i] = el
            }}
            className="lg:flex lg:min-h-[65vh] lg:items-center"
          >
            <figure className="w-full">
              <div className={`relative bg-white p-2 sm:p-3 lg:hidden ${printShadow}`} style={{ rotate: `${tilts[i % tilts.length]}deg` }}>
                <span aria-hidden="true" className="tape z-10" />
                <div className="relative aspect-[4/3] overflow-hidden bg-paper-2">
                  <Image src={f.photo} alt={f.alt} fill sizes="100vw" className="object-cover" style={{ objectPosition: f.position }} />
                </div>
              </div>
              <span className="sr-only hidden lg:block">{f.alt}</span>
              <figcaption
                className={`mt-6 text-xl leading-relaxed lg:mt-0 lg:text-2xl lg:transition-opacity lg:duration-300 motion-reduce:transition-none ${
                  i === active ? '' : 'lg:opacity-35'
                }`}
              >
                {f.text}
              </figcaption>
            </figure>
          </li>
        ))}
      </ol>
    </div>
  )
}
