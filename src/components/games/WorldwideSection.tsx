import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useAnimationFrame, useInView, useReducedMotion } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import { countryInterestUrl } from './links';
import { FLAGS } from './flag-data';
import LAND from '../../data/land-dots.json';

/* ArenaX's plan to go worldwide: a globe drawn from real land (Natural Earth, as dots; see scripts/build-land-dots.py).
   A line leaves Pakistan, flies to a country where Free Fire is big, and plants that country's flag.
   The globe turns to follow each flight, one country at a time. */

const R = 160;
const C = 200;
const TILT = -0.38; // radians, tips the north pole toward the viewer
const PK = { lat: 30.4, lon: 69.3 };

/* Big Free Fire countries, in flight order. Positions are each country's rough centre. */
const TARGETS = [
  { code: 'BD', lat: 23.7, lon: 90.4 },
  { code: 'AE', lat: 24.4, lon: 54.4 },
  { code: 'TR', lat: 39.0, lon: 35.2 },
  { code: 'TH', lat: 15.8, lon: 101.0 },
  { code: 'VN', lat: 16.0, lon: 107.8 },
  { code: 'ID', lat: -2.5, lon: 117.5 },
  { code: 'PH', lat: 12.9, lon: 121.8 },
  { code: 'BR', lat: -10.8, lon: -52.9 },
  { code: 'CO', lat: 4.6, lon: -74.1 },
  { code: 'PE', lat: -9.2, lon: -75.0 },
  { code: 'CL', lat: -33.4, lon: -70.6 },
] as const;

const rad = (d: number) => (d * Math.PI) / 180;
type V = [number, number, number];

const toV = (lat: number, lon: number): V => [Math.cos(rad(lat)) * Math.sin(rad(lon)), Math.sin(rad(lat)), Math.cos(rad(lat)) * Math.cos(rad(lon))];
const lonOf = (v: V) => (Math.atan2(v[0], v[2]) * 180) / Math.PI;
const PK_V = toV(PK.lat, PK.lon);

/** Point on the great circle from a to b, t in 0..1. */
function slerp(a: V, b: V, t: number): V {
  const dot = Math.min(1, Math.max(-1, a[0] * b[0] + a[1] * b[1] + a[2] * b[2]));
  const om = Math.acos(dot);
  if (om < 1e-4) return a;
  const s = Math.sin(om);
  const ka = Math.sin((1 - t) * om) / s;
  const kb = Math.sin(t * om) / s;
  return [a[0] * ka + b[0] * kb, a[1] * ka + b[1] * kb, a[2] * ka + b[2] * kb];
}

/** Orthographic projection for a globe turned by `rot` degrees; `lift` raises the point off the surface. z > 0 is the front. */
function projectV(v: V, rot: number, lift = 1) {
  const r = rad(rot);
  const x = (v[0] * Math.cos(r) + v[2] * Math.sin(r)) * lift;
  const z = (v[2] * Math.cos(r) - v[0] * Math.sin(r)) * lift;
  const y = -v[1] * lift;
  const y2 = y * Math.cos(TILT) - z * Math.sin(TILT);
  const z2 = y * Math.sin(TILT) + z * Math.cos(TILT);
  return { x: C + x * R, y: C + y2 * R, z: z2 };
}
const project = (lat: number, lon: number, rot: number) => projectV(toV(lat, lon), rot);

/* Land as points on the sphere; Pakistan's points are drawn in green. */
const LAND_V: V[] = LAND.dots.map(([lat, lon]) => toV(lat, lon));
const PK_DOTS = new Set(LAND.pk);

/** The sphere and its land dots, on a canvas: far lighter than thousands of SVG nodes redrawn every frame. */
function LandCanvas({ rot }: { rot: number }) {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const cv = ref.current;
    const ctx = cv?.getContext('2d');
    if (!cv || !ctx) return;
    const px = cv.clientWidth * Math.min(2, window.devicePixelRatio || 1);
    if (cv.width !== Math.round(px)) { cv.width = Math.round(px); cv.height = Math.round(px); }
    const k = cv.width / 400; // viewBox units to canvas pixels
    ctx.setTransform(k, 0, 0, k, 0, 0);
    ctx.clearRect(0, 0, 400, 400);

    // Sphere: dark, lit softly from the top left, with a thin rim
    const shade = ctx.createRadialGradient(C - 60, C - 70, 10, C, C, R);
    shade.addColorStop(0, '#1A1F1D');
    shade.addColorStop(1, '#0B0D0C');
    ctx.fillStyle = shade;
    ctx.beginPath();
    ctx.arc(C, C, R, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,0.08)';
    ctx.lineWidth = 1;
    ctx.stroke();

    for (let i = 0; i < LAND_V.length; i++) {
      const q = projectV(LAND_V[i], rot);
      if (q.z <= 0) continue;
      const pk = PK_DOTS.has(i);
      ctx.fillStyle = pk ? '#3ECF8E' : `rgba(180,186,184,${(0.18 + q.z * 0.5).toFixed(3)})`;
      ctx.beginPath();
      ctx.arc(q.x, q.y, (pk ? 1.7 : 1.25) * (0.55 + 0.45 * q.z), 0, Math.PI * 2);
      ctx.fill();
    }
  }, [rot]);
  return <canvas ref={ref} className="absolute inset-0 h-full w-full" aria-hidden="true" />;
}

const LIFT = 0.16;
const lifted = (k: number) => 1 + LIFT * Math.sin(Math.PI * k);

/** The flight from Pakistan to `to`, up to t, lifted off the surface; only the front side is drawn. */
function flightPath(to: V, t: number, rot: number) {
  const n = 48;
  let d = '';
  let pen = false;
  for (let i = 0; i <= n; i++) {
    const k = (i / n) * t;
    const q = projectV(slerp(PK_V, to, k), rot, lifted(k));
    if (q.z > 0) {
      d += `${pen ? 'L' : 'M'}${q.x.toFixed(1)},${q.y.toFixed(1)}`;
      pen = true;
    } else pen = false;
  }
  return d;
}

/* Timeline per country: turn back to Pakistan, fly, plant the flag and hold. Then the next one. */
const BACK = 0.5;
const FLY = 1.1;
const HOLD = 0.55;
const STEP = BACK + FLY + HOLD;
const REST = 2.5; // all flags shown, before the loop starts again
const CYCLE = TARGETS.length * STEP + REST;

const smooth = (t: number) => t * t * (3 - 2 * t);
/** Turn from longitude a toward b the short way round, t in 0..1. */
const turn = (a: number, b: number, t: number) => a + (((((b - a) % 360) + 540) % 360) - 180) * t;

function FlagOnGlobe({ code, x, y, w, opacity = 1, label }: { code: string; x: number; y: number; w: number; opacity?: number; label?: boolean }) {
  const f = FLAGS[code];
  if (!f) return null;
  const h = (w * 2) / 3;
  const top = y - h - 5;
  return (
    <g opacity={opacity}>
      <line x1={x} y1={y} x2={x} y2={top} stroke="#E4E4E7" strokeWidth="0.8" opacity="0.8" />
      <svg x={x} y={top} width={w} height={h} viewBox="0 0 30 20" preserveAspectRatio="none">{f.svg}</svg>
      <rect x={x} y={top} width={w} height={h} fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="0.6" />
      <circle cx={x} cy={y} r="1.8" fill="#F4F4F4" />
      {label && <text x={x + w + 4} y={top + h / 2 + 3.5} fill="#F4F4F4" fontSize="10" fontWeight="600">{f.name}</text>}
    </g>
  );
}

function Globe() {
  const reduce = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const inView = useInView(box, { amount: 0.2 });
  const [clock, setClock] = useState(0);
  const last = useRef<number | null>(null);
  useAnimationFrame((t) => {
    if (reduce || !inView) { last.current = null; return; }
    const dt = last.current === null ? 0 : (t - last.current) / 1000;
    last.current = t;
    setClock((c) => (c + Math.min(dt, 0.1)) % CYCLE);
  });

  // Where we are in the timeline. Reduced motion shows the finished picture, facing Pakistan.
  const done = TARGETS.length * STEP;
  const tCycle = reduce ? CYCLE - 0.01 : clock;
  const resting = tCycle >= done;
  const idx = Math.min(TARGETS.length - 1, Math.floor(tCycle / STEP));
  const local = tCycle - idx * STEP;
  const target = TARGETS[idx];
  const tv = toV(target.lat, target.lon);
  const prevLon = idx === 0 ? PK.lon : TARGETS[idx - 1].lon;

  let center: number; // longitude facing the viewer
  let fly = 0; // progress of the current flight, 0..1
  if (reduce) {
    center = PK.lon;
    fly = 1;
  } else if (resting) {
    center = turn(target.lon, PK.lon, smooth(Math.min(1, (tCycle - done) / 2)));
    fly = 1;
  } else if (local < BACK) {
    center = turn(prevLon, PK.lon, smooth(local / BACK));
  } else if (local < BACK + FLY) {
    fly = smooth((local - BACK) / FLY);
    center = lonOf(slerp(PK_V, tv, fly));
  } else {
    fly = 1;
    center = target.lon;
  }
  const rot = -center;

  const planted = resting || reduce ? TARGETS.length : idx + (fly >= 1 ? 1 : 0);
  const pk = project(PK.lat, PK.lon, rot);
  const flying = fly > 0 && fly < 1;
  const head = flying ? projectV(slerp(PK_V, tv, fly), rot, lifted(fly)) : null;

  return (
    <div ref={box} className="relative mx-auto aspect-square w-full max-w-[460px]">
      <LandCanvas rot={rot} />
      <svg viewBox="0 0 400 400" className="relative h-full w-full overflow-visible" role="img" aria-label="Globe: lines go out from Pakistan to Bangladesh, the UAE, Türkiye, Thailand, Vietnam, Indonesia, the Philippines, Brazil, Colombia, Peru and Chile">

        {/* Finished flights stay as faint lines */}
        {TARGETS.slice(0, planted).map((tg) => (
          <path key={`done-${tg.code}`} d={flightPath(toV(tg.lat, tg.lon), 1, rot)} fill="none" stroke="#3ECF8E" strokeOpacity="0.35" strokeWidth="1" strokeDasharray="3 4" />
        ))}

        {/* The flight in progress */}
        {flying && <path d={flightPath(tv, fly, rot)} fill="none" stroke="#3ECF8E" strokeWidth="1.6" strokeDasharray="4 4" />}
        {head && head.z > 0 && <circle cx={head.x} cy={head.y} r="3.2" fill="#C8FFE3" />}

        {/* Pakistan */}
        {pk.z > 0 && (
          <g>
            <circle cx={pk.x} cy={pk.y} r="14" fill="#3ECF8E" opacity="0.18">
              {!reduce && <animate attributeName="r" values="6;20;6" dur="2.4s" repeatCount="indefinite" />}
              {!reduce && <animate attributeName="opacity" values="0.35;0;0.35" dur="2.4s" repeatCount="indefinite" />}
            </circle>
            <circle cx={pk.x} cy={pk.y} r="4" fill="#3ECF8E" />
            <FlagOnGlobe code="PK" x={pk.x} y={pk.y} w={26} />
            <text x={pk.x + 30} y={pk.y - 16} fill="#F4F4F4" fontSize="11" fontWeight="700" letterSpacing="0.08em">PAKISTAN</text>
          </g>
        )}

        {/* Planted flags; the newest one carries its name */}
        {TARGETS.slice(0, planted).map((tg, i) => {
          const q = project(tg.lat, tg.lon, rot);
          if (q.z <= 0.05) return null;
          // The flag that just landed grows in and shows its name until the next flight starts
          const newest = !resting && !reduce && i === idx && fly >= 1;
          const grow = newest ? Math.min(1, Math.max(0, (local - BACK - FLY) / 0.35)) : 1;
          return <FlagOnGlobe key={tg.code} code={tg.code} x={q.x} y={q.y} w={20 * (0.5 + 0.5 * grow)} opacity={Math.min(1, q.z * 3)} label={newest} />;
        })}
      </svg>

      {/* Legend */}
      <div className="absolute bottom-2 left-1/2 flex -translate-x-1/2 items-center gap-4 whitespace-nowrap rounded-full border border-white/10 bg-[#0B0D0C]/85 px-4 py-2 text-xs font-medium backdrop-blur">
        <span className="flex items-center gap-1.5 text-[#F4F4F4]"><span className="h-2 w-2 rounded-full bg-[#3ECF8E]" aria-hidden="true" />Pakistan · live</span>
        <span className="flex items-center gap-1.5 text-[#9A9AA2]"><span className="h-2 w-2 rounded-full bg-[#C4C4C8]/60" aria-hidden="true" />Next countries</span>
      </div>
    </div>
  );
}

const ease = [0.16, 1, 0.3, 1] as const;

const POINTS = [
  { title: 'Play from any country', text: 'Join a Free Fire tournament from wherever your squad lives, in the same app players in Pakistan use today.' },
  { title: 'Host from any country', text: 'Organizers outside Pakistan create matches, run the custom room and take up to 20% of the entry fees, the same deal hosts get now.' },
  { title: 'Pakistan is live today', text: 'Bermuda and Clash Squad tournaments already run in the app, with entries in AX (1 AX = 1 PKR). New countries open from here.' },
];

export default function WorldwideSection() {
  const reduce = useReducedMotion();
  const rise = (i: number) => (reduce ? {} : { initial: { opacity: 0, y: 18 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, amount: 0.5 }, transition: { duration: 0.6, delay: i * 0.08, ease } });

  return (
    <section className="relative isolate overflow-hidden bg-[#0B0D0C] px-5 py-20 text-[#F4F4F4] sm:px-6 md:py-28" aria-labelledby="games-global-title">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(45%_55%_at_75%_45%,rgba(62,207,142,0.12),transparent_70%)]" aria-hidden="true" />

      <div className="mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-[1.05fr_1fr] lg:gap-16">
        <div>
          <motion.h2 {...rise(0)} id="games-global-title" className="text-[2.4rem] font-semibold leading-[1.04] tracking-[-0.04em] sm:text-5xl lg:text-[3.4rem]">
            We are planning to take ArenaX <span className="text-[#3ECF8E]">worldwide</span>
          </motion.h2>
          <motion.p {...rise(1)} className="mt-5 max-w-xl text-base leading-relaxed text-[#C4C4C8] md:text-lg">
            The goal is one app where a squad in any country can join a tournament, and an organizer in any country can host one. It started in Pakistan. Other countries come next.
          </motion.p>

          <dl className="mt-10 grid gap-6">
            {POINTS.map((p, i) => (
              <motion.div key={p.title} {...rise(i + 2)} className="border-l-2 border-[#3ECF8E]/60 pl-5">
                <dt className="text-lg font-semibold tracking-[-0.02em]">{p.title}</dt>
                <dd className="mt-1 text-[15px] leading-relaxed text-[#9A9AA2]">{p.text}</dd>
              </motion.div>
            ))}
          </dl>

          <motion.div {...rise(5)} className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a className="ag-btn" href={countryInterestUrl()} target="_blank" rel="noopener noreferrer">
              <MessageCircle size={18} /> Outside Pakistan? Tell us your country
            </a>
            <Link className="ag-link" to="/organizers">Become an organizer <ArrowUpRight size={18} /></Link>
          </motion.div>
        </div>

        <Globe />
      </div>
    </section>
  );
}
