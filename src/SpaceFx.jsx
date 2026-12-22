// Visual effects only: no API calls, no portfolio state. Light, professional version.
import { useEffect } from "react";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

const stars = Array.from({ length: 40 }, (_, i) => ({
  left: `${(i * 37.7) % 100}%`,
  top: `${(i * 61.3) % 100}%`,
  size: (i % 3) + 1.5,
  delay: `${(i % 8) * 0.7}s`,
}));

const css = `
.fx-star{position:absolute;border-radius:50%;background:#fff;animation:fx-twinkle 5s ease-in-out infinite}
.fx-planet{position:absolute;border-radius:50%;box-shadow:inset -14px -14px 28px rgba(0,0,0,.5);animation:fx-float 10s ease-in-out infinite}
.fx-ring{position:absolute;left:50%;top:50%;width:560px;height:560px;margin:-280px 0 0 -280px;border:1px dashed rgba(255,255,255,.16);border-radius:50%;pointer-events:none;animation:fx-spin 40s linear infinite}
.fx-moon{position:absolute;display:flex;transform:translate(-50%,-50%)}
.fx-moon span{padding:5px 11px;border-radius:99px;font-size:12px;font-weight:600;background:#11172e;border:1px solid rgba(165,180,252,.35);color:#e0e7ff;animation:fx-spin 40s linear infinite reverse}
.fx-astro{position:absolute;left:55%;top:16%;width:84px;opacity:.9;animation:fx-drift 12s ease-in-out infinite}
.fx-word{display:inline-block;white-space:nowrap}
.fx-letter{display:inline-block;opacity:0;animation:fx-rise .6s cubic-bezier(.22,1,.36,1) forwards}
.fx-count{counter-reset:fx}
.fx-count>*{position:relative;counter-increment:fx}
.fx-count>*::after{content:"0" counter(fx);position:absolute;top:12px;right:18px;font-size:40px;font-weight:700;color:rgba(255,255,255,.16);pointer-events:none}
@keyframes fx-twinkle{0%,100%{opacity:.12}50%{opacity:.6}}
@keyframes fx-float{0%,100%{translate:0 0}50%{translate:0 -16px}}
@keyframes fx-drift{0%,100%{transform:translate(0,0) rotate(-6deg)}50%{transform:translate(10px,-18px) rotate(6deg)}}
@keyframes fx-spin{to{transform:rotate(360deg)}}
@keyframes fx-rise{from{opacity:0;transform:translateY(.5em)}to{opacity:1;transform:none}}
@media (max-width:1023px){.fx-ring,.fx-astro{display:none}}
@media (prefers-reduced-motion:reduce){.fx-star,.fx-planet,.fx-ring,.fx-moon span,.fx-astro{animation:none}.fx-letter{animation:none;opacity:1}}
`;

export function SpaceBackdrop() {
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const x = useSpring(useTransform(mx, [-0.5, 0.5], [12, -12]), { stiffness: 50, damping: 20 });
  const y = useSpring(useTransform(my, [-0.5, 0.5], [8, -8]), { stiffness: 50, damping: 20 });

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const move = (e) => {
      mx.set(e.clientX / window.innerWidth - 0.5);
      my.set(e.clientY / window.innerHeight - 0.5);
    };
    window.addEventListener("pointermove", move);
    return () => window.removeEventListener("pointermove", move);
  }, [mx, my]);

  return (
    <div className="absolute inset-0" aria-hidden="true">
      <style>{css}</style>
      {stars.map((s, i) => (
        <i key={i} className="fx-star" style={{ left: s.left, top: s.top, width: s.size, height: s.size, animationDelay: s.delay }} />
      ))}
      <motion.div className="absolute inset-0" style={{ x, y }}>
        <svg className="fx-astro" viewBox="0 0 100 120" fill="none">
          <rect x="22" y="44" width="56" height="44" rx="14" fill="#e0e7ff" />
          <rect x="12" y="50" width="16" height="34" rx="8" fill="#a5b4fc" />
          <rect x="72" y="50" width="16" height="34" rx="8" fill="#a5b4fc" />
          <rect x="30" y="84" width="16" height="26" rx="8" fill="#c7d2fe" />
          <rect x="54" y="84" width="16" height="26" rx="8" fill="#c7d2fe" />
          <circle cx="50" cy="30" r="26" fill="#eef2ff" />
          <rect x="30" y="18" width="40" height="26" rx="13" fill="#1e1b4b" />
          <ellipse cx="42" cy="26" rx="7" ry="4" fill="#818cf8" opacity=".6" />
        </svg>
        <div className="fx-planet" style={{ right: "4%", top: "74%", width: 90, height: 90, opacity: 0.6, background: "radial-gradient(circle at 30% 30%,#a5b4fc,#4f46e5 60%,#1e1b4b)" }} />
      </motion.div>
    </div>
  );
}

const moons = [
  ["MongoDB", "50%", "0%"],
  ["Express", "100%", "50%"],
  ["React", "50%", "100%"],
  ["Node.js", "0%", "50%"],
];

export function Orbit({ children }) {
  return (
    <div className="relative flex w-full max-w-md justify-center">
      <div className="fx-ring" aria-hidden="true">
        {moons.map(([name, left, top]) => (
          <div key={name} className="fx-moon" style={{ left, top }}><span>{name}</span></div>
        ))}
      </div>
      <div className="relative z-10 w-full">{children}</div>
    </div>
  );
}

export function Letters({ text }) {
  let n = 0;
  return (
    <span aria-label={text}>
      {text.split(" ").map((word, w) => (
        <span key={w} aria-hidden="true">
          <span className="fx-word">
            {[...word].map((ch, i) => (
              <span key={i} className="fx-letter" style={{ animationDelay: `${0.1 + n++ * 0.04}s` }}>{ch}</span>
            ))}
          </span>
          {" "}
        </span>
      ))}
    </span>
  );
}