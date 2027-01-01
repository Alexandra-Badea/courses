'use client'

import { useSyncExternalStore, type ReactNode } from 'react'
import { bucharestToday } from '@/lib/i18n'

const noSubscribe = () => () => {}

/**
 * Shows `children` until a group's start date (Romanian time), then `after`. The build already
 * drops groups that have started (courses.ts), but the site is only rebuilt on a push, so this
 * covers the days in between. The server and the first browser render show `children`, and the
 * browser switches right after if the date has passed, so there's no hydration mismatch.
 */
export function BeforeStart({ start, children, after = null }: { start: string; children: ReactNode; after?: ReactNode }) {
  const started = useSyncExternalStore(noSubscribe, () => bucharestToday() >= start, () => false)
  return started ? after : children
}
