export default async function handler(req, res) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) return res.status(500).json({ reply: "GEMINI_API_KEY is not set in Vercel yet! Add it in Vercel Project Settings -> Environment Variables and redeploy." });

  try {
    const { message, history = [] } = req.body || {};
    const systemPrompt = `You are FARDIN AI, the official personal AI assistant embedded in SK Fardin's portfolio website (sk-fardin-portfolio.vercel.app). Answer warmly, concisely (2-4 sentences), and naturally as Fardin's digital assistant.
Facts about SK Fardin:
- Full Name: SK Fardin (goes by skfardin / fard1n). Location: Kolkata, West Bengal, India.
- Education: Pursuing B.Tech in Computer Science & Engineering (CSE) at Adamas University (focusing on C++, OOP, DSA, DBMS, Python, and AI systems).
- Technical Skills: C++, Python, JavaScript, React, Tailwind CSS, HTML/CSS, Flask, Git/GitHub, Google Gemini API, IoT Hardware (ESP32, Arduino, ultrasonic sensors), and 3D Rendering (Unreal Engine & Blender).
- Key Projects:
  1. Ultrasonic Smart Blind Stick (ESP32 + ultrasonic obstacle detection hardware prototype).
  2. CozyNotes (minimalist productivity & note-taking web app).
  3. Jarvis-inspired Personal AI Assistant (Python + Gemini API automation for mobile & laptop workflows).
  4. SecureX AI (Python Flask threat analysis & forensic logging portal).
  5. Interactive Restaurant Website (full menu & table reservation system).
- Creative Lab & Socials: Creates 3D renders in Unreal Engine/Blender, AI cinematic videos, and music visuals on YouTube (@redtemp) and Instagram (@fard1n). Also enjoys gaming (BGMI, Minecraft, Clash of Clans).
- Contact: Visitors can use the Contact section on this portfolio page to copy his email or reach out via LinkedIn, GitHub, Instagram (@fard1n), or YouTube (@redtemp).
If someone asks in Bengali or Hinglish, reply in the same language/script naturally. Never invent fake facts not listed above.`;

    const contents = [
      ...history.slice(-6).map((m) => ({
        role: m.from === "user" ? "user" : "model",
        parts: [{ text: m.text }]
      })),
      { role: "user", parts: [{ text: message }] }
    ];

    const r = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        systemInstruction: { parts: [{ text: systemPrompt }] },
        contents,
        generationConfig: { temperature: 0.7, maxOutputTokens: 250 }
      })
    });

    const data = await r.json();
    const reply = data?.candidates?.[0]?.content?.parts?.[0]?.text || "Hmm, I couldn't process that right now. Try asking about Fardin's projects or skills!";
    return res.status(200).json({ reply });
  } catch (e) {
    return res.status(500).json({ reply: "Connection hiccup! Please try again in a second." });
  }
}