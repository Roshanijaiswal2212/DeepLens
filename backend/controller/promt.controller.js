import OpenAI from "openai";
import { Promt } from "../model/promt.model.js";

const openai = new OpenAI({
  baseURL: "https://openrouter.ai/api/v1", // ✅ Corrected
  apiKey: process.env.OPEN_API_KEY,
});

console.log("🔑 Using API Key:", openai.apiKey?.slice(0, 10) + "...");

export const sendPromt = async (req, res) => {
  const { content } = req.body;
  const userId = req.userId;

  if (!content || content.trim() === "") {
    return res.status(400).json({ error: "Prompt content is required." });
  }

  try {
    // 📝 Save user prompt
    const userPrompt = await Promt.create({
      userId,
      role: "user",
      content,
    });

    // 🤖 Send to OpenRouter AI
    const completion = await openai.chat.completions.create({
      model: "deepseek/deepseek-chat", // ✅ Corrected
      messages: [{ role: "user", content }],
    });

    const aiContent = completion.choices[0]?.message?.content || "No response received.";

    // 💬 Save assistant response
    const aiMessage = await Promt.create({
      userId,
      role: "assistant",
      content: aiContent,
    });

    return res.status(200).json({ reply: aiContent });
  } catch (error) {
    console.error("❌ Error in sendPromt:", error.message || error);
    return res.status(500).json({ error: "Something went wrong with the AI response." });
  }
};