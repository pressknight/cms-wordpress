import { motion } from "framer-motion";

/**
 * Premium 3D-style animated hero visual.
 * Pure CSS/SVG composition: floating glass cube with rotating rings,
 * orbiting code chips, animated grid floor, and depth lighting.
 * No image — fully rendered.
 */
export function HeroVisual() {
  return (
    <div className="relative aspect-square w-full max-w-[560px] mx-auto [perspective:1400px]">
      {/* Ambient glows */}
      <div className="absolute inset-0 -z-10 animate-glow-pulse rounded-full bg-gradient-glow blur-3xl" />
      <div className="absolute left-1/2 top-1/2 -z-10 h-[120%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,oklch(0.62_0.24_258/0.25),transparent_60%)] blur-2xl" />

      {/* 3D scene */}
      <motion.div
        initial={{ opacity: 0, scale: 0.85 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        className="relative h-full w-full [transform-style:preserve-3d]"
        style={{ transform: "rotateX(18deg) rotateY(-22deg)" }}
      >
        {/* Grid floor */}
        <div
          className="absolute left-1/2 top-[78%] h-[70%] w-[140%] -translate-x-1/2 opacity-50"
          style={{
            transform: "rotateX(72deg)",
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

        {/* Center floating cube (3D, rotating) */}
        <motion.div
          animate={{ rotateY: 360 }}
          transition={{ duration: 16, repeat: Infinity, ease: "linear" }}
          className="absolute left-1/2 top-1/2 h-44 w-44 -translate-x-1/2 -translate-y-1/2 [transform-style:preserve-3d]"
        >
          <Cube />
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
              y: [`${Math.sin((i / 12) * Math.PI * 2) * 200 + 280}px`, `${Math.sin((i / 12) * Math.PI * 2) * 200 + 260}px`],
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
      >
        <div className="text-[11px] uppercase tracking-[0.16em] text-muted-foreground">Build</div>
        <div className="mt-1 font-display text-xl font-bold">4 weeks</div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="glass-strong absolute bottom-[6%] left-1/2 hidden -translate-x-1/2 rounded-2xl px-4 py-3 shadow-elegant sm:flex sm:items-center sm:gap-3"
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

function Cube() {
  const faces = [
    { transform: "translateZ(88px)", label: "<dev/>" },
    { transform: "rotateY(180deg) translateZ(88px)", label: "♞" },
    { transform: "rotateY(90deg) translateZ(88px)", label: "{ ui }" },
    { transform: "rotateY(-90deg) translateZ(88px)", label: "AI" },
    { transform: "rotateX(90deg) translateZ(88px)", label: "" },
    { transform: "rotateX(-90deg) translateZ(88px)", label: "" },
  ];

  return (
    <>
      {faces.map((f, i) => (
        <div
          key={i}
          className="absolute inset-0 grid place-items-center rounded-2xl border border-primary/30"
          style={{
            transform: f.transform,
            background:
              "linear-gradient(135deg, oklch(0.62 0.24 258 / 0.18), oklch(0.08 0.01 260 / 0.6))",
            backdropFilter: "blur(8px)",
            boxShadow:
              "inset 0 1px 0 oklch(1 0 0 / 0.12), 0 0 40px oklch(0.62 0.24 258 / 0.4)",
          }}
        >
          <span className="font-display text-3xl font-bold text-gradient-primary">
            {f.label}
          </span>
        </div>
      ))}
    </>
  );
}
