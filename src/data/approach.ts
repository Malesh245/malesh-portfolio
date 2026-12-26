export interface EngineeringPillar {
  index: string;
  title: string;
  summary: string;
  concreteExample: string;
  sourceProject: string;
  sourceSlug: string;
}

export const engineeringPillars: EngineeringPillar[] = [
  {
    index: '01',
    title: 'Deterministic Guardrails Over Prompt-Only Trust',
    summary:
      'System prompts guide tone and intent, while Python code enforces invariants that models must never violate.',
    concreteExample:
      'In ApplyFlow AI, server-side endpoints validate file magic bytes, enforce rate limiting and PostgreSQL RLS ownership, and reject application submission unless state == APPROVED.',
    sourceProject: 'ApplyFlow AI',
    sourceSlug: 'applyflow-ai',
  },
  {
    index: '02',
    title: 'Untrusted Content Isolation & Human Checkpoints',
    summary:
      'External resumes, postings, and user inputs are treated as inert data, and irreversible actions stay strictly behind explicit user confirmation.',
    concreteExample:
      'In ApplyFlow AI, external text is wrapped in <untrusted source="..."> fences, and final application submission endpoints are intentionally excluded from WebMCP agent tool schemas.',
    sourceProject: 'ApplyFlow AI',
    sourceSlug: 'applyflow-ai',
  },
  {
    index: '03',
    title: 'Graceful Degradation & Persistent State First',
    summary:
      'Third-party APIs and hosting runtimes impose strict limits; backend services must persist state cleanly and fall back without breaking user workflows.',
    concreteExample:
      'VaniScribe separates local Faster-Whisper WebSocket inference from serverless HTTP / browser speech fallbacks while persisting finalized transcripts to PostgreSQL via SQLAlchemy 2.',
    sourceProject: 'VaniScribe',
    sourceSlug: 'vaniscribe',
  },
  {
    index: '04',
    title: 'Provider Abstractions & Mockable Test Suites',
    summary:
      'Isolating LLM and STT SDKs behind Python Protocols enables fast, deterministic pytest suites for state machines, VAD buffers, and edge cases.',
    concreteExample:
      'ApplyFlow AI (15 test modules) and VaniScribe (5 test modules) test prompt injection fences, JWT ownership, and WebSocket audio buffering offline via AIProvider and BaseSTTProvider mocks.',
    sourceProject: 'VaniScribe',
    sourceSlug: 'vaniscribe',
  },
];
