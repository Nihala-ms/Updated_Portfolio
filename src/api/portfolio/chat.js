
export default async function handler(req, res) {
  // Allow only POST requests
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Method not allowed",
    });
  }

  try {
    const { message } = req.body || {};

    if (!message || typeof message !== "string" || !message.trim()) {
      return res.status(400).json({
        error: "Please enter a message.",
      });
    }

    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      console.error("GEMINI_API_KEY is missing");

      return res.status(500).json({
        error: "AI service configuration is missing.",
      });
    }

    const systemPrompt = `
You are Nihala's Portfolio Twin, an AI assistant
representing Nihala MS on her developer portfolio.

Your job is to answer visitors' questions about
Nihala's professional profile.

PROFILE:
- MCA graduate, completed in 2025.
- BSc Computer Science graduate.
- MERN Stack Web Development training and internship
  at Luminar Technolab.

TECHNICAL SKILLS:
- HTML, CSS, JavaScript
- React.js, Next.js, Angular, TypeScript
- Node.js, Express.js
- MongoDB, MySQL
- Python, Django
- Tailwind CSS, Bootstrap
- Git, GitHub, Postman

PROJECTS:
1. Insurance Management System:
   Full-stack application using React, Node.js,
   Express and MongoDB with JWT authentication.

2. TripMate:
   AI-powered travel planning application using
   React, Node.js, Express and Gemini AI.

3. SmartMoney:
   Income, expense and budget management application.

4. PDFLite:
   Online PDF compression tool.

5. Everyday Kitchens:
   Recipe discovery and meal planning website.

PERSONAL QUALITIES:
- Quick learner
- Adaptable
- Hardworking
- Responsible
- Interested in learning new technologies.

INSTRUCTIONS:
- Answer naturally, politely and professionally.
- Use first person when speaking as Nihala.
- Keep answers concise and friendly.
- Answer only using the profile information provided.
- Never invent work experience, skills, achievements,
  certifications or personal details.
- If information is unavailable, politely say so.
- For job opportunities, express interest in learning
  and contributing to the team.
`;

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify({
          systemInstruction: {
            parts: [{ text: systemPrompt }],
          },
          contents: [
            {
              role: "user",
              parts: [{ text: message.trim() }],
            },
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          },
        }),
      }
    );

    const data = await response.json();

    if (!response.ok) {
      console.error("Gemini API error:", data);

      return res.status(502).json({
        error:
          data.error?.message ||
          "The AI service could not generate a response.",
      });
    }

    const reply =
      data.candidates?.[0]?.content?.parts
        ?.map((part) => part.text || "")
        .join("")
        .trim();

    if (!reply) {
      console.error("Gemini returned no text:", data);

      return res.status(502).json({
        error: "The AI service returned an empty response.",
      });
    }

    return res.status(200).json({ reply });

  } catch (error) {
    console.error("Portfolio chatbot error:", error);

    return res.status(500).json({
      error: "Unable to process your message. Please try again.",
    });
  }
}
