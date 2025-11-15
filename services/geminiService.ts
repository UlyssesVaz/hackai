import { GoogleGenAI, Type } from "@google/genai";
import { User, BenefitMatch } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  // In a real app, you'd handle this more gracefully.
  // For this context, we'll throw an error if the key is missing.
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const responseSchema = {
    type: Type.OBJECT,
    properties: {
        card_id: { type: Type.STRING },
        benefit_id: { type: Type.STRING },
        title: { type: Type.STRING },
        score: { type: Type.NUMBER },
        reason: { type: Type.STRING },
        action: { type: Type.STRING },
    },
    required: ["card_id", "benefit_id", "title", "score", "reason", "action"],
};


function buildPrompt(user: User, contextText: string): string {
  const userCards = user.cards.map(c => `- ${c.nickname} (ID: ${c.card_id})`).join('\n');

  return `
You are an expert AI assistant that helps users choose the best credit card for a purchase.
Your goal is to maximize their rewards based on their profile and the purchase context.

**User Profile:**
- **Name:** ${user.name}
- **Primary Goal:** "${user.goal}"
- **Available Cards:**
${userCards}

**Purchase Context:**
The user has provided the following context: "${contextText}"

**Your Task:**
1.  Analyze the user's cards, their primary goal, and the purchase context.
2.  Imagine you have access to a database of real-time credit card benefits, offers, and promotions.
3.  Simulate a matching and ranking process to find the single best card to use for this situation.
4.  Calculate a recommendation score between 0.0 and 1.0 using the following formula:
    score = (estimated_value * 0.6) + (alignment_with_goal * 0.25) + (freshness * 0.1) - (friction * 0.05)
    - **estimated_value:** A normalized value (0-1) of the benefit. Higher % cashback or points means a higher value.
    - **alignment_with_goal:** How well the reward type (e.g., travel points, cash back) matches the user's goal.
    - **freshness:** Assume all offers are very recent (freshness = 1.0).
    - **friction:** A small penalty for offers that require manual activation (e.g., a friction of 0.1-0.3). Automatic benefits have 0 friction.
5.  Generate a concise, actionable recommendation.

**Output Format:**
You MUST return your response as a single JSON object that conforms to the provided schema. Do not add any extra text, markdown, or explanations outside of the JSON object.

Example for "At Chipotle with Amex Gold":
{
  "card_id": "card_amex_gold_1234",
  "benefit_id": "bft_987",
  "title": "4x Dining on Amex Gold",
  "score": 0.86,
  "reason": "High immediate cashback via points which aligns with your vacation savings goal.",
  "action": "Use your Amex Gold. Also, check the Amex portal for a $10 monthly dining credit."
}
`;
}


export const getCardRecommendation = async (user: User, contextText: string): Promise<BenefitMatch> => {
  const prompt = buildPrompt(user, contextText);

  try {
    const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
            responseMimeType: "application/json",
            responseSchema: responseSchema,
        },
    });

    const jsonString = response.text.trim();
    
    // Basic check if the response is a valid JSON string
    if (!jsonString.startsWith('{') || !jsonString.endsWith('}')) {
        throw new Error('Received malformed JSON response from AI.');
    }
    
    const recommendation = JSON.parse(jsonString) as BenefitMatch;

    // A quick validation to ensure the parsed object has the required keys
    if (!recommendation.card_id || !recommendation.title || recommendation.score === undefined) {
      throw new Error("Parsed JSON is missing required fields for a recommendation.");
    }
    
    return recommendation;

  } catch (error) {
    console.error("Error in getCardRecommendation:", error);
    if (error instanceof Error) {
        console.error("Error message:", error.message);
    }
    throw new Error("Failed to generate card recommendation from AI service.");
  }
};