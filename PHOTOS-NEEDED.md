# Photos needed — temporary stock in use

> Per `/CLAUDE.md` hard rule 2: the client explicitly authorized CC0 stock
> photography as a placeholder for this build (2026-09-13) — real
> congregation photos to follow. Every image below is symbolic/editorial
> (wheat, candlelight, an open book, hands) or a faces-obscured lifestyle
> shot chosen deliberately over a generic "smiling stock people at a fake
> megachurch" photo, which would misrepresent this specific congregation
> more than an honest symbolic image does. **These must be replaced
> with real photos of this church and its people before launch** (some
> already have been — see below).

Last updated: 2026-09-13. Source: StockSnap.io (CC0 / public domain, no
attribution legally required — original StockSnap URLs kept below for
traceability only).

**Home hero — now a wall of real photos (2026-10-24).** At the client's
request ("a collage of lots of our photos, smaller, moving diagonally")
the hero background is a tilted wall of 58 small tiles that drift slowly
in alternating directions (`src/components/HeroPhotoWall.tsx`, list in
`content/church.ts` → `heroWallPhotos`). Every tile is a 320×224 crop in
`public/photos/hero/` of a real photo of this church already in
`public/photos/` (News posts, `about/`, `фото української церкви/`, and
the real ministry photos). Deliberately left out: flyers and posters, the
stock images in the table below, the generic harvest-cart photo on the
20th-anniversary post, the two kids-camp soccer shots the client rejected
for the hero before ("не наше"), the newborn's photo, and exact
duplicates. No stock is used in the hero any more, so the wheat field
below (`public/photos/hero.jpg`) is unused and no longer needs its
attribution on the page; the file is kept in case the client wants it
back. When new real photos arrive, crop them to 320×224 into
`public/photos/hero/` and add them to `heroWallPhotos`.

**Previous home hero — went through three versions 2026-09-13.** Stock wheat →
`bake-sale-recap-2025`'s real photo → real kids-camp soccer photo (too
"not ours," per the client) → **back to a wheat field, but a genuinely
high-quality one** this time: "Harvest Season" by Christoph Wurst, via
[Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Harvest_Season_(220341233).jpeg),
**CC BY-SA 3.0 — requires attribution**, credited here and due credit if
this photo is ever changed again. A wide-angle golden-hour wheat field in
Austria with a combine harvester and a village church spire in the
distance — 2048×1365, shot on a Nikon D610. This is a deliberate return
to the symbolic/editorial approach (see "Why no photo of..." below), not
a mistake — the client explicitly asked for a wheat field back, just
higher quality than the original StockSnap crop. No longer needs
replacing unless the client wants a literal photo of this church again.

**About page hero — went through two real photos.** First swapped
2026-09-13 from a wheat sheaf to the `bake-sale-recap-2025` photo, then
swapped again the same day to an even better one the client added
directly to `public/photos/фото української церкви/`: a full
congregation group photo from a church New Year's gathering, 2026 (dozens
of people, all ages, in the fellowship hall). No longer needs replacing.

**Ministries — Sunday Worship and Sunday School are now real photos too**:
- `/public/photos/worship.jpg` — updated again 2026-09-13 (second real
  photo for this slot): was "хор.jpg" (the choir singing at the pulpit),
  now "загальне фото 1.jpg", a wide shot of the full congregation seated
  together in the fellowship hall at a fall service (client request: "put
  this photo in place of the Sunday-gathering one"). Alt text updated to
  match.
- `/public/photos/sunday-school.jpg` ← "20260405_143945.jpg", the
  children/youth choir singing at an Easter service (real interior: wood
  pews, cross, an "ALLELUIA He Has Risen" banner). Originally 4000×3000
  from a Samsung Galaxy S23+ with EXIF orientation "upper-right" — resized
  to ~1500×2000 with rotation applied first (a plain resize without
  correcting for EXIF would have saved it sideways).

| File | Used on | Shows | Real photo needed |
|---|---|---|---|
| `/public/photos/youth.jpg` | Ministries — Youth Group | A group of students collaborating around a table with markers and paper, faces mostly out of frame (`people-girls_N444PJYUP9`) | Real photo of the church's youth group meeting |
| `/public/photos/prayer.jpg` | Ministries — Prayer & Home Groups | A lit candle on a wood table by a window (`candle-table_CGNTB37FCT`) | Real photo of a home group or prayer gathering |
| `/public/photos/bible-study.jpg` | Ministries — Bible Study | Black-and-white photo of an open book on a table with coffee, hand turning a page (`book-wood_HYRNRUZTNY`) | Real photo of a Bible study session — open Bibles, people around a table |
| `/public/photos/christmas-star.jpg` | Home — Christmas greeting (seasonal, shown through 2027-01-14) | A golden eight-pointed Christmas-tree star against red and gold bokeh lights. "Christmas Star" by Aaron Burden, [Unsplash](https://unsplash.com/photos/A0AZf4h5ZZI) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Christmas_Star_(Unsplash).jpg), **CC0**, cropped to 4:5 (1280×1600). The client asked for an image from the internet instead of the church's own caroling photo (2026-12-12) | Optional: a real photo from the church's own Christmas (the star the carolers carry, the decorated hall) — the client preferred stock here for now |

**Kids Camp & VBS ministry card is now a real photo** — swapped 2026-09-13 to
`/public/photos/news/kids-camp-2025/hero.jpg`, one of this church's own 2025
camp photos (see "Real content migrated from the old site" below). No
longer needs replacing, unless the church wants a more recent one.

## Pray for Ukraine section — sourced photo

`/public/photos/pray-for-ukraine.jpg` (2026-09-13) — a real sunflower
field under a blue sky, Poltava region, Ukraine, 2015, by Gennadiy Burda
via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:%D0%9F%D0%BE%D0%BB%D0%B5_%D0%BF%D0%BE%D0%B4%D1%81%D0%BE%D0%BB%D0%BD%D0%B5%D1%87%D0%BD%D0%B8%D0%BA%D0%B0,%D0%BF%D0%BE%D0%BB%D1%82%D0%B0%D0%B2%D1%81%D0%BA%D0%B0%D1%8F_%D0%BE%D0%B1%D0%BB%D0%B0%D1%81%D1%82%D1%8C,%D0%A3%D0%BA%D1%80%D0%B0%D0%B8%D0%BD%D0%B0,2015%D0%B3.JPG),
**CC BY-SA 4.0 — requires attribution**, credited in a small corner link
on the section (same pattern as the home hero). Chosen deliberately over
a literal flag graphic: it's Ukraine's national flower under a blue sky,
a real documentary photo rather than a symbol pasted on, consistent with
how the rest of the site avoids literal flag colors. Client asked to
"find a suitable photo online" for this section, no specific photo
supplied.

## Ukrainian Study Bible post — real photo (resolved)

`/public/photos/news/ukrainian-study-bible-2026/hero.jpg` — originally a
sourced CC0 StockSnap photo of a generic open Bible (2026-09-13), replaced
the same day once the client saved the real product photo
(`біблія цкраїнска.jpg`): the actual УНБ, closed and open, showing its
blue-and-yellow cover and a map page. `heroFit: "contain"` added since
it's a portrait photo with text baked into the bottom of the frame. No
longer stock, doesn't need replacing.

## America's 250th post — real client-supplied graphic, not stock

`/public/photos/news/america-250-2026/hero.jpg` (post added 2026-09-13,
dated 2026-07-04) — a real congratulatory graphic the client sent
themselves via Viber on July 4, 2026
(`Downloads/viber_image_2026-07-04_11-16-21-094.jpg`), used as-is (resized
only). Not stock, doesn't need replacing.

## Homepage "Життя нашої громади" photo mosaic — tiles swapped twice, 2026-09-13

Client asked to replace mosaic tiles #1 and #3 in a first pass, then #3
and #4 again in a second pass the same day (no specific replacements
named either time). Chosen from the client-supplied folder to add variety
(the grid started with two kids-camp photos and one bake-sale photo):
- Tile #1: `/public/photos/womens-retreat-2023.jpg` ← "жіноче зустрічі.jpg",
  the women's "Закохана в Слово" ("In Love with the Word") retreat, 2023.
- Tile #3: `/public/photos/camp-group-2023.jpg` ← `табір 2023/1703901677892318.jpg`,
  the full camp community (all ages, matching camp t-shirts) posed on the
  field. Replaces `camp-fellowship-2023.jpg` (a candid shared meal at the
  same 2023 camp, one round earlier — that file is no longer used
  anywhere and was deleted rather than left orphaned).
- Tile #4: `/public/photos/camp-vbs-2023.jpg` ← `табір 2023/1703901667129334.jpg`,
  a group photo in front of the camp's Bible-story craft set (paper
  clouds/rain, an ark). Replaces the 2026 kids-camp soccer photo, which
  stayed close in feel to tile #8 (also a kids-camp photo).

## Client-supplied folder `public/photos/фото української церкви/` — 2026-09-13

The client added this folder directly to the project (not via Downloads)
with no accompanying instructions beyond "додав new фото." Used so far:
`хор.jpg` (originally) and later `загальне фото 1.jpg` → `worship.jpg`,
`20260405_143945.jpg` → `sunday-school.jpg`, the New Year's group photo →
`about.jpg` (see above), and `жіноче зустрічі.jpg` /
`табір 2023/1703901677892318.jpg` / `табір 2023/1703901667129334.jpg` →
the homepage mosaic (see above). **Not yet used, still sitting in that
folder** — a future session should look here before reaching for more
stock:
- `зустрічь жінок обеднання.jpg` — another women's ministry gathering
  photo (a large outdoor group shot, likely a wider regional conference
  rather than just this congregation), dated Dec 2023.
- `табір 2023/` — three more photos from the 2023 kids camp (three now
  used, see above), plus `IMG_5175.JPG`, no longer used (see tile #3
  history above) but still sitting in the source folder.
- `IMG_5167.HEIC` — will need converting to JPEG/PNG before it can be used
  on the web; browsers don't render HEIC.
- `20260405_143945.mp4` and `колядники 2026.mp4` — two videos (43 MB and
  68 MB). **Do not commit these to the git repo** — that's a large binary
  blowout for a Next.js `public/` folder and a slow, wasteful Vercel
  deploy. If the client wants video on the site, the right move is
  probably uploading to the church's own YouTube channel
  (`@UEBCLancaster`, already linked in the footer) and embedding the
  YouTube link on the relevant post, not hosting the raw file here — ask
  before doing either.

## Zelle QR code — resolved

`/public/photos/give/zelle-qr.png` (2026-09-13) — a cropped screenshot of
the actual Zelle QR the client saved to `Pictures/Screenshots`, now shown
directly on `/give`. (An earlier phone photo of the printed receipt was
not used for this — too much risk of a re-photographed QR not scanning —
but this cropped screenshot is the real thing.)

## Logo

`/public/logo.png` and `src/app/icon.png` (2026-09-13) — a line-art
church-building mark found in the client's `Pictures/Screenshots`, now
used as the header logo (replacing the placeholder "UB" circle) and as
the site favicon/app icon. **Not yet confirmed this is the church's
official logo** — assumed so because the client saved it into the same
folder as the Zelle QR while working on this site. Flag if it should be
swapped for something else.

## Real content migrated from the old site, and from the client directly (not stock)

`/public/photos/news/**` (2026-09-13 onward) are **real photos**, not
stock, and don't need replacing:
- 27 files migrated from the 14 posts on `ukrlancaster.church` (see
  `content/posts.ts`) — kids camp, caroling, the bake sale, baptism, the
  20th-anniversary/Harvest Festival, etc.
- `harvest-festival-2026/hero.png` — a flyer the client had in `Downloads`.
- `world-prayer-ukraine-2026/hero.jpg` and `convention-80-2026/hero.jpg` —
  two more real flyers found in `Downloads` (dated 2026-08-22 and
  2026-08-30 respectively) while looking for assets for the two prayer
  posts the client asked to add 2026-09-13.
- `kids-camp-2026-recap/*.jpg` (6 files) — real camera photos from the
  June 27, 2026 kids camp, found in `Downloads` (`20260627_*.jpg`) and
  resized from ~4000×3000 to ~2000×1500 to keep file size reasonable
  (originals were 4–7 MB each). The client also said they uploaded video —
  none was found; see OPEN-QUESTIONS.md #12.
- `harvest-festival-2026-recap/*.jpg` (5 files, 2026-10-01) — real photos
  from the actual Sept 20 event: hall decor and the ministers presenting
  the harvest offering. Numeric Telegram-style filenames in `Downloads`,
  no EXIF metadata (common for app-compressed exports). One of the five
  (the ministers-with-offering shot) was also copied to
  `/public/photos/harvest-offering-2026.jpg` and used in the homepage
  mosaic — see OPEN-QUESTIONS.md #18.
- `baby-mark-2026/hero.jpg` and `pastor-appreciation-2026/*.jpg`
  (2026-10-11) — real photos from that Sunday: a baby dedication/blessing
  (baby Mark, Denys and Anya's family) and the congregation honoring the
  three pastors for Pastor Appreciation Day. `pastor-appreciation-2026/3.jpg`
  (added after the client said to use all the downloaded photos) is from
  a different, earlier occasion — a summer baptism service, same three
  pastors by the outdoor cross — not from Oct 11 itself; its alt text
  doesn't claim otherwise. The pastor-appreciation hero was also copied
  to `/public/photos/pastors.jpg`, replacing the
  `PhotoPlaceholder` that used to sit on `/about`'s "Pastoral leadership"
  section (that placeholder component file is now unused there, but
  stays in the codebase since `GoogleCalendarEmbed` still uses it) — and
  added to a new homepage "Pastoral leadership" teaser section too. It's
  a group photo with no name tags, so it's captioned with all three
  pastors' names together rather than matched face-to-name — see
  OPEN-QUESTIONS.md #2.
- `baptism-2026/*.jpg` (6 files, 2026-10-11) — real photos of the same
  summer baptism service that `pastor-appreciation-2026/3.jpg` came
  from: the baptism itself in the pool, the pastors and candidates by
  the cross, and families with flowers afterward. **Date is an
  unconfirmed placeholder (2026-07-12)** — see OPEN-QUESTIONS.md #19.
  Candidates' names weren't given, so the post doesn't name them.

They're scoped to their own news posts only; none of them were reused on
evergreen pages (like the Ministries grid) except the one explicit swap
noted above, and none showing another church's building/sign (e.g. the
multilingual-service photos, taken at a different congregation's
building) were used anywhere they could be mistaken for this church's own
space.

## Why no photo of "people worshipping together" or "youth group laughing"

Openverse and Wikimedia Commons were searched first (Pexels/Unsplash are
blocked in this environment — see `free-stock-photo-sources` reference).
Neither had convincing, non-awkward modern lifestyle photography of a
diverse group worshipping or a youth group — results were either archival
1900s book scans, unrelated religions/events, or off-topic. Rather than use
a poor match (wrong-looking building, unrelated group of strangers), the
homepage and ministry cards use honest symbolic photography instead. This
is a deliberate placeholder strategy, not a final design decision — see the
table above for exactly what each slot should become.
