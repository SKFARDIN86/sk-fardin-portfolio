import React, { useState } from "react";
import {
  Plus,
  ArrowUpRight,
  Globe,
  Mail,
  Instagram,
  Youtube,
  Github,
  Terminal,
  Cpu,
  Code2,
  Sparkles,
  Layers,
  Video,
  Box,
  Palette,
  X,
} from "lucide-react";

const projects = [
  {
    id: "01",
    title: "JARVIS AI CORE",
    category: "Proactive Voice & OS Automation",
    image: "/unrealrender.png",
    video: null,
    tags: ["PYTHON", "GEMINI API", "VOICE AI"],
    description:
      "A Tony Stark-inspired proactive desktop AI assistant built with Python and Google Gemini SDK featuring real-time voice synthesis, OS automation, and live system telemetry.",
  },
  {
    id: "02",
    title: "SMART BLIND STICK",
    category: "Assistive IoT & Unreal Showcase",
    image: "/blindstick.jpeg",
    video: "/cinema.mp4",
    tags: ["IOT HARDWARE", "UNREAL ENGINE", "3D RENDER"],
    description:
      "Ultrasonic obstacle-detection assistive hardware prototype paired with a cinematic 3D Unreal Engine visualization and real-time alert feedback.",
  },
  {
    id: "03",
    title: "SECUREX AI PORTAL",
    category: "SOC Threat & Phishing Analysis",
    image: "/unrealrender.png",
    video: null,
    tags: ["FLASK", "CYBERSECURITY", "AI ENGINE"],
    description:
      "Automated Security Operations Center (SOC) threat scoring and phishing intelligence dashboard delivering human-like forensic risk breakdowns.",
  },
];

const processSteps = [
  {
    num: "01",
    title: "DISCOVER",
    desc: "Understanding problem statements, user intent, and system architecture goals.",
  },
  {
    num: "02",
    title: "ARCHITECT",
    desc: "Mapping hardware sensors, AI pipelines, APIs, and interactive user flows.",
  },
  {
    num: "03",
    title: "DESIGN",
    desc: "Crafting high-contrast editorial interfaces and 3D visual environments.",
  },
  {
    num: "04",
    title: "DEVELOP",
    desc: "Engineering clean, responsive full-stack code and low-latency AI agents.",
  },
  {
    num: "05",
    title: "DEPLOY",
    desc: "Testing edge cases, optimizing performance, and shipping live to production.",
  },
];

const tools = [
  { name: "PYTHON & AI", icon: Terminal },
  { name: "GEMINI SDK", icon: Sparkles },
  { name: "REACT & VITE", icon: Code2 },
  { name: "UNREAL ENGINE", icon: Box },
  { name: "AFTER EFFECTS", icon: Video },
  { name: "PHOTOSHOP", icon: Palette },
  { name: "IOT & EMBEDDED", icon: Cpu },
  { name: "TAILWIND CSS", icon: Layers },
];

const testimonials = [
  {
    quote:
      "Fardin blends sharp engineering logic with cinematic visual presentation—turning complex AI and hardware concepts into polished products.",
    author: "ACADEMIC TECH PANEL",
    role: "ADAMAS UNIVERSITY",
  },
  {
    quote:
      "From real-time voice automation to Unreal Engine 3D renders, every build shows obsessive attention to detail and aesthetic clarity.",
    author: "TEAM SECUREX",
    role: "AI BUILDATHON COLLABORATOR",
  },
  {
    quote:
      "Clean code structure, fast iteration speed, and an unmistakable eye for dark, modern creative direction across web and video.",
    author: "CREATIVE STUDIO",
    role: "PORTFOLIO REVIEW",
  },
];

export default function App() {
  const [activeProject, setActiveProject] = useState(null);

  return (
    <div className="min-h-screen bg-[#0D0C0C] text-[#E6DDD0] relative overflow-x-hidden">
      {/* Subtle Crimson Ambient Glows */}
      <div className="pointer-events-none fixed top-24 -left-32 w-96 h-96 rounded-full bg-[#6E2B32]/20 blur-[130px]" />
      <div className="pointer-events-none fixed top-[42%] -right-32 w-96 h-96 rounded-full bg-[#6E2B32]/20 blur-[130px]" />

      {/* Main Framed Container */}
      <div className="max-w-[1160px] mx-auto px-4 sm:px-8 py-6">
        {/* Top Bar */}
        <header className="flex items-center justify-between text-[11px] tracking-[0.22em] uppercase text-[#E6DDD0]/75 pb-4">
          <span>AI DEVELOPER & CREATIVE TECH</span>
          <span className="hidden sm:inline">SK FARDIN — EDITION 2026</span>
          <a href="#projects" className="hover:text-white transition-colors">
            CREATIVE PORTFOLIO
          </a>
        </header>

        {/* HERO SECTION */}
        <section className="relative pt-2 pb-12 border-b hairline-border">
          {/* Giant Layered Display Title */}
          <h1
            className="font-editorial font-normal uppercase text-[#E6DDD0] text-center select-none leading-[0.84] tracking-[-0.03em]"
            style={{ fontSize: "clamp(4.2rem, 15.2vw, 12.2rem)" }}
          >
            PORTFOLIO
          </h1>

          {/* 3-Column Hero Overlay Grid */}
          <div className="grid grid-cols-1 md:grid-cols-12 items-end gap-8 -mt-6 sm:-mt-14 md:-mt-20 relative z-10">
            {/* Left Column */}
            <div className="md:col-span-4 space-y-5 order-2 md:order-1 pb-2">
              <p className="text-xs sm:text-sm uppercase tracking-[0.16em] leading-relaxed text-[#E6DDD0]/90 max-w-[260px]">
                I BUILD AI SYSTEMS & DIGITAL EXPERIENCES THAT INSPIRE
              </p>

              <div>
                <a
                  href="#contact"
                  className="inline-flex items-center gap-3 px-4 py-2 rounded-full border hairline-border text-[10px] tracking-[0.2em] uppercase hover:bg-[#E6DDD0] hover:text-[#0D0C0C] transition-all duration-300"
                >
                  <span>AVAILABLE FOR PROJECTS</span>
                  <span className="w-4 h-4 rounded-full bg-[#E6DDD0]/15 flex items-center justify-center">
                    <Plus className="w-2.5 h-2.5" />
                  </span>
                </a>
              </div>

              <div className="pt-2">
                <span className="font-script text-4xl sm:text-5xl text-[#9E4750] block -rotate-3">
                  SK Fardin
                </span>
              </div>
            </div>

            {/* Center Portrait Cutout / Frame */}
            <div className="md:col-span-4 flex justify-center order-1 md:order-2">
              <div className="relative w-64 sm:w-72 md:w-80 aspect-[3/4] overflow-hidden rounded-t-full border hairline-border bg-[#161313] shadow-[0_25px_70px_rgba(0,0,0,0.85)]">
                <img
                  src="/bestpic.jpeg"
                  alt="SK Fardin"
                  className="w-full h-full object-cover object-top grayscale contrast-125 hover:grayscale-0 transition-all duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C] via-transparent to-transparent opacity-70" />
              </div>
            </div>

            {/* Right Column */}
            <div className="md:col-span-4 flex flex-col md:items-end md:text-right justify-between space-y-8 order-3 pb-2">
              <p className="text-xs leading-relaxed text-[#E6DDD0]/70 max-w-[250px]">
                I&apos;m SK Fardin, a CSE (Data Science) undergraduate at Adamas
                University crafting intelligent AI agents, IoT prototypes, and 3D
                visuals.
              </p>

              <div className="flex items-center gap-3">
                <div className="text-[10px] tracking-[0.18em] uppercase leading-snug text-[#E6DDD0]/80">
                  <div>BASED IN KOLKATA</div>
                  <div className="text-[#E6DDD0]/50">WORKING WORLDWIDE</div>
                </div>
                <div className="w-9 h-9 rounded-full border hairline-border flex items-center justify-center text-[#E6DDD0]/80">
                  <Globe className="w-4 h-4 stroke-[1.4]" />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* MAIN BORDERED EDITORIAL GRID */}
        <main className="border-x border-b hairline-border bg-[#100E0E]/90">
          {/* SELECTED PROJECTS */}
          <section id="projects" className="border-b hairline-border">
            <div className="flex items-center justify-between px-6 py-4 border-b hairline-border text-[11px] tracking-[0.2em] uppercase">
              <span className="flex items-center gap-2">
                SELECTED PROJECTS <Plus className="w-3 h-3 text-[#9E4750]" />
              </span>
              <a
                href="https://github.com/SKFARDIN86"
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-[#E6DDD0]/70 hover:text-[#E6DDD0] transition-colors"
              >
                VIEW ALL REPOS <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6DDD0]/15">
              {projects.map((proj) => (
                <article
                  key={proj.id}
                  onClick={() => setActiveProject(proj)}
                  className="group p-6 flex flex-col justify-between cursor-pointer hover:bg-[#171313] transition-colors duration-300"
                >
                  <div>
                    <div className="flex items-baseline gap-3">
                      <span className="font-editorial text-2xl text-[#E6DDD0]/50">
                        {proj.id}
                      </span>
                      <h2 className="font-editorial text-xl tracking-[0.06em] uppercase group-hover:text-white">
                        {proj.title}
                      </h2>
                    </div>
                    <p className="text-[11px] text-[#E6DDD0]/55 mt-1 pl-8">
                      {proj.category}
                    </p>

                    {/* Thumbnail Frame */}
                    <div className="mt-5 aspect-[16/10] w-full overflow-hidden border hairline-border bg-[#0A0909] relative">
                      <img
                        src={proj.image}
                        alt={proj.title}
                        className="w-full h-full object-cover opacity-85 group-hover:scale-105 group-hover:opacity-100 transition-all duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#0D0C0C]/80 via-transparent to-transparent" />
                      <span className="absolute bottom-2.5 right-2.5 text-[9px] tracking-[0.2em] uppercase px-2 py-0.5 bg-[#0D0C0C]/80 border hairline-border">
                        INSPECT
                      </span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mt-5 pt-2">
                    {proj.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] tracking-[0.18em] uppercase px-2.5 py-1 border hairline-border text-[#E6DDD0]/75"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* MY PROCESS & TOOLS I USE */}
          <section className="grid grid-cols-1 lg:grid-cols-12 border-b hairline-border">
            {/* Left 7 Cols: Process + Center Sculptural Accent */}
            <div className="lg:col-span-7 p-6 sm:p-8 border-b lg:border-b-0 lg:border-r hairline-border relative">
              <div className="text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 mb-6">
                MY PROCESS <Plus className="w-3 h-3 text-[#9E4750]" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
                <div className="sm:col-span-7 space-y-5">
                  {processSteps.map((step) => (
                    <div key={step.num} className="flex items-start gap-4">
                      <span className="font-editorial text-2xl leading-none text-[#E6DDD0]/45 w-7 shrink-0">
                        {step.num}
                      </span>
                      <div>
                        <h3 className="text-xs font-medium tracking-[0.18em] uppercase text-[#E6DDD0]">
                          {step.title}
                        </h3>
                        <p className="text-[11px] leading-relaxed text-[#E6DDD0]/60 mt-1">
                          {step.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Decorative Orbital Visual */}
                <div className="sm:col-span-5 flex flex-col items-center justify-center relative py-4">
                  <div className="w-44 h-44 rounded-full border hairline-border flex items-center justify-center relative">
                    <div className="w-28 h-28 rounded-full overflow-hidden border border-[#6E2B32]/60 shadow-[0_0_40px_rgba(110,43,50,0.45)]">
                      <img
                        src="/unrealrender.png"
                        alt="3D Render Accent"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <p className="font-editorial italic text-sm text-center text-[#E6DDD0]/75 mt-5 max-w-[150px]">
                    A thoughtful process for meaningful results.
                  </p>
                </div>
              </div>
            </div>

            {/* Right 5 Cols: Tools Grid */}
            <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <div className="text-[11px] tracking-[0.2em] uppercase flex items-center gap-2 mb-6">
                  TOOLS I USE <Plus className="w-3 h-3 text-[#9E4750]" />
                </div>

                <div className="grid grid-cols-2 border-t border-l hairline-border">
                  {tools.map((tool) => {
                    const Icon = tool.icon;
                    return (
                      <div
                        key={tool.name}
                        className="flex items-center gap-3 px-4 py-3.5 border-r border-b hairline-border hover:bg-[#171313] transition-colors"
                      >
                        <Icon className="w-4 h-4 text-[#9E4750] shrink-0" />
                        <span className="text-[10px] tracking-[0.16em] uppercase text-[#E6DDD0]/85">
                          {tool.name}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="mt-6 text-[10px] tracking-[0.2em] uppercase text-[#E6DDD0]/50 flex items-center gap-2">
                <Plus className="w-3 h-3 text-[#9E4750]" /> AND MORE CREATIVE
                STACKS
              </div>
            </div>
          </section>

          {/* KIND WORDS / HIGHLIGHTS */}
          <section className="border-b hairline-border">
            <div className="px-6 py-4 border-b hairline-border text-[11px] tracking-[0.2em] uppercase flex items-center gap-2">
              HIGHLIGHTS & NOTES <Plus className="w-3 h-3 text-[#9E4750]" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 divide-y md:divide-y-0 md:divide-x divide-[#E6DDD0]/15">
              {testimonials.map((item, idx) => (
                <div key={idx} className="p-6 flex flex-col justify-between">
                  <div className="flex gap-3">
                    <span className="font-editorial text-4xl leading-none text-[#6E2B32]">
                      &ldquo;
                    </span>
                    <p className="text-xs leading-relaxed text-[#E6DDD0]/75">
                      {item.quote}
                    </p>
                  </div>

                  <div className="flex items-center gap-3 mt-6 pt-3 border-t hairline-border">
                    <div className="w-7 h-7 rounded-full bg-[#6E2B32]/40 border hairline-border flex items-center justify-center text-[10px] font-editorial">
                      0{idx + 1}
                    </div>
                    <div>
                      <div className="text-[10px] tracking-[0.18em] uppercase text-[#E6DDD0]">
                        {item.author}
                      </div>
                      <div className="text-[9px] tracking-[0.15em] uppercase text-[#E6DDD0]/45">
                        {item.role}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* FOOTER / CONTACT SECTION */}
          <footer
            id="contact"
            className="grid grid-cols-1 md:grid-cols-12 items-stretch"
          >
            {/* Left Headline */}
            <div className="md:col-span-4 p-6 sm:p-8 border-b md:border-b-0 md:border-r hairline-border flex flex-col justify-center">
              <h2 className="font-editorial text-3xl sm:text-4xl uppercase leading-[1.08] tracking-[0.02em]">
                LET&apos;S CREATE <br /> SOMETHING
              </h2>
              <span className="font-script text-5xl sm:text-6xl text-[#9E4750] -mt-2">
                Amazing
              </span>
            </div>

            {/* Middle CTA */}
            <div className="md:col-span-4 p-6 sm:p-8 border-b md:border-b-0 md:border-r hairline-border flex flex-col justify-between space-y-6">
              <div>
                <h3 className="text-xs tracking-[0.18em] uppercase text-[#E6DDD0]">
                  I&apos;M CURRENTLY OPEN <br /> FOR NEW PROJECTS
                </h3>
                <p className="text-xs text-[#E6DDD0]/60 mt-3 leading-relaxed">
                  Let&apos;s build intelligent AI apps, interactive web
                  experiences, or 3D visuals together.
                </p>
              </div>

              <div>
                <a
                  href="https://github.com/SKFARDIN86"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-4 py-2.5 rounded-full border hairline-border text-[10px] tracking-[0.2em] uppercase hover:bg-[#E6DDD0] hover:text-[#0D0C0C] transition-all"
                >
                  <span>CONNECT ON GITHUB</span>
                  <Plus className="w-3 h-3" />
                </a>
              </div>
            </div>

            {/* Right Contact Links + Mini Portrait */}
            <div className="md:col-span-4 grid grid-cols-12">
              <div className="col-span-7 p-6 flex flex-col justify-center space-y-4 text-[10px] tracking-[0.16em] uppercase">
                <a
                  href="https://github.com/SKFARDIN86"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[#E6DDD0]/80 hover:text-white"
                >
                  <Github className="w-3.5 h-3.5 text-[#9E4750]" />
                  <span>@SKFARDIN86</span>
                </a>
                <a
                  href="https://instagram.com/fard1n"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[#E6DDD0]/80 hover:text-white"
                >
                  <Instagram className="w-3.5 h-3.5 text-[#9E4750]" />
                  <span>@FARD1N</span>
                </a>
                <a
                  href="https://youtube.com/@redtemp"
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center gap-2.5 text-[#E6DDD0]/80 hover:text-white"
                >
                  <Youtube className="w-3.5 h-3.5 text-[#9E4750]" />
                  <span>@REDTEMP</span>
                </a>
                <div className="flex items-center gap-2.5 text-[#E6DDD0]/60">
                  <Mail className="w-3.5 h-3.5 text-[#9E4750]" />
                  <span>KOLKATA, IN</span>
                </div>
              </div>

              <div className="col-span-5 border-l hairline-border overflow-hidden">
                <img
                  src="/bestpic.jpeg"
                  alt="SK Fardin Footer"
                  className="w-full h-full object-cover object-top grayscale contrast-125"
                />
              </div>
            </div>
          </footer>
        </main>

        {/* Bottom Bar */}
        <div className="text-center py-4 text-[10px] tracking-[0.25em] uppercase text-[#E6DDD0]/55">
          THANK YOU FOR VISITING — SK FARDIN
        </div>
      </div>

      {/* Project Detail / Video Modal */}
      {activeProject && (
        <div
          onClick={() => setActiveProject(null)}
          className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-xl w-full bg-[#121010] border hairline-border p-6 relative"
          >
            <button
              onClick={() => setActiveProject(null)}
              className="absolute top-4 right-4 p-1.5 border hairline-border hover:bg-[#E6DDD0] hover:text-[#0D0C0C]"
            >
              <X className="w-4 h-4" />
            </button>

            <span className="text-[10px] tracking-[0.2em] uppercase text-[#9E4750]">
              PROJECT {activeProject.id}
            </span>
            <h3 className="font-editorial text-3xl uppercase mt-1">
              {activeProject.title}
            </h3>
            <p className="text-xs text-[#E6DDD0]/60 mt-1">
              {activeProject.category}
            </p>

            <div className="mt-4 aspect-video w-full overflow-hidden border hairline-border bg-black">
              {activeProject.video ? (
                <video
                  src={activeProject.video}
                  controls
                  autoPlay
                  className="w-full h-full object-cover"
                />
              ) : (
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="w-full h-full object-cover"
                />
              )}
            </div>

            <p className="text-xs leading-relaxed text-[#E6DDD0]/80 mt-4">
              {activeProject.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-4">
              {activeProject.tags.map((t) => (
                <span
                  key={t}
                  className="text-[9px] tracking-[0.18em] uppercase px-2.5 py-1 border hairline-border"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
