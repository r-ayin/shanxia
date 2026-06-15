import { createOpenAI } from '@ai-sdk/openai';

const deepseek = createOpenAI({
  apiKey: process.env.DEEPSEEK_API_KEY,
  baseURL: 'https://api.deepseek.com/v1',
});

const config = {
  web: {
    // use application host without path prefix (e.g., http://localhost:3000)
    url: 'http://127.0.0.1:5173',
  },

  ai: {
    // fast model for DOM processing and simple tasks
    model: deepseek.chat('deepseek-chat'),
    // vision model — DeepSeek doesn't support vision natively, use chat as fallback
    visionModel: deepseek.chat('deepseek-chat'),
    // agentic model for decision making
    agenticModel: deepseek.chat('deepseek-chat'),
  },

  reporter: {
    // Save a local HTML report after each run.
    html: true,
    // Save a local markdown report after each run.
    markdown: true,
    // Group runs by title in Testomat.io / HTML reports. Defaults to today's date — customize or remove.
    runGroup: new Date().toISOString().slice(0, 10),
  },
};

export default config;
