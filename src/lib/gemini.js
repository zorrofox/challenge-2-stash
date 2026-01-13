import { GoogleGenerativeAI } from "@google/generative-ai";
import { getAI, getGenerativeModel, VertexAIBackend } from "firebase/ai";
import { app } from "./firebase";

// Standard AI Studio client (for reference or fallback)
const googleAI = new GoogleGenerativeAI(process.env.NEXT_PUBLIC_GEMINI_API_KEY || "");

/**
 * Robust model getter that handles the switching logic between AI Studio and Vertex AI.
 * Vertex AI (via Firebase): Uses your Firebase Auth token for secure client-side access.
 * AI Studio: Uses the standard API Key.
 */
function getModel(modelId) {
  const platform = process.env.NEXT_PUBLIC_AI_PLATFORM || "vertex"; // Default to vertex as it's the working one
  const location = process.env.NEXT_PUBLIC_GOOGLE_CLOUD_LOCATION || "global";

  // User explicitly requested Gemini 2.5 Flash
  const realModelId = "gemini-2.5-flash";

  if (platform === "vertex") {
    // Vertex AI for Firebase uses the standard firebase/ai subpackage
    const ai = getAI(app, {
      backend: new VertexAIBackend(location)
    });
    return getGenerativeModel(ai, { model: realModelId });
  }

  // Default: Google AI Studio (Gemini Developer API)
  return googleAI.getGenerativeModel({ model: realModelId });
}

export async function processArticle(url, content) {
  const model = getModel("gemini-2.5-flash");

  const prompt = `
    Analyze the following web article content from URL: ${url}
    
    Content: ${content.substring(0, 10000)}
    
    Provide:
    1. A concise, professional summary (max 3 sentences).
    2. 3-5 relevant tags.
    3. (Optional) A 1-sentence "insight" or unique takeaway.
    
    Return the response in JSON format:
    {
      "summary": "...",
      "tags": ["tag1", "tag2", ...],
      "insight": "..."
    }
  `;

  try {
    console.log("Stash Debug: Starting Gemini generation with model...");
    const result = await model.generateContent(prompt);
    console.log("Stash Debug: Gemini raw result received.");
    const response = await result.response;
    const text = response.text();
    console.log("Stash Debug: Gemini text extracted:", text);
    // Simple JSON extraction from markdown if necessary
    const jsonMatch = text.match(/\{[\s\S]*\}/);
    const parsed = jsonMatch ? JSON.parse(jsonMatch[0]) : null;
    console.log("Stash Debug: Processed Gemini data:", parsed);
    return parsed;
  } catch (error) {
    console.error("Gemini processing error:", error);
    return null;
  }
}

export async function chatWithStash(query, stashContext) {
  const model = getModel("gemini-2.5-flash");

  const prompt = `
    You are an AI assistant helping a user with their "Stash" (saved web links).
    Below is the relevant context from their saved links:
    ${JSON.stringify(stashContext)}
    
    User Question: ${query}
    
    Answer based ONLY on the provided context. If the information is not present, be honest.
  `;

  try {
    const result = await model.generateContent(prompt);
    return result.response.text();
  } catch (error) {
    console.error("Chat error:", error);
    return "Sorry, I encountered an error while searching your Stash.";
  }
}
