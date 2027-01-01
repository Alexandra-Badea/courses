import { existsSync } from 'node:fs'
import path from 'node:path'
import story from './story.json'
import { locales, type Locale } from '@/lib/i18n'

/**
 * The photo story on the home page, from story.json. Read on the server at build time only (it
 * checks that the photos exist), so client components get the frames as props.
 */
export interface StoryFrame {
  photo: string
  /** CSS object-position for the crop, e.g. "50% 30%" */
  position?: string
  alt: Record<Locale, string>
  text: Record<Locale, string>
}

const MIN_FRAMES = 3
const MAX_FRAMES = 6

function check(frames: unknown[]): StoryFrame[] {
  if (frames.length > MAX_FRAMES) throw new Error(`story.json: ${frames.length} pictures; keep it to ${MAX_FRAMES} at most`)
  if (frames.length > 0 && frames.length < MIN_FRAMES) {
    throw new Error(`story.json: ${frames.length} picture(s); the story needs at least ${MIN_FRAMES}, or none to hide it`)
  }
  return frames.map((raw, i) => {
    const f = raw as Partial<StoryFrame>
    const fail = (problem: string) => {
      throw new Error(`story.json, picture ${i + 1}: ${problem}`)
    }
    if (typeof f.photo !== 'string' || !/^\/story\/[\w.-]+\.(jpe?g|webp|png|avif)$/i.test(f.photo)) {
      fail('"photo" must be a file in public/story/, written like "/story/1-screen.jpg"')
    }
    if (!existsSync(path.join(process.cwd(), 'public', f.photo!))) fail(`public${f.photo} doesn't exist`)
    for (const field of ['alt', 'text'] as const) {
      for (const l of locales) {
        if (!f[field]?.[l]?.trim()) fail(`"${field}" needs both "ro" and "en"`)
      }
    }
    return f as StoryFrame
  })
}

export const storyFrames: StoryFrame[] = check(story.frames)
