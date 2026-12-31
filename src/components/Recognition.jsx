import { motion, useReducedMotion } from "framer-motion";
import { Award, CalendarDays, Expand, Landmark, Quote, Trophy } from "lucide-react";
import { achievements, appreciations, commendation } from "../data/resume";
import { Section, SectionHeading } from "./ui/Section";
import { Reveal, RevealGroup, RevealItem } from "./ui/Reveal";
import { SpotlightCard } from "./ui/SpotlightCard";

/**
 * Certificate of Commendation from ISMO's Chief Executive Officer: the scanned
 * certificate beside its citation, quoted verbatim. The NTDC and NPCC
 * appreciation letters and certificate follow underneath.
 */
export function Recognition() {
  const reduced = useReducedMotion();
  const c = commendation;

  return (
    <Section id={c.id}>
      <SectionHeading
        eyebrow="Recognition"
        icon={Trophy}
        title={
          <>
            Commended by ISMO&apos;s <span className="gradient-text">Chief Executive Officer</span>
          </>
        }
        lead="A Certificate of Commendation for the NICE Portal and the in-house systems ISMO runs on every day — recognised with the organisation's highest appreciation."
      />

      <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:gap-10">
        {/* the certificate */}
        <Reveal from="right">
          <div className="relative">
            <div
              aria-hidden
              className="no-print absolute -inset-6 rounded-[2rem] opacity-60 blur-3xl"
              style={{
                background:
                  "conic-gradient(from 200deg, rgb(251 191 36 / 0.28), var(--glow-1), var(--glow-3), rgb(251 191 36 / 0.28))",
              }}
            />
            <motion.a
              href={c.image}
              target="_blank"
              rel="noreferrer noopener"
              whileHover={reduced ? undefined : { y: -4, rotate: -0.4 }}
              transition={{ type: "spring", stiffness: 240, damping: 20 }}
              className="group relative block overflow-hidden rounded-2xl border border-amber-400/35 bg-white p-2 shadow-2xl shadow-black/30 sm:p-3"
              aria-label="Open the full Certificate of Commendation"
            >
              <img
                src={c.thumb}
                srcSet={`${c.thumb} 800w, ${c.image} 1600w`}
                sizes="(min-width: 1024px) 600px, 92vw"
                width={c.width}
                height={c.height}
                loading="lazy"
                decoding="async"
                alt={`${c.title} presented to Muhammad Baseer Khan by ${c.presentedBy}, ${c.presentedByRole}, ${c.organisation}, dated ${c.date}.`}
                className="block h-auto w-full rounded-lg"
              />
              <span className="no-print absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-3 py-1.5 text-[0.72rem] font-semibold text-white opacity-0 backdrop-blur transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100">
                <Expand className="h-3.5 w-3.5" />
                View full size
              </span>
            </motion.a>
          </div>
        </Reveal>

        {/* the citation */}
        <Reveal from="left" delay={0.08}>
          <SpotlightCard className="overflow-hidden" tilt={false}>
            <div aria-hidden className="h-1 w-full bg-gradient-to-r from-amber-400 via-brand-2 to-brand-3" />
            <div className="p-7 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-400/12 px-3 py-1 text-xs font-semibold text-amber-600 dark:text-amber-300">
                  <Award className="h-3.5 w-3.5" strokeWidth={2.2} />
                  CEO Commendation · {c.year}
                </span>
              </div>

              <figure className="mt-5">
                <Quote className="h-7 w-7 text-amber-400/50" strokeWidth={1.6} />
                <blockquote className="mt-3 text-pretty text-[0.98rem] leading-[1.8] text-ink">
                  {c.citation}
                </blockquote>
                <figcaption className="mt-5 border-t border-line pt-4">
                  <p className="text-[0.95rem] font-semibold text-ink">{c.presentedBy}</p>
                  <p className="text-[0.8rem] text-ink-soft">
                    {c.presentedByRole}, {c.organisation}
                  </p>
                </figcaption>
              </figure>

              <dl className="mt-5 grid gap-3 sm:grid-cols-2">
                <div className="flex items-center gap-2 text-[0.8rem] text-ink-soft">
                  <CalendarDays className="h-4 w-4 shrink-0 text-brand" />
                  <dt className="sr-only">Dated</dt>
                  <dd>{c.date}</dd>
                </div>
                <div className="flex items-center gap-2 text-[0.8rem] text-ink-soft">
                  <Landmark className="h-4 w-4 shrink-0 text-brand" />
                  <dt className="sr-only">Organisation</dt>
                  <dd>ISMO, Islamabad</dd>
                </div>
              </dl>

              <p className="mt-6 font-mono text-[0.66rem] uppercase tracking-[0.2em] text-ink-faint">
                Recognised for
              </p>
              <ul className="mt-3 flex flex-wrap gap-1.5">
                {c.recognisedFor.map((item) => (
                  <li
                    key={item}
                    className="rounded-md border border-brand/20 bg-brand/8 px-2.5 py-1 font-mono text-[0.68rem] text-ink-soft"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </SpotlightCard>
        </Reveal>
      </div>

      <Reveal>
        <h3 className="mt-16 text-center font-display text-2xl font-bold text-ink">
          Appreciation from <span className="gradient-text">NTDC &amp; NPCC</span>
        </h3>
      </Reveal>
      <RevealGroup className="mt-8 grid gap-6 lg:grid-cols-3">
        {appreciations.map((item) => (
          <RevealItem key={item.id} from="up">
            <AppreciationCard item={item} />
          </RevealItem>
        ))}
      </RevealGroup>

      {/* every other award on record — the ones without a scan above */}
      <Reveal>
        <h3 className="mt-16 text-center font-display text-xl font-bold text-ink">
          More awards &amp; commendations
        </h3>
      </Reveal>
      <RevealGroup className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {OTHER_AWARDS.map((item) => (
          <RevealItem key={`${item.title}-${item.year}`} from="up" className="h-full">
            <div className="card flex h-full items-start gap-4 p-5">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-amber-400/28 bg-amber-400/10 text-amber-500">
                <Award className="h-[1.05rem] w-[1.05rem]" strokeWidth={1.9} />
              </span>
              <div className="min-w-0">
                <p className="font-mono text-[0.7rem] font-semibold text-amber-600 dark:text-amber-300">
                  {item.year}
                </p>
                <h4 className="mt-1 text-[0.95rem] font-semibold leading-snug text-ink">{item.title}</h4>
                <p className="mt-1 text-[0.78rem] leading-relaxed text-ink-faint">{item.issuer}</p>
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}

/** Awards without a scanned document of their own (the CEO commendation and
 * the three scanned letters are shown in full above). */
const OTHER_AWARDS = achievements.filter((a) => !a.image && a.anchor !== "recognition");

function AppreciationCard({ item }) {
  return (
    <article id={item.id} className="h-full scroll-mt-24">
      <SpotlightCard className="flex h-full flex-col overflow-hidden" tilt={false}>
        <a
          href={item.image}
          target="_blank"
          rel="noreferrer noopener"
          aria-label={`Open the full ${item.title}, ${item.date}`}
          className="group/scan relative block aspect-[4/3] overflow-hidden border-b border-amber-400/35 bg-white"
        >
          <img
            src={item.image}
            width={item.width}
            height={item.height}
            loading="lazy"
            decoding="async"
            alt={`${item.title} to Muhammad Baseer Khan from ${item.signatory}, dated ${item.date}.`}
            className="h-full w-full object-cover object-top"
          />
          <span className="no-print absolute bottom-3 right-3 inline-flex items-center gap-1.5 rounded-lg bg-black/70 px-2.5 py-1 text-[0.7rem] font-semibold text-white">
            <Expand className="h-3.5 w-3.5" />
            View full size
          </span>
        </a>
        <div className="flex flex-1 flex-col p-6">
          <p className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-600 dark:text-amber-300">
            <CalendarDays className="h-3.5 w-3.5" />
            {item.date}
          </p>
          <h4 className="mt-3 text-[1.05rem] font-semibold leading-snug text-ink">{item.title}</h4>
          <p className="mt-2 text-pretty text-[0.86rem] leading-relaxed text-ink-soft">
            {item.detail}
          </p>
          <blockquote className="mt-4 border-l-2 border-amber-400/50 pl-3 text-pretty text-[0.84rem] italic leading-relaxed text-ink-soft">
            &ldquo;{item.quote}&rdquo;
          </blockquote>
          <div className="mt-auto pt-5">
            <p className="text-[0.84rem] font-semibold text-ink">{item.signatory}</p>
            <p className="text-[0.76rem] text-ink-faint">{item.issuer}</p>
          </div>
        </div>
      </SpotlightCard>
    </article>
  );
}
