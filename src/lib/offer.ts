import type { Course } from '@/content/courses'
import { getDictionary } from '@/content/dictionary'
import { formatDate, formatDateRange, formatPrice, type Locale } from '@/lib/i18n'

/**
 * A course's next group, worded for one language: what the enrol box, the course notes, the hero
 * and the enrolment email show. Everything comes from catalog.json, so Romanian and English give
 * the same dates, price and places.
 */
export interface Offer {
  /** "AI in the classroom", the part of the title before the colon */
  shortTitle: string
  dates: string
  start: string
  schedule: string
  price: string
  places: string
  placesShort: string
  full: boolean
}

export const shortTitle = (course: Course, locale: Locale) => course.title[locale].split(':')[0]

export function getOffer(course: Course, locale: Locale): Offer | null {
  const g = course.nextGroup
  // The build stops when a group has no price (see checkGroup in courses.ts); this only keeps types honest
  if (!g || !course.price) return null
  const t = getDictionary(locale).enrol
  return {
    shortTitle: shortTitle(course, locale),
    dates: formatDateRange(g.start, g.end, locale),
    start: formatDate(g.start, locale),
    schedule: g.schedule[locale],
    price: formatPrice(course.price.amount, course.price.currency, locale),
    places: t.placesValue(g.placesLeft, g.places),
    placesShort: t.placesShort(g.placesLeft),
    full: g.placesLeft === 0,
  }
}

/** Groups that still have places, soonest first: the hero shows the first one that hasn't started */
export function openGroups(courses: Course[]): Course[] {
  return courses
    .filter((c) => c.nextGroup && c.price && c.nextGroup.placesLeft > 0)
    .sort((a, b) => a.nextGroup!.start.localeCompare(b.nextGroup!.start))
}
