import { useState } from "react";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";

/* ---------------------------------------------------------------
   Beej Thalli — catalogue-style technical plate.
   Fig. 1  cut-through: where the heat goes, where the seeds sit.
   Fig. 2  after the meal: rain → compost → sprout.
   viewBox 760 x 480 for both scenes.
----------------------------------------------------------------*/

const INK = "#14261A";
const LEAF = "#24513A";
const TERRA = "#b5461f";
const PULP = "#f1e7d4";
const CLAY = "#6b5c46";

/* ---------- shared: numbered annotation with dotted leader ---------- */
function Note({
  x,
  y,
  anchor = "start",
  n,
  tag,
  sub,
  color,
  to,
  delay = 0.4,
}: {
  x: number;
  y: number;
  anchor?: "start" | "end";
  n: string;
  tag: string;
  sub: string;
  color: string;
  to: [number, number];
  delay?: number;
}) {
  const start = anchor === "start";
  const badgeX = start ? x + 10 : x - 10;
  const textX = start ? x + 27 : x - 27;
  const lineStart = start ? x + 23 : x - 23;
  const lineY = y + 24;

  return (
    <g>
      <motion.polyline
        className="leader"
        points={`${lineStart},${lineY} ${to[0]},${lineY} ${to[0]},${to[1]}`}
        fill="none"
        stroke={color}
        strokeWidth={1.2}
        initial={{ opacity: 0 }}
        animate={{ opacity: 0.85 }}
        transition={{ delay: delay + 0.25, duration: 0.5 }}
      />
      <motion.circle
        cx={to[0]}
        cy={to[1]}
        r={3.4}
        fill={color}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 0.5, type: "spring", stiffness: 300, damping: 18 }}
      />
      <motion.g
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
      >
        <circle cx={badgeX} cy={y} r={10.5} fill={color} />
        <text
          x={badgeX}
          y={y + 4}
          textAnchor="middle"
          fill={PULP}
          style={{ fontSize: 12, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}
        >
          {n}
        </text>
        <text
          x={textX}
          y={y - 1}
          textAnchor={anchor}
          fill={color}
          style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "Archivo, sans-serif" }}
        >
          {tag}
        </text>
        <text
          x={textX}
          y={y + 16}
          textAnchor={anchor}
          fill={color}
          opacity={0.75}
          style={{ fontSize: 11.5, letterSpacing: "0.13em", fontFamily: "Archivo, sans-serif" }}
        >
          {sub}
        </text>
      </motion.g>
    </g>
  );
}

function Seed({ x, y, r, fill = "#4a3520" }: { x: number; y: number; r: number; fill?: string }) {
  return (
    <g transform={`rotate(${r} ${x} ${y})`}>
      <ellipse cx={x} cy={y} rx={7.5} ry={5} fill={fill} />
      <ellipse cx={x - 2} cy={y - 1.6} rx={2.6} ry={1.6} fill="#8b7049" opacity={0.8} />
    </g>
  );
}

/* soil surface, shared by both figures */
const SOIL_D =
  "M0,302 C90,296 150,309 250,303 C350,297 430,311 530,304 C620,298 690,307 760,302 L760,480 L0,480 Z";

function Soil() {
  return (
    <g>
      <motion.path
        d={SOIL_D}
        fill="#4a3826"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      />
      <path d="M0,362 C120,356 240,368 380,361 C520,354 640,366 760,360 L760,480 L0,480 Z" fill="#3a2b1c" />
      <g opacity={0.55}>
        {Array.from({ length: 54 }).map((_, i) => {
          const cx = (i * 53) % 744 + 8;
          const cy = 312 + ((i * 41) % 156);
          return <circle key={i} cx={cx} cy={cy} r={(i % 3) + 1.4} fill={i % 2 ? "#6b5238" : "#2b2015"} />;
        })}
      </g>
    </g>
  );
}

/* ================= FIG 1 — cut through the plate ================= */
function SectionScene() {
  const seedsL = [163, 184, 205, 224];
  const seedsR = [536, 556, 577, 597];

  return (
    <g>
      {/* ---- temperature ribbon across the plate ---- */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
        <text
          x={150}
          y={26}
          fill={CLAY}
          style={{ fontSize: 10.5, letterSpacing: "0.24em", fontFamily: "Archivo, sans-serif" }}
        >
          TEMPERATURE ACROSS THE PLATE
        </text>
        <rect x={150} y={40} width={460} height={26} rx={13} fill="url(#tempGrad)" />
        {[190, 380, 570].map((tx) => (
          <line key={tx} x1={tx} y1={40} x2={tx} y2={66} stroke={PULP} strokeWidth={2} opacity={0.9} />
        ))}
        <text x={190} y={84} textAnchor="middle" fill={LEAF} style={{ fontSize: 13, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}>
          40°C
        </text>
        <text x={380} y={84} textAnchor="middle" fill={TERRA} style={{ fontSize: 13, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}>
          80°C
        </text>
        <text x={570} y={84} textAnchor="middle" fill={LEAF} style={{ fontSize: 13, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}>
          40°C
        </text>
      </motion.g>

      <Soil />

      {/* ---- hot food ---- */}
      <motion.path
        d="M240,266 C262,220 316,202 380,202 C444,202 498,220 520,266 Z"
        fill="url(#foodGrad)"
        initial={{ scaleY: 0.15, opacity: 0 }}
        animate={{ scaleY: 1, opacity: 1 }}
        style={{ transformOrigin: "380px 266px" }}
        transition={{ duration: 0.6, delay: 0.4, ease: "easeOut" }}
      />
      {/* rice texture on the food */}
      <g stroke="#f6d9a8" strokeWidth={1.6} opacity={0.55} strokeLinecap="round">
        {[
          [318, 234],
          [352, 220],
          [396, 224],
          [432, 236],
          [340, 244],
          [414, 246],
          [376, 238],
        ].map(([fx, fy], i) => (
          <line key={i} x1={fx} y1={fy} x2={fx + 9} y2={fy - 4} />
        ))}
      </g>

      {/* steam */}
      {[300, 460].map((sx, i) => (
        <motion.path
          key={sx}
          d={`M${sx},214 C${sx - 13},194 ${sx + 13},182 ${sx},162`}
          fill="none"
          stroke={TERRA}
          strokeWidth={2.6}
          strokeLinecap="round"
          initial={{ opacity: 0 }}
          animate={{ opacity: [0, 0.7, 0] }}
          transition={{ duration: 2.8, delay: 1 + i * 0.5, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
      {/* heat arrows — they never leave the centre */}
      {[345, 380, 415].map((hx, i) => (
        <motion.g
          key={hx}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: [0.3, 1, 0.3], y: [6, -4, 6] }}
          transition={{ duration: 2.4, delay: 0.9 + i * 0.25, repeat: Infinity, ease: "easeInOut" }}
        >
          <path
            d={`M${hx},204 c-9,-11 9,-19 0,-30`}
            fill="none"
            stroke={TERRA}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <path d={`M${hx - 4.5},178 L${hx + 4.5},178 L${hx},168 Z`} fill={TERRA} />
        </motion.g>
      ))}

      {/* ---- the plate, cut through ---- */}
      <motion.path
        d="M150,244 L232,244 L236,257 Q380,279 524,257 L528,244 L610,244 L614,270 L530,277 Q380,299 230,277 L146,270 Z"
        fill="url(#pulpGrad)"
        stroke="#8a7654"
        strokeWidth={1.6}
        strokeLinejoin="round"
        initial={{ opacity: 0, y: -16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.15, ease: "easeOut" }}
      />
      {/* straw fibres inside the pulp */}
      <g stroke="#a8916a" strokeWidth={1} opacity={0.75} strokeLinecap="round">
        {Array.from({ length: 26 }).map((_, i) => {
          const fx = 156 + i * 18;
          const fy = 262 + ((i * 7) % 14);
          return <line key={i} x1={fx} y1={fy} x2={fx + 10} y2={fy - 3} />;
        })}
      </g>

      {/* ---- heat glow, confined to the centre of the plate ---- */}
      <motion.ellipse
        cx={380}
        cy={265}
        rx={150}
        ry={34}
        fill="url(#heatGrad)"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.45 }}
      />
      {/* cool glow at both rims */}
      {[195, 565].map((cx) => (
        <motion.ellipse
          key={cx}
          cx={cx}
          cy={258}
          rx={48}
          ry={22}
          fill="#4E8A5E"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 0.7, delay: 0.6 }}
        />
      ))}

      {/* cold zone: dashed outline of both rims */}
      {[
        [150, 238, 86],
        [524, 238, 90],
      ].map(([rx, ry, rw]) => (
        <motion.rect
          key={rx}
          x={rx}
          y={ry}
          width={rw}
          height={26}
          rx={5}
          fill="none"
          stroke={LEAF}
          strokeWidth={1.2}
          strokeDasharray="5 4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.75 }}
        />
      ))}

      {/* seeds, cold-pressed into the rim AFTER the heat */}
      {[...seedsL, ...seedsR].map((sx, i) => (
        <motion.g
          key={sx}
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.9 + i * 0.06, type: "spring", stiffness: 260, damping: 15 }}
          style={{ transformOrigin: `${sx}px 253px` }}
        >
          <Seed x={sx} y={253} r={(i % 2 ? 1 : -1) * (10 + (i % 4) * 7)} />
        </motion.g>
      ))}

      {/* ---- temperature gauge, right edge ---- */}
      <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.1 }}>
        <rect x={704} y={168} width={13} height={120} rx={6.5} fill="#e6d8be" stroke="#c9b795" />
        <rect x={704} y={168} width={13} height={120} rx={6.5} fill="url(#gaugeGrad)" />
        <line x1={698} y1={204} x2={723} y2={204} stroke={INK} strokeWidth={1.4} />
        <line x1={698} y1={252} x2={723} y2={252} stroke={INK} strokeWidth={1.4} />
        <text x={696} y={197} textAnchor="end" fill={TERRA} style={{ fontSize: 12, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}>
          80°
        </text>
        <text x={696} y={268} textAnchor="end" fill={LEAF} style={{ fontSize: 12, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}>
          40°
        </text>
      </motion.g>

      {/* ---- annotations ---- */}
      <Note x={16} y={140} n="1" tag="HOT FOOD" sub="CENTRE ONLY · 80°C" color={INK} to={[272, 240]} />
      <Note x={744} y={140} anchor="end" n="2" tag="SEED RIM" sub="COLD-PRESSED · 40°C" color={LEAF} to={[560, 250]} />
      <Note x={16} y={372} n="3" tag="PULP BODY" sub="120 g STRAW" color={PULP} to={[255, 268]} delay={0.6} />

      {/* ---- magnified callout: seed + starch binder ---- */}
      <motion.g
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        style={{ transformOrigin: "655px 378px" }}
      >
        <line className="leader" x1={572} y1={250} x2={614} y2={334} stroke={PULP} strokeWidth={1.2} opacity={0.8} />
        <line className="leader" x1={604} y1={256} x2={654} y2={334} stroke={PULP} strokeWidth={1.2} opacity={0.8} />
        <circle cx={655} cy={378} r={52} fill={PULP} stroke={INK} strokeWidth={1.6} />
        <ellipse cx={655} cy={378} rx={40} ry={27} fill="none" stroke={LEAF} strokeWidth={1.4} strokeDasharray="5 4" />
        <ellipse cx={655} cy={378} rx={29} ry={18} fill="#4a3520" />
        <ellipse cx={649} cy={373} rx={9} ry={5} fill="#8b7049" opacity={0.85} />
        <text
          x={655}
          y={344}
          textAnchor="middle"
          fill={LEAF}
          style={{ fontSize: 9.5, letterSpacing: "0.16em", fontFamily: "Archivo, sans-serif" }}
        >
          STARCH LAYER
        </text>
        <text
          x={655}
          y={450}
          textAnchor="middle"
          fill={PULP}
          style={{ fontSize: 14.5, fontWeight: 700, letterSpacing: "0.1em", fontFamily: "Archivo, sans-serif" }}
        >
          SEED + BINDER
        </text>
        <text
          x={655}
          y={466}
          textAnchor="middle"
          fill={PULP}
          opacity={0.75}
          style={{ fontSize: 11.5, letterSpacing: "0.13em", fontFamily: "Archivo, sans-serif" }}
        >
          ADDED AFTER THE HEAT
        </text>
        <circle cx={604} cy={340} r={10.5} fill={PULP} />
        <text
          x={604}
          y={344}
          textAnchor="middle"
          fill={INK}
          style={{ fontSize: 12, fontWeight: 700, fontFamily: "Archivo, sans-serif" }}
        >
          4
        </text>
      </motion.g>
    </g>
  );
}

/* ================= FIG 2 — after the meal ================= */
function Seedling({ x, soil, h, delay }: { x: number; soil: number; h: number; delay: number }) {
  return (
    <g transform={`translate(${x} ${soil})`}>
      <motion.path
        d={`M0,0 C-6,${-h * 0.35} 6,${-h * 0.62} 0,${-h}`}
        fill="none"
        stroke="#3f7a4a"
        strokeWidth={4}
        strokeLinecap="round"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={{ duration: 1, delay, ease: "easeOut" }}
      />
      <motion.ellipse
        cx={-17}
        cy={-h * 0.7}
        rx={17}
        ry={9}
        fill="#4E8A5E"
        transform={`rotate(-34 -17 ${-h * 0.7})`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.75, type: "spring", stiffness: 220, damping: 15 }}
        style={{ transformOrigin: `${-17}px ${-h * 0.7}px` }}
      />
      <motion.ellipse
        cx={17}
        cy={-h * 0.86}
        rx={16}
        ry={8.5}
        fill="#5fa06c"
        transform={`rotate(30 17 ${-h * 0.86})`}
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: delay + 0.95, type: "spring", stiffness: 220, damping: 15 }}
        style={{ transformOrigin: `${17}px ${-h * 0.86}px` }}
      />
      <motion.circle
        cx={0}
        cy={-h}
        r={4}
        fill="#7cb489"
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ delay: delay + 1.1, type: "spring", stiffness: 260, damping: 14 }}
      />
    </g>
  );
}

function BuriedScene({ rain, grown }: { rain: boolean; grown: boolean }) {
  const drops = Array.from({ length: 46 });
  const splashes = Array.from({ length: 12 });

  return (
    <g>
      {/* the plate, half buried */}
      <motion.ellipse
        cx={380}
        cy={318}
        rx={214}
        ry={46}
        stroke="#8a7654"
        strokeWidth={1.6}
        initial={{ opacity: 0, y: -24 }}
        animate={{ fill: grown ? "#6b5638" : "#E6D8BE", opacity: 1, y: 0 }}
        transition={{ duration: 0.55 }}
      />
      <ellipse cx={380} cy={314} rx={188} ry={37} fill="none" stroke="#b5a077" strokeWidth={1} strokeDasharray="5 5" />
      {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
        const a = (i / 8) * Math.PI * 2;
        return <Seed key={i} x={380 + Math.cos(a) * 176} y={314 + Math.sin(a) * 34} r={i * 27} />;
      })}

      {/* soil covers the lower half */}
      <motion.path
        d={SOIL_D}
        animate={{ fill: grown ? "#33261a" : "#4a3826" }}
        initial={{ fill: "#4a3826" }}
        transition={{ duration: 1 }}
      />
      <path d="M0,362 C120,356 240,368 380,361 C520,354 640,366 760,360 L760,480 L0,480 Z" fill="#3a2b1c" />
      <g opacity={0.55}>
        {Array.from({ length: 54 }).map((_, i) => {
          const cx = (i * 53) % 744 + 8;
          const cy = 312 + ((i * 41) % 156);
          return <circle key={i} cx={cx} cy={cy} r={(i % 3) + 1.4} fill={i % 2 ? "#6b5238" : "#2b2015"} />;
        })}
      </g>

      {/* compost crumbs once the pulp breaks down */}
      <AnimatePresence>
        {grown && (
          <g>
            {Array.from({ length: 30 }).map((_, i) => (
              <motion.circle
                key={i}
                cx={170 + ((i * 71) % 430)}
                cy={306 + ((i * 29) % 34)}
                r={2 + (i % 3)}
                fill="#5a4530"
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.02 }}
              />
            ))}
          </g>
        )}
      </AnimatePresence>

      {/* rain */}
      <AnimatePresence>
        {rain && (
          <g>
            {drops.map((_, i) => {
              const dx = 20 + ((i * 67) % 720);
              const d = (i % 7) * 0.08;
              return (
                <motion.line
                  key={i}
                  x1={dx}
                  y1={-34}
                  x2={dx - 5}
                  y2={-10}
                  stroke="#8fb6d6"
                  strokeWidth={2}
                  strokeLinecap="round"
                  initial={{ y: 0, opacity: 0 }}
                  animate={{ y: [0, 340], opacity: [0, 0.95, 0.95, 0] }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.05, delay: d, ease: "easeIn" }}
                />
              );
            })}
            {splashes.map((_, i) => {
              const sx = 40 + ((i * 131) % 690);
              const d = 0.55 + (i % 5) * 0.09;
              return (
                <motion.ellipse
                  key={`s${i}`}
                  cx={sx}
                  cy={305}
                  rx={11}
                  ry={4}
                  fill="none"
                  stroke="#8fb6d6"
                  strokeWidth={1.6}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: [0, 1.5], opacity: [0.95, 0] }}
                  transition={{ duration: 0.7, delay: d, repeat: 1 }}
                  style={{ transformOrigin: `${sx}px 305px` }}
                />
              );
            })}
          </g>
        )}
      </AnimatePresence>

      {/* seedlings — only after the rain */}
      {grown && (
        <g>
          <Seedling x={85} soil={314} h={95} delay={0.1} />
          <Seedling x={205} soil={292} h={150} delay={0.35} />
          <Seedling x={545} soil={292} h={165} delay={0.55} />
          <Seedling x={690} soil={317} h={105} delay={0.8} />
        </g>
      )}

      <Note x={16} y={76} n="1" tag="RAIN" sub="MOISTURE BREAKS THE PULP" color={INK} to={[255, 302]} delay={0.3} />
      <AnimatePresence>
        {grown && (
          <motion.g initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ delay: 1.5 }}>
            <Note
              x={744}
              y={76}
              anchor="end"
              n="2"
              tag="SPROUT"
              sub="45–60 DAYS LATER"
              color={LEAF}
              to={[545, 130]}
              delay={1.5}
            />
          </motion.g>
        )}
      </AnimatePresence>
    </g>
  );
}

/* ================= control + legend ================= */
export default function PlateDiagram() {
  const [mode, setMode] = useState<"section" | "buried">("section");
  const [rain, setRain] = useState(false);
  const [grown, setGrown] = useState(false);
  const reduced = useReducedMotion();

  const doRain = () => {
    if (rain) return;
    setGrown(false);
    setRain(true);
    window.setTimeout(
      () => {
        setRain(false);
        setGrown(true);
      },
      reduced ? 200 : 1600
    );
  };

  const switchMode = (m: "section" | "buried") => {
    setMode(m);
    if (m === "buried") setGrown(false);
  };

  const legend = [
    ["1", "Hot food — centre only, 80°C"],
    ["2", "Seed rim — cold-pressed, 40°C"],
    ["3", "Pulp body — 120 g straw"],
    ["4", "Seed + starch binder — added after the heat"],
  ];

  return (
    <div className="w-full">
      <div className="relative w-full overflow-hidden rounded-[3px] border border-ink/20 bg-pulp-2/60">
        <svg
          viewBox="0 0 760 480"
          className="block w-full"
          role="img"
          aria-label="Beej Thalli plate cutaway: hot food in the centre, seeds cold-pressed into the outer rim"
        >
          <defs>
            <radialGradient id="heatGrad" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#B5461F" stopOpacity="0.5" />
              <stop offset="60%" stopColor="#E39A0C" stopOpacity="0.2" />
              <stop offset="100%" stopColor="#E39A0C" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="foodGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#E8A93A" />
              <stop offset="100%" stopColor="#B5461F" />
            </linearGradient>
            <linearGradient id="pulpGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#F0E1C6" />
              <stop offset="100%" stopColor="#D5C29F" />
            </linearGradient>
            <linearGradient id="gaugeGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#B5461F" />
              <stop offset="45%" stopColor="#E39A0C" />
              <stop offset="100%" stopColor="#24513A" />
            </linearGradient>
            <linearGradient id="tempGrad" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#24513A" />
              <stop offset="10%" stopColor="#4E8A5E" />
              <stop offset="26%" stopColor="#E39A0C" />
              <stop offset="48%" stopColor="#B5461F" />
              <stop offset="70%" stopColor="#E39A0C" />
              <stop offset="88%" stopColor="#4E8A5E" />
              <stop offset="100%" stopColor="#24513A" />
            </linearGradient>
          </defs>

          <AnimatePresence mode="wait">
            {mode === "section" ? (
              <motion.g
                key="section"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <SectionScene />
              </motion.g>
            ) : (
              <motion.g
                key="buried"
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -14 }}
                transition={{ duration: 0.35 }}
              >
                <BuriedScene rain={rain} grown={grown} />
              </motion.g>
            )}
          </AnimatePresence>
        </svg>
      </div>

      {/* controls */}
      <div className="mt-3 flex flex-wrap items-center gap-2">
        <div className="flex overflow-hidden rounded-full border border-ink/25">
          {(
            [
              ["section", "Cut through the plate"],
              ["buried", "Bury it in the soil"],
            ] as const
          ).map(([k, l]) => (
            <button
              key={k}
              onClick={() => switchMode(k)}
              className={`px-4 py-2 text-[12px] font-semibold tracking-[0.08em] transition-colors ${
                mode === k ? "bg-ink text-pulp" : "bg-transparent text-clay hover:bg-ink/10"
              }`}
            >
              {l}
            </button>
          ))}
        </div>

        {mode === "buried" && (
          <button
            onClick={doRain}
            disabled={rain}
            className="flex items-center gap-2 rounded-full bg-haldi px-4 py-2 text-[12px] font-semibold tracking-[0.08em] text-ink transition-transform hover:-translate-y-0.5 disabled:opacity-60"
          >
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
              <path d="M6 15a4.5 4.5 0 0 1 .6-8.96A6 6 0 0 1 18 7.5a3.8 3.8 0 0 1 .5 7.5H6z" />
              <path d="M8 19l-1 2M13 19l-1 2M18 19l-1 2" />
            </svg>
            {rain ? "Raining…" : grown ? "Make it rain again" : "Make it rain"}
          </button>
        )}

        <span className="ml-auto text-[10.5px] uppercase tracking-[0.18em] text-clay">
          {mode === "section" ? "Fig. 1 — where the heat goes" : "Fig. 2 — after the meal"}
        </span>
      </div>

      {/* legend */}
      <ol className="mt-3 grid gap-x-5 gap-y-1.5 border-t border-ink/15 pt-3 sm:grid-cols-2">
        {legend.map(([n, t]) => (
          <li key={n} className="flex items-baseline gap-2 text-[0.78rem] leading-snug text-clay">
            <span className="flex h-[17px] w-[17px] shrink-0 items-center justify-center rounded-full bg-ink text-[10px] font-bold text-pulp tnum">
              {n}
            </span>
            <span>{t}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
