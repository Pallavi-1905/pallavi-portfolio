import { motion } from "framer-motion";
import {
  ArrowDown, ArrowRight, ArrowUpRight, BriefcaseBusiness, Code2,
  Database, Download, ExternalLink, Github, GraduationCap, Linkedin,
  Mail, Menu, Sparkles, Terminal, X
} from "lucide-react";
import { useState } from "react";
import { profile, projects, skillGroups } from "./data";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.55 } },
};

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.2 }} className="mb-10 max-w-2xl">
      <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-violet-300">{eyebrow}</p>
      <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">{title}</h2>
      {description && <p className="mt-4 leading-7 text-slate-400">{description}</p>}
    </motion.div>
  );
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const navItems = ["About", "Skills", "Projects", "Education", "Contact"];

  const closeMenu = () => setMenuOpen(false);
  const emailHref = profile.email ? `mailto:${profile.email}` : "#contact";

  return (
    <div className="min-h-screen overflow-hidden bg-[#080b16] text-slate-200">
      <div className="pointer-events-none fixed inset-0 -z-0 overflow-hidden">
        <div className="glow glow-one" />
        <div className="glow glow-two" />
        <div className="grid-overlay" />
      </div>

      <header className="sticky top-0 z-50 border-b border-white/[0.07] bg-[#080b16]/80 backdrop-blur-xl">
        <nav className="section-wrap flex h-18 items-center justify-between py-4">
          <a href="#home" className="flex items-center gap-2 text-lg font-bold tracking-tight text-white" onClick={closeMenu}>
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-black">{profile.initials}</span>
            <span>{profile.name}<span className="text-violet-300">.</span></span>
          </a>
          <div className="hidden items-center gap-7 md:flex">
            {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} className="text-sm text-slate-400 transition hover:text-white">{item}</a>)}
            <a href="/resume.pdf" download className="button-secondary !px-4 !py-2"><Download size={15} /> Resume</a>
          </div>
          <button className="rounded-lg border border-white/10 p-2 text-slate-200 md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </nav>
        {menuOpen && <div className="border-t border-white/10 bg-[#0b1020] px-6 py-4 md:hidden">
          {navItems.map((item) => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu} className="block py-3 text-sm text-slate-300">{item}</a>)}
          <a href="/resume.pdf" download className="mt-2 inline-flex items-center gap-2 text-sm text-violet-300" onClick={closeMenu}><Download size={15}/> Download resume</a>
        </div>}
      </header>

      <main className="relative z-10">
        <section id="home" className="section-wrap flex min-h-[calc(100vh-72px)] scroll-mt-24 items-center py-20">
          <div className="grid w-full items-center gap-14 lg:grid-cols-[1.25fr_.75fr]">
            <motion.div initial="hidden" animate="visible" variants={{ visible: { transition: { staggerChildren: 0.12 } } }}>
              <motion.div variants={fadeUp} className="mb-7 inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/[0.07] px-4 py-2 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_12px_#34d399]" /> Open to entry-level opportunities
              </motion.div>
              <motion.p variants={fadeUp} className="mb-4 text-lg text-slate-400">Hello, I'm {profile.name} <span className="text-violet-300">✦</span></motion.p>
              <motion.h1 variants={fadeUp} className="max-w-4xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
                Building ideas into <span className="gradient-text">digital solutions.</span>
              </motion.h1>
              <motion.p variants={fadeUp} className="mt-7 max-w-2xl text-base leading-8 text-slate-400 sm:text-lg">
                {profile.summary}
              </motion.p>
              <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-3">
                <a href="#projects" className="button-primary">Explore my work <ArrowUpRight size={17}/></a>
                <a href="/resume.pdf" download className="button-secondary"><Download size={17}/> Download resume</a>
              </motion.div>
              <motion.div variants={fadeUp} className="mt-10 flex items-center gap-4 text-slate-400">
                <a className="social-link" href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={19}/></a>
                <a className="social-link" href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={19}/></a>
                <span className="h-5 w-px bg-white/10"/>
                <span className="text-sm">{profile.location} · Class of {profile.graduation}</span>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 2 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.8 }} className="relative mx-auto w-full max-w-md">
              <div className="absolute -inset-5 rounded-[2rem] bg-gradient-to-br from-violet-500/20 via-blue-500/10 to-fuchsia-500/20 blur-2xl"/>
              <div className="relative rounded-[2rem] border border-white/10 bg-[#101629]/90 p-6 shadow-2xl shadow-violet-950/30">
                <div className="flex items-center justify-between border-b border-white/[0.08] pb-5">
                  <div className="flex gap-2"><i className="h-2.5 w-2.5 rounded-full bg-rose-400"/><i className="h-2.5 w-2.5 rounded-full bg-amber-300"/><i className="h-2.5 w-2.5 rounded-full bg-emerald-400"/></div>
                  <span className="font-mono text-xs text-slate-500">pallavi.profile</span>
                </div>
                <div className="py-8 text-center">
                  <div className="mx-auto mb-5 flex h-28 w-28 items-center justify-center rounded-[2rem] border border-violet-300/30 bg-gradient-to-br from-violet-500 via-indigo-500 to-blue-500 text-5xl font-black text-white shadow-xl shadow-violet-900/40">P</div>
                  <h2 className="text-2xl font-bold text-white">{profile.name}</h2>
                  <p className="mt-2 text-sm text-violet-300">{profile.headline}</p>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div className="mini-stat"><Code2 className="mb-2 text-violet-300" size={18}/><strong>Projects</strong><span>Hands-on builds</span></div>
                  <div className="mini-stat"><GraduationCap className="mb-2 text-blue-300" size={18}/><strong>2027</strong><span>Graduating class</span></div>
                </div>
                <div className="mt-4 flex items-center gap-2 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 font-mono text-xs text-slate-400"><Terminal size={15} className="text-emerald-300"/> curious_mind.init()</div>
              </div>
            </motion.div>
          </div>
          <a href="#about" className="absolute bottom-7 left-1/2 hidden -translate-x-1/2 items-center gap-2 text-xs text-slate-500 md:flex">Scroll to explore <ArrowDown size={14}/></a>
        </section>

        <section id="about" className="section-wrap section-space scroll-mt-24">
          <SectionHeading eyebrow="A little about me" title="Curious by nature. Driven to build." description="I enjoy exploring how technology can solve everyday problems. My interests span software development, data, AI and the process of turning an idea into a useful product."/>
          <div className="grid gap-5 md:grid-cols-3">
            <div className="info-card md:col-span-2"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-violet-500/15 text-violet-300"><Sparkles size={21}/></div><h3 className="text-lg font-semibold text-white">My approach</h3><p className="mt-3 leading-7 text-slate-400">I like learning by building. Through academic and personal projects, I have explored machine learning, web applications and data-driven problem solving. I am looking for an opportunity where I can strengthen my skills, contribute to a team and keep growing.</p></div>
            <div className="info-card"><div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><BriefcaseBusiness size={21}/></div><h3 className="text-lg font-semibold text-white">Career interests</h3><p className="mt-3 leading-7 text-slate-400">Software development, data analytics, business analysis, AI/ML and other entry-level IT roles.</p></div>
          </div>
        </section>

        <section id="skills" className="section-wrap section-space scroll-mt-24">
          <SectionHeading eyebrow="What I work with" title="Skills & technologies" description="A growing toolkit across programming, analytics, AI and application development."/>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {skillGroups.map((group, index) => {
              const Icon = [Code2, Database, Sparkles, Terminal, BriefcaseBusiness][index];
              return <motion.div key={group.title} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="info-card">
                <div className="mb-5 flex items-center gap-3"><span className="rounded-xl bg-violet-500/15 p-2.5 text-violet-300"><Icon size={19}/></span><h3 className="font-semibold text-white">{group.title}</h3></div>
                <div className="flex flex-wrap gap-2">{group.items.map((skill) => <span key={skill} className="skill-chip">{skill}</span>)}</div>
              </motion.div>;
            })}
          </div>
        </section>

        <section id="projects" className="section-wrap section-space scroll-mt-24">
          <SectionHeading eyebrow="Selected work" title="Projects I've explored" description="A selection of academic and practical projects. Open the repositories to explore the source code and implementation details."/>
          <div className="grid gap-5 md:grid-cols-2">
            {projects.map((project) => <motion.article key={project.number} variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true }} className="project-card group">
              <div className={`relative mb-6 flex h-36 items-center justify-between overflow-hidden rounded-2xl border border-white/[0.06] bg-gradient-to-br ${project.accent} p-6`}>
                <span className="font-mono text-sm text-slate-400">PROJECT / {project.number}</span>
                <div className="absolute -right-4 -top-12 h-44 w-44 rounded-full border border-white/10"/>
                <div className="absolute -right-1 -top-5 h-32 w-32 rounded-full border border-white/10"/>
                <Code2 className="relative z-10 ml-auto text-white/70" size={35}/>
              </div>
              <p className="text-xs font-semibold uppercase tracking-[0.15em] text-violet-300">{project.category}</p>
              <h3 className="mt-3 text-xl font-bold text-white">{project.title}</h3>
              <p className="mt-3 min-h-[72px] text-sm leading-7 text-slate-400">{project.description}</p>
              <div className="mt-5 flex flex-wrap gap-2">{project.stack.map((tag) => <span key={tag} className="skill-chip">{tag}</span>)}</div>
              <a href={project.github} target="_blank" rel="noreferrer" className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-white transition group-hover:text-violet-300">View GitHub repository <ArrowUpRight size={16}/></a>
            </motion.article>)}
          </div>
        </section>

        <section id="education" className="section-wrap section-space scroll-mt-24">
          <SectionHeading eyebrow="Academic background" title="Education" description="The foundation behind my interest in technology and problem-solving."/>
          <div className="info-card flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-500/15 text-blue-300"><GraduationCap size={24}/></div>
              <div><h3 className="text-lg font-semibold text-white">{profile.degree}</h3><p className="mt-1 text-slate-400">{profile.university}</p><p className="mt-2 text-sm text-slate-500">Expected graduation: {profile.graduation}</p></div>
            </div>
            <div className="rounded-xl border border-violet-400/20 bg-violet-400/[0.06] px-5 py-3"><p className="text-xs text-slate-400">CGPA</p><p className="mt-1 text-2xl font-bold text-white">{profile.cgpa}<span className="text-sm font-normal text-slate-500"> / 10</span></p></div>
          </div>
        </section>

        <section id="contact" className="section-wrap section-space scroll-mt-24">
          <div className="relative overflow-hidden rounded-[2rem] border border-violet-300/15 bg-gradient-to-br from-violet-600/15 via-[#11172b] to-blue-600/10 p-8 sm:p-12">
            <div className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-violet-500/10 blur-3xl"/>
            <div className="relative max-w-2xl">
              <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-violet-300">Let's connect</p>
              <h2 className="text-3xl font-bold text-white sm:text-4xl">Have an opportunity or idea?</h2>
              <p className="mt-4 leading-7 text-slate-400">I would be happy to connect, learn about opportunities and discuss how I can contribute.</p>
              <div className="mt-8 flex flex-wrap gap-3">
                {profile.email ? <a href={`mailto:${profile.email}`} className="button-primary"><Mail size={17}/> Email me</a> : <span className="button-secondary cursor-default"><Mail size={17}/> Add your email in src/data.js</span>}
                <a href={profile.linkedin} target="_blank" rel="noreferrer" className="button-secondary"><Linkedin size={17}/> LinkedIn</a>
                <a href={profile.github} target="_blank" rel="noreferrer" className="button-secondary"><Github size={17}/> GitHub</a>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/[0.07]">
        <div className="section-wrap flex flex-col gap-3 py-7 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} {profile.name}. Built with React & Tailwind CSS.</p>
          <a href="#home" className="inline-flex items-center gap-2 transition hover:text-violet-300">Back to top <ArrowUpRight size={14}/></a>
        </div>
      </footer>
    </div>
  );
}

export default App;