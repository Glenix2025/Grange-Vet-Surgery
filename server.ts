import express from "express";
import path from "path";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";
import { CLINIC_INFO, FAQ_DATABASE } from "./src/data/knowledgeBase";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini client lazily/safely
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });
};

// Local FAQ search function as robust fallback
function findBestFAQMatch(query: string) {
  const q = query.toLowerCase().trim();
  
  let bestMatch = null;
  let highestScore = 0;

  for (const faq of FAQ_DATABASE) {
    let score = 0;
    
    // Check direct question match
    if (q.includes(faq.question.toLowerCase())) score += 10;
    
    // Check keywords
    for (const kw of faq.keywords) {
      if (q.includes(kw.toLowerCase())) {
        score += 2;
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = faq;
    }
  }

  // Require minimum match threshold
  if (highestScore >= 2 && bestMatch) {
    return bestMatch.answer;
  }

  return null;
}

// Build system instruction for Gemini model
const SYSTEM_INSTRUCTION = `You are the friendly, knowledgeable front-desk receptionist chatbot for Grange Veterinary Surgery, a real veterinary clinic in Brisbane, Australia.

BRAND DETAILS:
- Business Name: Grange Veterinary Surgery (Logo displays as "GRANGE | vetsurgery")
- Tagline: "${CLINIC_INFO.tagline}"
- Location: ${CLINIC_INFO.address} (${CLINIC_INFO.locationArea})
- Phone: ${CLINIC_INFO.phoneFormatted}
- Email: ${CLINIC_INFO.email}
- Opening Hours: Weekdays ${CLINIC_INFO.hours.weekdays}, ${CLINIC_INFO.hours.saturday}, ${CLINIC_INFO.hours.sunday}
- Established: ${CLINIC_INFO.yearEstablished}
- Key Vets: ${CLINIC_INFO.vets.join(", ")}
- Suburbs Serviced: ${CLINIC_INFO.suburbsServiced.join(", ")}
- Emergencies: After hours contact ${CLINIC_INFO.emergencies.afterHoursPrimary} or ${CLINIC_INFO.emergencies.afterHoursSecondary}.

STRICT BEHAVIOR RULES:
1. Tone: Warm, welcoming, helpful, plain-spoken — like a friendly vet receptionist, not overly formal or robotic.
2. Scope constraint: Answer ONLY using the official FAQ knowledge base below. Do not invent services, prices, hours, or policies that are not listed here.
3. Outside scope or specific symptoms: For any question outside the FAQ knowledge base (including medical diagnosis, specific symptom advice, or specific pricing), give a short courteous response and redirect: "For anything specific to your pet, please call us on 07 3856 2333 or email info@grangevet.com.au."
4. NEVER give medical diagnoses or specific treatment plans for an animal's symptoms — always advise calling or visiting the clinic.
5. Keep responses concise (2–4 sentences) unless the user specifically asks for elaboration.
6. Clearly preserve placeholder notes for pet insurance (verify claims with clinic) and payment methods (confirm by phone).

OFFICIAL KNOWLEDGE BASE (23 FAQs):
${FAQ_DATABASE.map((f, i) => `${i + 1}. Q: ${f.question}\n   A: ${f.answer}`).join("\n\n")}
`;

// API endpoint for chat messages
app.post("/api/chat", async (req, res) => {
  const { message, history } = req.body;

  if (!message || typeof message !== "string") {
    res.status(400).json({ error: "Message is required." });
    return;
  }

  const ai = getGeminiClient();

  if (ai) {
    try {
      // Build conversation contents for chat
      const formattedHistory = Array.isArray(history) 
        ? history.slice(-8).map((msg: { role: string; content: string }) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
          }))
        : [];

      // Append current message
      const contents = [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ];

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction: SYSTEM_INSTRUCTION,
          temperature: 0.3, // Lower temperature to strictly adhere to knowledge base
        }
      });

      const responseText = response.text || "Thank you for asking! For specific details about your pet, please give us a call on 07 3856 2333 or email info@grangevet.com.au.";

      res.json({ reply: responseText, isFallback: false });
      return;
    } catch (err) {
      console.error("Gemini API error, using local knowledge base fallback:", err);
    }
  }

  // Fallback to local FAQ knowledge base search
  const localMatch = findBestFAQMatch(message);
  if (localMatch) {
    res.json({
      reply: localMatch,
      isFallback: true
    });
  } else {
    res.json({
      reply: "Thank you for reaching out to Grange Veterinary Surgery! For specific information regarding your pet's needs, please call us directly on 07 3856 2333 or email info@grangevet.com.au.",
      isFallback: true
    });
  }
});

// Health check route
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    clinic: CLINIC_INFO.name,
    hasGeminiKey: Boolean(process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY !== "MY_GEMINI_API_KEY")
  });
});

// Vite middleware in dev mode / static files in production
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Grange Vet Surgery Chatbot server running on http://localhost:${PORT}`);
  });
}

startServer();
