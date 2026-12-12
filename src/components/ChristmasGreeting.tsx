import { christmasGreeting as g, type Locale } from "../../content/church";
import NativityNight from "./NativityNight";

const STAR_POINTS =
  "50,0 55.4,37.1 74,26 62.9,44.6 100,50 62.9,55.4 74,74 55.4,62.9 50,100 44.6,62.9 26,74 37.1,55.4 0,50 37.1,44.6 26,26 44.6,37.1";

// The eight-pointed star: the Bethlehem star carolers carry, and one of the
// oldest motifs on a Ukrainian rushnyk.
function Star({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 100 100" className={className} aria-hidden="true">
      <polygon points={STAR_POINTS} fill="currentColor" />
    </svg>
  );
}

// Seasonal section under the home hero, over an animated night scene
// (NativityNight). Whether it renders at all is decided by the page
// (isChristmasGreetingShown); this only draws it. The bottom padding keeps
// the text clear of the stable and the shepherds.
export default function ChristmasGreeting({ locale }: { locale: Locale }) {
  return (
    <section aria-labelledby="christmas-greeting" className="relative isolate overflow-hidden bg-ink">
      <NativityNight />

      <div className="relative mx-auto grid max-w-6xl gap-12 px-5 pb-[270px] pt-16 sm:pb-[320px] sm:pt-24 lg:grid-cols-2 lg:gap-16 lg:pb-64">
        <div className="reveal">
          <p className="flex items-center gap-2 font-body text-xs font-bold tracking-[0.15em] text-amber-soft">
            <Star className="h-4 w-4 text-amber" />
            {g.eyebrow[locale]}
          </p>
          <h2
            id="christmas-greeting"
            className="mt-3 font-display text-4xl font-semibold leading-[1.1] text-wheat sm:text-5xl lg:text-4xl xl:text-[2.75rem]"
          >
            {g.greeting[locale]}
            <span className="block text-amber-soft">{g.response[locale]}</span>
          </h2>
        </div>

        <div className="reveal lg:pt-2">
          <div className="font-serif text-lg italic leading-relaxed text-wheat/90 sm:text-xl">
            {g.stanzas.map((stanza, i) => (
              <div key={i}>
                {i > 0 && (
                  <div className="my-6 flex gap-3 text-amber/70" aria-hidden="true">
                    <Star className="h-3 w-3" />
                    <Star className="h-3 w-3" />
                    <Star className="h-3 w-3" />
                  </div>
                )}
                <p>
                  {stanza[locale].map((line, j) => (
                    <span key={j} className="block">
                      {line}
                    </span>
                  ))}
                </p>
              </div>
            ))}
          </div>

          <p className="mt-10 max-w-md text-wheat/80">{g.wishes[locale]}</p>

          <div className="mt-8 h-px w-16 bg-amber" />
          <p className="mt-4 font-serif text-xl italic text-wheat">{g.signature[locale]}</p>
        </div>
      </div>
    </section>
  );
}
