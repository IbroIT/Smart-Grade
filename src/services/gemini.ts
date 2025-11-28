const HUGGINGFACE_API_URL = 'https://api-inference.huggingface.co/models/tiiuae/falcon-7b-instruct';

const getHuggingFaceHeaders = (): HeadersInit => {
  const apiKey = import.meta.env.VITE_HUGGINGFACE_API_KEY;
  return {
    'Content-Type': 'application/json',
    Authorization: `Bearer ${apiKey}`,
  };
};

interface AIQuestion {
  id: number;
  question: string;
}

interface AIGrade {
  content: number;
  contentMax: number;
  structure: number;
  structureMax: number;
  grammar: number;
  grammarMax: number;
  total: number;
  totalMax: number;
  percentage: number;
}

interface AIFeedback {
  questions: AIQuestion[];
  grade: AIGrade;
  errors: string[];
  recommendations: string[];
  conclusion: string;
}

async function callHuggingFaceAPI(prompt: string): Promise<string> {
  try {
    const response = await fetch(HUGGINGFACE_API_URL, {
      method: 'POST',
      headers: getHuggingFaceHeaders(),
      body: JSON.stringify({
        inputs: prompt,
        parameters: {
          max_new_tokens: 1000,
          temperature: 0.7,
        },
      }),
      signal: AbortSignal.timeout(60000),
    });

    if (!response.ok) {
      throw new Error(`Hugging Face API error: ${response.statusText}`);
    }

    const data = await response.json();
    const content = data[0]?.generated_text || data?.generated_text;
    
    if (!content) {
      throw new Error('No content received from Hugging Face API');
    }

    return content;
  } catch (error) {
    console.error('Hugging Face API error:', error);
    throw error;
  }
}

function parseJSON(text: string): any {
  // Remove markdown code blocks if present
  let jsonStr = text.replace(/```json\n?/g, '').replace(/```\n?/g, '');
  // Try to find JSON object in the text
  const jsonMatch = jsonStr.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    jsonStr = jsonMatch[0];
  }
  return JSON.parse(jsonStr);
}

export async function generateAIQuestions(taskDescription: string, studentText: string): Promise<AIQuestion[]> {
  const prompt = `Task: Generate exactly 3 critical thinking questions for a student's assignment submission.

Task Description: ${taskDescription}

Student's Answer: ${studentText.substring(0, 2000)}

Generate 3 questions that:
1. Test understanding of the main concepts
2. Ask about reasoning and sources
3. Ask for conclusions and applications

Respond ONLY with a valid JSON object (no markdown, no code blocks) in this format:
{
  "questions": [
    {"id": 1, "question": "..."},
    {"id": 2, "question": "..."},
    {"id": 3, "question": "..."}
  ]
}`;

  const response = await callHuggingFaceAPI(prompt);
  const parsed = parseJSON(response);
  return parsed.questions || [];
}

export async function gradeAssignment(
  taskDescription: string,
  studentText: string,
  studentAnswers: string[]
): Promise<AIFeedback> {
  const prompt = `You are an experienced teacher. Evaluate a student's assignment and their answers to follow-up questions.

Task Description: ${taskDescription}

Student's Original Answer: ${studentText.substring(0, 1500)}

Student's Answers to Follow-up Questions:
1. ${studentAnswers[0] || 'No answer'}
2. ${studentAnswers[1] || 'No answer'}
3. ${studentAnswers[2] || 'No answer'}

Analyze the work considering:
- Content accuracy and depth (out of 15)
- Structure and organization (out of 10)
- Grammar and language quality (out of 5)
- Answers to questions (reflected in content score)

Respond ONLY with a valid JSON object (no markdown, no code blocks) in this format:
{
  "grade": {
    "content": 12,
    "contentMax": 15,
    "structure": 8,
    "structureMax": 10,
    "grammar": 4,
    "grammarMax": 5,
    "total": 24,
    "totalMax": 30,
    "percentage": 80
  },
  "errors": ["error1", "error2"],
  "recommendations": ["recommendation1", "recommendation2"],
  "conclusion": "Brief conclusion about the work"
}`;

  const response = await callHuggingFaceAPI(prompt);
  const parsed = parseJSON(response);
  
  return {
    questions: [],
    grade: parsed.grade,
    errors: parsed.errors || [],
    recommendations: parsed.recommendations || [],
    conclusion: parsed.conclusion || 'Work completed'
  };
}
