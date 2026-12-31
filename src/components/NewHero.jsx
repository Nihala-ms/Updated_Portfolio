import { useEffect, useState } from "react";
import { AnimatePresence, motion, useMotionValue, useReducedMotion, useSpring } from "framer-motion";
import { Download, Mail, Moon, Sun } from "lucide-react";
import { FaGithub, FaLinkedinIn, FaReact, FaNodeJs, FaHtml5, FaCss3Alt } from "react-icons/fa";
import avatar from "../assets/avatar.png";
import "./theme.css";

const start = () => {
  let t;
  try { t = localStorage.getItem("theme"); } catch { /* storage blocked */ }
  t = t || (window.matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark");
  document.documentElement.dataset.theme = t;
  return t;
};

const icons = [[FaReact, "React", "left-0 top-6"], [FaNodeJs, "Node.js", "right-0 top-12"], [FaHtml5, "HTML", "left-2 bottom-10"], [FaCss3Alt, "CSS", "right-2 bottom-4"]];

export function Header() {
  const [theme, setTheme] = useState(start);
  const toggle = () => {
    const next = theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem("theme", next); } catch { /* storage blocked */ }
    setTheme(next);
  };
  return (
    <header className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-6 text-sm font-semibold">
      <a href="#top" className="font-display text-xl font-bold">nihala<span className="text-[var(--accent)]">.</span></a>
      <nav className="order-3 flex w-full justify-center gap-3 rounded-full border border-[var(--line)] px-3 py-2 text-xs sm:gap-5 sm:px-6 sm:text-sm md:order-none md:w-auto">
        {["about", "projects", "skills", "experience", "contact"].map((id) => <a key={id} href={`#${id}`} className="capitalize hover:text-[var(--accent)]">{id}</a>)}
      </nav>
      <div className="flex gap-2">
        <button type="button" onClick={toggle} aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`} className="rounded-full border border-[var(--line)] p-2.5">
          {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
        </button>
        <a href="/resume.pdf" target="_blank" rel="noreferrer" className="flex items-center gap-2 rounded-full border border-[var(--line)] px-4 py-2"><Download size={15} /> Resume</a>
      </div>
    </header>
  );
}

// Add your Figma work here. The section stays hidden while this list is empty.
// Example: { title: "App name", text: "What you designed", link: "https://www.figma.com/...", image: "/figma-1.png" }
const designs = [
  {
    title: "Street food menu prototype",
    text: "A Figma prototype for choosing between burger, pizza, french fries and chicken strips. Each item opens from a menu panel into its own detail screen with price and description.",
    link: "", // paste the Figma share link here
    image: "/figma-food.png",
  },
];

const skills = [
  ["Frontend", "Responsive screens with React, JavaScript and Tailwind CSS."],
  ["Backend", "REST APIs with Node.js, Express and MongoDB."],
  ["SEO and analytics", "On-page and technical SEO, Google Analytics 4 and Search Console."],
  ["Design", "Screen layouts and prototypes with Figma."],
];
const facts = [["Education", "Master of Computer Applications"], ["Training", "MERN Stack course and internship, Luminar Technolab"], ["Looking for", "Entry-level developer roles"]];
const roles = ["MERN stack developer", "Front-end developer", "Software developer"];
const reveal = (i = 0) => ({ initial: { opacity: 0, y: 30 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true }, transition: { duration: 0.5, delay: i * 0.12 } });
const title = "font-display text-3xl font-bold sm:text-5xl";
const card = "rounded-3xl border border-[var(--line)] bg-[var(--card)] p-6";

export default function Hero() {
  const still = useReducedMotion();
  const [role, setRole] = useState(0);
  const mx = useMotionValue(0), my = useMotionValue(0);
  const x = useSpring(mx, { stiffness: 80, damping: 15 }), y = useSpring(my, { stiffness: 80, damping: 15 });
  useEffect(() => {
    if (still) return;
    const id = setInterval(() => setRole((r) => (r + 1) % roles.length), 2600);
    return () => clearInterval(id);
  }, [still]);
  const follow = (e) => {
    if (still) return;
    const b = e.currentTarget.getBoundingClientRect();
    mx.set(((e.clientX - b.left) / b.width - 0.5) * 24);
    my.set(((e.clientY - b.top) / b.height - 0.5) * 16);
  };
  return (
    <>
      <section onMouseMove={follow} onMouseLeave={() => { mx.set(0); my.set(0); }} className="relative grid items-end gap-8 overflow-hidden rounded-[2.5rem] bg-[var(--soft)] px-6 pt-10 sm:px-12 lg:min-h-[34rem] lg:grid-cols-2">
        <div className="self-center pb-6">
          <p className="text-xl">Hey, I am <span className="text-[var(--accent)]">Nihala</span></p>
          <h1 className="mt-2 min-h-[2.5em] font-display text-4xl font-bold leading-tight sm:text-6xl">
            <AnimatePresence mode="wait">
              <motion.span key={role} initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -30 }} className="block">{roles[role]}</motion.span>
            </AnimatePresence>
          </h1>
          <p className="mt-5 max-w-md text-lg leading-8 text-[var(--muted)]">I design, build and deploy web apps, and help people find them with SEO.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href="#projects" className="rounded-full bg-[var(--accent)] px-7 py-3 font-semibold text-[var(--on)]">See my work</a>
            <a href="#contact" className="rounded-full border border-[var(--line)] px-7 py-3 font-semibold">Hire me</a>
            {[[Mail, "#contact", "Contact"], [FaGithub, "https://github.com/Nihala-ms", "GitHub"], [FaLinkedinIn, "https://linkedin.com/in/nihala-ms", "LinkedIn"]].map(([Icon, href, label]) => (
              <a key={label} href={href} aria-label={label} className="rounded-full border border-[var(--line)] p-3"><Icon size={18} /></a>
            ))}
          </div>
        </div>
        <motion.div initial={still ? false : { opacity: 0, x: 320, y: 220, rotate: 12 }} animate={{ opacity: 1, x: 0, y: 0, rotate: 0 }} transition={{ type: "spring", stiffness: 70, damping: 13, delay: 0.3 }} className="relative self-end justify-self-center pt-24 lg:justify-self-end">
          <motion.img style={{ x, y }} src={avatar} alt="Illustration of Nihala working on a laptop" className="avatar-fade block w-full max-w-lg rounded-t-[10rem]" />
          {icons.map(([Icon, label], i) => (
            <motion.span key={label} title={label} animate={still ? {} : { y: [0, -10, 0] }} transition={{ duration: 3, delay: i * 0.5, repeat: Infinity }} style={{ left: `${8 + i * 24}%`, top: i % 3 ? 16 : 40 }} className="absolute rounded-2xl border border-[var(--line)] bg-[var(--card)] p-3 text-[var(--accent)]">
              <Icon size={26} />
            </motion.span>
          ))}
        </motion.div>
      </section>

      <section id="about" className="grid gap-8 pt-24 lg:grid-cols-2">
        <div>
          <h2 className={title}>About me</h2>
          <p className="mt-5 max-w-xl leading-8 text-[var(--muted)]">I am an MCA graduate from Kerala who builds full-stack web apps. I plan the screens and data, write the frontend and backend, fix the bugs and put the app live.</p>
        </div>
        <motion.dl {...reveal(1)} className={card}>
          {facts.map(([k, v]) => <div key={k} className="border-b border-[var(--line)] py-3 last:border-0"><dt className="text-sm text-[var(--muted)]">{k}</dt><dd className="font-semibold">{v}</dd></div>)}
        </motion.dl>
      </section>

      <section className="pt-24">
        <h2 className={title}>What I can do</h2>
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map(([k, v], i) => <motion.div {...reveal(i)} whileHover={{ y: -8 }} key={k} className={`${card} hover:border-[var(--accent)]`}><h3 className="font-display text-xl font-bold">{k}</h3><p className="mt-3 text-sm leading-6 text-[var(--muted)]">{v}</p></motion.div>)}
        </div>
      </section>

      
    </>
  );
}