import { useState } from "react";
import { motion, useScroll } from "framer-motion";
import { ArrowUpRight, Bot, Download, Send } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { projects, certifications, journey, skillGroups } from "./portfolioData";
import { apiRequest } from "./api";
import { content } from "./content";
import PortfolioAssistant from "./Twin";

const images = import.meta.glob("./assets/images/*.png", { eager: true, import: "default" });
const shots = { "Everyday Kitchens": "everyday", "Insurance Management System": "prj1", TripMate: "project8", SmartMoney: "project5", "CareerPrep AI": "image", "E-commerce Website": "prj3" };
const featured = content.featured.map((t) => projects.find((p) => p.title === t)).filter(Boolean);
const others = projects.filter((p) => !content.featured.includes(p.title) && (p.live || p.github));
const track = (name, params = {}) => { try { window.gtag?.("event", name, params); } catch { /* analytics unavailable */ } };

const pill = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5";
const input = "w-full border-b border-[#17382b]/30 bg-transparent py-3 outline-none focus:border-[#17382b]";
const themes = ["bg-[#17382b] text-[#f4f5ee]", "bg-[#dfe8d8] text-[#12261d]", "bg-[#fbfbf6] text-[#12261d]"];

const Rise = ({ children, className = "", delay = 0 }) => (
  <motion.div className={className} initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}>{children}</motion.div>
);
const Heading = ({ n, children }) => (
  <Rise className="mb-10 mt-28 flex items-baseline gap-4 border-t border-[#17382b]/20 pt-6">
    <span className="font-mono text-sm text-[#3f6b54]">{n}</span><h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">{children}</h2>
  </Rise>
);
const Links = ({ p }) => (
  <div className="flex gap-5 text-sm font-semibold">
    {p.live && <a href={p.live} target="_blank" rel="noreferrer" onClick={() => track("view_project", { project: p.title })} className="inline-flex items-center gap-1 underline underline-offset-4">Live demo <ArrowUpRight size={15} /></a>}
    {p.github && <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4"><FaGithub size={14} /> Code</a>}
  </div>
);

// Interactive illustration of how a request travels through a MERN app.
const layers = [["React", "You click a button in the UI"], ["Express + Node", "The API validates the request"], ["MongoDB", "Data is stored and read"], ["React", "The screen updates"]];
function Stack() {
  const [run, setRun] = useState(0);
  return (
    <div className="rounded-[2rem] border border-[#17382b]/15 bg-[#fbfbf6] p-6 shadow-2xl shadow-[#17382b]/10">
      <p className="mb-4 font-mono text-xs text-[#3f6b54]">how I build a feature</p>
      <ol key={run} className="space-y-2">
        {layers.map(([name, text], i) => (
          <motion.li key={i} initial={{ backgroundColor: "#eef1e8", x: 0 }} animate={{ backgroundColor: ["#eef1e8", "#c9ee8b", "#dfe8d8"], x: [0, 12, 0] }} transition={{ delay: 0.3 + i * 0.6, duration: 0.6 }} className="rounded-2xl px-4 py-3">
            <p className="font-display font-bold">{name}</p><p className="text-sm text-[#3d5549]">{text}</p>
          </motion.li>
        ))}
      </ol>
      <button type="button" onClick={() => setRun(run + 1)} className={`${pill} mt-4 bg-[#17382b] text-white`}>Send a request ▶</button>
    </div>
  );
}

export default function App() {
  const [twinOpen, setTwinOpen] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const { scrollYProgress } = useScroll();
  const [copied, setCopied] = useState(false);
  const copyEmail = async () => {
    try { await navigator.clipboard.writeText(content.email); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { window.location.href = `mailto:${content.email}`; }
  };
  const change = (key) => (e) => setContact({ ...contact, [key]: e.target.value });

  async function submit(event) {
    event.preventDefault();
    if (loading) return;
    setLoading(true);
    setStatus("");
    try {
      const data = await apiRequest("/api/portfolio/contact", {
        method: "POST",
        body: JSON.stringify({ name: contact.name.trim(), email: contact.email.trim(), message: contact.message.trim() }),
      });
      setStatus(data.message || "Your message was submitted successfully.");
      track("generate_lead", { method: "contact_form" });
      setContact({ name: "", email: "", message: "" });
    } catch (err) {
      setStatus(`${err.message}. Your message was not confirmed as submitted.`);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f1f3ec] text-[#12261d]">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-[#5c9c6f]" />
      <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm font-semibold">
        <a href="#top" className="font-display text-lg font-bold">Nihala M. S</a>
        <nav className="flex gap-5">{["projects", "skills", "experience", "contact"].map((id) => <a key={id} href={`#${id}`} className="capitalize hover:underline">{id}</a>)}</nav>
      </header>
      <main id="top" className="mx-auto max-w-6xl px-5">
        <section className="grid items-center gap-10 py-10 lg:grid-cols-[1.3fr_.7fr] lg:py-20">
          <div>
            <p className="mb-6 inline-block rounded-full bg-[#dfe8d8] px-4 py-2 text-sm font-semibold">● Open to entry-level developer roles</p>
            <h1 className="font-display text-5xl font-bold leading-[1.02] tracking-tight sm:text-7xl">
              {"I build the whole web app, screen to database.".split(" ").map((w, i) => (
                <motion.span key={i} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} className="mr-[.25em] inline-block">{w}</motion.span>
              ))}
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-[#3d5549]">Nihala M. S, MERN Stack Developer. MCA graduate working with React, Node.js, Express and MongoDB, plus SEO and analytics.</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="#projects" className={`${pill} bg-[#17382b] text-white`}>See my work</a>
              <a href="/resume.pdf" target="_blank" rel="noreferrer" onClick={() => track("resume_download", { location: "hero" })} className={`${pill} border border-[#17382b]`}><Download size={15} /> Resume</a>
              <a href="https://github.com/Nihala-ms" target="_blank" rel="noreferrer" aria-label="GitHub" className={`${pill} border border-[#17382b]/30`}><FaGithub size={18} /></a>
              <a href="https://linkedin.com/in/nihala-ms" target="_blank" rel="noreferrer" aria-label="LinkedIn" className={`${pill} border border-[#17382b]/30`}><FaLinkedinIn size={18} /></a>
            </div>
          </div>
          <Stack />
        </section>

        <div id="projects"><Heading n="01">Selected work</Heading></div>
        <div>
          {featured.map((p, i) => {
            const src = images[`./assets/images/${shots[p.title]}.png`];
            return (
              <article key={p.title} style={{ top: 24 + i * 14 }} className={`mb-8 grid gap-8 rounded-[2rem] p-6 shadow-[0_-8px_30px_rgba(18,38,29,.12)] sm:p-10 lg:sticky lg:min-h-[420px] lg:grid-cols-[.8fr_1.2fr] ${themes[i % 3]}`}>
                <div className="flex flex-col justify-center gap-4">
                  <p className="font-mono text-xs opacity-70">0{i + 1} · {p.type}</p>
                  <h3 className="font-display text-3xl font-bold sm:text-4xl">{p.title}</h3>
                  <p className="leading-7 opacity-85">{p.description}</p>
                  <p className="text-sm font-semibold">{p.tech.join("  /  ")}</p>
                  {content.caseStudies[p.title]?.challenge && (
                    <p className="border-l-2 border-current pl-3 text-sm leading-6"><b>Challenge:</b> {content.caseStudies[p.title].challenge} {content.caseStudies[p.title].result}</p>
                  )}
                  <Links p={p} />
                </div>
                <div className="group flex items-center overflow-hidden rounded-2xl">
                  {src ? <img src={src} alt={`${p.title} screenshot`} loading="lazy" className="aspect-video w-full rounded-2xl object-cover object-top transition duration-700 group-hover:scale-105" />
                    : <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-current/20 font-display text-3xl font-bold">{p.title}</div>}
                </div>
              </article>
            );
          })}
        </div>
        {others.length > 0 && (
          <details className="mt-5">
            <summary className="cursor-pointer text-sm font-semibold">More projects ({others.length})</summary>
            <ul className="mt-3 space-y-2">{others.map((p) => <li key={p.title} className="flex flex-wrap justify-between gap-2 rounded-2xl bg-[#fbfbf6] px-5 py-3 text-sm">{p.title}<Links p={p} /></li>)}</ul>
          </details>
        )}

        <h3 className="mb-4 mt-20 font-display text-2xl font-bold">How I work</h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.howIWork.map(([title, text], i) => (
            <li key={title} className="rounded-3xl bg-[#dfe8d8] p-6 transition hover:-translate-y-1">
              <p className="font-mono text-sm text-[#2f5441]">0{i + 1}</p><p className="mt-4 font-display text-xl font-bold">{title}</p><p className="mt-2 text-sm leading-6 text-[#3d5549]">{text}</p>
            </li>
          ))}
        </ol>

        <div id="skills"><Heading n="02">Toolkit</Heading></div>
        {skillGroups.map((g) => (
          <Rise key={g.title} className="grid gap-4 border-b border-[#17382b]/15 py-6 md:grid-cols-[14rem_1fr]">
            <h3 className="font-display text-xl font-bold">{g.title}</h3>
            <div className="flex flex-wrap gap-2">{g.skills.map((k) => <span key={k} className="rounded-full border border-[#17382b]/25 px-4 py-1.5 text-sm transition hover:-translate-y-1 hover:bg-[#17382b] hover:text-white">{k}</span>)}</div>
          </Rise>
        ))}

        <div id="experience"><Heading n="03">Journey</Heading></div>
        <div className="grid gap-4 md:grid-cols-3">
          {journey.map((j, i) => <Rise key={j.title} delay={i * 0.1} className="rounded-3xl bg-[#fbfbf6] p-6"><p className="font-display text-3xl font-bold text-[#3f6b54]">{j.year}</p><h3 className="mt-6 font-bold">{j.title}</h3><p className="mt-1 text-sm text-[#3d5549]">{j.place}</p></Rise>)}
        </div>
        <h3 className="mb-2 mt-12 font-display text-2xl font-bold">Certifications & publication</h3>
        {certifications.map((c) => <Rise key={c.title} className="flex flex-wrap justify-between gap-2 border-b border-[#17382b]/15 py-4"><span className="font-semibold">{c.title}{content.certificateLinks[c.title] && <a href={content.certificateLinks[c.title]} target="_blank" rel="noreferrer" className="ml-2 underline">View</a>}</span><span className="text-sm text-[#3d5549]">{c.organization}{c.year && ` · ${c.year}`}</span></Rise>)}

        <div id="contact"><Heading n="04">Let’s talk</Heading></div>
        <form onSubmit={submit} className="grid gap-5 rounded-[2rem] bg-[#dfe8d8] p-6 sm:grid-cols-2 sm:p-10">
          <input required minLength={2} maxLength={100} value={contact.name} onChange={change("name")} placeholder="Your name" aria-label="Your name" className={input} />
          <input required type="email" maxLength={254} value={contact.email} onChange={change("email")} placeholder="Email address" aria-label="Email address" className={input} />
          <textarea required minLength={5} maxLength={5000} rows={4} value={contact.message} onChange={change("message")} placeholder="Message" aria-label="Message" className={`${input} sm:col-span-2`} />
          <button disabled={loading} className={`${pill} w-fit bg-[#17382b] text-white disabled:opacity-60`}>{loading ? "Sending..." : "Send message"} <Send size={15} /></button>
          <a href={`mailto:${content.email}`} className="self-center break-all text-sm font-semibold underline">{content.email}</a>
          <button type="button" onClick={copyEmail} className="w-fit text-sm font-semibold underline underline-offset-4" aria-live="polite">{copied ? "Email copied ✓" : "Copy email"}</button>
          {status && <p role="status" className="text-sm sm:col-span-2">{status}</p>}
        </form>
      </main>
      <footer className="pb-24 pt-8 text-center text-sm text-[#3d5549]">© {new Date().getFullYear()} Nihala M. S</footer>
      {twinOpen ? (
        <div className="text-white"><PortfolioAssistant onClose={() => setTwinOpen(false)} /></div>
      ) : (
        <button type="button" onClick={() => { setTwinOpen(true); track("open_ai_twin"); }} className={`${pill} fixed bottom-4 right-4 z-[70] bg-[#17382b] text-white shadow-xl`}><Bot size={18} /> Ask my AI twin</button>
      )}
    </div>
  );
}