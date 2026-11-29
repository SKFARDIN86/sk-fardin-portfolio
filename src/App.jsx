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
  Eye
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

// ============================================================================
// EDITABLE PORTFOLIO DATA CONFIGURATION
// ============================================================================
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
      status: "Ongoing Project",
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
        "Emergency alert concept"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-purple-600/30 via-indigo-900/20 to-[#11111A]"
    },
    {
      id: "02",
      title: "Odoo Hackathon Web Project",
      category: "Web Development / Hackathon",
      status: "Hackathon Build",
      description:
        "A collaborative web development project developed as part of the Odoo x Adamas University hackathon, focusing on rapid prototyping and team-driven web architecture.",
      technologies: ["React", "Vite", "JavaScript", "CSS"],
      features: [
        "Collaborative team development",
        "Modern React + Vite frontend architecture",
        "Responsive interface prototyping"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-violet-600/30 via-fuchsia-900/20 to-[#11111A]"
    },
    {
      id: "03",
      title: "CozyNotes",
      category: "Mobile Application Development",
      status: "App Project",
      description:
        "A cozy and minimal note-taking application with a visually appealing interface and local data storage.",
      technologies: ["React Native", "Expo", "SQLite"],
      features: [
        "Note creation and management",
        "Local database storage",
        "Minimal and cozy user interface"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-indigo-600/30 via-purple-900/20 to-[#11111A]"
    },
    {
      id: "04",
      title: "Local AI Voice Assistant",
      category: "Artificial Intelligence / Experimental Development",
      status: "Experimental",
      description:
        "An experimental local AI voice assistant project exploring voice interaction, AI integration and backend development.",
      technologies: ["Python", "FastAPI", "Uvicorn", "AI API Integration"],
      features: [
        "Voice interaction pipeline exploration",
        "FastAPI & Uvicorn asynchronous backend",
        "Modular AI API integration"
      ],
      githubUrl: "https://github.com/SKFARDIN86",
      accentGradient: "from-purple-500/30 via-slate-900/40 to-[#11111A]"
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
        "Hard-surface modeling, lighting studies, and atmospheric render experiments crafted in Blender. [Add your render image in public/]",
      aspect: "lg:col-span-5",
      image: null,
      visualTheme: "blender"
    },
    {
      id: "art-03",
      title: "Cinematic Compositions",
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
      editableNote: "Ongoing Development"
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
      organization: "Editable Placeholder Card",
      description:
        "Space reserved for verified technical certifications, university workshops, and developer bootcamps.",
      editableNote: "Editable Slot"
    }
  ]
};

// ============================================================================
// CREATIVE LAB VISUAL RENDERER (REAL IMAGE OR PLACEHOLDER)
// ============================================================================
const CreativeArtVisual = ({ item }) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (item.image && !imgFailed) {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-[#08080D] overflow-hidden">
        <img
          src={item.image}
          alt={item.title}
          onError={() => setImgFailed(true)}
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#11111A] via-transparent to-black/20 opacity-70" />
      </div>
    );
  }

  if (item.visualTheme === "blender") {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-gradient-to-br from-[#161229] via-[#0d0b18] to-[#1e1338] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 opacity-25"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139,92,246,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(139,92,246,0.25) 1px, transparent 1px)",
            backgroundSize: "32px 32px",
            transform: "perspective(500px) rotateX(45deg) scale(1.4)"
          }}
        />
        <div className="relative z-10 flex flex-col items-center">
          <div className="w-24 h-24 rounded-2xl border border-purple-400/40 bg-purple-500/10 backdrop-blur-md rotate-12 flex items-center justify-center shadow-[0_0_50px_rgba(139,92,246,0.3)] group-hover:rotate-45 transition-transform duration-700">
            <div className="w-14 h-14 rounded-xl border border-purple-300/60 bg-gradient-to-tr from-purple-600/40 to-fuchsia-400/20 -rotate-12" />
          </div>
          <span className="mt-5 text-[11px] font-mono tracking-widest uppercase text-purple-300/80 bg-black/50 px-3 py-1 rounded-full border border-purple-500/30">
            Blender Render Slot • Placeholder
          </span>
        </div>
      </div>
    );
  }

  if (item.visualTheme === "cinema") {
    return (
      <div className="relative w-full h-full min-h-[280px] bg-gradient-to-br from-[#0c0c14] via-[#18122b] to-[#0f0d1a] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-4 border border-purple-400/20 pointer-events-none flex flex-col justify-between p-3">
          <div className="flex justify-between text-[10px] font-mono text-purple-300/60">
            <span>REC ● 24FPS</span>
            <span>35MM ANAMORPHIC</span>
          </div>
          <div className="self-center w-20 h-20 rounded-full border border-dashed border-purple-400/40 flex items-center justify-center">
            <div className="w-2 h-2 rounded-full bg-purple-400" />
          </div>
          <div className="flex justify-between text-[10px] font-mono text-purple-300/60">
            <span>ISO 800</span>
            <span>SCENE_03.EXR</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative w-full h-full min-h-[280px] bg-gradient-to-r from-[#110e1f] via-[#1b1333] to-[#0e0c18] flex flex-col items-center justify-center p-6 overflow-hidden">
      <div className="w-full max-w-md space-y-2.5 opacity-85">
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-purple-400 w-10">V2</span>
          <div className="h-5 flex-1 rounded bg-purple-500/20 border border-purple-400/40 flex items-center px-2 text-[10px] font-mono text-purple-200">
            COLOR_GRADE_LUT.CUBE
          </div>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-purple-400 w-10">V1</span>
          <div className="h-6 w-2/3 rounded bg-indigo-500/25 border border-indigo-400/40 flex items-center px-2 text-[10px] font-mono text-indigo-200">
            YOUTUBE_REDTEMP_EDIT.MP4
          </div>
          <div className="h-6 flex-1 rounded bg-fuchsia-500/20 border border-fuchsia-400/40" />
        </div>
        <div className="flex items-center gap-2">
          <span className="text-[10px] font-mono text-purple-400 w-10">A1</span>
          <div className="h-5 w-full rounded bg-purple-900/30 border border-purple-500/30 flex items-center px-2 text-[10px] font-mono text-zinc-400">
            SFX_AND_AMBIENT_MIX.WAV
          </div>
        </div>
      </div>
      <span className="mt-5 text-[11px] font-mono tracking-widest uppercase text-purple-300/80 bg-black/50 px-3 py-1 rounded-full border border-purple-500/30">
        YouTube Channel • @redtemp
      </span>
    </div>
  );
};

// ============================================================================
// MAIN PORTFOLIO APPLICATION
// ============================================================================
export default function App() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: -500, y: -500 });
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedText, setDisplayedText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [activePreview, setActivePreview] = useState(null);
  const [profileImgError, setProfileImgError] = useState(false);
  const [contactState, setContactState] = useState({
    name: "",
    email: "",
    message: "",
    submitted: false
  });

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 30);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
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
      case "code":
        return <Code2 className="w-5 h-5 text-[#A78BFA]" />;
      case "terminal":
        return <Terminal className="w-5 h-5 text-[#A78BFA]" />;
      case "layers":
        return <Layers className="w-5 h-5 text-[#A78BFA]" />;
      case "sliders":
        return <Sliders className="w-5 h-5 text-[#A78BFA]" />;
      case "cpu":
        return <Cpu className="w-5 h-5 text-[#A78BFA]" />;
      default:
        return <Sparkles className="w-5 h-5 text-[#A78BFA]" />;
    }
  };

  const handleContactSubmit = (e) => {
    e.preventDefault();
    setContactState((prev) => ({ ...prev, submitted: true }));
  };

  return (
    <div className="min-h-screen bg-[#08080D] text-white selection:bg-[#8B5CF6]/40 selection:text-white overflow-x-hidden font-sans">
      {/* Subtle Desktop Cursor Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-30 hidden lg:block transition-opacity duration-300"
        style={{
          background: `radial-gradient(550px circle at ${mousePos.x}px ${mousePos.y}px, rgba(139, 92, 246, 0.07), transparent 80%)`
        }}
      />

      {/* Ambient Background Grid & Glow Orbs */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div
          className="absolute inset-0 opacity-[0.14]"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(139, 92, 246, 0.15) 1px, transparent 1px), linear-gradient(to bottom, rgba(139, 92, 246, 0.15) 1px, transparent 1px)",
            backgroundSize: "48px 48px"
          }}
        />
        <div className="absolute top-[-10%] left-[10%] w-[420px] h-[420px] rounded-full bg-[#8B5CF6]/15 blur-[130px]" />
        <div className="absolute bottom-[10%] right-[5%] w-[380px] h-[380px] rounded-full bg-[#A78BFA]/10 blur-[140px]" />
      </div>

      {/* ====================================================================
          NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
          scrolled
            ? "bg-[#08080D]/85 backdrop-blur-xl border-b border-[#8B5CF6]/20 py-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
            : "bg-transparent py-5"
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 sm:px-8 flex items-center justify-between">
          <a
            href="#hero"
            className="flex items-center gap-2.5 group focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-[#8B5CF6] to-purple-900 p-[1px] shadow-[0_0_20px_rgba(139,92,246,0.35)]">
              <div className="w-full h-full rounded-[7px] bg-[#08080D] flex items-center justify-center font-mono font-bold text-sm text-[#A78BFA] group-hover:text-white transition-colors">
                SF
              </div>
            </div>
            <span className="font-bold tracking-wider text-base sm:text-lg text-white">
              SK <span className="text-[#A78BFA]">FARDIN</span>
            </span>
          </a>

          {/* Desktop Nav */}
          <nav className="hidden md:flex items-center gap-7">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-[#A1A1AA] hover:text-white transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-[2px] after:bg-[#8B5CF6] hover:after:w-full after:transition-all after:duration-300"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Desktop Social Quick Actions */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub Profile"
              className="p-2 rounded-lg bg-[#11111A] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#8B5CF6]/60 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn Profile"
              className="p-2 rounded-lg bg-[#11111A] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#8B5CF6]/60 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube Channel"
              className="p-2 rounded-lg bg-[#11111A] border border-white/10 text-[#A1A1AA] hover:text-white hover:border-[#8B5CF6]/60 hover:shadow-[0_0_15px_rgba(139,92,246,0.25)] transition-all"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            aria-label="Toggle Menu"
            className="md:hidden p-2 rounded-lg bg-[#11111A] border border-[#8B5CF6]/30 text-white"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile Dropdown */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-[#11111A]/95 backdrop-blur-xl border-b border-[#8B5CF6]/25 px-6 py-5 space-y-3">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2 text-sm font-medium text-[#A1A1AA] hover:text-white transition-colors"
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-white/10 flex items-center gap-4">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#A78BFA]"
              >
                <Github className="w-4 h-4" /> GitHub
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#A78BFA]"
              >
                <Linkedin className="w-4 h-4" /> LinkedIn
              </a>
              <a
                href={portfolioData.personal.youtube}
                target="_blank"
                rel="noreferrer"
                className="flex items-center gap-1.5 text-xs text-[#A78BFA]"
              >
                <YoutubeIcon className="w-4 h-4" /> YouTube
              </a>
            </div>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ====================================================================
            HERO SECTION
        ==================================================================== */}
        <section
          id="hero"
          className="min-h-screen flex flex-col justify-center pt-28 pb-16 px-5 sm:px-8 max-w-7xl mx-auto"
        >
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            {/* Left Column: Identity & CTAs */}
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#11111A]/90 border border-[#8B5CF6]/35 text-xs font-mono text-[#A78BFA] shadow-[0_0_25px_rgba(139,92,246,0.15)]">
                <span className="w-2 h-2 rounded-full bg-[#8B5CF6] animate-pulse" />
                <span>DIGITAL IDENTITY // B.TECH CSE • KOLKATA</span>
              </div>

              <div className="space-y-3">
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08]">
                  <span className="bg-gradient-to-r from-white via-white to-[#A78BFA] bg-clip-text text-transparent">
                    {portfolioData.personal.displayName}
                  </span>
                </h1>

                <p className="text-xl sm:text-2xl font-semibold text-[#A78BFA] tracking-tight">
                  "{portfolioData.personal.tagline}"
                </p>

                <p className="text-sm sm:text-base font-medium text-zinc-300">
                  {portfolioData.personal.title}
                </p>
              </div>

              {/* Typing Animation Bar */}
              <div className="h-8 flex items-center font-mono text-sm sm:text-base text-[#A1A1AA]">
                <span className="text-[#8B5CF6] mr-2">&gt;</span>
                <span>{displayedText}</span>
                <span className="inline-block w-2 h-5 ml-1 bg-[#8B5CF6] animate-pulse" />
              </div>

              <p className="text-[#A1A1AA] text-sm sm:text-base max-w-2xl leading-relaxed">
                Exploring the intersection of software engineering, artificial intelligence,
                embedded hardware innovation, and 3D creative technology at Adamas University.
              </p>

              {/* Hero Buttons & Social Links */}
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <a
                  href="#projects"
                  className="px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-purple-700 hover:from-[#7C3AED] hover:to-purple-600 text-white font-semibold text-sm shadow-[0_0_30px_rgba(139,92,246,0.4)] hover:shadow-[0_0_40px_rgba(139,92,246,0.65)] transition-all duration-300 flex items-center gap-2"
                >
                  <span>View My Projects</span>
                  <FolderGit2 className="w-4 h-4" />
                </a>

                <a
                  href="#contact"
                  className="px-6 py-3.5 rounded-xl bg-[#11111A]/90 hover:bg-[#181826] border border-[#8B5CF6]/40 hover:border-[#A78BFA] text-white font-semibold text-sm transition-all duration-300 flex items-center gap-2"
                >
                  <span>Contact Me</span>
                  <Mail className="w-4 h-4 text-[#A78BFA]" />
                </a>

                <div className="flex items-center gap-2.5 ml-1">
                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="GitHub"
                    className="p-3 rounded-xl bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="LinkedIn"
                    className="p-3 rounded-xl bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-all"
                  >
                    <Linkedin className="w-5 h-5" />
                  </a>
                  <a
                    href={portfolioData.personal.youtube}
                    target="_blank"
                    rel="noreferrer"
                    aria-label="YouTube"
                    className="p-3 rounded-xl bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-all"
                  >
                    <YoutubeIcon className="w-5 h-5" />
                  </a>
                </div>
              </div>
            </div>

            {/* Right Column: Developer Identity HUD Visual */}
            <div className="lg:col-span-5">
              <div className="relative rounded-2xl bg-[#11111A]/80 backdrop-blur-xl border border-[#8B5CF6]/30 p-6 shadow-[0_0_60px_rgba(139,92,246,0.16)]">
                <div className="flex items-center justify-between pb-4 mb-5 border-b border-white/10">
                  <div className="flex items-center gap-2">
                    <span className="w-3 h-3 rounded-full bg-purple-500/60" />
                    <span className="w-3 h-3 rounded-full bg-indigo-500/40" />
                    <span className="w-3 h-3 rounded-full bg-zinc-700" />
                  </div>
                  <span className="text-[11px] font-mono text-[#A1A1AA]">
                    fardin@dev-identity:~
                  </span>
                </div>

                <div className="font-mono text-xs sm:text-sm space-y-2.5 leading-relaxed">
                  <p className="text-zinc-500">// Core Developer Profile</p>
                  <p>
                    <span className="text-[#A78BFA]">const</span>{" "}
                    <span className="text-white">developer</span> = {"{"}
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">name:</span>{" "}
                    <span className="text-emerald-300">"SK Fardin"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">degree:</span>{" "}
                    <span className="text-emerald-300">"B.Tech CSE"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">university:</span>{" "}
                    <span className="text-emerald-300">"Adamas University"</span>,
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">focus:</span> [
                    <span className="text-purple-300">"Software"</span>,{" "}
                    <span className="text-purple-300">"AI"</span>,{" "}
                    <span className="text-purple-300">"IoT"</span>,{" "}
                    <span className="text-purple-300">"3D Art"</span>],
                  </p>
                  <p className="pl-4">
                    <span className="text-zinc-400">motto:</span>{" "}
                    <span className="text-amber-200">"Building ideas into reality."</span>
                  </p>
                  <p>{"};"}</p>
                </div>

                <div className="mt-6 pt-5 border-t border-white/10 grid grid-cols-2 gap-3">
                  <div className="p-3 rounded-xl bg-[#08080D]/80 border border-white/5 flex items-center gap-2.5">
                    <Cpu className="w-4 h-4 text-[#8B5CF6] shrink-0" />
                    <span className="text-xs text-zinc-300">Code & Hardware</span>
                  </div>
                  <div className="p-3 rounded-xl bg-[#08080D]/80 border border-white/5 flex items-center gap-2.5">
                    <Box className="w-4 h-4 text-[#A78BFA] shrink-0" />
                    <span className="text-xs text-zinc-300">3D & Visual Media</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-16 flex justify-center">
            <a
              href="#about"
              aria-label="Scroll to About section"
              className="flex flex-col items-center gap-1.5 text-xs font-mono text-[#A1A1AA] hover:text-[#A78BFA] transition-colors"
            >
              <span>SCROLL TO EXPLORE</span>
              <ChevronDown className="w-4 h-4 animate-bounce text-[#8B5CF6]" />
            </a>
          </div>
        </section>

        {/* ====================================================================
            ABOUT SECTION WITH YOUR PROFILE PHOTO
        ==================================================================== */}
        <section id="about" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
              01 // IDENTITY & VISION
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              About <span className="text-[#8B5CF6]">Me</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Introduction Text */}
            <div className="lg:col-span-7 rounded-2xl bg-[#11111A]/75 backdrop-blur-xl border border-white/10 hover:border-[#8B5CF6]/40 transition-colors p-6 sm:p-8 space-y-5">
              {portfolioData.personal.aboutParagraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className="text-zinc-300 text-sm sm:text-base leading-relaxed"
                >
                  {paragraph}
                </p>
              ))}

              <div className="pt-4 border-t border-white/10 grid sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-xl bg-[#08080D]/70 border border-[#8B5CF6]/20">
                  <h3 className="text-xs font-mono uppercase text-[#A78BFA] mb-1">
                    Technical Development
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">
                    Software engineering, web platforms, AI integration, cybersecurity
                    curiosity, and microcontroller-based hardware prototyping.
                  </p>
                </div>
                <div className="p-4 rounded-xl bg-[#08080D]/70 border border-[#8B5CF6]/20">
                  <h3 className="text-xs font-mono uppercase text-[#A78BFA] mb-1">
                    Creative Technology
                  </h3>
                  <p className="text-xs sm:text-sm text-[#A1A1AA]">
                    3D modeling in Blender, real-time worlds in Unreal Engine, video
                    editing, and gaming content creation.
                  </p>
                </div>
              </div>
            </div>

            {/* Profile Card with Photo */}
            <div className="lg:col-span-5 rounded-2xl bg-gradient-to-b from-[#151522] to-[#11111A] border border-[#8B5CF6]/35 overflow-hidden shadow-[0_0_45px_rgba(139,92,246,0.14)]">
              {/* Portrait Banner */}
              <div className="relative h-80 w-full bg-[#08080D] overflow-hidden border-b border-white/10">
                {!profileImgError ? (
                  <img
                    src={portfolioData.personal.profileImage}
                    alt="SK Fardin"
                    onError={() => setProfileImgError(true)}
                    className="w-full h-full object-cover object-[center_32%]"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-[#8B5CF6]/30 to-[#08080D]">
                    <span className="text-4xl font-bold text-[#A78BFA]">SF</span>
                  </div>
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-[#11111A] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-6 right-6 flex items-end justify-between">
                  <div>
                    <h3 className="text-2xl font-bold text-white drop-shadow">
                      {portfolioData.personal.name}
                    </h3>
                    <p className="text-xs text-[#A78BFA] font-medium">
                      B.Tech CSE Undergraduate
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between gap-4">
                    <span className="text-[#A1A1AA]">Location</span>
                    <span className="text-white font-medium text-right flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5 text-[#8B5CF6]" />
                      Kolkata, India
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#A1A1AA]">University</span>
                    <span className="text-white font-medium text-right">
                      Adamas University
                    </span>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#A1A1AA]">GitHub</span>
                    <a
                      href={portfolioData.personal.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#A78BFA] hover:underline font-mono text-xs"
                    >
                      @{portfolioData.personal.githubUsername}
                    </a>
                  </div>
                  <div className="flex justify-between gap-4">
                    <span className="text-[#A1A1AA]">YouTube</span>
                    <a
                      href={portfolioData.personal.youtube}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[#A78BFA] hover:underline font-mono text-xs"
                    >
                      {portfolioData.personal.youtubeHandle}
                    </a>
                  </div>
                </div>

                <div className="pt-4 border-t border-white/10">
                  <p className="text-xs font-mono text-[#A1A1AA] mb-2">PHILOSOPHY</p>
                  <blockquote className="p-3.5 rounded-xl bg-[#08080D] border-l-2 border-[#8B5CF6] text-sm italic text-zinc-200">
                    "{portfolioData.personal.tagline}"
                  </blockquote>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            SKILLS SECTION
        ==================================================================== */}
        <section id="skills" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
                02 // TECHNICAL STACK & TOOLS
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Technologies & <span className="text-[#8B5CF6]">Creative Tools</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-md">
              Technologies, languages, hardware components, and creative suites I have
              worked with, explored, or am actively learning.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {portfolioData.skills.map((group) => (
              <div
                key={group.category}
                className="rounded-2xl bg-[#11111A]/80 backdrop-blur-xl border border-white/10 hover:border-[#8B5CF6]/50 p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_35px_rgba(139,92,246,0.14)]"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="p-2.5 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/30">
                    {getSkillIcon(group.icon)}
                  </div>
                  <div>
                    <h3 className="font-bold text-base text-white">{group.category}</h3>
                    <p className="text-[11px] text-[#A1A1AA]">{group.subtitle}</p>
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg bg-[#08080D] border border-white/10 hover:border-[#A78BFA]/50 text-xs font-medium text-zinc-200 transition-colors"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
            PROJECTS SECTION
        ==================================================================== */}
        <section id="projects" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
              03 // ENGINEERING & BUILDS
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Featured <span className="text-[#8B5CF6]">Projects</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-2 gap-8">
            {portfolioData.projects.map((project) => (
              <article
                key={project.id}
                className="group rounded-2xl bg-[#11111A]/85 backdrop-blur-xl border border-white/10 hover:border-[#8B5CF6]/55 overflow-hidden transition-all duration-300 flex flex-col justify-between hover:shadow-[0_15px_45px_rgba(139,92,246,0.16)]"
              >
                <div>
                  <div
                    className={`relative h-48 bg-gradient-to-br ${project.accentGradient} p-6 flex flex-col justify-between border-b border-white/10 overflow-hidden`}
                  >
                    <div
                      className="absolute inset-0 opacity-20"
                      style={{
                        backgroundImage:
                          "radial-gradient(circle at 2px 2px, rgba(167,139,250,0.4) 1px, transparent 0)",
                        backgroundSize: "20px 20px"
                      }}
                    />
                    <div className="relative z-10 flex items-center justify-between">
                      <span className="font-mono text-xs px-3 py-1 rounded-full bg-black/50 border border-[#8B5CF6]/40 text-[#A78BFA]">
                        PROJECT {project.id}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1 rounded-full bg-[#08080D]/80 border border-white/10 text-zinc-300">
                        <Clock className="w-3.5 h-3.5 text-[#8B5CF6]" />
                        {project.status}
                      </span>
                    </div>

                    <div className="relative z-10">
                      <p className="text-xs font-mono text-purple-300/90 uppercase tracking-wider">
                        {project.category}
                      </p>
                      <h3 className="text-2xl font-bold text-white mt-1 group-hover:text-[#A78BFA] transition-colors">
                        {project.title}
                      </h3>
                    </div>
                  </div>

                  <div className="p-6 sm:p-7 space-y-5">
                    <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
                      {project.description}
                    </p>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2.5">
                        Key Focus & Features
                      </h4>
                      <ul className="grid sm:grid-cols-2 gap-2">
                        {project.features.map((feat) => (
                          <li
                            key={feat}
                            className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300"
                          >
                            <CheckCircle2 className="w-4 h-4 text-[#8B5CF6] shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="text-xs font-mono uppercase tracking-wider text-[#A1A1AA] mb-2.5">
                        Technologies & Components
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="px-2.5 py-1 rounded-md bg-[#08080D] border border-[#8B5CF6]/25 text-xs font-mono text-[#A78BFA]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                <div className="px-6 sm:px-7 py-4 bg-[#08080D]/60 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-white hover:text-[#A78BFA] transition-colors"
                  >
                    <Github className="w-4 h-4 text-[#8B5CF6]" />
                    <span>GitHub Profile (Repo Link Editable)</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-70" />
                  </a>
                  <span className="text-[11px] font-mono text-[#A1A1AA]">
                    @SKFARDIN86
                  </span>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* ====================================================================
            CREATIVE LAB SECTION (WITH YOUR UNREAL ENGINE RENDER & YOUTUBE)
        ==================================================================== */}
        <section id="creative-lab" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
                04 // PROJECT 05 • BEYOND CODE
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold mt-2">
                Creative <span className="text-[#8B5CF6]">Lab</span>
              </h2>
            </div>
            <p className="text-xs sm:text-sm text-[#A1A1AA] max-w-lg">
              A dedicated visual showcase for my 3D design experiments in Blender,
              real-time environments in Unreal Engine, cinematic renders, video editing,
              and gaming content creation.
            </p>
          </div>

          <div className="grid lg:grid-cols-12 gap-6">
            {portfolioData.creativeLab.map((item) => (
              <div
                key={item.id}
                className={`${item.aspect} group rounded-2xl bg-[#11111A] border border-[#8B5CF6]/25 hover:border-[#A78BFA]/70 overflow-hidden transition-all duration-300 flex flex-col justify-between shadow-[0_10px_35px_rgba(0,0,0,0.4)]`}
              >
                <div className="relative overflow-hidden border-b border-white/10">
                  <CreativeArtVisual item={item} />
                  <button
                    onClick={() => setActivePreview(item)}
                    className="absolute top-4 right-4 px-3 py-1.5 rounded-lg bg-black/70 hover:bg-[#8B5CF6] backdrop-blur-md border border-white/15 text-xs font-medium text-white flex items-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>{item.image ? "Full View" : "Preview Slot"}</span>
                  </button>
                </div>

                <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <span className="text-[11px] font-mono uppercase tracking-wider text-[#A78BFA]">
                      {item.tag}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold text-white mt-1">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] mt-1.5 leading-relaxed">
                      {item.description}
                    </p>
                    {item.link && (
                      <a
                        href={item.link}
                        target="_blank"
                        rel="noreferrer"
                        className="mt-3 inline-flex items-center gap-2 text-xs font-semibold text-[#A78BFA] hover:text-white transition-colors"
                      >
                        <YoutubeIcon className="w-4 h-4 text-red-400" />
                        <span>{item.linkLabel}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
            {[
              { icon: Box, label: "Blender 3D Modeling" },
              { icon: Compass, label: "Unreal Engine" },
              { icon: Layers, label: "3D Environments" },
              { icon: Sparkles, label: "Cinematic Rendering" },
              { icon: Film, label: "Video Editing" },
              { icon: Gamepad2, label: "Gaming Content" }
            ].map((badge) => {
              const IconComp = badge.icon;
              return (
                <div
                  key={badge.label}
                  className="p-3.5 rounded-xl bg-[#11111A]/80 border border-white/10 flex items-center gap-2.5 text-xs font-medium text-zinc-300"
                >
                  <IconComp className="w-4 h-4 text-[#A78BFA] shrink-0" />
                  <span>{badge.label}</span>
                </div>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
            EDUCATION SECTION
        ==================================================================== */}
        <section id="education" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
              05 // ACADEMIC BACKGROUND
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              <span className="text-[#8B5CF6]">Education</span>
            </h2>
          </div>

          <div className="relative pl-6 sm:pl-10 border-l-2 border-[#8B5CF6]/40 max-w-4xl">
            <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-[#8B5CF6] shadow-[0_0_15px_#8B5CF6]" />

            <div className="rounded-2xl bg-[#11111A]/85 backdrop-blur-xl border border-[#8B5CF6]/35 p-6 sm:p-8 shadow-[0_0_40px_rgba(139,92,246,0.1)]">
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 rounded-xl bg-[#8B5CF6]/15 border border-[#8B5CF6]/35 hidden sm:block">
                    <GraduationCap className="w-6 h-6 text-[#A78BFA]" />
                  </div>
                  <div>
                    <span className="text-xs font-mono uppercase tracking-wider text-[#A78BFA]">
                      Undergraduate Degree
                    </span>
                    <h3 className="text-xl sm:text-2xl font-bold text-white mt-1">
                      Adamas University
                    </h3>
                    <p className="text-sm sm:text-base font-medium text-zinc-200 mt-1">
                      Bachelor of Technology (B.Tech) — Computer Science and Engineering
                      (CSE)
                    </p>
                    <p className="text-xs sm:text-sm text-[#A1A1AA] flex items-center gap-1.5 mt-2">
                      <MapPin className="w-4 h-4 text-[#8B5CF6]" />
                      Kolkata, West Bengal, India
                    </p>
                  </div>
                </div>

                <span className="px-3.5 py-1.5 rounded-full bg-[#08080D] border border-[#8B5CF6]/35 text-xs font-mono text-[#A78BFA]">
                  Currently Pursuing
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* ====================================================================
            ACHIEVEMENTS, HACKATHONS & CERTIFICATIONS
        ==================================================================== */}
        <section id="achievements" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
              06 // EXPERIENCE & GROWTH
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Hackathons, Milestones & <span className="text-[#8B5CF6]">Certifications</span>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {portfolioData.milestones.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-[#11111A]/80 border border-white/10 hover:border-[#8B5CF6]/45 p-6 transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="inline-flex items-center gap-1.5 text-xs font-mono text-[#A78BFA]">
                      <Award className="w-4 h-4 text-[#8B5CF6]" />
                      {item.type}
                    </span>
                    <span className="text-[11px] font-mono px-2.5 py-0.5 rounded bg-[#08080D] border border-white/10 text-[#A1A1AA]">
                      {item.editableNote}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-white">{item.title}</h3>
                  <p className="text-xs text-[#A78BFA] mt-0.5">{item.organization}</p>
                  <p className="text-sm text-[#A1A1AA] mt-3 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ====================================================================
            CONTACT SECTION
        ==================================================================== */}
        <section id="contact" className="py-24 px-5 sm:px-8 max-w-7xl mx-auto">
          <div className="mb-12">
            <span className="text-xs font-mono uppercase tracking-widest text-[#A78BFA]">
              07 // CONNECT
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold mt-2">
              Get In <span className="text-[#8B5CF6]">Touch</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8">
            <div className="lg:col-span-5 space-y-5">
              <div className="rounded-2xl bg-[#11111A]/85 border border-[#8B5CF6]/30 p-6 sm:p-8 space-y-6">
                <div>
                  <h3 className="text-xl font-bold text-white">SK Fardin</h3>
                  <p className="text-sm text-[#A1A1AA] mt-1">
                    Open to project collaborations, hackathons, creative experiments, and
                    tech discussions.
                  </p>
                </div>

                <div className="space-y-3">
                  <a
                    href={`mailto:${portfolioData.personal.email}`}
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#08080D] border border-white/10 hover:border-[#8B5CF6]/60 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#A1A1AA]">EMAIL</p>
                      <p className="text-sm text-white truncate">
                        {portfolioData.personal.email}
                      </p>
                    </div>
                  </a>

                  <a
                    href={portfolioData.personal.github}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#08080D] border border-white/10 hover:border-[#8B5CF6]/60 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors">
                      <Github className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#A1A1AA]">GITHUB</p>
                      <p className="text-sm text-white truncate">
                        github.com/{portfolioData.personal.githubUsername}
                      </p>
                    </div>
                  </a>

                  <a
                    href={portfolioData.personal.linkedin}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#08080D] border border-white/10 hover:border-[#8B5CF6]/60 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors">
                      <Linkedin className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#A1A1AA]">LINKEDIN</p>
                      <p className="text-sm text-white truncate">
                        in/sk-fardin-a646133bb
                      </p>
                    </div>
                  </a>

                  <a
                    href={portfolioData.personal.youtube}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-3.5 p-3.5 rounded-xl bg-[#08080D] border border-white/10 hover:border-[#8B5CF6]/60 transition-all group"
                  >
                    <div className="p-2.5 rounded-lg bg-[#8B5CF6]/15 text-[#A78BFA] group-hover:bg-[#8B5CF6] group-hover:text-white transition-colors">
                      <YoutubeIcon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono text-[#A1A1AA]">YOUTUBE</p>
                      <p className="text-sm text-white truncate">
                        youtube.com/@redtemp
                      </p>
                    </div>
                  </a>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 rounded-2xl bg-[#11111A]/85 border border-white/10 p-6 sm:p-8">
              <div className="flex items-center justify-between gap-2 mb-6">
                <h3 className="text-lg font-bold text-white">Send a Message</h3>
                <span className="text-[11px] font-mono px-2.5 py-1 rounded bg-[#08080D] border border-[#8B5CF6]/30 text-[#A78BFA]">
                  Frontend UI Preview
                </span>
              </div>

              {contactState.submitted ? (
                <div className="p-6 rounded-xl bg-[#08080D] border border-[#8B5CF6]/40 space-y-3">
                  <p className="text-base font-semibold text-white">
                    Form Preview Submitted
                  </p>
                  <p className="text-sm text-[#A1A1AA]">
                    Note: No backend email service is connected yet. To reach{" "}
                    <span className="text-white">SK Fardin</span> directly right now, click
                    below to open your email client:
                  </p>
                  <div className="pt-2 flex flex-wrap gap-3">
                    <a
                      href={`mailto:${portfolioData.personal.email}?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
                        contactState.name || "Visitor"
                      )}&body=${encodeURIComponent(contactState.message)}`}
                      className="px-4 py-2.5 rounded-xl bg-[#8B5CF6] hover:bg-[#7C3AED] text-white text-xs font-semibold inline-flex items-center gap-2"
                    >
                      <Mail className="w-4 h-4" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() =>
                        setContactState({
                          name: "",
                          email: "",
                          message: "",
                          submitted: false
                        })
                      }
                      className="px-4 py-2.5 rounded-xl bg-[#11111A] border border-white/10 text-xs text-zinc-300"
                    >
                      Reset Form
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleContactSubmit} className="space-y-4">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                        YOUR NAME
                      </label>
                      <input
                        type="text"
                        required
                        value={contactState.name}
                        onChange={(e) =>
                          setContactState({ ...contactState, name: e.target.value })
                        }
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/10 focus:border-[#8B5CF6] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                        YOUR EMAIL
                      </label>
                      <input
                        type="email"
                        required
                        value={contactState.email}
                        onChange={(e) =>
                          setContactState({ ...contactState, email: e.target.value })
                        }
                        placeholder="you@example.com"
                        className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/10 focus:border-[#8B5CF6] focus:outline-none text-sm text-white placeholder:text-zinc-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-mono text-[#A1A1AA] mb-1.5">
                      MESSAGE
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={contactState.message}
                      onChange={(e) =>
                        setContactState({ ...contactState, message: e.target.value })
                      }
                      placeholder="Write your message or collaboration idea..."
                      className="w-full px-4 py-3 rounded-xl bg-[#08080D] border border-white/10 focus:border-[#8B5CF6] focus:outline-none text-sm text-white placeholder:text-zinc-600 resize-none"
                    />
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                    <p className="text-[11px] text-[#A1A1AA]">
                      * Frontend UI placeholder — connects to your mail client on submit.
                    </p>
                    <button
                      type="submit"
                      className="px-6 py-3 rounded-xl bg-gradient-to-r from-[#8B5CF6] to-purple-700 hover:from-[#7C3AED] hover:to-purple-600 text-white font-semibold text-sm shadow-[0_0_25px_rgba(139,92,246,0.35)] transition-all inline-flex items-center justify-center gap-2"
                    >
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="relative z-10 border-t border-white/10 bg-[#08080D]/90 py-12 px-5 sm:px-8">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="text-center md:text-left space-y-1">
            <p className="text-sm font-semibold text-white">
              Designed & Built by SK Fardin
            </p>
            <p className="text-xs text-[#A78BFA]">
              "{portfolioData.personal.finalTagline}"
            </p>
          </div>

          <div className="flex items-center gap-3.5">
            <a
              href={portfolioData.personal.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="p-2.5 rounded-lg bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="p-2.5 rounded-lg bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={portfolioData.personal.youtube}
              target="_blank"
              rel="noreferrer"
              aria-label="YouTube"
              className="p-2.5 rounded-lg bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <YoutubeIcon className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${portfolioData.personal.email}`}
              aria-label="Email"
              className="p-2.5 rounded-lg bg-[#11111A] border border-white/10 hover:border-[#8B5CF6]/60 text-[#A1A1AA] hover:text-white transition-colors"
            >
              <Mail className="w-4 h-4" />
            </a>
          </div>

          <p className="text-xs text-[#A1A1AA]">
            © {new Date().getFullYear()} SK Fardin. All rights reserved.
          </p>
        </div>
      </footer>

      {/* ====================================================================
          CREATIVE LAB LIGHTBOX MODAL
      ==================================================================== */}
      {activePreview && (
        <div
          onClick={() => setActivePreview(null)}
          className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="max-w-3xl w-full rounded-2xl bg-[#11111A] border border-[#8B5CF6]/50 overflow-hidden shadow-[0_0_60px_rgba(139,92,246,0.3)]"
          >
            <div className="flex items-center justify-between px-6 py-4 border-b border-white/10">
              <span className="text-xs font-mono text-[#A78BFA]">
                {activePreview.tag}
              </span>
              <button
                onClick={() => setActivePreview(null)}
                className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-zinc-300"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="h-80 sm:h-96">
              <CreativeArtVisual item={activePreview} />
            </div>
            <div className="p-6">
              <h3 className="text-xl font-bold text-white">{activePreview.title}</h3>
              <p className="text-sm text-[#A1A1AA] mt-2">{activePreview.description}</p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
