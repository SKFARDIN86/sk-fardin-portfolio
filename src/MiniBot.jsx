import React, { useState, useRef, useEffect } from "react";

const QUICK_CHIPS = ["Projects", "Tech Stack", "Creative Lab", "Education", "Contact"];

export default function MiniBot() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const [msgs, setMsgs] = useState([
    { from: "bot", text: "Hey! I'm Fardin's Gemini-powered AI Bot. Ask me anything about SK Fardin—projects, coding skills, 3D renders, or how to connect!" }
  ]);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [msgs, typing, open]);

  const send = async (text) => {
    const clean = text.trim();
    if (!clean || typing) return;
    const nextMsgs = [...msgs, { from: "user", text: clean }];
    setMsgs(nextMsgs);
    setInput("");
    setTyping(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: clean, history: nextMsgs })
      });
      const data = await res.json();
      setMsgs((m) => [...m, { from: "bot", text: data.reply || "Ask me about Fardin's work!" }]);
    } catch {
      setMsgs((m) => [...m, { from: "bot", text: "Network error—please try again!" }]);
    } finally {
      setTyping(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      {open && (
        <div className="mb-3 w-[310px] sm:w-[345px] rounded-2xl bg-[#1E1E24]/95 backdrop-blur-xl border border-[#8A2BE2]/60 shadow-[0_18px_50px_rgba(158,20,40,0.35)] overflow-hidden">
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#1A060B] to-[#0A0406] border-b border-white/10">
            <div className="flex items-center gap-2.5">
              <span className="w-2.5 h-2.5 rounded-full bg-[#8A2BE2] animate-pulse" />
              <div>
                <p className="text-xs font-semibold text-[#F4F6FC] tracking-wide">FARDIN AI BOT</p>
                <p className="text-[10px] text-[#F4F6FC]/80">Powered by Gemini AI</p>
              </div>
            </div>
            <button onClick={() => setOpen(false)} className="text-[#F4F6FC]/80 hover:text-[#F4F6FC] text-sm px-1.5 py-0.5 rounded-lg hover:bg-white/10">✕</button>
          </div>

          <div className="h-64 overflow-y-auto no-scrollbar p-3.5 space-y-2.5 text-xs">
            {msgs.map((m, i) => (
              <div key={i} className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[84%] px-3 py-2 rounded-2xl leading-relaxed whitespace-pre-wrap ${m.from === "user" ? "bg-[#2A1245] text-[#F4F6FC] rounded-br-sm" : "bg-[#14060A] border border-white/10 text-zinc-200 rounded-bl-sm"}`}>
                  {m.text}
                </div>
              </div>
            ))}
            {typing && (
              <div className="flex justify-start">
                <div className="px-3 py-2 rounded-2xl bg-[#14060A] border border-white/10 text-rose-400 text-xs animate-pulse">Thinking...</div>
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="px-3 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {QUICK_CHIPS.map((chip) => (
              <button key={chip} onClick={() => send(chip)} className="shrink-0 px-2.5 py-1 rounded-full bg-[#16070B] hover:bg-[#2A1245]/40 border border-[#8A2BE2]/40 text-[11px] text-rose-200 transition-colors">
                {chip}
              </button>
            ))}
          </div>

          <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="p-2.5 border-t border-white/10 flex gap-2 bg-[#060203]">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask anything about Fardin..."
              className="flex-1 bg-[#120609] border border-white/10 focus:border-[#8A2BE2] rounded-xl px-3 py-2 text-xs text-[#F4F6FC] placeholder-zinc-500 outline-none"
            />
            <button type="submit" disabled={typing} className="px-3 py-2 rounded-xl bg-[#2A1245] hover:bg-[#8A2BE2] disabled:opacity-50 text-[#F4F6FC] text-xs font-medium transition-colors">
              Send
            </button>
          </form>
        </div>
      )}

      <button
        onClick={() => setOpen((o) => !o)}
        aria-label="Open AI Robot Chat"
        className="group relative flex items-center gap-2.5 bg-[#1E1E24] hover:bg-[#14060A] border border-[#8A2BE2]/70 hover:border-[#8A2BE2] rounded-full p-2.5 pr-4 shadow-[0_0_30px_rgba(138, 43, 226,0.35)] transition-all duration-300 bot-float"
      >
        <svg className="w-10 h-10" viewBox="0 0 64 64" fill="none">
          <circle cx="32" cy="8" r="4" fill="#8A2BE2" className="bot-ping" />
          <circle cx="32" cy="8" r="3.5" fill="#8A2BE2" />
          <line x1="32" y1="11.5" x2="32" y2="19" stroke="#8A2BE2" strokeWidth="2.5" strokeLinecap="round" />
          <rect x="14" y="19" width="36" height="28" rx="10" fill="#16070B" stroke="#8A2BE2" strokeWidth="2.2" />
          <rect x="8" y="28" width="5" height="10" rx="2.5" fill="#8A2BE2" />
          <rect x="51" y="28" width="5" height="10" rx="2.5" fill="#8A2BE2" />
          <rect x="20" y="25" width="24" height="15" rx="6" fill="#030303" stroke="#8A2BE2" strokeWidth="1.2" />
          <circle cx="26.5" cy="32.5" r="2.6" fill="#8A2BE2" className="bot-eye" />
          <circle cx="37.5" cy="32.5" r="2.6" fill="#8A2BE2" className="bot-eye" />
          <path d="M27 51H37L39 56H25L27 51Z" fill="#8A2BE2" />
        </svg>
        <span className="text-xs font-medium text-zinc-200 group-hover:text-[#F4F6FC]">
          {open ? "Close" : "Ask AI Bot"}
        </span>
      </button>
    </div>
  );
}
