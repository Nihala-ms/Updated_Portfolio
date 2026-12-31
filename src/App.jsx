import { useState } from "react";
import { AnimatePresence, motion, useScroll } from "framer-motion";
import { ArrowUpRight, Bot, Send } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { projects, certifications, journey, skillGroups } from "./portfolioData";
import { apiRequest } from "./api";
import { content } from "./content";
import PortfolioAssistant from "./Twin";
import Hero, { Header } from "./components/NewHero";

const images = import.meta.glob("./assets/images/*.png", { eager: true, import: "default" });
const shots = {
  "Everyday Kitchens": "everyday",
  "Insurance Management System": "prj1",
  TripMate: "project8",
  SmartMoney: "project5",
  "CareerPrep AI": "image",
  "E-commerce Website": "prj3",
  "Weather App": "project7",
  CineSpot: "project6",
  "Novena Care+": "project2",
};

// public/ ഫോൾഡറിലെ യഥാർത്ഥ വീഡിയോ ഫയലിന്റെ പേര് ഇവിടെ നൽകുക
const FIGMA_VIDEO_FILE = "figma-cravings.mp4";
const figmaVideoSrc = `/${encodeURI(FIGMA_VIDEO_FILE)}`;
const figmaPrototypeUrl = "https://www.figma.com/proto/KbpxDm2jaXlcqhbTueuRqZ/junk-food?node-id=0-1&t=C7HSoWTb3pFO8Hzn-1";

const featured = content.featured.map((t) => projects.find((p) => p.title === t)).filter(Boolean);
// Small practice apps are left out so the stronger work stands out.
const basic = ["Cake Gallery", "Recipe App", "Task Manager"];
const others = projects
  .filter((p) => !content.featured.includes(p.title) && !basic.includes(p.title) && (p.live || p.github))
  .sort((a, b) => (b.title === "Weather App") - (a.title === "Weather App"));
const track = (name, params = {}) => {
  try {
    window.gtag?.("event", name, params);
  } catch {
    /* analytics unavailable */
  }
};

const pill = "inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:-translate-y-0.5";
const input = "w-full border-b border-[var(--line)] bg-transparent py-3 outline-none focus:border-[var(--accent)]";
const themes = ["bg-[var(--accent)] text-[var(--on)]", "bg-[var(--soft)] text-[var(--ink)]", "bg-[var(--card)] text-[var(--ink)]"];

const Rise = ({ children, className = "", delay = 0 }) => (
  <motion.div
    className={className}
    initial={{ opacity: 0, y: 40 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
  >
    {children}
  </motion.div>
);
const Heading = ({ n, children }) => (
  <Rise className="mb-10 mt-28">
    <h2 className="font-display text-4xl font-bold tracking-tight sm:text-6xl">{children}</h2>
    <motion.div
      initial={{ width: 0 }}
      whileInView={{ width: 96 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      className="mt-4 h-1.5 rounded-full bg-[var(--accent)]"
    />
  </Rise>
);
const Links = ({ p }) => (
  <div className="flex gap-5 text-sm font-semibold">
    {p.live && (
      <a
        href={p.live}
        target="_blank"
        rel="noreferrer"
        onClick={() => track("view_project", { project: p.title })}
        className="inline-flex items-center gap-1 underline underline-offset-4"
      >
        Live demo <ArrowUpRight size={15} />
      </a>
    )}
    {p.github && (
      <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1.5 underline underline-offset-4">
        <FaGithub size={14} /> Code
      </a>
    )}
  </div>
);

export default function App() {
  const [twinOpen, setTwinOpen] = useState(false);
  const [contact, setContact] = useState({ name: "", email: "", message: "" });
  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");
  const { scrollYProgress } = useScroll();
  const [copied, setCopied] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [figmaVideoFailed, setFigmaVideoFailed] = useState(false);
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(content.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${content.email}`;
    }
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
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <motion.div style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-50 h-1 origin-left bg-[var(--accent)]" />
      <Header />
      <main id="top" className="mx-auto max-w-6xl px-5">
        <Hero />

        <div id="projects">
          <Heading n="01">Selected work</Heading>
        </div>
        <div>
          {featured.map((p, i) => {
            const src = images[`./assets/images/${shots[p.title]}.png`];
            return (
              <article
                key={p.title}
                style={{ top: 24 + i * 14 }}
                className={`mb-8 grid gap-8 rounded-[2rem] p-6 shadow-[0_-8px_30px_rgba(18,38,29,.12)] sm:p-10 lg:sticky lg:min-h-[420px] lg:grid-cols-[.8fr_1.2fr] ${themes[i % 3]}`}
              >
                <div className="flex flex-col justify-center gap-4">
                  <p className="font-mono text-xs opacity-70">0{i + 1} · {p.type}</p>
                  <h3 className="font-display text-3xl font-bold sm:text-4xl">{p.title}</h3>
                  <p className="leading-7 opacity-85">{p.description}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.tech.map((t) => (
                      <li key={t} className="rounded-full border border-current px-3 py-1 text-xs font-semibold">
                        {t}
                      </li>
                    ))}
                  </ul>
                  {content.caseStudies[p.title]?.challenge && (
                    <p className="border-l-2 border-current pl-3 text-sm leading-6">
                      <b>Challenge:</b> {content.caseStudies[p.title].challenge} {content.caseStudies[p.title].result}
                    </p>
                  )}
                  <Links p={p} />
                </div>
                <div className="group flex items-center overflow-hidden rounded-2xl">
                  {src ? (
                    <img
                      src={src}
                      alt={`${p.title} screenshot`}
                      loading="lazy"
                      className="aspect-video w-full rounded-2xl object-cover object-top transition duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex aspect-video w-full items-center justify-center rounded-2xl border border-current/20 font-display text-3xl font-bold">
                      {p.title}
                    </div>
                  )}
                </div>
              </article>
            );
          })}
        </div>
        {others.length > 0 && (
          <>
            <div className="mt-10 text-center">
              <button
                type="button"
                onClick={() => setShowMore(!showMore)}
                aria-expanded={showMore}
                className={`${pill} border border-[var(--accent)]`}
              >
                {showMore ? "Show fewer projects" : `More projects (${others.length})`}
              </button>
            </div>
            <AnimatePresence>
              {showMore && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <ul className="grid gap-4 pt-8 sm:grid-cols-2 lg:grid-cols-3">
                    {others.map((p, i) => (
                      <motion.li
                        key={p.title}
                        initial={{ opacity: 0, y: 30 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: (i % 3) * 0.1 }}
                        whileHover={{ y: -8 }}
                        className="flex flex-col justify-between gap-5 rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6 hover:border-[var(--accent)]"
                      >
                        {shots[p.title] && (
                          <div className="overflow-hidden rounded-2xl">
                            <img
                              src={images[`./assets/images/${shots[p.title]}.png`]}
                              alt={`${p.title} screenshot`}
                              loading="lazy"
                              className="aspect-video w-full object-cover object-top transition duration-500 hover:scale-110"
                            />
                          </div>
                        )}
                        <div>
                          <p className="text-sm text-[var(--accent)]">{p.type}</p>
                          <h4 className="mt-1 font-display text-xl font-bold">{p.title}</h4>
                        </div>
                        <Links p={p} />
                      </motion.li>
                    ))}
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </>
        )}

        <div id="figma">
          <Heading>Figma designs</Heading>
        </div>
        <Rise className="mx-auto max-w-2xl overflow-hidden rounded-[1.75rem] border border-[var(--line)] bg-[var(--card)] p-3 sm:p-4">
          {!figmaVideoFailed ? (
            <video
              src={figmaVideoSrc}
              autoPlay
              loop
              muted
              playsInline
              preload="metadata"
              onError={() => setFigmaVideoFailed(true)}
              className="mx-auto max-h-[340px] w-full rounded-xl bg-black/5 object-contain"
            />
          ) : (
            <div className="flex aspect-video max-h-[340px] w-full items-center justify-center rounded-xl border border-current/20 px-4 text-center font-display text-lg font-bold">
              public/{FIGMA_VIDEO_FILE} 
            </div>
          )}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 px-1">
            <div>
              <p className="text-xs text-[var(--accent)]">Figma Prototype · Smart Animate</p>
              <h3 className="mt-0.5 font-display text-xl font-bold">Choose Your Cravings</h3>
            </div>
            <a href={figmaPrototypeUrl} target="_blank" rel="noreferrer" className={`${pill} border border-[var(--accent)] px-4 py-2 text-xs`}>
              Try Live Prototype <ArrowUpRight size={14} />
            </a>
          </div>
        </Rise>

        <h3 className="mb-4 mt-20 font-display text-2xl font-bold">How I work</h3>
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {content.howIWork.map(([title, text], i) => (
            <li key={title} className="rounded-3xl bg-[var(--soft)] p-6 transition hover:-translate-y-1">
              <p className="font-mono text-sm text-[var(--accent)]">0{i + 1}</p>
              <p className="mt-4 font-display text-xl font-bold">{title}</p>
              <p className="mt-2 text-sm leading-6 text-[var(--muted)]">{text}</p>
            </li>
          ))}
        </ol>

        <div id="skills">
          <Heading n="02">Toolkit</Heading>
        </div>
        {skillGroups.map((g) => (
          <Rise key={g.title} className="grid gap-4 border-b border-[var(--line)] py-6 md:grid-cols-[14rem_1fr]">
            <h3 className="font-display text-xl font-bold">{g.title}</h3>
            <div className="flex flex-wrap gap-2">
              {g.skills.map((k) => (
                <span
                  key={k}
                  className="rounded-full border border-[var(--accent)]/25 px-4 py-1.5 text-sm transition hover:-translate-y-1 hover:bg-[var(--accent)] hover:text-white"
                >
                  {k}
                </span>
              ))}
            </div>
          </Rise>
        ))}

        <div id="experience">
          <Heading>Education and experience</Heading>
        </div>
        <ol className="ml-3 border-l-2 border-[var(--line)]">
          {journey.map((j, i) => (
            <li key={j.title} className="relative pb-8 pl-8">
              <span className="absolute -left-[9px] top-6 h-4 w-4 rounded-full border-4 border-[var(--bg)] bg-[var(--accent)]" />
              <Rise delay={i * 0.1} className="rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6">
                <p className="text-sm font-semibold text-[var(--accent)]">
                  {j.year}, {j.tag}
                </p>
                <h3 className="mt-2 font-display text-xl font-bold">{j.title}</h3>
                <p className="mt-1 text-[var(--muted)]">{j.place}</p>
              </Rise>
            </li>
          ))}
        </ol>

        <div id="certificates">
          <Heading>Certificates and publication</Heading>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {certifications.map(({ icon: Icon, ...c }, i) => (
            <Rise key={c.title} delay={(i % 3) * 0.1} className="rounded-3xl bg-[var(--soft)] p-6">
              {Icon && <Icon className="text-[var(--accent)]" size={28} />}
              <h3 className="mt-4 font-bold">{c.title}</h3>
              <p className="mt-2 text-sm text-[var(--muted)]">
                {c.organization}
                {c.year && `, ${c.year}`}
              </p>
              {content.certificateLinks[c.title] && (
                <a href={content.certificateLinks[c.title]} target="_blank" rel="noreferrer" className="mt-3 inline-block text-sm font-semibold underline">
                  View certificate
                </a>
              )}
            </Rise>
          ))}
        </div>

        <div id="contact">
          <Heading n="04">Let’s talk</Heading>
        </div>
        <div className="grid overflow-hidden rounded-[2rem] border border-[var(--line)] bg-[var(--card)] lg:grid-cols-[.8fr_1.2fr]">
          <Rise className="bg-[var(--soft)] p-8 sm:p-10">
            <h3 className="font-display text-3xl font-bold">Hiring a developer?</h3>
            <p className="mt-4 leading-7 text-[var(--muted)]">I am open to entry-level developer roles. Send me a message or reach me here.</p>
            <ul className="mt-8 space-y-3 font-semibold">
              <li>
                <a className="underline" href="https://github.com/Nihala-ms" target="_blank" rel="noreferrer">
                  GitHub
                </a>
              </li>
              <li>
                <a className="underline" href="https://linkedin.com/in/nihala-ms" target="_blank" rel="noreferrer">
                  LinkedIn
                </a>
              </li>
              <li>
                <a
                  className="underline"
                  href="/resume.pdf"
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => track("resume_download", { location: "contact" })}
                >
                  Resume
                </a>
              </li>
            </ul>
          </Rise>
          <form onSubmit={submit} className="grid content-start gap-5 p-6 sm:grid-cols-2 sm:p-10">
            <input required minLength={2} maxLength={100} value={contact.name} onChange={change("name")} placeholder="Your name" aria-label="Your name" className={input} />
            <input required type="email" maxLength={254} value={contact.email} onChange={change("email")} placeholder="Email address" aria-label="Email address" className={input} />
            <textarea
              required
              minLength={5}
              maxLength={5000}
              rows={4}
              value={contact.message}
              onChange={change("message")}
              placeholder="Message"
              aria-label="Message"
              className={`${input} sm:col-span-2`}
            />
            <button disabled={loading} className={`${pill} w-fit bg-[var(--accent)] text-[var(--on)] disabled:opacity-60`}>
              {loading ? "Sending..." : "Send message"} <Send size={15} />
            </button>
            <a href={`mailto:${content.email}`} className="self-center break-all text-sm font-semibold underline">
              {content.email}
            </a>
            <button type="button" onClick={copyEmail} className="w-fit text-sm font-semibold underline underline-offset-4" aria-live="polite">
              {copied ? "Email copied ✓" : "Copy email"}
            </button>
            {status && (
              <p role="status" className="text-sm sm:col-span-2">
                {status}
              </p>
            )}
          </form>
        </div>
      </main>
      <footer className="mt-24 border-t border-[var(--line)] px-5 pb-24 pt-10 text-center">
        <a href="#top" className="font-display text-2xl font-bold hover:text-[var(--accent)]">
          Back to top
        </a>
        <p className="mt-3 text-sm text-[var(--muted)]">© {new Date().getFullYear()} Nihala M. S</p>
      </footer>
      {twinOpen ? (
        <div className="text-white">
          <PortfolioAssistant onClose={() => setTwinOpen(false)} />
        </div>
      ) : (
        <button
          type="button"
          onClick={() => {
            setTwinOpen(true);
            track("open_ai_twin");
          }}
          className={`${pill} fixed bottom-4 right-4 z-[70] bg-[var(--accent)] text-[var(--on)] shadow-xl`}
        >
          <Bot size={18} /> <span className="sr-only sm:not-sr-only">Ask my AI twin</span>
        </button>
      )}
    </div>
  );
}