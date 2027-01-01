# CourseBug

Live online courses in AI and digital skills, for anyone and for teachers and youth workers, by Alexandra Badea. The site is in Romanian (`/ro/`) and English (`/en/`); the bare address sends visitors to the language of their browser.

Six courses, each with 4 live two-hour sessions, practice between sessions and a final task. At the end, participants get a **certificate of participation** that anyone can check on the site with its code or QR code. It is not an accredited certificate and doesn't award professional credits; the site says so plainly.

## Opening a group

Everything about dates, money and places is in `src/content/catalog.json`. For the course, fill in:

- `nextGroup`: start and end dates (`YYYY-MM-DD`), the schedule in both languages, `places` (the size of this group, up to `maxGroup` in `site.json`) and `placesLeft`
- `price`: amount and currency, e.g. `{ "amount": 250, "currency": "RON" }`
- `paymentLink`: a Stripe Payment Link, if you take card payments

Fill `nextGroup` and `price` together; the build stops with a message if a group has no price, a date is wrong, or there are more places left than places. The bottom of the file has an example.

As people enrol, lower `placesLeft` and push. At `0` the group shows as full, and the button asks for a place in the next group instead.

A group is on sale until the day before it starts (Romanian time). From its start date the site treats it as no group, even if nobody edits the file: the build drops it (and prints a warning), and the pages already online switch over in the visitor's browser until the next deploy. The home page then shows the next open group, if there is one. Afterwards, set `nextGroup` and `price` to the next group, or both to `null`.

With a payment link, people can pay without you confirming first, so set the link's payment limit in Stripe to the number of places.

What visitors then see, in both languages, from the same numbers:

- **Home page:** under the headline, the soonest group with places left (course, start date, price, places left), and the same line on that course's note.
- **Course page:** the dates, price and places at the top, with a button down to the enrol box. The box has the price, places left, dates, schedule and hours before its button. On computers it stays in view while the programme scrolls; on short laptop screens the price and button stay visible and the steps scroll inside the box.
- **The enrol button:** with a payment link, it goes to the payment. Without one, it opens an email to you that already has the course, dates, schedule, price and places in it, and asks for the person's name, school and who pays. Requests for a full group arrive with the subject "Listă de așteptare" / "Waitlist". Under the button, three steps say what happens next.

While a course has no group (`null`), its page says the dates and price aren't set yet, and the button opens an email asking you to write when they are.

Your name, email, platform and maximum group size are in `src/content/site.json`. The course texts are in `src/content/courses.ts`: titles, the skills printed on the certificate, and for each session what participants learn, the tools used and what they leave with, plus the course's tool list and what participants need, and every other text on the site is in `src/content/dictionary.ts`, Romanian first, English second. The build also stops if a list has a different number of items in Romanian and English, in either file.

## The lesson story

The home page shows a lesson in 3 to 6 pictures, each with a sentence or two in your words, between the courses and the prompt exercise. On a phone the pictures follow one another; on a computer the picture stays in place while the sentences scroll past.

The four there now are drawings in the site's style: the first session's slide and plan, a notebook, coffee beside the video call, and the real prompt exercise on a laptop screen. Their alt text says they're illustrations. To use your own photos instead:

1. Put them in `public/story/`: WebP or JPEG, about 1600 px wide, landscape (they're shown at 4:3).
2. List them in `frames` in `src/content/story.json`, in order, each with `alt` (what the photo shows) and `text` (your words), in Romanian and English. `position` moves the crop if needed, e.g. `"50% 30%"`.

With `frames` empty, the section doesn't appear. Use only photos you took, with no participants' faces, names or screens unless they agreed.

## Issuing a certificate

```bash
npm run certificate -- --name "Maria Popescu" --course ai-teaching --start 2026-12-01 --end 2026-12-10
```

This creates `public/certificates/CB-XXXX-XXXX.json` and prints the links to send. Commit and push the file; after the site redeploys, the participant can open the certificate, print it or save it as a PDF (one A4 page), and anyone can check the code at `/ro/verify/`. Courses: `ai-everyday`, `prompting`, `ai-at-work`, `ai-teaching`, `interactive-lessons`, `online-safety`. Options: `--issued YYYY-MM-DD` (default today), `--url` (default https://coursebug.com).

A certificate can only be opened with its code, and certificates aren't listed for search engines. `CB-EXEMPLU` is a sample, marked as such everywhere.

## Running it

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in out/
npm run lint && npm run typecheck
```

It's a static site (`output: "export"` in `next.config.ts`): no server or database. It's hosted on Cloudflare Workers at https://coursebug.com: every push to `master` builds it (`npm run build`) and deploys the `out` folder (`npx wrangler deploy`). `wrangler.toml` holds the settings, including the coursebug.com and www.coursebug.com addresses.
