import { GoogleGenerativeAI } from '@google/generative-ai';

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;

const SYSTEM_PROMPT = `You are a form schema generator. When given a description of a form, return ONLY a valid JSON object — no markdown, no explanation, just raw JSON.

The JSON must follow this exact structure:
{
  "formTitle": "string — a concise title for the form",
  "formDescription": "string — a one-sentence description of what this form is for",
  "fields": [
    {
      "id": "snake_case_unique_id",
      "label": "Human Readable Label",
      "type": "one of: text | email | tel | number | textarea | select | checkbox | radio | date",
      "placeholder": "optional placeholder text (omit for select/checkbox/radio)",
      "required": true or false,
      "metaTag": "snake_case_keyword describing this field's semantic purpose",
      "options": ["array of strings — only for select, radio, or checkbox types"]
    }
  ]
}

Rules:
- The "id" must be unique, lowercase, snake_case.
- The "metaTag" captures the semantic meaning (e.g. attendee_name, license_id, dietary_preference, pain_points, mobile_number).
- For "select" and "radio" types, "options" is required. For others, omit "options".
- Generate sensible options for select/radio fields based on context.
- Include a submit button label as "submitLabel": "string" at the top level.
- Make the form practical: pick the most appropriate input type for each field.
- If the prompt mentions business/professional context, add relevant fields that a marketing manager would expect.
- Return ONLY the JSON object. No backticks, no markdown fences, no extra text.`;

/**
 * Calls Gemini API to generate a form schema from a natural language prompt.
 * @param {string} userPrompt - The marketing manager's description of the form they need.
 * @returns {Promise<Object>} - Parsed form schema JSON.
 */
export async function generateFormSchema(userPrompt) {
  if (!API_KEY) {
    throw new Error(
      'Gemini API key not found. Please create a .env file with VITE_GEMINI_API_KEY=your_key_here'
    );
  }

  let rawText = '';

  try {
    const genAI = new GoogleGenerativeAI(API_KEY);
    const model = genAI.getGenerativeModel({
      model: 'gemini-3.5-flash',
      generationConfig: {
        responseMimeType: 'application/json',
        temperature: 0.3,
      },
    });

    const result = await model.generateContent(
      `${SYSTEM_PROMPT}\n\nUser request: ${userPrompt}`
    );

    rawText = result.response.text().trim();

    // Strip markdown code fences if the model adds them despite instructions
    if (rawText.startsWith('```')) {
      rawText = rawText.replace(/^```(?:json)?\n?/, '').replace(/\n?```$/, '').trim();
    }

    const schema = JSON.parse(rawText);
    return schema;
  } catch (err) {
    if (err instanceof SyntaxError) {
      console.error('LLM returned invalid JSON:', rawText);
      throw new Error('The AI returned an unexpected response. Please try rephrasing your prompt.');
    }
    if (err.message?.includes('API_KEY_INVALID') || err.message?.includes('API key')) {
      throw new Error('Invalid Gemini API key. Please check your .env file.');
    }
    if (err.message?.includes('quota') || err.message?.includes('429')) {
      throw new Error('API quota exceeded. Please wait a moment and try again.');
    }
    throw new Error(err.message || 'Failed to generate form. Please try again.');
  }
}
