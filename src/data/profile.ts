export interface ProfileData {
  name: string;
  shortName: string;
  primaryTitle: string;
  headline: string;
  subheadline: string;
  aboutLead: string;
  aboutParagraphs: string[];
  location: string;
  email: string;
  githubUrl: string;
  githubHandle: string;
  linkedinUrl: string;
  linkedinHandle: string;
  resumePath: string;
  resumeFilename: string;
  availabilityNote: string;
  freelanceNote: string;
  primaryHeroSkills: string[];
  highlightMetrics: {
    label: string;
    value: string;
    note: string;
  }[];
}

export const profile: ProfileData = {
  name: 'Malesh Kumar Prajapati',
  shortName: 'Malesh Kumar',
  primaryTitle: 'AI Engineer | GenAI & LLM Developer',
  headline: 'Building reliable LLM backends, RAG pipelines, and guarded AI agents.',
  subheadline:
    'AI Engineer with 3+ years of overall engineering experience, including 2+ years designing and shipping Python, FastAPI, Django/DRF, and Generative AI systems with deterministic guardrails and structured evaluation.',
  aboutLead:
    'I bridge probabilistic foundation models with deterministic backend engineering so AI applications stay predictable, verifiable, and safe in production.',
  aboutParagraphs: [
    'My background began in 24/7 data center infrastructure and SLA troubleshooting before transitioning into dedicated Generative AI engineering—building multi-step AI agents, RAG retrieval workflows, and Azure OpenAI integrations with Python and FastAPI.',
    'Currently, I work on Python backend architecture and AI application integration using Django, Django REST Framework, and MongoDB, integrating legacy PHP APIs alongside React frontends while exploring Qdrant for vector search.',
    'Across my work, I treat LLM calls as one untrusted component inside a typed system: enforcing code-level guardrails, isolating untrusted prompts, designing clean fallbacks when inference fails, and validating pipelines with automated test sets.',
  ],
  location: 'Mumbai, Maharashtra, India',
  email: 'maleshkumar12345@gmail.com',
  githubUrl: 'https://github.com/Malesh245',
  githubHandle: 'github.com/Malesh245',
  linkedinUrl: 'https://www.linkedin.com/in/maleshkumar/',
  linkedinHandle: 'linkedin.com/in/maleshkumar',
  resumePath: '/MALESH_KUMAR_PRAJAPATI_Resume.pdf',
  resumeFilename: 'MALESH_KUMAR_PRAJAPATI_Resume.pdf',
  availabilityNote:
    'Open to AI Engineer / GenAI & LLM Developer roles and technical backend collaborations.',
  freelanceNote:
    'Available for scoped freelance engagements: FastAPI/Django AI backends, RAG retrieval architecture, structured LLM workflows, and agent guardrail integration.',
  primaryHeroSkills: [
    'Python',
    'FastAPI',
    'Django & DRF',
    'LLMs & RAG',
    'AI Agents',
    'PostgreSQL / MongoDB',
  ],
  highlightMetrics: [
    {
      label: 'Total Engineering Experience',
      value: '3+ Years',
      note: 'Infrastructure Ops (2023–2024) to GenAI & Backend Engineering (2024–Present)',
    },
    {
      label: 'GenAI & LLM Focus',
      value: '2+ Years',
      note: 'Azure OpenAI, Groq, Gemini, RAG pipelines, agentic tools & test-set evaluation',
    },
    {
      label: 'Core Backend Stack',
      value: 'Python · FastAPI · DRF',
      note: 'Typed REST/WebSocket APIs, PostgreSQL, MongoDB, and Qdrant exploration',
    },
  ],
};
