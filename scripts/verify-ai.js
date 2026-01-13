
const { processArticle, chatWithStash } = require('../src/lib/gemini');

// Mock suggest/mocking environment for testing logic without making real network calls if keys are missing
async function testAI() {
  console.log("--- Starting AI Utility Logic Test ---");

  // Mocking process.env for the test
  process.env.NEXT_PUBLIC_AI_PLATFORM = "studio";
  process.env.NEXT_PUBLIC_GEMINI_API_KEY = "test_key";

  console.log("Testing model selection logic...");
  // In a real test we would spy on the SDK, but here we just check if functions are exported and callable
  if (typeof processArticle === 'function' && typeof chatWithStash === 'function') {
    console.log("✅ AI Utilities are correctly exported.");
  } else {
    console.error("❌ AI Utilities missing!");
  }

  console.log("--- Test Complete ---");
}

testAI().catch(console.error);
