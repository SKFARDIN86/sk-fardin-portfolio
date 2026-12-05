import MiniBot from "./MiniBot"; import { soundFX } from "./utils/sound"; import { Volume2, VolumeX } from "lucide-react";
import React, { useState, useEffect } from 'react';
import {
  Mail,
  ExternalLink,
  Code2,
  Cpu,
  Layers,
  Terminal,
  Sparkles,
  ChevronDown,
  Menu,
  X,
  GraduationCap,
  Award,
  Send,
  MapPin,
  Box,
  Film,
  Gamepad2,
  Compass,
  FolderGit2,
  CheckCircle2,
  Clock,
  Sliders,
  Eye,
  Copy,
  Check
} from 'lucide-react';

const Github = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
  </svg>
);

const Linkedin = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
  </svg>
);

const YoutubeIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
    <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
  </svg>
);

const InstagramIcon = ({ className = "w-5 h-5" }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
  </svg>
);

const portfolioData = {
  personal: {
    name: "SK Fardin",
    displayName: "SK FARDIN",
    tagline: "Building ideas into reality.",
    finalTagline: "Building ideas into reality — one project at a time.",
    title: "Computer Science Student | Technology Enthusiast | Creative Explorer",
    profileImage: "/bestpic.jpeg",
    typingRoles: [
      "Computer Science Student",
      "Technology Enthusiast",
      "Creative Explorer",
      "AI & Hardware Tinkerer",
      "3D & Visual Creator"
    ],
    university: "Adamas University",
    degree: "Bachelor of Technology (B.Tech) in Computer Science and Engineering (CSE)",
    location: "Kolkata, West Bengal, India",
    email: "skfardin236@gmail.com",
    github: "https://github.com/SKFARDIN86",
    githubUsername: "SKFARDIN86",
    linkedin: "https://www.linkedin.com/in/sk-fardin-a646133bb/",
    youtube: "https://youtube.com/@redtemp?si=jYG5IIOHdwVmNnu2",
    youtubeHandle: "@redtemp",
    instagram: "https://www.instagram.com/fard1n",
    instagramHandle: "@fard1n",
    aboutParagraphs: [
      "Hi, I'm SK Fardin, a Computer Science and Engineering student at Adamas University, India.",
      "I'm passionate about exploring technology, building software, and turning creative ideas into practical projects. My interests include programming, artificial intelligence, cybersecurity, web development, and hardware-based innovation.",
      "Beyond coding, I enjoy 3D design, Blender, Unreal Engine, video editing, and gaming content creation. I love experimenting with new tools, learning new technologies, and combining creativity with technical problem-solving.",
      "I'm continuously working to improve my skills, build meaningful projects, and grow as a developer."
    ]
  },

  skills: [
    {
      category: "Programming",
      subtitle: "Core languages explored & practiced",
      icon: "code",
      items: ["C", "C++", "Python", "Java"]
    },
    {
      category: "Web Development",
      subtitle: "Frontend & backend technologies",
      icon: "terminal",
      items: ["HTML", "CSS", "JavaScript", "React", "Flask"]
    },
    {
      category: "Database",
      subtitle: "Data modeling & local/relational storage",
      icon: "layers",
      items: ["SQL", "PostgreSQL", "SQLite"]
    },
    {
      category: "Libraries and Tools",
      subtitle: "Development workflow & scientific libraries",
      icon: "sliders",
      items: ["NumPy", "OpenCV", "Git", "GitHub", "VS Code"]
    },
    {
      category: "Hardware and IoT",
      subtitle: "Embedded systems & sensor prototyping",
      icon: "cpu",
      items: ["ESP32", "Ultrasonic Sensors", "GPS Modules", "Sensor Integration"]
    },
    {
      category: "Creative Technology",
      subtitle: "3D visualization, engines & media production",
      icon: "sparkles",
      items: ["Blender", "Unreal Engine", "3D Design", "Video Editing"]
    }
  ],

  projects: [
    {
      id: "01",
      title: "Smart Blind Navigation Cane",
      category: "Hardware / IoT / Assistive Technology",
      status: "Completed",
      image: "/blindstick.jpeg",
      videoEmbed: "https://drive.google.com/file/d/1ojR5dODJgyG9dCc3s5fPaBLTPavHcVyN/preview",
      description:
        "An intelligent navigation assistance system designed to help visually impaired people detect obstacles and identify environmental hazards.",
      technologies: [
        "ESP32",
        "Ultrasonic Sensors",
        "MPU9250",
        "GPS Module",
        "Water Detection Sensor",
        "IR Sensor"
      ],
      features: [
        "Front obstacle detection",
        "Downward obstacle detection",
        "Water detection",
        "Navigation assistance",
        "Emergency alert system"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-rose-600/30 via-red-900/20 to-[#0A0406]"
    },
    {
      id: "02",
      title: "Odoo Hackathon Web Project",
      category: "Web Development / Hackathon",
      status: "Hackathon Build",
      image: null,
      videoEmbed: null,
      description:
        "A collaborative web development project developed as part of the Odoo x Adamas University hackathon, focusing on rapid prototyping and team-driven web architecture.",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      features: [
        "Collaborative team development",
        "Modern React + Vite frontend architecture",
        "Responsive interface prototyping"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-violet-600/30 via-rose-900/20 to-[#0A0406]"
    },
    {
      id: "03",
      title: "CozyNotes",
      category: "Mobile Application Development",
      status: "App Project",
      image: null,
      videoEmbed: null,
      description:
        "A cozy and minimal note-taking application with a visually appealing interface and local data storage.",
      technologies: ["React Native", "Expo", "SQLite"],
      features: [
        "Note creation and management",
        "Local database storage",
        "Minimal and cozy user interface"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-red-600/30 via-rose-900/20 to-[#0A0406]"
    },
    {
      id: "04",
      title: "Local AI Voice Assistant",
      category: "Artificial Intelligence / Experimental Development",
      status: "Experimental",
      image: null,
      videoEmbed: null,
      description:
        "An experimental local AI voice assistant project exploring voice interaction, AI integration and backend development.",
      technologies: ["Python", "FastAPI", "Uvicorn", "AI API Integration"],
      features: [
        "Voice interaction pipeline exploration",
        "FastAPI & Uvicorn asynchronous backend",
        "Modular AI API integration"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-rose-500/30 via-slate-900/40 to-[#0A0406]"
    }
  ],

  creativeLab: [
    {
      id: "art-02",
      title: "Unreal Engine Atmospheric Environment",
      tag: "Unreal Engine • Featured Render",
      description:
        "Volumetric desert haze, futuristic monolithic structures, and moody amber lighting composed and rendered in Unreal Engine.",
      aspect: "lg:col-span-7",
      image: "/unrealrender.png",
      visualTheme: "unreal"
    },
    {
      id: "art-01",
      title: "Blender 3D Modeling & Renders",
      tag: "Blender 3D",
      description:
        "Hard-surface modeling, lighting studies, and atmospheric render experiments crafted in Blender.",
      aspect: "lg:col-span-5",
      image: null,
      visualTheme: "blender"
    },
    {
      id: "art-03", title: "Cinematic Compositions", videoSrc: "/cinema.mp4",
      tag: "3D Environment & Cinematography",
      description:
        "Camera framing, depth-of-field tests, and futuristic cyber-inspired visual storytelling.",
      aspect: "lg:col-span-5",
      image: null,
      visualTheme: "cinema"
    },
    {
      id: "art-04",
      title: "Video Editing & YouTube Content (@redtemp)",
      tag: "Post-Production & Gaming Channel",
      description:
        "Paced cuts, color grading, sound design, and gaming & creative edits published on my YouTube channel (@redtemp).",
      aspect: "lg:col-span-7",
      image: null,
      link: "https://youtube.com/@redtemp?si=jYG5IIOHdwVmNnu2",
      linkLabel: "Visit YouTube Channel",
      visualTheme: "video"
    }
  ],

  milestones: [
    {
      type: "Hackathon",
      title: "Odoo x Adamas University Hackathon",
      organization: "Adamas University & Odoo",
      description:
        "Participated in collaborative web application development using React, Vite, JavaScript, and CSS under hackathon timelines.",
      editableNote: "Verified Participation"
    },
    {
      type: "Technical Milestone",
      title: "Hardware & Assistive IoT Prototyping",
      organization: "Independent / Academic Exploration",
      description:
        "Integrating ESP32 microcontrollers with ultrasonic, MPU9250, GPS, IR, and water sensors for assistive navigation concepts.",
      editableNote: "Completed Prototype"
    },
    {
      type: "Creative Channel",
      title: "YouTube Content Creation (@redtemp)",
      organization: "youtube.com/@redtemp",
      description:
        "Creating and sharing gaming edits, visual experiments, and creative video content on YouTube.",
      editableNote: "Active Channel"
    },
    {
      type: "Certifications & Workshops",
      title: "Technical Certifications & Workshops",
      organization: "Adamas University / Online",
      description:
        "Space reserved for verified technical certifications, university workshops, and developer bootcamps.",
      editableNote: "Editable Slot"
    }
  ]
};

const CreativeArtVisual = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.videoSrc) { return (<div className="relative w-full h-full min-h-[280px] bg-[#030303] overflow-hidden"><video src={item.videoSrc} autoPlay loop muted playsInline controls className="w-full h-full object-cover" /></div>); } if (item.videoEmbed) {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#030303] overflow-hidden">
        <iframe
          src={item.videoEmbed}
          title={item.title}
          className="w-full h-full border-0"
          allow="autoplay; fullscreen"
          allowFullScreen
        />
      </div>
    );
  }

  if (item.image && !imgFailed) {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#030303] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-contain bg-[#030303] p-2"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0406] via-transparent to-black/20 opacity-70" />
      </div>
    );
  }

  if (item.visualTheme === "blender") {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-gradient-to-br from-[#140508] via-[#070204] to-[#24080E] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(158, 20, 40,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(158, 20, 40,0.25) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            transform: "perspective(500px) rotateX(45deg) scale(1.4)"
          }}
        />
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl border border-rose-400/40 bg-rose-500/10 backdrop-blur-md rotate-12 flex items-center justify-center shadow-[0_0_50px_rgba(158, 20, 40,0.3)] group-hover:rotate-45 transition-transform duration-700">
            <div className="w-14 h-14 rounded-xl border border-rose-300/60 bg-gradient-to-tr from-rose-600/40 to-rose-400/20 -rotate-12" />
          </div>
          <span className="mt-5 text-[11px] font-mono tracking-widest uppercase text-rose-300/80 bg-black/50 px-3 py-1 rounded-full border border-rose-500/30">
            Blender 3D Showcase
          </span>
        </div>
      </div>
    );
  }

  if (item.visualTheme === "cinema") {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-gradient-to-br from-[#050203] via-[#1A060B] to-[#080204] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-4 border border-rose-400/20 pointer-events-none flex flex-col justify-between p-3">
          <div className="flex justify-between text-[10px] font-mono text-rose-300/60">
            <span>REC ● 24FPS</span>
            <span className="pr-24">35MM ANAMORPHIC</span>
          </div>
          <div className="self-center w-20 h-20 rounded-full border border-dashed border-rose-400/40 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-rose-400" />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-rose-300/60">
            <span>ISO 800</span>
            <span>SCENE_03.EXR</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[280px] bg-gradient-to-r from-[#110407] via-[#21070D] to-[#060203] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="w-full max-w-md space-y-2.5 opacity-85">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-rose-400 w-10">V2</span>
          <div className="h-5 flex-1 rounded bg-rose-500/20 border border-rose-400/40 flex items-center px-2 text-[10px] font-mono text-rose-200">
            COLOR_GRADE_LUT.CUBE
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-rose-400 w-10">V1</span>
          <div className="h-6 w-2/3 rounded bg-red-500/25 border border-red-400/40 flex items-center px-2 text-[10px] font-mono text-red-200">
            YOUTUBE_REDTEMP_EDIT.MP4
          </div>
          <div className="h-6 flex-1 rounded bg-rose-500/20 border border-rose-400/40" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-rose-400 w-10">A1</span>
          <div className="h-5 w-full rounded bg-rose-900/30 border border-rose-500/30 flex items-center px-2 text-[10px] font-mono text-[#F4F6FC]/75">
            SFX_AND_AMBIENT_MIX.WAV
          </div>
        </div>
      </div>
      <span className="mt-5 text-[11px] font-mono tracking-widest uppercase text-rose-300/80 bg-black/50 px-3 py-1 rounded-full border border-rose-500/30">
        YouTube Channel • @redtemp
      </span>
    </div>
  );
};

export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false); const [scrollProgress, setScrollProgress] = useState(0); useEffect(() => { const glow = document.getElementById("cursor-maroon-glow"); const onCursor = (e) => { if (glow) glow.style.transform = `translate3d(${e.clientX - 210}px, ${e.clientY - 210}px, 0)`; }; window.addEventListener("pointermove", onCursor, { passive: true }); const btns = document.querySelectorAll("#hero a, #contact form button"); const btnCleanups = []; btns.forEach((btn) => { btn.classList.add("magnetic-btn"); const onMove = (e) => { const r = btn.getBoundingClientRect(); const dx = (e.clientX - (r.left + r.width / 2)) * 0.24; const dy = (e.clientY - (r.top + r.height / 2)) * 0.24; btn.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`; }; const onLeave = () => { btn.style.transform = ""; }; btn.addEventListener("mousemove", onMove); btn.addEventListener("mouseleave", onLeave); btnCleanups.push(() => { btn.removeEventListener("mousemove", onMove); btn.removeEventListener("mouseleave", onLeave); }); }); return () => { window.removeEventListener("pointermove", onCursor); btnCleanups.forEach((fn) => fn()); }; }, []);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activePreview, setActivePreview] = useState(null);
  const [profileImgError, setProfileImgError] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false); const [soundOn, setSoundOn] = useState(false); const toggleSound = () => { const next = !soundOn; setSoundOn(next); soundFX.setEnabled(next); }; useEffect(() => { const onPointerEnter = (e) => { if (e.target && e.target.closest && e.target.closest("a, button")) soundFX.playHover(); }; const onClick = (e) => { if (e.target && e.target.closest && e.target.closest("a, button")) soundFX.playClick(); }; document.addEventListener("pointerenter", onPointerEnter, true); document.addEventListener("click", onClick, true); return () => { document.removeEventListener("pointerenter", onPointerEnter, true); document.removeEventListener("click", onClick, true); }; }, []); useEffect(() => { const cards = document.querySelectorAll("#projects article, #creative-lab .group, #hero .lg\\:col-span-5 > div"); const cleanups = []; cards.forEach((card) => { card.classList.add("tilt-card"); const onMove = (e) => { const r = card.getBoundingClientRect(); const x = (e.clientX - r.left) / r.width - 0.5; const y = (e.clientY - r.top) / r.height - 0.5; card.style.transform = `perspective(900px) rotateX(${(-y * 5).toFixed(2)}deg) rotateY(${(x * 5).toFixed(2)}deg) translateY(-4px)`; }; const onLeave = () => { card.style.transform = ""; }; card.addEventListener("mousemove", onMove); card.addEventListener("mouseleave", onLeave); cleanups.push(() => { card.removeEventListener("mousemove", onMove); card.removeEventListener("mouseleave", onLeave); }); }); const els = document.querySelectorAll("section:not(#hero)"); els.forEach((el) => el.classList.add("reveal-section")); const obs = new IntersectionObserver((entries) => { entries.forEach((entry) => { if (entry.isIntersecting) entry.target.classList.add("is-visible"); }); }, { threshold: 0.12 }); els.forEach((el) => obs.observe(el)); return () => { obs.disconnect(); cleanups.forEach((fn) => fn()); }; }, []);
  const [contactState, setContactState] = useState({
    name: "",
    email: "",
    message: "",
    submitted: false
  });

  useEffect(() => {
    const handleScroll = () => { setScrolled(window.scrollY > 30); const h = document.documentElement; const max = h.scrollHeight - h.clientHeight; setScrollProgress(max > 0 ? (window.scrollY / max) * 100 : 0); };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    window.addEventListener("mousemove", handleMouseMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  useEffect(() => {
    const currentRole = portfolioData.personal.typingRoles[roleIndex];
    const typingSpeed = isDeleting ? 45 : 85;
    const timer = setTimeout(() => {
      if (!isDeleting && displayedText.length < currentRole.length) {
        setDisplayedText(currentRole.slice(0, displayedText.length + 1));
      } else if (!isDeleting && displayedText.length === currentRole.length) {
        setTimeout(() => setIsDeleting(true), 1600);
      } else if (isDeleting && displayedText.length > 0) {
        setDisplayedText(currentRole.slice(0, displayedText.length - 1));
      } else if (isDeleting && displayedText.length === 0) {
        setIsDeleting(false);
        setRoleIndex((prev) => (prev + 1) % portfolioData.personal.typingRoles.length);
      }
    }, typingSpeed);
    return () => clearTimeout(timer);
  }, [displayedText, isDeleting, roleIndex]);

  const navLinks = [
    { label: "About", href: "#about" },
    { label: "Skills", href: "#skills" },
    { label: "Projects", href: "#projects" },
    { label: "Creative Lab", href: "#creative-lab" },
    { label: "Education", href: "#education" },
    { label: "Milestones", href: "#achievements" },
    { label: "Contact", href: "#contact" }
  ];

  const getSkillIcon = (type) => {
    switch (type) {
      case "code": return <Code2 className="w-5 h-5 text-[#8A2BE2]" />;
      case "terminal": return <Terminal className="w-5 h-5 text-[#8A2BE2]" />;
      case "layers": return <Layers className="w-5 h-5 text-[#8A2BE2]" />;
      case "sliders": return <Sliders className="w-5 h-5 text-[#8A2BE2]" />;
      case "cpu": return <Cpu className="w-5 h-5 text-[#8A2BE2]" />;
      default: return <Sparkles className="w-5 h-5 text-[#8A2BE2]" />;
    }
  };

  const getGmailComposeUrl = (subject = "Portfolio Inquiry", body = "") =>
    `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(
      portfolioData.personal.email
    )}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(portfolioData.personal.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    const subject = `Portfolio Message from ${contactState.name || "Visitor"}`;
    const body = `Name: ${contactState.name}\nEmail: ${contactState.email}\n\nMessage:\n${contactState.message}`;
    window.open(getGmailComposeUrl(subject, body), "_blank", "noopener,noreferrer");
    setContactState((prev) => ({ ...prev, submitted: true }));
  };

  return (
    <div className="min-h-screen bg-[#030303] text-[#F4F6FC] selection:bg-[#2A1245]/40 selection:text-[#F4F6FC] overflow-x-hidden font-sans">
      <div
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(158, 20, 40, 0.07), transparent 80%)`
        }}
      />

      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(158, 20, 40, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(158, 20, 40, 0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px"
          }}
        />
        <div className="absolute top-[-10%] left-[10%] w-[420px] h-[420px] rounded-full bg-[#2A1245]/15 blur-[130px] animate-pulse-glow" />
        <div className="absolute bottom-[10%] right-[5%] w-[380px] h-[380px] rounded-full bg-[#8A2BE2]/10 blur-[140px] animate-pulse-glow" />
      </div>

      <div className="fixed top-0 left-0 h-[2.5px] z-[60] bg-gradient-to-r from-[#8A2BE2] via-[#8A2BE2] to-rose-400 shadow-[0_0_12px_rgba(138, 43, 226,0.85)] transition-all duration-150" style={{ width: `${scrollProgress}%` }} /><header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#030303]/85 backdrop-blur-xl border-b border-[#8A2BE2]/20 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a href="#hero" className="flex items-center gap-2.5 group focus:outline-none">
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#8A2BE2] to-rose-900 p-[1px] shadow-[0_0_20px_rgba(158, 20, 40,0.35)]">
              <div className="w-full h-full rounded-[7px] bg-[#030303] flex items-center justify-center font-mono font-bold text-sm text-[#8A2BE2] group-hover:text-[#F4F6FC] transition-colors">
                SF
              </div>
            </div>
            <span className="font-bold tracking-wider text-base sm:text-lg text-[#F4F6FC]">
              SK <span className="text-[#8A2BE2]">FARDIN</span>
            </span>
          </a>

          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#F4F6FC]/75 hover:text-[#F4F6FC] transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#2A1245] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div className="hidden md:flex items-center gap-2.5">
            <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="p-2 rounded-lg bg-[#1E1E24] border border-white/10 text-[#F4F6FC]/75 hover:text-[#F4F6FC] hover:border-[#8A2BE2]/60 transition-all">
              <Github className="w-4 h-4" />
            </a>
            <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="p-2 rounded-lg bg-[#1E1E24] border border-white/10 text-[#F4F6FC]/75 hover:text-[#F4F6FC] hover:border-[#8A2BE2]/60 transition-all">
              <Linkedin className="w-4 h-4" />
            </a>
            <a href={portfolioData.personal.youtube} target="_blank" rel="noreferrer" aria-label="YouTube" className="p-2 rounded-lg bg-[#1E1E24] border border-white/10 text-[#F4F6FC]/75 hover:text-[#F4F6FC] hover:border-[#8A2BE2]/60 transition-all">
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a href={portfolioData.personal.instagram} target="_blank" rel="noreferrer" aria-label="Instagram" className="p-2 rounded-lg bg-[#1E1E24] border border-white/10 text-[#F4F6FC]/75 hover:text-[#F4F6FC] hover:border-[#8A2BE2]/60 transition-all"><InstagramIcon className="w-4 h-4" /></a>
          </div>

          <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label="Toggle Menu" className="md:hidden p-2 rounded-lg bg-[#1E1E24] border border-[#8A2BE2]/30 text-[#F4F6FC]">
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-[#1E1E24]/95 backdrop-blur-xl border-b border-[#8A2BE2]/25 px-6 py-5 space-y-3">
            {navLinks.map((link) => (
              <a key={link.href} href={link.href} onClick={() => setMobileMenuOpen(false)} className="block py-2 text-sm font-medium text-[#F4F6FC]/75 hover:text-[#F4F6FC]">
                {link.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <div className="pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-55"><svg className="doodle-float absolute top-28 right-[7%] w-16 h-16 text-[#8A2BE2]/35" viewBox="0 0 80 80" fill="none"><path className="doodle-stroke" d="M26 22L10 40L26 58M54 22L70 40L54 58M45 16L35 64" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/></svg><svg className="doodle-float-rev absolute top-[38%] left-[3%] w-20 h-20 text-[#8A2BE2]/40" viewBox="0 0 100 100" fill="none"><path className="doodle-stroke" d="M18 55C18 30 45 20 62 35C78 49 66 76 44 74C28 72 24 52 38 43C50 35 64 46 58 58" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/></svg><svg className="doodle-spin absolute top-[62%] right-[4%] w-14 h-14 text-[#8A2BE2]/30" viewBox="0 0 64 64" fill="none"><path d="M32 6L36 26L56 32L36 38L32 58L28 38L8 32L28 26L32 6Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/></svg><svg className="doodle-float absolute bottom-24 left-[8%] w-20 h-20 text-[#8A2BE2]/30" viewBox="0 0 80 80" fill="none"><polygon points="40,10 66,25 66,55 40,70 14,55 14,25" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round"/><polyline points="14,25 40,40 66,25" stroke="currentColor" strokeWidth="1.6"/><line x1="40" y1="40" x2="40" y2="70" stroke="currentColor" strokeWidth="1.6"/></svg><svg className="doodle-float-rev absolute top-[18%] left-[44%] w-28 h-8 text-[#8A2BE2]/35 hidden md:block" viewBox="0 0 140 30" fill="none"><path className="doodle-stroke" d="M4 18C28 6 46 26 70 14C94 4 114 24 136 12" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round"/></svg></div><div id="cursor-maroon-glow" className="pointer-events-none fixed top-0 left-0 w-[420px] h-[420px] rounded-full z-[2] hidden md:block transition-transform duration-150 ease-out" style={{ background: "radial-gradient(circle, rgba(138, 43, 226,0.13) 0%, rgba(158,20,40,0.05) 42%, transparent 70%)" }} /><main className="relative z-10">
        {/* HERO SECTION */}
        <section id="hero" className="min-h-screen flex flex-col justify-center pt-28 pb-16 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-6 hero-stagger">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#1E1E24]/90 border border-[#8A2BE2]/35 text-xs font-mono text-[#8A2BE2]">
                <span className="w-2 h-2 rounded-full bg-[#2A1245] animate-pulse" />
                <span>DIGITAL IDENTITY // B.TECH CSE • KOLKATA</span>
              </div>

              <div className="space-y-3">
                <h1 className="font-display-block text-6xl sm:text-8xl lg:text-[7.2rem] uppercase">
                  <span className="bg-gradient-to-r from-white via-white to-[#8A2BE2] bg-clip-text text-transparent">
                    {portfolioData.personal.displayName}
                  </span>
                </h1><svg className="w-48 sm:w-64 h-4 text-[#8A2BE2]/80 -mt-1" viewBox="0 0 240 16" fill="none"><path className="doodle-stroke" d="M3 11C55 3 115 15 175 6C202 3 222 8 237 10" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round"/></svg>
                <p className="font-sub-condensed text-2xl sm:text-3xl lg:text-4xl text-[#8A2BE2]">"{portfolioData.personal.tagline}"</p>
                <p className="text-sm sm:text-base font-medium text-[#F4F6FC]/75">{portfolioData.personal.title}</p>
              </div>

              <div className="h-8 flex items-center font-mono text-sm sm:text-base text-[#F4F6FC]/75">
                <span className="text-[#8A2BE2] mr-2">&gt;</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-5 ml-1 bg-[#2A1245] animate-pulse" />
              </div>

              <p className="text-[#F4F6FC]/75 text-sm sm:text-base max-w-2xl leading-relaxed">
                Exploring the intersection of software engineering, artificial intelligence, embedded hardware innovation, and 3D creative technology at Adamas University.
              </p>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a href="#projects" className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8A2BE2] to-rose-700 hover:from-[#7A0E1E] hover:to-rose-600 text-[#F4F6FC] font-semibold text-sm shadow-[0_0_30px_rgba(158, 20, 40,0.4)] transition-all flex items-center gap-2">
                  <span>View My Projects</span>
                  <FolderGit2 className="w-4 h-4" />
                </a>
                <a href="#contact" className="px-6 py-3.5 rounded-xl bg-[#1E1E24]/90 hover:bg-[#16070B] border border-[#8A2BE2]/40 hover:border-[#8A2BE2] text-[#F4F6FC] font-semibold text-sm transition-all flex items-center gap-2">
                  <span>Contact Me</span>
                  <Mail className="w-4 h-4 text-[#8A2BE2]" />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#1E1E24]/80 backdrop-blur-xl border border-[#8A2BE2]/30 p-6 shadow-[0_0_60px_rgba(158,20,40,0.22)] animate-float-slow">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-rose-500/60" />
                    <span className="w-3 h-3 rounded-full bg-red-500/40" />
                    <span className="w-3 h-3 rounded-full bg-zinc-700" />
                  </div>
                  <span className="text-[11px] font-mono text-[#F4F6FC]/75">fardin@dev-identity:~</span>
                </div>
                <div className="font-mono text-xs sm:text-sm space-y-2.5 leading-relaxed">
                  <p className="text-zinc-500">// Core Developer Profile</p>
                  <p><span className="text-[#8A2BE2]">const</span> <span className="text-[#F4F6FC]">developer</span> = {"{"}</p>
                  <p className="pl-4"><span className="text-[#F4F6FC]/75">name:</span> <span className="text-emerald-300">"SK Fardin"</span>,</p>
                  <p className="pl-4"><span className="text-[#F4F6FC]/75">degree:</span> <span className="text-emerald-300">"B.Tech CSE"</span>,</p>
                  <p className="pl-4"><span className="text-[#F4F6FC]/75">university:</span> <span className="text-emerald-300">"Adamas University"</span>,</p>
                  <p className="pl-4"><span className="text-[#F4F6FC]/75">focus:</span> [<span className="text-rose-300">"Software"</span>, <span className="text-rose-300">"AI"</span>, <span className="text-rose-300">"IoT"</span>, <span className="text-rose-300">"3D Art"</span>],</p>
                  <p className="pl-4"><span className="text-[#F4F6FC]/75">motto:</span> <span className="text-amber-200">"Building ideas into reality."</span></p>
                  <p>{"};"}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <a href="#about" className="flex flex-col items-center gap-1.5 text-xs font-mono text-[#F4F6FC]/75 hover:text-[#8A2BE2]">
              <span>SCROLL TO EXPLORE</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-[#8A2BE2]" />
            </a>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section id="about" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">01 // IDENTITY & VISION</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">About <span className="text-[#8A2BE2]">Me</span></h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-7 rounded-2xl bg-[#1E1E24]/75 backdrop-blur-xl border border-white/10 p-6 sm:p-8 space-y-5">
              {portfolioData.personal.aboutParagraphs.map((paragraph, idx) => (
                <p key={idx} className="text-[#F4F6FC]/75 text-sm sm:text-base leading-relaxed">{paragraph}</p>
              ))}
            </div>

            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#120609] to-[#0A0406] border border-[#8A2BE2]/35 overflow-hidden">
              <div className="relative h-96 w-full bg-gradient-to-b from-[#161616] via-[#1E1E24] to-[#161616] overflow-hidden border-b border-white/10 flex items-end justify-center select-none group"><div aria-hidden="true" className="absolute inset-0 flex items-center justify-center pointer-events-none z-0"><span className="font-display-block text-[6.8rem] sm:text-[7.8rem] tracking-tighter text-[#8A2BE2] uppercase leading-none drop-shadow-[0_0_28px_rgba(138,43,226,0.45)] group-hover:scale-105 transition-transform duration-700">FARDIN</span></div><span className="absolute top-4 left-4 z-20 font-mono text-[10px] tracking-[0.22em] uppercase text-[#F4F6FC]/70">BUILDER // CREATOR</span><span className="absolute top-4 right-4 z-20 font-mono text-[10px] tracking-[0.22em] uppercase text-[#8A2BE2] font-semibold">KOLKATA, IN</span>{!profileImgError ? (<img src="/fardin-cutout.png" alt="SK Fardin" onError={() => setProfileImgError(true)} className="relative z-10 h-[92%] w-auto max-w-none object-contain object-bottom drop-shadow-[0_14px_28px_rgba(0,0,0,0.85)] group-hover:scale-[1.03] transition-transform duration-500" />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#8A2BE2]/30 to-[#030303]">
                    <span className="text-4xl font-bold text-[#8A2BE2]">SF</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0A0406] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6">
                  <h3 className="text-2xl font-bold text-[#F4F6FC]">{portfolioData.personal.name}</h3>
                  <p className="text-xs text-[#8A2BE2] font-medium">B.Tech CSE Undergraduate</p>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4F6FC]/75">Location</span>
                    <span className="text-[#F4F6FC] font-medium flex items-center gap-1"><MapPin className="w-3.5 h-3.5 text-[#8A2BE2]" />Kolkata, India</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4F6FC]/75">University</span>
                    <span className="text-[#F4F6FC] font-medium">Adamas University</span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4F6FC]/75">GitHub</span>
                    <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="text-[#8A2BE2] hover:underline font-mono text-xs">@{portfolioData.personal.githubUsername}</a>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#F4F6FC]/75">YouTube</span>
                    <a href={portfolioData.personal.youtube} target="_blank" rel="noreferrer" className="text-[#8A2BE2] hover:underline font-mono text-xs">{portfolioData.personal.youtubeHandle}</a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SKILLS SECTION */}
        <section id="skills" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">02 // TECHNICAL STACK & TOOLS</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">Technologies & <span className="text-[#8A2BE2]">Creative Tools</span></h2>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.skills.map((group) => (
              <div key={group.category} className="rounded-2xl bg-[#1E1E24]/80 border border-white/10 hover:border-[#8A2BE2]/60 hover:-translate-y-1.5 hover:shadow-[0_12px_35px_rgba(158,20,40,0.18)] p-6 transition-all duration-300">
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2.5 rounded-xl bg-[#2A1245]/15 border border-[#8A2BE2]/30">{getSkillIcon(group.icon)}</div>
                  <div>
                    <h3 className="font-bold text-base text-[#F4F6FC]">{group.category}</h3>
                    <p className="text-[11px] text-[#F4F6FC]/75">{group.subtitle}</p>
                  </div>
                </div>
                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 rounded-lg bg-[#030303] border border-white/10 hover:border-[#8A2BE2]/60 hover:text-[#F4F6FC] hover:scale-105 transition-all duration-200 cursor-default text-xs font-medium text-zinc-200">{tech}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS SECTION (BLIND STICK PHOTO + GOOGLE DRIVE DEMO VIDEO) */}
        <section id="projects" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">03 // ENGINEERING & BUILDS</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">Featured <span className="text-[#8A2BE2]">Projects</span></h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {portfolioData.projects.map((project) => (
              <article key={project.id} className="group rounded-2xl bg-[#1E1E24]/85 border border-white/10 hover:border-[#8A2BE2]/65 hover:-translate-y-1.5 hover:shadow-[0_16px_45px_rgba(158,20,40,0.22)] overflow-hidden transition-all duration-300 flex flex-col justify-between">
                <div>
                  <div className={`relative ${project.image ? "h-64" : "h-48"} bg-gradient-to-br ${project.accentGradient} p-6 flex flex-col justify-between border-b border-white/10 overflow-hidden`}>
                    {project.image && (
                      <>
                        <img src={project.image} alt={project.title} className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700" />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0406] via-[#0A0406]/55 to-black/40" />
                      </>
                    )}

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/65 backdrop-blur-md border border-[#8A2BE2]/40 text-[#8A2BE2]">PROJECT {project.id}</span>
                      <div className="flex flex-wrap items-center gap-2">
                        {project.image && (
                          <button
                            type="button"
                            onClick={() =>
                              setActivePreview({
                                tag: `${project.category} • Prototype Photo`,
                                title: project.title,
                                description: project.description,
                                image: project.image
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-black/75 hover:bg-white/20 backdrop-blur-md border border-white/20 text-[#F4F6FC] transition-colors"
                          >
                            <Eye className="w-3.5 h-3.5" />
                            <span>Photo</span>
                          </button>
                        )}
                        {project.videoEmbed && (
                          <button
                            type="button"
                            onClick={() =>
                              setActivePreview({
                                tag: `${project.category} • Demo Video`,
                                title: project.title,
                                description: project.description,
                                videoEmbed: project.videoEmbed
                              })
                            }
                            className="inline-flex items-center gap-1 text-xs font-medium px-2.5 py-1 rounded-full bg-[#2A1245] hover:bg-[#7A0E1E] text-[#F4F6FC] shadow-[0_0_15px_rgba(158, 20, 40,0.5)] transition-colors"
                          >
                            <Film className="w-3.5 h-3.5" />
                            <span>Watch Video</span>
                          </button>
                        )}
                        <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-[#030303]/85 border border-white/10 text-[#F4F6FC]/75">
                          <Clock className="w-3.5 h-3.5 text-[#8A2BE2]" />
                          {project.status}
                        </span>
                      </div>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs font-mono text-rose-300 uppercase tracking-wider">{project.category}</p>
                      <h3 className="text-2xl font-bold text-[#F4F6FC] mt-1">{project.title}</h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-5">
                    <p className="text-sm sm:text-base text-[#F4F6FC]/75 leading-relaxed">{project.description}</p>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F6FC]/75 mb-2.5">Key Focus & Features</h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {project.features.map((feat) => (
                          <li key={feat} className="flex items-start gap-2 text-xs sm:text-sm text-[#F4F6FC]/75">
                            <CheckCircle2 className="w-4 h-4 text-[#8A2BE2] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#F4F6FC]/75 mb-2.5">Technologies & Components</h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span key={tech} className="px-2.5 py-1 rounded-md bg-[#030303] border border-[#8A2BE2]/25 text-xs font-mono text-[#8A2BE2]">{tech}</span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 bg-[#030303]/60 border-t border-white/10 flex items-center justify-between">
                  <a href={project.githubUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#F4F6FC] hover:text-[#8A2BE2]">
                    <Github className="w-4 h-4 text-[#8A2BE2]" />
                    <span>GitHub Profile</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                  <span className="text-[11px] font-mono text-[#F4F6FC]/75">@SKFARDIN86</span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* CREATIVE LAB SECTION */}
        <section id="creative-lab" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">04 // BEYOND CODE</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">Creative <span className="text-[#8A2BE2]">Lab</span></h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {portfolioData.creativeLab.map((item) => (
              <div key={item.id} className={`${item.aspect} group rounded-2xl bg-[#1E1E24] border border-[#8A2BE2]/25 hover:border-[#8A2BE2]/70 overflow-hidden flex flex-col justify-between`}>
                <div className="relative overflow-hidden border-b border-white/10">
                  <CreativeArtVisual item={item} />
                  <button onClick={() => setActivePreview(item)} className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/70 hover:bg-[#2A1245] border border-white/15 text-xs font-medium text-[#F4F6FC] flex items-center gap-1.5">
                    <Eye className="w-3.5 h-3.5" />
                    <span>{item.image ? "Full View" : "Preview"}</span>
                  </button>
                </div>
                <div className="p-6">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#8A2BE2]">{item.tag}</span>
                  <h3 className="text-lg sm:text-xl font-bold text-[#F4F6FC] mt-1">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-[#F4F6FC]/75 mt-1.5">{item.description}</p>
                  {item.link && (
                    <a href={item.link} target="_blank" rel="noreferrer" className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#8A2BE2] hover:text-[#F4F6FC]">
                      <YoutubeIcon className="w-4 h-4 text-red-400" />
                      <span>{item.linkLabel}</span>
                      <ExternalLink className="w-3.5 h-3.5" />
                    </a>
                  )}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section id="education" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">05 // ACADEMIC BACKGROUND</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide"><span className="text-[#8A2BE2]">Education</span></h2>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-[#8A2BE2]/40 max-w-4xl">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#2A1245]" />
            <div className="rounded-2xl bg-[#1E1E24]/85 border border-[#8A2BE2]/35 p-6 sm:p-8 flex flex-wrap items-start justify-between gap-4">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-[#2A1245]/15 border border-[#8A2BE2]/35 hidden sm:block">
                  <GraduationCap className="w-6 h-6 text-[#8A2BE2]" />
                </div>
                <div>
                  <span className="text-xs font-mono uppercase text-[#8A2BE2]">Undergraduate Degree</span>
                  <h3 className="text-xl sm:text-2xl font-bold text-[#F4F6FC] mt-1">Adamas University</h3>
                  <p className="text-sm sm:text-base font-medium text-zinc-200 mt-1">Bachelor of Technology (B.Tech) — Computer Science and Engineering (CSE)</p>
                  <p className="text-xs sm:text-sm text-[#F4F6FC]/75 flex items-center gap-1.5 mt-2"><MapPin className="w-4 h-4 text-[#8A2BE2]" />Kolkata, West Bengal, India</p>
                </div>
              </div>
              <span className="px-3.5 py-1.5 rounded-full bg-[#030303] border border-[#8A2BE2]/35 text-xs font-mono text-[#8A2BE2]">Currently Pursuing</span>
            </div>
          </div>
        </section>

        {/* MILESTONES SECTION */}
        <section id="achievements" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">06 // EXPERIENCE & GROWTH</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">Hackathons, Milestones & <span className="text-[#8A2BE2]">Certifications</span></h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {portfolioData.milestones.map((item, idx) => (
              <div key={idx} className="rounded-2xl bg-[#1E1E24]/80 border border-white/10 p-6">
                <div className="flex items-center justify-between gap-2 mb-3">
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#8A2BE2]"><Award className="w-4 h-4 text-[#8A2BE2]" />{item.type}</span>
                  <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#030303] border border-white/10 text-[#F4F6FC]/75">{item.editableNote}</span>
                </div>
                <h3 className="text-lg font-bold text-[#F4F6FC]">{item.title}</h3>
                <p className="text-xs text-[#8A2BE2] mt-0.5">{item.organization}</p>
                <p className="text-sm text-[#F4F6FC]/75 mt-3 leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#8A2BE2]">07 // CONNECT</span>
            <h2 className="font-sub-condensed text-4xl sm:text-5xl mt-2 tracking-wide">Get In <span className="text-[#8A2BE2]">Touch</span></h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#1E1E24]/85 border border-[#8A2BE2]/30 p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-[#F4F6FC]">SK Fardin</h3>
                  <p className="text-sm text-[#F4F6FC]/75 mt-1">Open to project collaborations, hackathons, creative experiments, and tech discussions.</p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2 p-3.5 rounded-xl bg-[#030303] border border-white/10">
                    <a href={getGmailComposeUrl("Hello SK Fardin")} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 min-w-0 flex-1">
                      <div className="p-2.5 rounded-lg bg-[#2A1245]/15 text-[#8A2BE2]"><Mail className="w-4 h-4" /></div>
                      <div className="min-w-0">
                        <p className="text-[11px] font-mono text-[#F4F6FC]/75">EMAIL (OPEN GMAIL)</p>
                        <p className="text-sm text-[#F4F6FC] truncate">{portfolioData.personal.email}</p>
                      </div>
                    </a>
                    <button type="button" onClick={handleCopyEmail} className="px-2.5 py-1.5 rounded-lg bg-[#1E1E24] border border-white/10 text-xs font-mono text-[#8A2BE2] flex items-center gap-1">
                      {copiedEmail ? <><Check className="w-3.5 h-3.5 text-emerald-400" /><span>Copied</span></> : <><Copy className="w-3.5 h-3.5" /><span>Copy</span></>}
                    </button>
                  </div>

                  <a href={portfolioData.personal.github} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#030303] border border-white/10">
                    <div className="p-2.5 rounded-lg bg-[#2A1245]/15 text-[#8A2BE2]"><Github className="w-4 h-4" /></div>
                    <div>
                      <p className="text-[11px] font-mono text-[#F4F6FC]/75">GITHUB</p>
                      <p className="text-sm text-[#F4F6FC]">github.com/{portfolioData.personal.githubUsername}</p>
                    </div>
                  </a>

                  <a href={portfolioData.personal.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#030303] border border-white/10">
                    <div className="p-2.5 rounded-lg bg-[#2A1245]/15 text-[#8A2BE2]"><Linkedin className="w-4 h-4" /></div>
                    <div>
                      <p className="text-[11px] font-mono text-[#F4F6FC]/75">LINKEDIN</p>
                      <p className="text-sm text-[#F4F6FC]">in/sk-fardin-a646133bb</p>
                    </div>
                  </a>

                  <a href={portfolioData.personal.youtube} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#030303] border border-white/10">
                    <div className="p-2.5 rounded-lg bg-[#2A1245]/15 text-[#8A2BE2]"><YoutubeIcon className="w-4 h-4" /></div>
                    <div>
                      <p className="text-[11px] font-mono text-[#F4F6FC]/75">YOUTUBE</p>
                      <p className="text-sm text-[#F4F6FC]">youtube.com/@redtemp</p>
                    </div>
                  </a>

                  <a href={portfolioData.personal.instagram} target="_blank" rel="noreferrer" className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#030303] border border-white/10 hover:border-[#8A2BE2]/60 transition-all">
                    <div className="p-2.5 rounded-lg bg-[#2A1245]/15 text-[#8A2BE2]"><InstagramIcon className="w-4 h-4" /></div>
                    <div>
                      <p className="text-[11px] font-mono text-[#F4F6FC]/75">INSTAGRAM</p>
                      <p className="text-sm text-[#F4F6FC]">instagram.com/fard1n</p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#1E1E24]/85 border border-white/10 p-6 sm:p-8">
              <h3 className="text-lg font-bold text-[#F4F6FC] mb-6">Send a Message</h3>
              {contactState.submitted ? (
                <div className="p-6 rounded-xl bg-[#030303] border border-[#8A2BE2]/40 space-y-3">
                  <p className="text-base font-semibold text-[#F4F6FC]">Gmail Compose Opened!</p>
                  <p className="text-sm text-[#F4F6FC]/75">Your message is pre-filled for {portfolioData.personal.email}.</p>
                  <div className="flex flex-wrap gap-3">
                    <a href={getGmailComposeUrl(`Portfolio Message from ${contactState.name || "Visitor"}`, `Name: ${contactState.name}\nEmail: ${contactState.email}\n\nMessage:\n${contactState.message}`)} target="_blank" rel="noreferrer" className="px-4 py-2 rounded-xl bg-[#2A1245] text-[#F4F6FC] text-xs font-semibold">Open Gmail Again</a>
                    <button type="button" onClick={() => setContactState({ name: "", email: "", message: "", submitted: false })} className="px-4 py-2 rounded-xl bg-[#1E1E24] border border-white/10 text-xs text-[#F4F6FC]/75">Reset</button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#F4F6FC]/75 mb-1.5">YOUR NAME</label>
                      <input type="text" required value={contactState.name} onChange={(e) => setContactState({ ...contactState, name: e.target.value })} placeholder="Enter your name" className="w-full px-4 py-3 rounded-xl bg-[#030303] border border-white/10 focus:border-[#8A2BE2] focus:outline-none text-sm text-[#F4F6FC]" />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#F4F6FC]/75 mb-1.5">YOUR EMAIL</label>
                      <input type="email" required value={contactState.email} onChange={(e) => setContactState({ ...contactState, email: e.target.value })} placeholder="you@example.com" className="w-full px-4 py-3 rounded-xl bg-[#030303] border border-white/10 focus:border-[#8A2BE2] focus:outline-none text-sm text-[#F4F6FC]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-[#F4F6FC]/75 mb-1.5">MESSAGE</label>
                    <textarea rows={4} required value={contactState.message} onChange={(e) => setContactState({ ...contactState, message: e.target.value })} placeholder="Write your message..." className="w-full px-4 py-3 rounded-xl bg-[#030303] border border-white/10 focus:border-[#8A2BE2] focus:outline-none text-sm text-[#F4F6FC] resize-none" />
                  </div>
                  <button type="submit" className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8A2BE2] to-rose-700 text-[#F4F6FC] font-semibold text-sm inline-flex items-center gap-2">
                    <span>Send via Gmail</span>
                    <Send className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      <footer className="relative z-10 border-t border-white/10 bg-[#030303]/90 py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left">
            <p className="text-sm font-semibold text-[#F4F6FC]">Designed & Built by SK Fardin</p>
            <p className="text-xs text-[#8A2BE2]">"{portfolioData.personal.finalTagline}"</p>
          </div>
          <p className="text-xs text-[#F4F6FC]/75">© {new Date().getFullYear()} SK Fardin. All rights reserved.</p>
        </div>
      </footer><button type="button" onClick={toggleSound} aria-label="Toggle UI Sounds" title={soundOn ? "Mute UI Sounds" : "Enable UI Sounds"} className={`fixed bottom-6 left-6 z-40 inline-flex items-center gap-2 px-3.5 py-2.5 rounded-full backdrop-blur-xl border text-xs font-mono transition-all duration-300 shadow-[0_8px_25px_rgba(0,0,0,0.6)] ${soundOn ? "bg-[#2A1245]/90 border-[#8A2BE2]/60 text-[#F4F6FC] shadow-[0_0_20px_rgba(138, 43, 226,0.28)]" : "bg-[#1E1E24]/85 border-white/10 text-[#F4F6FC]/75 hover:border-[#8A2BE2]/50 hover:text-[#F4F6FC]"}`}>{soundOn ? <><Volume2 className="w-4 h-4 text-[#8A2BE2]" /><span className="hidden sm:inline">SFX ON</span></> : <><VolumeX className="w-4 h-4 text-[#F4F6FC]/75" /><span className="hidden sm:inline">SFX OFF</span></>}</button><MiniBot />

      {/* LIGHTBOX MODAL FOR PHOTO & GOOGLE DRIVE VIDEO */}
      {activePreview && (
        <div onClick={() => setActivePreview(null)} className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4">
          <div onClick={(e) => e.stopPropagation()} className="max-w-3xl w-full rounded-2xl bg-[#1E1E24] border border-[#8A2BE2]/50 overflow-hidden shadow-[0_0_60px_rgba(158, 20, 40,0.3)]">
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="text-xs font-mono text-[#8A2BE2]">{activePreview.tag}</span>
              <button onClick={() => setActivePreview(null)} className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-[#F4F6FC]/75">
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-[65vh] max-h-[600px] bg-[#030303]">
              <CreativeArtVisual item={activePreview} />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-[#F4F6FC]">{activePreview.title}</h3>
              <p className="text-sm text-[#F4F6FC]/75 mt-2">{activePreview.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}


