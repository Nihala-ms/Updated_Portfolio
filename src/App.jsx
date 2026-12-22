import { useEffect, useRef, useState } from "react";
import { AnimatePresence, animate, motion, useInView, useScroll, useSpring } from "framer-motion";
import {
  ArrowUpRight, Bot, ChevronRight, Download, ExternalLink, FileText, Mail, Menu,
  Monitor, Send, Smartphone, X, Zap,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { projects, certifications, journey, skillGroups, techStack, roles } from "./portfolioData";
import { apiRequest } from "./api";
import { content } from "./content";
import PortfolioAssistant from "./Twin";
import { SpaceBackdrop, Orbit, Letters } from "./SpaceFx";

/* ========================= CONSTANTS ========================= */

const nav = [
  { id: "overview", label: "Home" },
  { id: "about", label: "About" },
  { id: "projects", label: "Projects" },
  { id: "skills", label: "Skills" },
  { id: "journey", label: "Journey" },
  { id: "certifications", label: "Certificates" },
  { id: "contact", label: "Contact" },
];
const navIds = nav.map((n) => n.id);
const featured = content.featured.map((t) => projects.find((p) => p.title === t)).filter(Boolean);
const practice = projects.filter((p) => !content.featured.includes(p.title));
const liveProjects = [...featured, ...practice].filter((p) => p.live);
const track = (name, params = {}) => {
  try { window.gtag?.("event", name, params); } catch { /* analytics unavailable, ignore */ }
};
const hasText = (o) => !!o && Object.values(o).some((v) => typeof v === "string" && v.trim());
const marqueeWords = ["Open to work", "React", "Node.js", "MongoDB", "SEO", "Let's build something"];

const inputClass =
  "mt-2 w-full rounded-xl border border-white/10 bg-white/[.04] px-4 py-3 text-sm font-normal text-white outline-none transition placeholder:text-white/30 focus:border-brand-400";

/* ========================= HELPERS ========================= */

function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0]);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" }
    );
    ids.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, [ids]);
  return active;
}

function Typer({ words }) {
  const [i, setI] = useState(0);
  const [text, setText] = useState("");
  const [deleting, setDeleting] = useState(false);
  useEffect(() => {
    const word = words[i % words.length];
    let delay = deleting ? 32 : 70;
    if (!deleting && text === word) delay = 1500;
    const id = setTimeout(() => {
      if (!deleting && text === word) setDeleting(true);
      else if (deleting && text === "") { setDeleting(false); setI((n) => n + 1); }
      else setText(deleting ? word.slice(0, text.length - 1) : word.slice(0, text.length + 1));
    }, delay);
    return () => clearTimeout(id);
  }, [text, deleting, i, words]);
  return (
    <span className="text-brand-300">
      {text}
      <span className="caret ml-0.5 inline-block h-[1em] w-[3px] translate-y-[3px] bg-brand-300" />
    </span>
  );
}

function Counter({ to }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.3, ease: "easeOut", onUpdate: (v) => setN(Math.round(v)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{n}</span>;
}

const Reveal = ({ children, className = "", delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-60px" }} transition={{ duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] }}>
    {children}
  </motion.div>
);

function Spot({ className = "", children }) {
  const move = (e) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };
  return (
    <div onMouseMove={move} className={`spot rounded-2xl border border-white/10 bg-panel/70 transition hover:border-brand-400/40 ${className}`}>
      {children}
    </div>
  );
}

const Section = ({ id, title, text, children }) => (
  <section id={id} className="mx-auto max-w-7xl px-5 py-20 sm:px-8 sm:py-28">
    <Reveal className="mb-12 max-w-2xl">
      <h2 className="font-display text-3xl font-bold tracking-tight sm:text-5xl">{title}</h2>
      {text && <p className="mt-4 leading-7 text-white/60">{text}</p>}
    </Reveal>
    {children}
  </section>
);

const Marquee = ({ children, reverse = false, className = "" }) => (
  <div className={`marquee overflow-hidden ${reverse ? "marquee-reverse" : ""} ${className}`} aria-hidden="true">
    <div className="marquee-track">{children}{children}</div>
  </div>
);

/* ========================= HERO: ROTATING FEATURED WORK ========================= */

function HeroWork({ onPick }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((n) => (n + 1) % featured.length), 3800);
    return () => clearInterval(id);
  }, [paused]);

  const p = featured[i];
  const Icon = p.icon;

  return (
    <div className="w-full max-w-md" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)} onFocus={() => setPaused(true)} onBlur={() => setPaused(false)}>
      <p className="mb-4 flex items-center justify-between text-sm text-white/50">
        <span>Featured work</span>
        <span>{i + 1} / {featured.length}</span>
      </p>
      <div className="relative h-[390px]">
        <div className="absolute inset-x-8 -bottom-3 top-6 rounded-2xl border border-white/10 bg-panel/40" />
        <div className="absolute inset-x-4 -bottom-1.5 top-3 rounded-2xl border border-white/10 bg-panel/70" />
        <AnimatePresence mode="wait">
          <motion.div key={p.title} initial={{ opacity: 0, y: 20, rotate: 1.5 }} animate={{ opacity: 1, y: 0, rotate: 0 }} exit={{ opacity: 0, y: -20 }} transition={{ duration: 0.4 }}
            className="absolute inset-0 flex flex-col overflow-hidden rounded-2xl border border-white/15 bg-panel shadow-2xl shadow-black/50">
            <div className="relative flex h-36 items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 85% 60% / .32), hsl(${p.hue + 25} 85% 45% / .06))` }}>
              <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10"><Icon size={30} /></div>
              {p.live && <span className="absolute right-3 top-3 flex items-center gap-1.5 rounded-full bg-black/30 px-2.5 py-1 text-[11px] text-emerald-200"><span className="h-1.5 w-1.5 rounded-full bg-emerald-400" /> Live demo</span>}
              <span className="absolute bottom-3 left-4 text-xs text-white/60">{p.type}</span>
            </div>
            <div className="flex flex-1 flex-col p-6">
              <h3 className="font-display text-2xl font-bold">{p.title}</h3>
              <p className="mt-2 line-clamp-3 text-sm leading-6 text-white/60">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {p.tech.slice(0, 4).map((t) => <span key={t} className="rounded-md bg-brand-500/15 px-2.5 py-1 text-[11px] font-medium text-brand-200">{t}</span>)}
              </div>
              {p.live && (
                <button onClick={() => onPick(p)} className="mt-auto inline-flex w-fit items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold transition hover:bg-brand-500">
                  Try it live <ArrowUpRight size={15} />
                </button>
              )}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
      <div className="mt-8 flex items-center gap-2">
        {featured.map((f, idx) => (
          <button key={f.title} onClick={() => setI(idx)} aria-label={`Show ${f.title}`} className={`h-2 rounded-full transition-all ${idx === i ? "w-8 bg-brand-400" : "w-2 bg-white/25 hover:bg-white/50"}`} />
        ))}
      </div>
    </div>
  );
}

/* ========================= LIVE PREVIEW SHOWCASE ========================= */

function Showcase({ project, onPick }) {
  const [mode, setMode] = useState("desktop");
  const [running, setRunning] = useState(false); // after the first run, later picks load automatically
  const host = (() => { try { return new URL(project.live).host; } catch { return project.live; } })();

  return (
    <div id="showcase" className="scroll-mt-28">
      <div className="mb-4 flex gap-2 overflow-x-auto pb-2">
        {liveProjects.map((p) => (
          <button key={p.title} onClick={() => onPick(p, false)}
            className={`relative shrink-0 rounded-full px-4 py-2 text-sm transition ${project.title === p.title ? "text-white" : "border border-white/10 text-white/55 hover:text-white"}`}>
            {project.title === p.title && <motion.span layoutId="show-pill" className="absolute inset-0 rounded-full bg-brand-600" transition={{ type: "spring", stiffness: 400, damping: 32 }} />}
            <span className="relative">{p.title}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="overflow-hidden rounded-2xl border border-white/10 bg-panel/70 shadow-2xl shadow-brand-950/40">
          <div className="flex items-center gap-3 border-b border-white/10 px-4 py-2.5">
            <span className="hidden gap-1.5 sm:flex"><i className="h-2.5 w-2.5 rounded-full bg-rose-400/80" /><i className="h-2.5 w-2.5 rounded-full bg-amber-300/80" /><i className="h-2.5 w-2.5 rounded-full bg-emerald-400/80" /></span>
            <p className="min-w-0 flex-1 truncate rounded-lg bg-black/30 px-3 py-1.5 font-mono text-xs text-white/50">{host}</p>
            <button onClick={() => setMode("desktop")} aria-label="Desktop view" className={`rounded-lg p-2 ${mode === "desktop" ? "bg-brand-600" : "text-white/50 hover:bg-white/10"}`}><Monitor size={15} /></button>
            <button onClick={() => setMode("mobile")} aria-label="Mobile view" className={`rounded-lg p-2 ${mode === "mobile" ? "bg-brand-600" : "text-white/50 hover:bg-white/10"}`}><Smartphone size={15} /></button>
            <a href={project.live} target="_blank" rel="noreferrer" aria-label="Open in a new tab" className="rounded-lg p-2 text-white/50 hover:bg-white/10"><ExternalLink size={15} /></a>
          </div>
          <div className="flex min-h-[340px] justify-center bg-black/30 p-3 sm:p-4">
            {running ? (
              <iframe key={project.title} title={`${project.title} live preview`} src={project.live} sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
                className={`rounded-lg bg-white ${mode === "mobile" ? "h-[560px] w-[375px] max-w-full" : "h-[520px] w-full"}`} />
            ) : (
              <button onClick={() => { setRunning(true); track("run_live_preview", { project: project.title }); }} className="m-auto inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-brand-900/50 transition hover:-translate-y-0.5 hover:bg-brand-500">
                <Zap size={16} /> Run live preview
              </button>
            )}
          </div>
          <p className="border-t border-white/10 px-4 py-2.5 text-xs text-white/40">If the preview stays blank, the site blocks embedding. Use the arrow button to open it in a new tab.</p>
        </div>

        <motion.div key={project.title} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} className="flex flex-col rounded-2xl border border-white/10 bg-panel/60 p-6 sm:p-7">
          <p className="text-sm text-brand-300">{project.type}</p>
          <h3 className="mt-1 font-display text-2xl font-bold">{project.title}</h3>
          <p className="mt-3 flex-1 text-sm leading-7 text-white/60">{project.description}</p>
          <div className="mt-5 flex flex-wrap gap-1.5">
            {project.tech.map((t) => <span key={t} className="rounded-md bg-brand-500/15 px-2.5 py-1 text-[11px] font-medium text-brand-200">{t}</span>)}
          </div>
          <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
            <a href={project.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold hover:bg-brand-500">Open live site <ExternalLink size={13} /></a>
            {project.github && <a href={project.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold hover:bg-white/5"><FaGithub size={14} /> Source code</a>}
          </div>
        </motion.div>
      </div>
    </div>
  );
}

/* ========================= FEATURED + PRACTICE PROJECTS ========================= */

function FeaturedCard({ p, onPick }) {
  const [open, setOpen] = useState(false);
  const Icon = p.icon;
  const cs = content.caseStudies?.[p.title];
  const rows = cs
    ? [["A challenge I solved", cs.challenge], ["The result", cs.result]].filter(([, v]) => v && v.trim())
    : [];
  return (
    <Spot className="group flex h-full flex-col">
      <div className="relative flex h-36 items-center justify-center" style={{ background: `linear-gradient(135deg, hsl(${p.hue} 85% 60% / .32), hsl(${p.hue + 25} 85% 45% / .06))` }}>
        <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/10 transition duration-300 group-hover:scale-110 group-hover:-rotate-6"><Icon size={30} /></div>
        <span className="absolute bottom-3 left-4 text-xs text-white/60">{p.type}</span>
      </div>
      <div className="flex flex-1 flex-col p-6">
        <h3 className="font-display text-2xl font-bold">{p.title}</h3>
        <p className="mt-2 text-sm leading-7 text-white/60">{p.description}</p>
        {content.highlights?.[p.title] && (
          <ul className="mt-4 space-y-1.5">
            {content.highlights[p.title].map((h) => (
              <li key={h} className="flex gap-2.5 text-sm text-white/70"><span className="text-brand-300">✓</span>{h}</li>
            ))}
          </ul>
        )}
        <div className="mt-auto flex flex-wrap gap-1.5 pt-5">
          {p.tech.map((t) => <span key={t} className="rounded-md bg-brand-500/15 px-2.5 py-1 text-[11px] font-medium text-brand-200">{t}</span>)}
        </div>

        {hasText(cs) && (
          <>
            <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-white">
              {open ? "Hide case study" : "Read case study"} <ChevronRight size={15} className={`transition ${open ? "rotate-90" : ""}`} />
            </button>
            <AnimatePresence>
              {open && (
                <motion.dl initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                  {rows.map(([k, v]) => (
                    <div key={k} className="mt-4 border-l-2 border-brand-400/50 pl-4">
                      <dt className="text-xs font-semibold text-brand-300">{k}</dt>
                      <dd className="mt-1 text-sm leading-6 text-white/70">{v}</dd>
                    </div>
                  ))}
                </motion.dl>
              )}
            </AnimatePresence>
          </>
        )}

        <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
          {p.live && <button onClick={() => onPick(p)} className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2.5 text-sm font-semibold hover:bg-brand-500">Live preview <ChevronRight size={14} /></button>}
          {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg border border-white/15 px-4 py-2.5 text-sm font-semibold hover:bg-white/5"><FaGithub size={14} /> Source code</a>}
        </div>
      </div>
    </Spot>
  );
}

function PracticeProjects({ list, onPick }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="mt-16">
      <button onClick={() => setOpen((v) => !v)} aria-expanded={open} className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-panel/60 p-5 text-left transition hover:border-brand-400/40">
        <span>
          <span className="block font-display text-xl font-bold">Practice projects</span>
          <span className="text-sm text-white/50">{list.length} smaller builds I made while learning</span>
        </span>
        <ChevronRight size={20} className={`text-brand-300 transition ${open ? "rotate-90" : ""}`} />
      </button>
      <AnimatePresence>
        {open && (
          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="grid gap-3 overflow-hidden sm:grid-cols-2 lg:grid-cols-3">
            {list.map((p) => (
              <li key={p.title} className="mt-3 rounded-xl border border-white/10 bg-white/[.03] p-4">
                <p className="font-medium">{p.title}</p>
                <p className="mt-0.5 text-xs text-white/45">{p.type} · {p.tech.slice(0, 3).join(", ")}</p>
                <div className="mt-3 flex gap-3 text-xs">
                  {p.live && <button onClick={() => onPick(p)} className="font-semibold text-brand-300 hover:text-white">Live preview</button>}
                  {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="font-semibold text-brand-300 hover:text-white">Source</a>}
                </div>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ========================= APP ========================= */

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [twinOpen, setTwinOpen] = useState(false);
  const [showTitle, setShowTitle] = useState((liveProjects.find((p) => p.title === "CareerPrep AI") || liveProjects[0]).title);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [contactLoading, setContactLoading] = useState(false);
  const [contactStatus, setContactStatus] = useState({ type: "", message: "" });

  const active = useActiveSection(navIds);
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 24 });
  const timelineRef = useRef(null);
  const { scrollYProgress: lineProgress } = useScroll({ target: timelineRef, offset: ["start 75%", "end 60%"] });

  const showProject = liveProjects.find((p) => p.title === showTitle);

  function openTwin() {
    setTwinOpen(true);
    track("open_ai_twin");
  }

  function goTo(id) {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function pickProject(p, scroll = true) {
    track("view_project", { project: p.title });
    setShowTitle(p.title);
    if (scroll) document.getElementById("showcase")?.scrollIntoView({ behavior: "smooth", block: "center" });
  }

  async function submitContact(event) {
    event.preventDefault();
    if (contactLoading) return;
    setContactLoading(true);
    setContactStatus({ type: "", message: "" });
    try {
      const data = await apiRequest("/api/portfolio/contact", {
        method: "POST",
        body: JSON.stringify({ name: contact.name.trim(), email: contact.email.trim(), message: contact.message.trim() }),
      });
      setContactStatus({ type: "success", message: data.message || "Your message was submitted successfully." });
      track("generate_lead", { method: "contact_form" });
      setContact({ name: "", email: "", message: "" });
    } catch (err) {
      setContactStatus({ type: "error", message: `${err.message}. Your message was not confirmed as submitted.` });
    } finally {
      setContactLoading(false);
    }
  }

  const stats = [
    { v: <Counter to={6} />, plus: true, l: "months of internship" },
    { v: <Counter to={content.internshipProjects.length} />, l: "featured projects built by me" },
    { v: <Counter to={liveProjects.length} />, l: "live demos to try" },
    { v: "MCA", l: "graduate, 2025" },
  ];
  const linkClass = "flex items-center justify-between rounded-xl border border-white/25 bg-white/10 px-4 py-3 text-sm font-medium hover:bg-white/20";

  return (
    <div className="relative min-h-screen overflow-x-clip bg-ink text-[#eef8f6]">
      <motion.div style={{ scaleX: progress }} className="fixed inset-x-0 top-0 z-[60] h-[3px] origin-left bg-gradient-to-r from-brand-500 via-warm-400 to-brand-300" />

      {/* ambient background */}
      <div className="pointer-events-none absolute inset-x-0 top-0 h-[900px] overflow-hidden">
        <div className="dots absolute inset-0" />
        <SpaceBackdrop />
        <div className="glow absolute -left-32 top-10 h-[420px] w-[420px] rounded-full bg-brand-600/25 blur-[110px]" />
        <div className="glow absolute -right-20 top-52 h-[360px] w-[360px] rounded-full bg-warm-500/15 blur-[110px]" style={{ animationDelay: "-8s" }} />
      </div>

      {/* NAVBAR */}
      <header className="fixed inset-x-0 top-4 z-50 flex justify-center px-4">
        <div className="w-full max-w-5xl rounded-2xl border border-white/10 bg-ink/70 shadow-lg shadow-black/30 backdrop-blur-xl">
          <div className="flex items-center justify-between gap-3 px-3 py-2.5 sm:px-4">
            <button onClick={() => goTo("overview")} className="flex items-center gap-2.5" aria-label="Back to top">
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-600 font-display text-base font-bold">N.</span>
              <span className="hidden font-display text-sm font-bold sm:block">Nihala M. S</span>
            </button>
            <nav className="hidden items-center gap-1 lg:flex">
              {nav.map(({ id, label }) => (
                <button key={id} onClick={() => goTo(id)} className={`relative rounded-full px-3.5 py-2 text-sm transition ${active === id ? "text-white" : "text-white/55 hover:text-white"}`}>
                  {active === id && <motion.span layoutId="nav-pill" className="absolute inset-0 rounded-full bg-brand-600/70" transition={{ type: "spring", stiffness: 380, damping: 32 }} />}
                  <span className="relative">{label}</span>
                </button>
              ))}
            </nav>
            <div className="flex items-center gap-2">
              <a href="/resume.pdf" target="_blank" rel="noreferrer" onClick={() => track("resume_download", { location: "navbar" })} className="inline-flex items-center gap-2 rounded-full border border-brand-400/40 px-4 py-2 text-sm font-medium text-brand-200 transition hover:bg-brand-500/15">
                <FileText size={15} /> Resume
              </a>
              <button onClick={() => setMenuOpen((v) => !v)} aria-label="Toggle navigation" aria-expanded={menuOpen} className="rounded-xl border border-white/10 p-2.5 lg:hidden">
                {menuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
          <AnimatePresence>
            {menuOpen && (
              <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-white/10 lg:hidden">
                <div className="grid grid-cols-2 gap-2 p-3 sm:grid-cols-3">
                  {nav.map(({ id, label }) => (
                    <button key={id} onClick={() => goTo(id)} className={`rounded-xl px-3 py-3 text-left text-sm ${active === id ? "bg-brand-600 text-white" : "text-white/70 hover:bg-white/5"}`}>{label}</button>
                  ))}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </header>

      <main className="relative">
        {/* HERO */}
        <section id="overview" className="mx-auto grid min-h-[100svh] max-w-7xl items-center gap-12 px-5 pb-16 pt-32 sm:px-8 lg:grid-cols-[1.15fr_.85fr]">
          <div>
            <motion.p initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }}
              className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-emerald-400/25 bg-emerald-400/10 px-4 py-2 text-sm text-emerald-200">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              Open to entry-level web developer roles
            </motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.1, duration: 0.7 }}
              className="font-display text-5xl font-bold leading-[1.02] tracking-[-0.04em] sm:text-7xl xl:text-8xl"><Letters text="Hi, I'm Nihala." /></motion.h1>
            <motion.p initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25, duration: 0.7 }}
              className="mt-3 min-h-[1.2em] font-display text-2xl font-medium text-white/80 sm:text-4xl">I'm <Typer words={roles} /></motion.p>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="mt-7 max-w-xl leading-8 text-white/60">
              I build full-stack web apps with React, Node.js, Express and MongoDB, and I know how to make them easy to find with SEO and analytics. Trained at Luminar Technolab, with five projects built during my internship.
            </motion.p>
            <motion.div initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.6 }} className="mt-9 flex flex-wrap items-center gap-3">
              <button onClick={() => goTo("projects")} className="inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3.5 text-sm font-semibold shadow-lg shadow-brand-900/50 transition hover:-translate-y-0.5 hover:bg-brand-500">
                See my work live <ArrowUpRight size={17} />
              </button>
              <button onClick={openTwin} className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3.5 text-sm font-semibold transition hover:bg-white/5">
                <Bot size={17} /> Ask my AI twin
              </button>
              <a href="https://github.com/Nihala-ms" target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-xl border border-white/15 p-3.5 text-white/70 transition hover:text-white"><FaGithub size={18} /></a>
              <a href="https://linkedin.com/in/nihala-ms" target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-xl border border-white/15 p-3.5 text-white/70 transition hover:text-white"><FaLinkedinIn size={18} /></a>
            </motion.div>
          </div>
          <div className="flex justify-center lg:justify-end"><Orbit><HeroWork onPick={pickProject} /></Orbit></div>

          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 lg:col-span-2 lg:grid-cols-4">
            {stats.map((s) => (
              <div key={s.l} className="bg-ink/90 p-5 sm:p-6">
                <p className="font-display text-4xl font-bold">{s.v}{s.plus ? "+" : ""}</p>
                <p className="mt-1 text-sm text-white/50">{s.l}</p>
              </div>
            ))}
          </div>
        </section>

        {/* TECH MARQUEE */}
        <Marquee className="border-y border-white/10 bg-white/[.02] py-5">
          {[...techStack, ...techStack].map(({ name, Icon }, i) => (
            <span key={i} className="mx-8 inline-flex items-center gap-3 font-display text-lg text-white/45">
              <Icon size={22} className="text-brand-300" /> {name}
            </span>
          ))}
        </Marquee>

        {/* ABOUT */}
        <Section id="about" title="A bit about me">
          <div className="grid items-start gap-10 lg:grid-cols-[.6fr_1.4fr]">
            <Reveal>
              <dl className="rounded-2xl border border-white/10 bg-panel/60 p-6">
                {content.facts.map(([k, v]) => (
                  <div key={k} className="border-b border-white/10 py-3 first:pt-0 last:border-0 last:pb-0">
                    <dt className="text-xs font-medium text-brand-300">{k}</dt>
                    <dd className="mt-1 text-sm leading-6 text-white/80">{v}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="max-w-2xl text-lg leading-8 text-white/75">{content.about}</p>
              {content.internship.points.length > 0 && (
                <div className="mt-8 rounded-2xl border border-white/10 bg-panel/60 p-6">
                  <p className="font-display text-lg font-bold">Internship experience</p>
                  <p className="mt-1 text-sm text-brand-300">
                    {content.internship.role}{content.internship.company && ` at ${content.internship.company}`}{content.internship.period && ` · ${content.internship.period}`}
                  </p>
                  <ul className="mt-4 space-y-2.5">
                    {content.internship.points.map((pt) => (
                      <li key={pt} className="flex gap-3 text-sm leading-6 text-white/65"><span className="text-brand-300">✓</span>{pt}</li>
                    ))}
                  </ul>
                </div>
              )}
            </Reveal>
          </div>
        </Section>

        {/* PROJECTS */}
        <Section id="projects" title="Pick a project and see it live" text="Choose any project below. It runs right here in the page, so you can click around the real app.">
          {showProject && <Showcase project={showProject} onPick={pickProject} />}

          <Reveal className="mb-8 mt-20">
            <h3 className="font-display text-2xl font-bold sm:text-3xl">Featured projects</h3>
            <p className="mt-2 text-white/55">Every project here was built by me personally.</p>
          </Reveal>
          <div className="fx-count grid gap-5 md:grid-cols-2">
            {featured.map((p, i) => (
              <Reveal key={p.title} delay={i * 0.06} className={`h-full ${i === 0 ? "md:col-span-2" : ""}`}><FeaturedCard p={p} onPick={pickProject} /></Reveal>
            ))}
          </div>

          {content.results.length > 0 && (
            <Reveal className="mt-20">
              <h3 className="font-display text-2xl font-bold sm:text-3xl">Results I can measure</h3>
              <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
                {content.results.map((r) => (
                  <div key={r.label} className="bg-ink/90 p-6">
                    <p className="font-display text-4xl font-bold">{r.value}</p>
                    <p className="mt-1 text-sm font-medium text-brand-200">{r.label}</p>
                    {r.note && <p className="mt-1 text-xs text-white/45">{r.note}</p>}
                  </div>
                ))}
              </div>
            </Reveal>
          )}

          {practice.length > 0 && <PracticeProjects list={practice} onPick={pickProject} />}
        </Section>

        {/* SKILLS */}
        <Section id="skills" title="What I work with" text="The technologies and workflows I use across frontend, full-stack development, SEO, and analytics.">
          <div className="grid gap-5 md:grid-cols-2">
            {skillGroups.map((g, i) => (
              <Reveal key={g.title} delay={i * 0.08}>
                <div className="h-full rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:border-brand-400/40">
                  <h3 className="font-display text-xl font-bold">{g.title}</h3>
                  <p className="mt-1 text-sm text-white/50">{g.description}</p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {g.skills.map((s) => <span key={s} className="rounded-lg border border-white/10 bg-white/[.04] px-3 py-2 text-sm text-white/75 transition hover:border-brand-400/50 hover:text-white">{s}</span>)}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* JOURNEY */}
        <Section id="journey" title="How I got here" text="Education, training, and hands-on learning, newest first.">
          <div ref={timelineRef} className="relative ml-3 sm:ml-6">
            <div className="absolute bottom-0 left-0 top-0 w-px bg-white/10" />
            <motion.div style={{ scaleY: lineProgress }} className="absolute bottom-0 left-0 top-0 w-px origin-top bg-gradient-to-b from-brand-400 to-warm-400" />
            <div className="space-y-6">
              {journey.map((item) => (
                <motion.article key={item.title} initial={{ opacity: 0, x: 24 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true, margin: "-80px" }} transition={{ duration: 0.5 }}
                  className="relative ml-7 rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:border-brand-400/40 sm:ml-10">
                  <span className="absolute -left-[37px] top-8 h-3 w-3 rounded-full bg-brand-400 ring-4 ring-ink sm:-left-[53px]" />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <span className="rounded-full bg-brand-500/15 px-3 py-1 text-xs font-medium text-brand-200">{item.tag}</span>
                      <h3 className="mt-3 font-display text-xl font-bold">{item.title}</h3>
                      <p className="mt-1 text-sm text-brand-300">{item.place}</p>
                    </div>
                    <span className="font-display text-2xl font-bold text-white/25">{item.year}</span>
                  </div>
                  <p className="mt-3 max-w-3xl text-sm leading-7 text-white/60">{item.description}</p>
                </motion.article>
              ))}
            </div>
          </div>
        </Section>

        {/* CERTIFICATIONS */}
        <Section id="certifications" title="Learning beyond the classroom" text="Courses, training, and research work that shaped my development journey.">
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {certifications.map(({ title, organization, year, description, icon: Icon }, i) => (
              <Reveal key={title} delay={i * 0.06}>
                <div className="group h-full rounded-2xl border border-white/10 bg-panel/60 p-6 transition hover:-translate-y-1 hover:border-brand-400/40">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-500/15 text-brand-300 transition group-hover:bg-brand-600 group-hover:text-white"><Icon size={22} /></div>
                  <h3 className="mt-5 font-display text-lg font-bold leading-snug">{title}</h3>
                  <p className="mt-2 text-sm font-medium text-brand-300">{organization}{year && <span className="text-white/40"> · {year}</span>}</p>
                  <p className="mt-3 text-sm leading-6 text-white/55">{description}</p>
                  {content.certificateLinks?.[title] && <a href={content.certificateLinks[title]} target="_blank" rel="noreferrer" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-brand-300 hover:text-white">View certificate <ExternalLink size={13} /></a>}
                </div>
              </Reveal>
            ))}
          </div>
        </Section>

        {/* SECOND MARQUEE */}
        <Marquee reverse className="py-8">
          {[...marqueeWords, ...marqueeWords].map((w, i) => (
            <span key={i} className="mx-6 inline-flex items-center gap-12 font-display text-5xl font-bold outline-text sm:text-7xl">
              {w} <span className="text-warm-400/70" style={{ WebkitTextStroke: 0 }}>✦</span>
            </span>
          ))}
        </Marquee>

        {/* CONTACT */}
        <Section id="contact" title="Let's work together" text="Open to entry-level web development roles, collaborative projects, and chances to keep learning.">
          <div className="grid gap-5 lg:grid-cols-[.8fr_1.2fr]">
            <div className="rounded-2xl bg-gradient-to-br from-brand-700 to-brand-500 p-7 sm:p-8">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-white/15"><Mail size={22} /></div>
              <h3 className="mt-6 font-display text-2xl font-bold">Have an opportunity?</h3>
              <p className="mt-3 text-sm leading-7 text-white/85">Tell me about your team, role, or project. I'd love to hear how I can contribute.</p>
              <div className="mt-7 space-y-3">
                {content.email && <a href={`mailto:${content.email}`} className={linkClass}><span className="flex items-center gap-3"><Mail size={18} /> Email me</span><ArrowUpRight size={16} /></a>}
                <a href="https://github.com/Nihala-ms" target="_blank" rel="noreferrer" className={linkClass}><span className="flex items-center gap-3"><FaGithub size={18} /> GitHub</span><ArrowUpRight size={16} /></a>
                <a href="https://linkedin.com/in/nihala-ms" target="_blank" rel="noreferrer" className={linkClass}><span className="flex items-center gap-3"><FaLinkedinIn size={18} /> LinkedIn</span><ArrowUpRight size={16} /></a>
                <a href="/resume.pdf" target="_blank" rel="noreferrer" onClick={() => track("resume_download", { location: "contact" })} className="flex items-center justify-between rounded-xl bg-white px-4 py-3 text-sm font-semibold text-brand-700 hover:bg-brand-50"><span className="flex items-center gap-3"><Download size={17} /> Download resume</span><ArrowUpRight size={16} /></a>
              </div>
            </div>

            <form onSubmit={submitContact} className="rounded-2xl border border-white/10 bg-panel/60 p-6 sm:p-8">
              <h3 className="font-display text-xl font-bold">Send me a message</h3>
              <div className="mt-6 grid gap-4 sm:grid-cols-2">
                <label className="text-sm font-medium text-white/70">Your name
                  <input required minLength={2} maxLength={100} value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} placeholder="Enter your name" className={inputClass} />
                </label>
                <label className="text-sm font-medium text-white/70">Email address
                  <input required type="email" maxLength={254} value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} placeholder="you@example.com" className={inputClass} />
                </label>
              </div>
              <label className="mt-4 block text-sm font-medium text-white/70">Message
                <textarea required minLength={5} maxLength={5000} rows={5} value={contact.message} onChange={(e) => setContact({ ...contact, message: e.target.value })} placeholder="Tell me about the opportunity..." className={`${inputClass} resize-y`} />
              </label>
              {contactStatus.message && (
                <div role="status" className={`mt-4 rounded-xl border p-3 text-sm leading-6 ${contactStatus.type === "success" ? "border-emerald-400/30 bg-emerald-400/10 text-emerald-200" : "border-rose-400/30 bg-rose-500/10 text-rose-200"}`}>{contactStatus.message}</div>
              )}
              <button type="submit" disabled={contactLoading} className="mt-5 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-6 py-3 text-sm font-semibold transition hover:bg-brand-500 disabled:cursor-not-allowed disabled:opacity-60">
                {contactLoading ? "Sending..." : "Send message"} <Send size={15} />
              </button>
            </form>
          </div>
        </Section>

        <footer className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 border-t border-white/10 px-5 py-8 text-sm text-white/40 sm:flex-row sm:px-8">
          <p><span className="font-display font-bold text-white">Nihala M. S</span> · Built with React</p>
          <button onClick={() => goTo("overview")} className="inline-flex items-center gap-2 text-brand-300 hover:text-white">Back to top <ArrowUpRight size={14} /></button>
        </footer>
      </main>

      {/* FLOATING PORTFOLIO TWIN */}
      {!twinOpen && (
        <motion.button type="button" onClick={openTwin} aria-label="Open Portfolio Twin chat" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 2, type: "spring" }}
          className="fixed bottom-5 right-5 z-[70] flex items-center gap-3 rounded-full bg-brand-600 p-3.5 shadow-xl shadow-brand-900/60 transition hover:-translate-y-1 hover:bg-brand-500 sm:bottom-7 sm:right-7 sm:px-5 sm:py-3.5">
          <Bot size={22} />
          <span className="hidden text-sm font-semibold sm:block">Ask my AI twin</span>
        </motion.button>
      )}
      <AnimatePresence>{twinOpen && <PortfolioAssistant onClose={() => setTwinOpen(false)} />}</AnimatePresence>
    </div>
  );
}