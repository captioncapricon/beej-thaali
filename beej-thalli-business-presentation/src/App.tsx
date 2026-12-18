import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { slides } from "./content";
import SlideView, { SeedMark } from "./components/Slides";
import texture from "./assets/pulp-texture.jpg";

const N = slides.length;

function navLabel(k: number) {
  const s = slides[k];
  switch (s.kind) {
    case "cover":
      return { hi: "Cover", e: "Beej Thalli" };
    case "problem":
      return { hi: "The problem", e: "Straw & plates" };
    case "bmc":
      return { hi: s.label, e: s.labelHi };
    case "howto":
      return { hi: "How it works", e: "Practically" };
    case "faq":
      return { hi: "The rebuttal", e: "Hot food vs seed" };
    case "numbers":
      return { hi: "Economics & the ask", e: "₹18.5 lakh" };
    case "close":
      return { hi: "The outcome", e: "One wedding, one tree" };
    default:
      return { hi: "", e: "" };
  }
}

const variants = {
  enter: (d: number) => ({ opacity: 0, y: 26, x: d > 0 ? 22 : -22 }),
  center: { opacity: 1, y: 0, x: 0 },
  exit: (d: number) => ({ opacity: 0, y: -16, x: d > 0 ? -16 : 16 }),
};

export default function App() {
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [auto, setAuto] = useState(false);
  const [help, setHelp] = useState(false);
  const idxRef = useRef(0);
  const touchX = useRef<number | null>(null);

  const nav = useMemo(() => slides.map((_, k) => navLabel(k)), []);

  const jump = useCallback((k: number) => {
    const next = Math.max(0, Math.min(N - 1, k));
    setDir(next >= idxRef.current ? 1 : -1);
    idxRef.current = next;
    setI(next);
  }, []);

  const step = useCallback(
    (d: number) => {
      const next = Math.max(0, Math.min(N - 1, idxRef.current + d));
      if (next === idxRef.current) {
        if (d > 0) setAuto(false);
        return;
      }
      setDir(d);
      idxRef.current = next;
      setI(next);
    },
    []
  );

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const k = e.key;
      if (["ArrowRight", "ArrowDown", "PageDown", " ", "Spacebar"].includes(k)) {
        e.preventDefault();
        step(1);
      } else if (["ArrowLeft", "ArrowUp", "PageUp"].includes(k)) {
        e.preventDefault();
        step(-1);
      } else if (k === "Home") jump(0);
      else if (k === "End") jump(N - 1);
      else if (k === "f" || k === "F") {
        if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
        else document.exitFullscreen?.();
      } else if (k === "p" || k === "P") setAuto((a) => !a);
      else if (k === "?" || k === "h" || k === "H") setHelp((h) => !h);
      else if (k === "Escape") setHelp(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, jump]);

  useEffect(() => {
    if (!auto) return;
    const id = window.setInterval(() => {
      if (idxRef.current >= N - 1) setAuto(false);
      else step(1);
    }, 9000);
    return () => window.clearInterval(id);
  }, [auto, step]);

  const pct = ((i + 1) / N) * 100;

  return (
    <div
      className="deck-anim relative h-[100dvh] w-full overflow-hidden bg-pulp text-ink"
      onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        if (Math.abs(dx) > 60) step(dx < 0 ? 1 : -1);
        touchX.current = null;
      }}
    >
      {/* ---------------- left seed rail ---------------- */}
      <nav className="fixed left-0 top-0 z-30 hidden h-full w-[236px] flex-col border-r border-ink/15 bg-pulp-2/75 lg:flex">
        <div className="border-b border-ink/15 px-5 py-4">
          <div className="flex items-center gap-2.5">
            <SeedMark className="h-7 w-7 text-leaf" />
            <div className="min-w-0">
              <div className="deva text-[17px] leading-none text-ink">बीज थाली</div>
              <div className="mt-1 text-[9px] uppercase tracking-[0.2em] text-clay">
                Beej Thalli · BMC
              </div>
            </div>
          </div>
        </div>

        <ol className="slide-scroll flex-1 overflow-y-auto px-3 py-3">
          {nav.map((it, k) => {
            const active = k === i;
            return (
              <li key={k}>
                <button
                  onClick={() => jump(k)}
                  aria-current={active ? "step" : undefined}
                  className={`group flex w-full items-start gap-2.5 rounded-[3px] px-2 py-[5px] text-left transition-colors ${
                    active ? "bg-ink/[0.07]" : "hover:bg-ink/[0.045]"
                  }`}
                >
                  <span
                    className={`mt-[7px] h-[7px] w-[7px] shrink-0 rounded-full transition-all ${
                      active ? "scale-110 bg-haldi" : "bg-clay/35 group-hover:bg-clay/60"
                    }`}
                  />
                  <span
                    className={`tnum mt-[3px] w-[14px] shrink-0 text-[9px] tracking-wider ${
                      active ? "text-ink" : "text-clay/70"
                    }`}
                  >
                    {String(k + 1).padStart(2, "0")}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span
                      className={`block truncate text-[12px] font-semibold leading-[1.3] ${
                        active ? "text-ink" : "text-clay"
                      }`}
                    >
                      {it.hi}
                    </span>
                    <span
                      className={`block truncate text-[8.5px] uppercase tracking-[0.13em] ${
                        active ? "text-leaf" : "text-clay/75"
                      }`}
                    >
                      {it.e}
                    </span>
                  </span>
                </button>
              </li>
            );
          })}
        </ol>

        <div className="border-t border-ink/15 px-5 py-3.5">
          <div className="flex items-baseline justify-between">
            <span className="display tnum text-[15px] font-black text-ink">
              {String(i + 1).padStart(2, "0")}
              <span className="text-clay/70"> / {N}</span>
            </span>
            <button
              onClick={() => setAuto((a) => !a)}
              className={`kicker rounded-full px-2.5 py-1 transition-colors ${
                auto ? "bg-haldi text-ink" : "text-clay hover:bg-ink/[0.06]"
              }`}
            >
              {auto ? "ON" : "AUTO"}
            </button>
          </div>
          <div className="mt-2 h-[3px] w-full bg-ink/12">
            <motion.div
              className="h-full bg-haldi"
              animate={{ width: `${pct}%` }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            />
          </div>
          <div className="mt-2 text-[8.5px] uppercase tracking-[0.16em] text-clay/80">
            ← → to move · H for help
          </div>
        </div>
      </nav>

      {/* ---------------- stage ---------------- */}
      <main className="relative h-full lg:pl-[236px]">
        <div className="h-full pb-14 lg:pb-0">
          <AnimatePresence mode="wait" custom={dir} initial={false}>
            <motion.div
              key={i}
              custom={dir}
              variants={variants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.44, ease: [0.16, 1, 0.3, 1] }}
              className="slide-stage h-full w-full"
            >
              <SlideView slide={slides[i]} />
            </motion.div>
          </AnimatePresence>
        </div>

        {/* top hairline */}
        <div className="pointer-events-none absolute inset-x-0 top-0 z-20 h-[3px] bg-ink/10">
          <motion.div
            className="h-full bg-haldi"
            animate={{ width: `${pct}%` }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          />
        </div>

        {/* crop marks */}
        <div className="pointer-events-none absolute inset-0 z-20 hidden lg:block">
          {[
            "left-3 top-4",
            "right-3 top-4",
            "left-3 bottom-4",
            "right-3 bottom-4",
          ].map((pos) => (
            <svg
              key={pos}
              className={`absolute ${pos} h-3.5 w-3.5 text-ink/30`}
              viewBox="0 0 14 14"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
            >
              <path d="M7 0v14M0 7h14" />
            </svg>
          ))}
        </div>

        {/* desktop controls */}
        <div className="absolute bottom-4 right-4 z-30 hidden items-center gap-2 lg:flex">
          <button
            onClick={() => step(-1)}
            disabled={i === 0}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 bg-pulp/80 text-ink transition-colors hover:bg-ink hover:text-pulp disabled:opacity-30 disabled:hover:bg-pulp/80 disabled:hover:text-ink"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => step(1)}
            disabled={i === N - 1}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 bg-pulp/80 text-ink transition-colors hover:bg-ink hover:text-pulp disabled:opacity-30 disabled:hover:bg-pulp/80 disabled:hover:text-ink"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
        </div>

        {/* mobile bar */}
        <div className="fixed inset-x-0 bottom-0 z-30 flex h-14 items-center gap-3 border-t border-ink/15 bg-pulp/95 px-4 backdrop-blur lg:hidden">
          <button
            onClick={() => step(-1)}
            disabled={i === 0}
            aria-label="Previous slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 disabled:opacity-30"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M15 18l-6-6 6-6" />
            </svg>
          </button>
          <button
            onClick={() => step(1)}
            disabled={i === N - 1}
            aria-label="Next slide"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-ink/25 disabled:opacity-30"
          >
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M9 18l6-6-6-6" />
            </svg>
          </button>
          <div className="min-w-0 flex-1">
            <div className="truncate text-[11px] font-semibold uppercase tracking-[0.16em] text-clay">
              {nav[i].hi}
            </div>
            <div className="mt-1 h-[3px] w-full bg-ink/12">
              <motion.div
                className="h-full bg-haldi"
                animate={{ width: `${pct}%` }}
                transition={{ duration: 0.45 }}
              />
            </div>
          </div>
          <span className="display tnum text-[13px] font-black">
            {String(i + 1).padStart(2, "0")}/{N}
          </span>
        </div>
      </main>

      {/* ---------------- paper grain ---------------- */}
      <div
        className="pointer-events-none fixed inset-0 z-40 opacity-[0.30] mix-blend-multiply"
        style={{ backgroundImage: `url(${texture})`, backgroundSize: "560px" }}
        aria-hidden="true"
      />

      {/* ---------------- help ---------------- */}
      <AnimatePresence>
        {help && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/60 p-6"
            onClick={() => setHelp(false)}
          >
            <motion.div
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: 10, opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-md border border-ink/25 bg-pulp p-6 shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="kicker text-clay">Keyboard shortcuts</div>
              <h3 className="display mt-2 text-2xl font-black">How to run the slides</h3>
              <ul className="mt-4 divide-y divide-ink/12 text-[0.87rem]">
                {[
                  ["→ / Space / PageDown", "Next slide"],
                  ["← / PageUp", "Previous slide"],
                  ["Home / End", "First / last"],
                  ["P", "Autoplay (9 seconds)"],
                  ["F", "Fullscreen"],
                  ["H or ?", "This help"],
                ].map(([k, v]) => (
                  <li key={k} className="flex items-baseline justify-between gap-4 py-2">
                    <span className="tnum font-semibold text-leaf">{k}</span>
                    <span className="text-clay">{v}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-[0.8rem] text-clay">
                On mobile, swipe left or right — or use the buttons at the bottom.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
