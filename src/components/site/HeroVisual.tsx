import { motion, useMotionValue, useSpring, useTransform, type MotionValue } from "framer-motion";
import { useRef } from "react";

/**
 * Premium 3D-style animated hero visual.
 * - Rotating glass cube whose 6 faces spell "Ai PressKnight"
 * - Mouse-move parallax tilt on the whole 3D scene
 * - Orbiting rings, animated grid floor, floating particles, glass UI chips
 */

// 6 cube faces — together they spell "Ai PressKnight"
const CUBE_FACES = ["Ai", "Press", "Knight", "Ai", "Press", "Knight"] as const;

export function HeroVisual() {
  const containerRef = useRef<HTMLDivElement>(null);

  // Raw pointer position normalized to [-0.5, 0.5]
  const px = useMotionValue(0);
  const py = useMotionValue(0);

  // Spring-smoothed values for buttery parallax
  const sx = useSpring(px, { stiffness: 120, damping: 18, mass: 0.4 });
  const sy = useSpring(py, { stiffness: 120, damping: 18, mass: 0.4 });

  // Map to rotation angles — base tilt + cursor offset
  const rotateY = useTransform(sx, (v) => -22 + v * 24);
  const rotateX = useTransform(sy, (v) => 18 - v * 20);

  // Subtle counter-parallax for the grid floor (shifts a bit more)
  const floorRotateX = useTransform(sy, (v) => 72 - v * 10);
  const floorTranslateX = useTransform(sx, (v) => `${-50 + v * 6}%`);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    const el = containerRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    px.set(x);
    py.set(y);
  }

  function handlePointerLeave() {
    px.set(0);
    py.set(0);
  }

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative aspect-square w-full max-w-[560px] mx-auto [perspective:1400px]"
    >
      {/* Ambient glows */}
      <div className="absolute inset-0 -z-10 animate-glow-pulse rounded-full bg-gradient-glow blur-3xl" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.24_258/0.25),transparent_60%)] blur-2xl" />

      {/* 3D scene with mouse parallax */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full [transform-style:preserve-3d] will-change-transform"
        style={{ rotateX, rotateY }}
      >
        {/* Grid floor (also reacts to cursor) */}
        <motion.div
          className="absolute left-1/2 top-[78%] h-[70%] w-[140%] opacity-50"
          style={{
            rotateX: floorRotateX,
            x: floorTranslateX,
            transformStyle: "preserve-3d",
            backgroundImage:
              "linear-gradient(oklch(0.62 0.24 258 / 0.35) 1px, transparent 1px), linear-gradient(90deg, oklch(0.62 0.24 258 / 0.35) 1px, transparent 1px)",
            backgroundSize: "44px 44px",
            maskImage:
              "radial-gradient(ellipse 60% 70% at 50% 30%, black 20%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 60% 70% at 50% 30%, black 20%, transparent 75%)",
          }}
        />

        {/* Orbiting rings */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[12%] rounded-full border border-primary/20"
          style={{ transform: "rotateX(70deg)" }}
        >
          <div className="absolute -top-1 left-1/2 h-2 w-2 -translate-x-1/2 rounded-full bg-primary shadow-[0_0_20px_oklch(0.62_0.24_258/0.9)]" />
        </motion.div>
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
          className="absolute inset-[6%] rounded-full border border-primary-glow/15"
          style={{ transform: "rotateX(76deg) rotateZ(30deg)" }}
        >
          <div className="absolute -top-1 left-1/2 h-1.5 w-1.5 -translate-x-1/2 rounded-full bg-primary-glow shadow-[0_0_16px_oklch(0.72_0.22_250/0.9)]" />
        </motion.div>

        {/* Center floating cube — faces spell "Ai PressKnight" */}
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
          style={{ x: useTransform(sx, (v) => v * 12), y: useTransform(sy, (v) => v * 12) }}
        >
          <Cube sx={sx} sy={sy} />
        </motion.div>

        {/* Subtle floating particles */}
        {Array.from({ length: 12 }).map((_, i) => (
          <motion.span
            key={i}
            className="absolute h-1 w-1 rounded-full bg-primary/70 shadow-[0_0_8px_oklch(0.62_0.24_258/0.9)]"
            initial={{
              x: Math.cos((i / 12) * Math.PI * 2) * 200 + 280,
              y: Math.sin((i / 12) * Math.PI * 2) * 200 + 280,
              opacity: 0.3,
            }}
            animate={{
              y: [
                `${Math.sin((i / 12) * Math.PI * 2) * 200 + 280}px`,
                `${Math.sin((i / 12) * Math.PI * 2) * 200 + 260}px`,
              ],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + (i % 4),
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 0.2,
            }}
          />
        ))}
      </motion.div>

      {/* Floating UI chips (front layer, no 3D transform so text is crisp) */}
      <motion.div
        initial={{ opacity: 0, x: -24, y: 12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.7, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong absolute left-0 top-[18%] hidden rounded-2xl px-4 py-3 shadow-elegant sm:block"
        style={{ x: useTransform(sx, (v) => v * -18), y: useTransform(sy, (v) => v * -10) }}
      >
        <div className="flex items-center gap-2">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
          </span>
          <span className="text-[11px] font-medium uppercase tracking-[0.16em] text-muted-foreground">
            Lighthouse
          </span>
        </div>
        <div className="mt-1 font-display text-xl font-bold text-gradient-primary">99 / 100</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, x: 24, y: -12 }}
        animate={{ opacity: 1, x: 0, y: 0 }}
        transition={{ delay: 0.9, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong absolute right-0 top-[10%] hidden rounded-2xl px-4 py-3 shadow-elegant sm:block"
        style={{ x: useTransform(sx, (v) => v * 18), y: useTransform(sy, (v) => v * -10) }}
      >
        <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Build</div>
        <div className="mt-1 font-display text-xl font-bold">4 weeks</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong absolute bottom-[6%] left-1/2 hidden -translate-x-1/2 rounded-2xl px-4 py-3 shadow-elegant sm:flex sm:items-center sm:gap-3"
        style={{ y: useTransform(sy, (v) => v * 14) }}
      >
        <div className="flex -space-x-1.5">
          {["#3b82f6", "#60a5fa", "#818cf8"].map((c) => (
            <span
              key={c}
              className="h-6 w-6 rounded-full border-2 border-background"
              style={{ background: `linear-gradient(135deg, ${c}, oklch(0.72 0.22 250))` }}
            />
          ))}
        </div>
        <div>
          <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Active build</div>
          <div className="font-display text-sm font-semibold">Shipping today</div>
        </div>
      </motion.div>
    </div>
  );
}

function Cube({ sx, sy }: { sx: MotionValue<number>; sy: MotionValue<number> }) {
  // Cube half-size in px (matches w-48/h-48 → 192 / 2 = 96)
  const HALF = 96;

  const faces = [
    { transform: `translateZ(${HALF}px)`, label: CUBE_FACES[0] },
    { transform: `rotateY(180deg) translateZ(${HALF}px)`, label: CUBE_FACES[1] },
    { transform: `rotateY(90deg) translateZ(${HALF}px)`, label: CUBE_FACES[2] },
    { transform: `rotateY(-90deg) translateZ(${HALF}px)`, label: CUBE_FACES[3] },
    { transform: `rotateX(90deg) translateZ(${HALF}px)`, label: CUBE_FACES[4] },
    { transform: `rotateX(-90deg) translateZ(${HALF}px)`, label: CUBE_FACES[5] },
  ];

  // Tiny per-letter "breathing" via cursor — adds life without breaking 3D
  const letterShift = useTransform(sx, (v) => v * 4);

  return (
    <>
      {faces.map((f, i) => (
        <div
          key={i}
          className="absolute inset-0 grid place-items-center overflow-hidden rounded-2xl border border-primary/30"
          style={{
            transform: f.transform,
            background:
              "linear-gradient(135deg, oklch(0.62 0.24 258 / 0.18), oklch(0.08 0.01 260 / 0.6))",
            backdropFilter: "blur(8px)",
            boxShadow:
              "inset 0 1px 0 oklch(1 0 0 / 0.12), 0 0 40px oklch(0.62 0.24 258 / 0.4)",
          }}
        >
          {/* Soft sheen */}
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                "radial-gradient(120% 80% at 20% 0%, oklch(1 0 0 / 0.10), transparent 60%)",
            }}
          />
          <motion.span
            className="font-display text-[2.6rem] leading-none font-extrabold tracking-tight text-gradient-primary drop-shadow-[0_2px_18px_oklch(0.62_0.24_258/0.55)]"
            style={{ x: letterShift, y: useTransform(sy, (v) => v * 3) }}
          >
            {f.label}
          </motion.span>
        </div>
      ))}
    </>
  );
}
