const { Groq } = require('groq-sdk');
const dotenv = require('dotenv');

dotenv.config();

const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

exports.generateFlashcardsPrompt = async (notes) => {
  const prompt = `
Generate educational flashcards based on the following notes.
Return ONLY valid JSON.
No markdown formatting (do not wrap in \`\`\`json \`\`\`).
No explanation.
No code block.

Output format must exactly match this structure:
{
  "title": "Topic title",
  "flashcards": [
    {
      "id": 1,
      "question": "Question text here?",
      "answer": "Answer text here"
    }
  ]
}

Notes:
${notes}
  `;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'llama-3.3-70b-versatile',
    temperature: 0.2,
    response_format: { type: 'json_object' },
  });

  return completion.choices[0]?.message?.content;
};

exports.generateQuizPrompt = async (notes) => {
  const prompt = `
Generate multiple-choice questions based on the following notes.
Return ONLY valid JSON.
No markdown formatting (do not wrap in \`\`\`json \`\`\`).
No explanation.
No code block.
Exactly four options per question.

Output format must exactly match this structure:
{
  "title": "Topic title",
  "questions": [
    {
      "id": 1,
      "question": "Question text here?",
      "options": [
        "Option A",
        "Option B",
        "Option C",
        "Option D"
      ],
      "correctAnswer": "Exact string of correct option"
    }
  ]
}

Notes:
${notes}
  `;

  const completion = await groq.chat.completions.create({
    messages: [
      {
        role: 'user',
        content: prompt,
      },
    ],
    model: 'llama-3.3-70b-versatile',
    temperature: 0.2,
    response_format: { type: 'json_object' },
  });

  return completion.choices[0]?.message?.content;
};
