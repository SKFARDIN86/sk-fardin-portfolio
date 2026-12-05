import React, { useState, useRef, useEffect } from "react";

const QUICK_CHIPS = ["Projects", "Skills", "Creative Lab", "Education", "Contact"];

function getReply(q) {
  const t = q.toLowerCase();
  if (t.includes("hi") || t.includes("hello") || t.includes("hey") || t.includes("ki khobor")) {
    return "Hey! I'm Fardin's AI Bot. Ask me about SK Fardin's projects, coding skills, Creative Lab (@redtemp), or how to get in touch!";
  }
  if (t.includes("project") || t.includes("blind") || t.includes("cozy") || t.includes("jarvis") || t.includes("assistant")) {
    return "SK Fardin has built: 1) Ultrasonic Blind Stick (ESP32 + hardware sensor prototype), 2) CozyNotes (clean productivity web app), and 3) Python + Gemini AI Desktop/Mobile Assistant. Scroll to the Projects section to see demos!";
  }
  if (t.includes("skill") || t.includes("tech") || t.includes("stack") || t.includes("code") || t.includes("language")) {
    return "Core stack: C++, Python, JavaScript, React, Tailwind CSS, HTML/CSS, Git/GitHub, plus IoT hardware (ESP32/Arduino) and Unreal Engine / Blender for 3D visuals.";
  }
  if (t.includes("creative") || t.includes("youtube") || t.includes("redtemp") || t.includes("3d") || t.includes("video") || t.includes("render")) {
    return "In the Creative Lab, Fardin crafts 3D renders in Unreal Engine & Blender, AI cinematic videos, and music visuals on YouTube (@redtemp) and Instagram (@fard1n).";
  }
  if (t.includes("edu") || t.includes("college") || t.includes("university") || t.includes("adamas") || t.includes("study")) {
    return "SK Fardin is pursuing Computer Science & Engineering at Adamas University, focusing on DSA, OOP in C++, DBMS, and AI-driven software.";
  }
  if (t.includes("contact") || t.includes("email") || t.includes("hire") || t.includes("reach") || t.includes("social")) {
    return "You can connect via the Contact section below, copy his email directly, or message him on Instagram (@fard1n) and LinkedIn!";
  }
  return "Good question! You can explore SK Fardin's Projects, Skills, and Creative Lab right here on the page—or tap a quick topic below to ask me directly.";
}

export default function MiniBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Beep-boop! I'm Fardin's mini AI bot. Ask me anything about SK Fardin!" }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = (text) => {
    const clean = text.trim();
    if (!clean) return;
    setMsgs((m) => [...m, { from: "user", text: clean }]);
    setInput("");
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMsgs((m) => [...m, { from: "bot", text: getReply(clean) }]);
    }, 450);
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[310px] sm:w-[340px] rounded-2xl bg-[#0A0406]/95 backdrop-blur-xl border border-[#9E1428]/60 shadow-[0_18px_50px_rgba(158,20,40,0.35)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#1A060B] to-[#0A0406] border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#E11D48] animate-pulse" />
              <div>
                <p className="text-xs font-semibold text-white tracking-wide">FARDIN AI BOT</p>
                <p className="text-[10px] text-zinc-400">Online • Portfolio Assistant</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-zinc-400 hover:text-white text-sm px-1.5 py-0.5 rounded-lg hover:bg-white/10">✕</button>
          </div>

          <div className="h-64 overflow-y-auto p-3.5 space-y-2.5 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[82%] px-3 py-2 rounded-2xl leading-relaxed ${m.from === "user" ? "bg-[#9E1428] text-white rounded-br-sm" : "bg-[#14060A] border border-white/10 text-zinc-200 rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-2xl bg-[#14060A] border border-white/10 text-rose-400 text-xs">•••</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_CHIPS.map((chip) => (
              <button key={chip} onClick={() => send(chip)} className="shrink-0 px-2.5 py-1 rounded-full bg-[#16070B] hover:bg-[#9E1428]/40 border border-[#9E1428]/40 text-[11px] text-rose-200 transition-colors">
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-2.5 border-t border-white/10 flex gap-2 bg-[#060203]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about projects, skills..."
              className="flex-1 bg-[#120609] border border-white/10 focus:border-[#E11D48] rounded-xl px-3 py-2 text-xs text-white placeholder-zinc-500 outline-none"
            />
            <button type="submit" className="px-3 py-2 rounded-xl bg-[#9E1428] hover:bg-[#E11D48] text-white text-xs font-medium transition-colors">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI Robot Chat"
        className="group relative flex items-center gap-2.5 bg-[#0A0406] hover:bg-[#14060A] border border-[#9E1428]/70 hover:border-[#E11D48] rounded-full p-2.5 pr-4 shadow-[0_0_30px_rgba(225,29,72,0.35)] transition-all duration-300 bot-float"
      >
        <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="8" r="4" fill="#E11D48" className="bot-ping" />
          <circle cx="32" cy="8" r="3.5" fill="#E11D48" />
          <line x1="32" y1="11.5" x2="32" y2="19" stroke="#E11D48" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="19" width="36" height="28" rx="10" fill="#16070B" stroke="#E11D48" strokeWidth="2.2" />
          <rect x="8" y="28" width="5" height="10" rx="2.5" fill="#9E1428" />
          <rect x="51" y="28" width="5" height="10" rx="2.5" fill="#9E1428" />
          <rect x="20" y="25" width="24" height="15" rx="6" fill="#030303" stroke="#9E1428" strokeWidth="1.2" />
          <circle cx="26.5" cy="32.5" r="2.6" fill="#E11D48" className="bot-eye" />
          <circle cx="37.5" cy="32.5" r="2.6" fill="#E11D48" className="bot-eye" />
          <path d="M27 51H37L39 56H25L27 51Z" fill="#9E1428" />
        </svg>
        <span className="text-xs font-medium text-zinc-200 group-hover:text-white">
          {open ? "Close" : "Ask AI Bot"}
        </span>
      </button>
    </div>
  );
}