import type { ReactNode } from "react";
import type { Slide } from "../content";
import { unitCost, ramp, breakeven, ask } from "../content";
import PlateDiagram from "./PlateDiagram";
import plateHero from "../assets/plate-hero.jpg";
import paraliField from "../assets/parali-field.jpg";
import bhandara from "../assets/bhandara.jpg";
import sprout from "../assets/sprout.jpg";

/* ---------------------------------------------------------------- */
/* small parts                                                       */
/* ---------------------------------------------------------------- */

export function SeedMark({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} fill="none" aria-hidden="true">
      <circle cx="24" cy="24" r="22" stroke="currentColor" strokeWidth="2" />
      <path d="M24 37c0-9 5-15 13-16-1 9-5 15-13 16Z" fill="currentColor" opacity="0.95" />
      <path d="M24 37c0-7-4-12-11-13 1 7 4 12 11 13Z" fill="currentColor" opacity="0.55" />
      <path d="M24 37V22" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
      <circle cx="24" cy="14" r="4" fill="currentColor" />
    </svg>
  );
}

function Kicker({
  children,
  tone = "clay",
}: {
  children: ReactNode;
  tone?: "clay" | "haldi" | "pulp";
}) {
  const c = tone === "haldi" ? "text-haldi" : tone === "pulp" ? "text-pulp/70" : "text-clay";
  return <div className={`kicker ${c}`}>{children}</div>;
}

const pad = "px-6 sm:px-10 lg:px-14 py-8 lg:py-11";

/* ---------------------------------------------------------------- */
/* 00 — cover                                                        */
/* ---------------------------------------------------------------- */

function Cover() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink text-pulp">
      <img
        src={plateHero}
        alt="A plate pressed from paddy straw with seeds in its outer rim"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "52% 55%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(98deg, rgba(20,38,26,.97) 0%, rgba(20,38,26,.93) 40%, rgba(20,38,26,.55) 72%, rgba(20,38,26,.25) 100%)",
        }}
      />
      <div className={`relative flex h-full flex-col overflow-y-auto slide-scroll ${pad}`}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <Kicker tone="haldi">Business Model Canvas · Pitch Deck</Kicker>
          <Kicker tone="pulp">Bhiwani, Haryana</Kicker>
        </div>

        <div className="my-auto py-6">
          <div className="flex items-center gap-3">
            <SeedMark className="h-9 w-9 text-haldi" />
            <span className="kicker text-pulp/70">9 blocks · 15 slides</span>
          </div>

          <div className="deva mt-6 text-[clamp(1.4rem,3.4vw,2.2rem)] leading-none text-haldi">
            बीज थाली
          </div>

          <h1 className="display mt-2 text-[clamp(3rem,11vw,7.5rem)] font-black leading-[0.92] tracking-tight">
            Beej Thalli
          </h1>

          <p className="display mt-3 text-[clamp(1.15rem,3vw,2.1rem)] italic text-haldi">
            The plate that plants itself.
          </p>

          <div className="mt-6 h-px w-full max-w-md rule-seed" />

          <p className="display mt-6 max-w-2xl text-[clamp(1.05rem,2.2vw,1.6rem)] leading-snug text-pulp/90">
            Eat it, or bury it — either way it grows.
          </p>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-pulp/70 sm:text-base">
            A plate pressed from paddy straw, with native seeds in its cold outer rim. After
            the meal it goes into the soil — and comes back as a neem or khejri tree.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[11px] uppercase tracking-[0.2em] text-pulp/55">
          <span>→ next</span>
          <span>← back</span>
          <span>F fullscreen</span>
          <span>P autoplay</span>
          <span className="ml-auto hidden sm:inline">Slide 01 / 15</span>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* 01 — the problem                                                   */
/* ---------------------------------------------------------------- */

const problems = [
  {
    hi: "Every October the paddy straw burns",
    sub: "Haryana produces roughly 7 million tonnes of straw a year and a large share of it is set on fire in the field. The smoke sits on the roads of Bhiwani.",
  },
  {
    hi: "One wedding throws away 75 kg of plates",
    sub: "250 guests, four plates each, plus cutlery. Thermocol does not break down in the soil for 100 years.",
  },
  {
    hi: "Caterers are being forced to change",
    sub: "Pollution Board notices and thermocol restrictions mean every caterer is now actively looking for an alternative at the same price.",
  },
  {
    hi: "'Paper plates' do not solve it",
    sub: "They are pulp too, usually with a plastic coating to hold hot food — and never a seed.",
  },
];

function Problem() {
  return (
    <div className="slide-scroll grid h-full grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
      <div className={`flex flex-col justify-center gap-6 lg:col-span-7 ${pad}`}>
        <div>
          <Kicker>The problem</Kicker>
          <h2 className="display mt-3 text-[clamp(2rem,5vw,3.4rem)] font-black leading-[1.04]">
            Burning straw. <span className="text-terra">Throwing plates.</span>
          </h2>
          <div className="mt-4 h-px w-28 bg-haldi" />
        </div>

        <p className="display max-w-2xl text-[clamp(1rem,1.6vw,1.35rem)] italic leading-snug text-leaf">
          Both problems start in the same two places — the field and the wedding. Beej Thalli
          turns them into one business.
        </p>

        <ul className="divide-y divide-ink/12 border-y border-ink/12">
          {problems.map((p) => (
            <li key={p.hi} className="flex gap-4 py-3.5">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-haldi" />
              <div className="min-w-0">
                <div className="display text-[1.02rem] font-semibold leading-snug text-ink">
                  {p.hi}
                </div>
                <div className="mt-1 text-[0.83rem] leading-relaxed text-clay">{p.sub}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="relative min-h-[36vh] lg:col-span-5 lg:min-h-0">
        <img
          src={paraliField}
          alt="Cut paddy straw left in the field after harvest"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/15 to-ink/25" />
        <div className="absolute inset-x-0 bottom-0 p-5 text-pulp">
          <div className="display text-[clamp(1.6rem,3vw,2.4rem)] font-black leading-none text-haldi">
            7 million tonnes
          </div>
          <div className="mt-2 text-[11px] uppercase tracking-[0.18em] text-pulp/75">
            of paddy straw in Haryana every year · estimate
          </div>
          <div className="mt-3 border-t border-pulp/30 pt-3 text-[0.83rem] leading-relaxed text-pulp/85">
            One plate uses about 120 g of straw. Ten lakh plates = 120 tonnes of straw that
            never gets burned.
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* the nine blocks                                                    */
/* ---------------------------------------------------------------- */

function Bmc({ s }: { s: Extract<Slide, { kind: "bmc" }> }) {
  const num = String(s.n).padStart(2, "0");
  return (
    <div className="slide-scroll grid h-full grid-cols-1 overflow-y-auto lg:grid-cols-12 lg:overflow-hidden">
      {/* left: the catalogue margin */}
      <div className="relative flex flex-col justify-center overflow-hidden border-b border-ink/12 px-6 pb-24 pt-8 sm:px-10 lg:col-span-5 lg:border-b-0 lg:border-r lg:px-14 lg:pb-28 lg:pt-11">
        <span
          aria-hidden="true"
          className="figure-out display pointer-events-none absolute -bottom-8 left-2 select-none text-[clamp(7rem,15vw,12rem)] font-black leading-none"
        >
          {num}
        </span>

        <div className="relative">
          <Kicker>
            Block {num} / 09 · {s.label}
          </Kicker>
          <h2 className="display mt-3 text-[clamp(2rem,4.4vw,3.2rem)] font-black leading-[1.05] text-ink">
            {s.labelHi}
          </h2>
          <div className="mt-4 h-px w-24 bg-haldi" />
          <p className="display mt-4 text-[clamp(1.05rem,2vw,1.5rem)] italic leading-snug text-leaf">
            {s.q}
          </p>
        </div>
      </div>

      {/* right: the argument */}
      <div className="slide-scroll flex flex-col overflow-y-auto px-6 py-8 sm:px-10 lg:col-span-7 lg:px-14 lg:py-11">
        <div className="m-auto flex w-full flex-col gap-5">
          <p className="display text-[clamp(1.02rem,1.55vw,1.3rem)] italic leading-snug text-ink">
            {s.lead}
          </p>

          <ul className="space-y-3.5">
            {s.bullets.map((b, i) => (
              <li key={b.hi} className="flex gap-3.5">
                <span className="display tnum mt-1.5 w-6 shrink-0 text-[0.8rem] font-bold text-clay">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div className="min-w-0">
                  <div className="text-[0.97rem] font-semibold leading-snug text-ink">{b.hi}</div>
                  {b.sub && (
                    <div className="mt-0.5 text-[0.83rem] leading-relaxed text-clay">{b.sub}</div>
                  )}
                </div>
              </li>
            ))}
          </ul>

          <div className="mt-1 grid grid-cols-2 gap-4 border-t-2 border-ink pt-4">
            {s.stats.map((st) => (
              <div key={st.l}>
                <div className="display tnum text-[clamp(1.5rem,2.8vw,2.3rem)] font-black leading-none text-leaf">
                  {st.v}
                </div>
                <div className="mt-2 text-[10.5px] uppercase leading-snug tracking-[0.14em] text-clay">
                  {st.l}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* how it works, practically                                           */
/* ---------------------------------------------------------------- */

const principles = [
  {
    n: "01",
    hi: "Rim placement — the cold-pressed rim",
    sub: "The plate is heat-pressed at 180°C FIRST. Only afterwards are native seeds pressed into the outer rim with a maize-starch binder, at room temperature. The heat never touches the seed, because the seed arrives after the heat.",
  },
  {
    n: "02",
    hi: "Local, hardy seeds",
    sub: "Neem, khejri (janti), sheesham, marigold and tulsi — they grow easily in Bhiwani's dry climate with very little water. Every batch is germination-tested at KVK: minimum 85%.",
  },
  {
    n: "03",
    hi: "After the meal",
    sub: "After a wedding, bhandara or roadside meal, throw the plate into soil, a park or open land. Rain or moisture breaks the parali pulp down into organic compost — and the seed sprouts into a tree or plant.",
  },
];

function HowTo() {
  return (
    <div className={`slide-scroll flex h-full flex-col gap-5 overflow-y-auto ${pad}`}>
      <header className="shrink-0">
        <Kicker tone="haldi">How it works — practically · the judge-proof slide</Kicker>
        <h2 className="display mt-2 text-[clamp(1.7rem,3.6vw,2.6rem)] font-black leading-[1.05]">
          Three steps, three <span className="text-terra">different things.</span>
        </h2>
        <p className="display mt-2 max-w-3xl text-[clamp(0.94rem,1.35vw,1.1rem)] italic leading-snug text-leaf">
          The answer to “won't the heat kill the seed?” is inside the design — this is exactly
          how the plate is made, and what happens after you use it.
        </p>
      </header>

      <div className="grid shrink-0 gap-6 lg:grid-cols-12">
        <div className="divide-y divide-ink/15 border-y border-ink/15 lg:col-span-4">
          {principles.map((p) => (
            <div key={p.n} className="flex gap-4 py-4">
              <span className="display tnum shrink-0 text-[1.5rem] font-black leading-none text-haldi">
                {p.n}
              </span>
              <div className="min-w-0">
                <div className="text-[0.97rem] font-semibold leading-snug text-ink">{p.hi}</div>
                <div className="mt-1.5 text-[0.82rem] leading-relaxed text-clay">{p.sub}</div>
              </div>
            </div>
          ))}
        </div>

        <div className="lg:col-span-8">
          <PlateDiagram />
        </div>
      </div>

      <footer className="flex shrink-0 flex-wrap items-stretch gap-4 border-t border-ink/15 pt-4">
        <img
          src={sprout}
          alt="A neem seedling coming up out of the soil"
          className="h-24 w-36 shrink-0 object-cover sm:w-44"
        />
        <div className="min-w-0 flex-1">
          <div className="kicker text-clay">Bonus question</div>
          <div className="mt-1.5 text-[0.97rem] font-semibold leading-snug text-ink">
            “Won't you swallow the seed?”
          </div>
          <div className="mt-1 text-[0.82rem] leading-relaxed text-clay">
            Every seed we use is edible — tulsi, marigold, neem. The rim is rarely eaten at all,
            and even if it is, it is completely harmless. Hot food stays in the centre; the rim
            stays below 40°C.
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* the rebuttal                                                        */
/* ---------------------------------------------------------------- */

const answers = [
  {
    n: "01",
    q: "The heat-press happens BEFORE the seed",
    a: "The plate is moulded at 180°C, and only then is the rim cold-pressed. The seed never passes through 180°C — the order of the steps is the answer.",
  },
  {
    n: "02",
    q: "The food stays in the centre",
    a: "The shape of the plate keeps water, oil and heat inside the middle. Measured temperature at the rim stays under 40°C.",
  },
  {
    n: "03",
    q: "A starch coat protects every seed",
    a: "Maize starch gives each seed a thin protective layer — and that same binder dissolves into the compost later.",
  },
  {
    n: "04",
    q: "Proof: a report for every batch",
    a: "Ten seeds from every 1,000-plate batch go to the KVK lab for a germination test. The report is on file — a judge can ask for it.",
  },
];

function Faq() {
  return (
    <div className={`slide-scroll flex h-full flex-col gap-6 overflow-y-auto ${pad}`}>
      <header>
        <Kicker>The rebuttal · the question every judge asks</Kicker>
        <h2 className="display mt-3 max-w-4xl text-[clamp(1.7rem,4.4vw,3.1rem)] font-black italic leading-[1.04] text-terra">
          “Won't hot food or heat-pressing kill the seed?”
        </h2>
        <div className="mt-4 h-px w-32 bg-ink" />
      </header>

      <div className="my-auto grid gap-x-10 gap-y-5 md:grid-cols-2">
        {answers.map((a) => (
          <div key={a.n} className="flex gap-4 border-t border-ink/15 pt-4">
            <span className="display tnum shrink-0 text-[0.85rem] font-black text-haldi">{a.n}</span>
            <div className="min-w-0">
              <div className="text-[0.97rem] font-semibold leading-snug text-ink">{a.q}</div>
              <div className="mt-1 text-[0.85rem] leading-relaxed text-clay">{a.a}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-wrap items-baseline gap-3 border-t-2 border-ink pt-4 text-[0.82rem] text-clay">
        <span className="kicker text-ink">In one line</span>
        <span className="display text-[0.95rem] italic text-ink/85">
          “The heat goes into the plate, the seed sits in the rim — the two never meet.”
        </span>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* economics + the ask                                                */
/* ---------------------------------------------------------------- */

function RampChart() {
  const W = 460;
  const H = 250;
  const base = 208;
  const scale = 1.78;
  const bw = 46;
  const gap = 26;
  const beY = base - breakeven * scale;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="block w-full" role="img" aria-label="Six month volume ramp against break-even">
      <line x1={26} y1={base} x2={W - 8} y2={base} stroke="#14261A" strokeWidth={1.5} />
      {ramp.map((r, i) => {
        const h = r.v * scale;
        const x = 34 + i * (bw + gap);
        const above = r.v >= breakeven;
        return (
          <g key={r.m}>
            <rect x={x} y={base - h} width={bw} height={h} fill={above ? "#24513A" : "#cbb894"} />
            <text
              x={x + bw / 2}
              y={base - h - 7}
              textAnchor="middle"
              fill={above ? "#24513A" : "#6b5c46"}
              style={{ fontSize: 12, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}
            >
              {r.v}
            </text>
            <text
              x={x + bw / 2}
              y={base + 18}
              textAnchor="middle"
              fill="#6b5c46"
              style={{ fontSize: 12, letterSpacing: "0.08em", fontFamily: "Archivo, sans-serif" }}
            >
              {r.m}
            </text>
          </g>
        );
      })}
      <line x1={26} y1={beY} x2={W - 8} y2={beY} stroke="#B5461F" strokeWidth={1.5} strokeDasharray="6 5" />
      <text
        x={34}
        y={beY - 9}
        fill="#B5461F"
        style={{ fontSize: 11, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "Archivo, sans-serif" }}
      >
        BREAK-EVEN 54,000 / MONTH
      </text>
      <text
        x={26}
        y={244}
        fill="#6b5c46"
        style={{ fontSize: 10, letterSpacing: "0.18em", fontFamily: "Archivo, sans-serif" }}
      >
        THOUSAND PLATES PER MONTH · FIRST 6 MONTHS
      </text>
    </svg>
  );
}

function Numbers() {
  const total = unitCost.reduce((a, b) => a + b.v, 0);
  return (
    <div className={`slide-scroll flex h-full flex-col gap-5 overflow-y-auto ${pad}`}>
      <header className="flex flex-wrap items-end justify-between gap-3 border-b-2 border-ink pb-3">
        <div>
          <Kicker>Unit economics</Kicker>
          <h2 className="display mt-2 text-[clamp(1.7rem,4vw,2.7rem)] font-black leading-tight">
            The maths of one plate
          </h2>
        </div>
        <div className="text-right">
          <div className="display tnum text-[clamp(1.5rem,3vw,2.2rem)] font-black leading-none text-leaf">
            ₹3.55
          </div>
          <div className="kicker mt-1.5 text-clay">contribution / plate</div>
        </div>
      </header>

      <div className="grid gap-6 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <div className="kicker mb-2 text-clay">Variable cost · per plate</div>
          <table className="w-full text-[0.86rem]">
            <tbody>
              {unitCost.map((c) => (
                <tr key={c.k} className="border-b border-ink/12">
                  <td className="py-1.5 pr-2 text-ink/85">{c.k}</td>
                  <td className="tnum py-1.5 text-right font-semibold text-ink">₹{c.v.toFixed(2)}</td>
                </tr>
              ))}
              <tr className="border-b-2 border-ink">
                <td className="py-2 font-semibold text-ink">Total variable cost</td>
                <td className="tnum py-2 text-right font-bold text-terra">₹{total.toFixed(2)}</td>
              </tr>
              <tr>
                <td className="py-1.5 text-ink/85">Wholesale price</td>
                <td className="tnum py-1.5 text-right font-semibold text-ink">₹6.00</td>
              </tr>
            </tbody>
          </table>

          <div className="mt-4 border-l-2 border-haldi bg-pulp-2/70 p-3 text-[0.82rem] leading-relaxed text-clay">
            <span className="font-semibold text-ink">Fixed cost ₹1,92,000 / month:</span> machine
            lease ₹48k · yard + power ₹32k · 8 salaries ₹96k · sales ₹16k.
            <br />
            ₹1,92,000 ÷ ₹3.55 = <span className="font-semibold text-terra">54,085 plates</span> —
            just 2,080 a day, which is 26% of our capacity.
          </div>
        </div>

        <div className="lg:col-span-7">
          <div className="kicker mb-2 text-clay">Volume ramp · break-even curve</div>
          <div className="border border-ink/15 bg-pulp-2/50 p-3">
            <RampChart />
          </div>
          <p className="mt-2 text-[0.8rem] leading-relaxed text-clay">
            Wedding season (Apr–Jul) and Oct–Dec both peak. Break-even in month 4; by month 6 we
            do 95,000 plates and earn ₹1.6 lakh of contribution in that month alone.
          </p>
        </div>
      </div>

      <div className="border-t-2 border-ink pt-4">
        <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
          <div className="kicker text-ink">What we need · the ask</div>
          <div className="display tnum text-[clamp(1.3rem,2.6vw,1.9rem)] font-black text-terra">
            ₹18.5 lakh
          </div>
        </div>
        <div className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2 lg:grid-cols-4">
          {ask.map((a) => (
            <div key={a.k} className="flex items-baseline gap-2 border-b border-dotted border-ink/30 pb-1.5">
              <span className="text-[0.84rem] text-clay">{a.k}</span>
              <span className="tnum ml-auto text-[0.9rem] font-bold text-ink">{a.v}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */
/* close                                                               */
/* ---------------------------------------------------------------- */

function Close() {
  return (
    <div className="relative h-full w-full overflow-hidden bg-ink text-pulp">
      <img
        src={bhandara}
        alt="A community meal being served on pressed-straw plates"
        className="absolute inset-0 h-full w-full object-cover"
        style={{ objectPosition: "center 40%" }}
      />
      <div
        className="absolute inset-0"
        style={{
          background:
            "linear-gradient(180deg, rgba(20,38,26,.93) 0%, rgba(20,38,26,.78) 45%, rgba(20,38,26,.95) 100%)",
        }}
      />
      <div className={`relative flex h-full flex-col overflow-y-auto slide-scroll ${pad}`}>
        <Kicker tone="haldi">The outcome</Kicker>

        <div className="my-auto py-6">
          <h2 className="display text-[clamp(2.4rem,8vw,5.6rem)] font-black leading-[1.02]">
            One wedding, <span className="text-haldi">one tree.</span>
          </h2>
          <p className="display mt-4 text-[clamp(1.1rem,2.6vw,1.9rem)] italic text-pulp/85">
            One plate. One seed. One tree.
          </p>
          <div className="mt-6 h-px w-full max-w-lg rule-seed" />
          <div className="mt-6 grid max-w-3xl gap-4 sm:grid-cols-3">
            {[
              ["6.4 lakh", "plates in year one"],
              ["77 tonnes", "of straw that never burned"],
              ["6.4 lakh", "seeds into the soil"],
            ].map(([v, l]) => (
              <div key={l} className="border-t border-pulp/30 pt-3">
                <div className="display tnum text-[clamp(1.3rem,2.6vw,1.9rem)] font-black text-haldi">
                  {v}
                </div>
                <div className="mt-1 text-[11px] uppercase tracking-[0.16em] text-pulp/70">{l}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <div className="flex items-center gap-3">
              <SeedMark className="h-8 w-8 text-haldi" />
              <span className="deva text-xl text-pulp">बीज थाली</span>
              <span className="display text-lg italic text-pulp/70">Beej Thalli</span>
            </div>
            <div className="mt-2 text-[11px] uppercase tracking-[0.2em] text-pulp/60">
              Bhiwani, Haryana · Thank you
            </div>
          </div>
          <div className="display text-[clamp(1.4rem,4vw,2.6rem)] italic text-pulp/80">
            Any questions?
          </div>
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- */

export default function SlideView({ slide }: { slide: Slide }) {
  switch (slide.kind) {
    case "cover":
      return <Cover />;
    case "problem":
      return <Problem />;
    case "bmc":
      return <Bmc s={slide} />;
    case "howto":
      return <HowTo />;
    case "faq":
      return <Faq />;
    case "numbers":
      return <Numbers />;
    case "close":
      return <Close />;
    default:
      return null;
  }
}
