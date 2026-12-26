export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  period: string;
  location: string;
  highlights: string[];
}

export interface EducationEntry {
  degree: string;
  institution: string;
  period: string;
  location: string;
}

export const experiences: ExperienceEntry[] = [
  {
    id: 'klassroom-edutech',
    role: 'AI Engineer',
    company: 'Klassroom Edutech',
    period: 'Dec 2026 – Present',
    location: 'Borivali, India',
    highlights: [
      'Developing Python backend services and AI integrations using Django and Django REST Framework.',
      'Working with MongoDB for application data management and exploring Qdrant for vector search.',
      'Integrating existing PHP APIs with Python services and collaborating on React/Django frontend integration.',
    ],
  },
  {
    id: 'genaikit',
    role: 'GenAI Engineer',
    company: 'GenAIKit Software Solution Private Limited',
    period: 'Oct 2024 – Nov 2026',
    location: 'Nanded',
    highlights: [
      'Developed LLM-powered applications using Python, FastAPI, and Azure OpenAI with REST API integration.',
      'Built AI agents and multi-step agentic workflows using LLMs, tools, and structured prompts.',
      'Built RAG pipelines with embeddings and vector search, and evaluated LLM outputs on test sets to reduce hallucinations.',
    ],
  },
  {
    id: 'quess-corp',
    role: 'Associate Engineer',
    company: 'Quess Corp',
    period: 'Mar 2023 – Feb 2024',
    location: 'Navi-Mumbai',
    highlights: [
      'Monitored server and network infrastructure in a 24/7 data center environment.',
      'Troubleshot hardware, Linux/Windows server issues, and support tickets within SLA timelines.',
    ],
  },
];

export const education: EducationEntry[] = [
  {
    degree: 'Bachelor of Science (IT)',
    institution: 'Vedanta College',
    period: 'Jun 2018 – May 2021',
    location: 'Kalyan',
  },
  {
    degree: 'Higher Secondary School Certificate',
    institution: 'Model College of Commerce and Science',
    period: 'Jun 2016 – Apr 2018',
    location: 'Kalyan',
  },
];
