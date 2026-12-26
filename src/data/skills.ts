export interface SkillGroup {
  id: string;
  title: string;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    id: 'ai-llm',
    title: 'AI / LLM',
    items: [
      'Generative AI & LLMs',
      'RAG Pipelines',
      'AI Agents',
      'Embeddings',
      'Prompt Optimization',
      'Test-Set Evaluation',
      'Azure OpenAI',
      'Groq API',
      'Gemini API',
      'LangChain',
      'Faster-Whisper',
    ],
  },
  {
    id: 'backend',
    title: 'Backend',
    items: [
      'Python',
      'FastAPI',
      'Django',
      'Django REST Framework',
      'REST APIs',
      'WebSockets',
      'PHP API Integration',
      'React & TypeScript',
    ],
  },
  {
    id: 'databases',
    title: 'Databases',
    items: [
      'PostgreSQL',
      'MongoDB',
      'Qdrant (Exploring)',
      'Vector Search',
      'SQLite',
      'SQL',
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      'Git',
      'Docker',
      'Pytest',
      'Postman',
      'Playwright & WebMCP',
      'Linux / Windows Server Ops',
    ],
  },
];
