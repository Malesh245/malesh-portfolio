export type ArchitectureDiagramKey =
  | 'applyflow-ai'
  | 'vaniscribe'
  | 'studyitup'
  | 'advanced-rag-system';

export interface ProjectCaseStudy {
  slug: string;
  title: string;
  subtitle: string;
  category: string;
  featured: boolean;
  timeframe: string;
  stack: string[];
  recruiterSummary: string;
  recruiterHighlights: string[];

  overview: string;
  problemStatement: string;
  goalsAndRequirements: string[];
  myContribution: string[];

  architectureDiagramKey: ArchitectureDiagramKey;
  architectureSummary: string;

  workflowAndDataFlow: {
    step: string;
    title: string;
    detail: string;
  }[];

  technologyChoices: {
    technology: string;
    role: string;
    reasoning: string;
  }[];

  implementationDetails: {
    title: string;
    detail: string;
    codeRef?: string;
  }[];

  challengesAndSolutions: {
    challenge: string;
    solution: string;
  }[];

  testingAndEvaluation: {
    summary: string;
    cases: string[];
  };

  limitationsAndFuture: {
    limitations: string[];
    futureImprovements: string[];
  };

  screenshotsOrDemo: {
    demoNote: string;
    sampleOutputTitle?: string;
    sampleOutput?: string;
  };

  links: {
    githubUrl?: string;
    githubNote?: string;
    liveUrl?: string;
    liveNote?: string;
  };
}

export const projects: ProjectCaseStudy[] = [
  {
    slug: 'applyflow-ai',
    title: 'ApplyFlow AI',
    subtitle: 'Human-in-the-Loop WebMCP Job Application Agent',
    category: 'AI Agents & Secure Backend',
    featured: true,
    timeframe: 'Sep 2026 – Dec 2026',
    stack: [
      'Python',
      'FastAPI',
      'Gemini API',
      'WebMCP',
      'Playwright',
      'Supabase PostgreSQL',
      'React',
      'TypeScript',
    ],
    recruiterSummary:
      'Built a FastAPI + React + WebMCP agentic workspace that parses resumes via Gemini, scores live job postings, automates form filling in Playwright, and enforces human approval gates.',
    recruiterHighlights: [
      'Exposed typed browser capabilities via W3C WebMCP (document.modelContext.registerTool) backed by JWT-authenticated FastAPI routes.',
      'Hard-enforced human approval gate: approve_application and final submission routes are intentionally excluded from WebMCP agent tools.',
      'Verified across 15 pytest modules covering prompt-injection fencing, JWT auth, Row Level Security ownership, and automation state transitions.',
    ],

    overview:
      'ApplyFlow AI is a human-plus-agent job application workspace built for the OpenAI WebMCP Challenge where structured WebMCP tools assist with job discovery, match explanation, and browser form filling while users retain full control over authentication, CAPTCHAs, sensitive fields, and final submission.',
    problemStatement:
      'Conventional browser-automation agents rely on fragile DOM screen-scraping and lack enforceable trust boundaries, risking prompt injection from untrusted job descriptions, fabricated applicant answers, or unapproved form submissions.',
    goalsAndRequirements: [
      'Parse uploaded PDF/DOCX resumes into structured schemas exclusively on the backend without exposing LLM keys to the browser.',
      'Expose deterministic, schema-validated capabilities to connected AI agents via WebMCP without duplicating business or auth logic.',
      'Pause and hand the live browser session back to the user whenever login, MFA, SSO, or CAPTCHA verification appears.',
      'Enforce a hard architectural invariant where neither an agent nor a single click can submit an application without explicit human review.',
    ],
    myContribution: [
      'Architected the end-to-end FastAPI backend, Supabase PostgreSQL Row Level Security model, and React + TypeScript WebMCP frontend.',
      'Implemented the AIProvider protocol and GeminiProvider for structured resume extraction and explainable job match analysis.',
      'Built prompt-injection fencing (<untrusted source="...">) and the Playwright automation state machine with a READY_FOR_APPROVAL checkpoint.',
      'Authored automated unit and security tests across authentication, input validation, ATS adapters, and prompt-injection defenses.',
    ],

    architectureDiagramKey: 'applyflow-ai',
    architectureSummary:
      'Browser WebMCP tools route authenticated JWT requests through FastAPI middleware (rate limiting, Pydantic validation, ownership checks) into Supabase PostgreSQL with RLS, Gemini AIProvider, and Playwright browser sessions.',

    workflowAndDataFlow: [
      {
        step: '01',
        title: 'Resume Ingestion & Backend Extraction',
        detail:
          'User uploads PDF/DOCX; FastAPI validates file magic bytes and size, extracts raw text (pypdf/python-docx), wraps it in <untrusted> fences, and extracts structured skills and experience via GeminiProvider.',
      },
      {
        step: '02',
        title: 'Live Job Sync & Zero-LLM-Cost Scoring',
        detail:
          'Background ingestion pulls live postings from public job APIs (RemoteOK, Arbeitnow, The Muse, Himalayas, We Work Remotely) and ranks candidates using keyword matching before invoking Gemini for bounded match explanations.',
      },
      {
        step: '03',
        title: 'WebMCP Agent Tool Dispatch',
        detail:
          'Authenticated frontend registers typed tools (get_top_matches, prepare_application, start_auto_apply) via document.modelContext.registerTool, calling secured FastAPI endpoints with the user’s Supabase JWT.',
      },
      {
        step: '04',
        title: 'Playwright Form Mapping & Human Pause',
        detail:
          'BrowserAutomationProvider opens a visible persistent session, maps profile fields onto ATS forms, pauses on LOGIN_REQUIRED or CAPTCHA_REQUIRED, and stops at READY_FOR_APPROVAL.',
      },
      {
        step: '05',
        title: 'REST-Only Final Approval',
        detail:
          'Only an explicit human click in the ApplicationReadyCard UI calls the REST-only continue_auto_apply endpoint to transition from APPROVED to verified SUBMITTED.',
      },
    ],

    technologyChoices: [
      {
        technology: 'FastAPI + Pydantic v2 + SQLAlchemy 2',
        role: 'Backend API & State Machine Enforcement',
        reasoning:
          'Enforces strict schema validation, rate limiting (slowapi), and authorization boundaries across both human REST calls and WebMCP tool calls.',
      },
      {
        technology: 'W3C WebMCP (document.modelContext.registerTool)',
        role: 'Structured Agent Interface',
        reasoning:
          'Replaces brittle screen-scraping by letting agents invoke typed capabilities while keeping auth and business rules inside FastAPI.',
      },
      {
        technology: 'Gemini via AIProvider Protocol',
        role: 'Structured Resume Parsing & Explanations',
        reasoning:
          'Protocol abstraction decouples business logic from Google GenAI SDK so models can be swapped or mocked cleanly in tests.',
      },
      {
        technology: 'Supabase PostgreSQL + Row Level Security',
        role: 'Auth, Storage & Defense-in-Depth Persistence',
        reasoning:
          'Combines JWT verification with database-level RLS policies alongside explicit backend ownership checks.',
      },
    ],

    implementationDetails: [
      {
        title: 'Prompt Injection Isolation (<untrusted> Fencing)',
        detail:
          'All external text (job postings, uploaded resumes) is truncated, tagged inside <untrusted source="..."> blocks via fence_untrusted(), and paired with UNTRUSTED_PREAMBLE instructions in every system prompt.',
        codeRef: 'api/app/ai/prompts.py',
      },
      {
        title: 'Non-Bypassable Human Submission Boundary',
        detail:
          'approve_application and continue_auto_apply are intentionally omitted from apps/web/src/webmcp/tools.ts. Server-side submit endpoints hard-fail unless the state machine has already reached APPROVED.',
        codeRef: 'docs/architecture/webmcp.md',
      },
      {
        title: 'Bounded AI Cost Control',
        detail:
          'AIProvider.score_and_explain_matches runs only on pre-filtered top candidates rather than raw job ingestion feeds, preventing unbounded LLM API usage.',
        codeRef: 'api/app/ai/provider.py',
      },
    ],

    challengesAndSolutions: [
      {
        challenge: 'Preventing untrusted job descriptions from hijacking WebMCP tool execution.',
        solution:
          'Combined strict prompt fencing for external content with server-side removal of final approval and submission capabilities from the WebMCP tool surface.',
      },
      {
        challenge: 'Real external employer portals frequently enforce login, MFA, or anti-bot CAPTCHAs.',
        solution:
          'Automation pauses cleanly in LOGIN_REQUIRED or BLOCKED states, keeps the visible browser window open for the user to act, and resumes via resume_after_login.',
      },
      {
        challenge: 'Repeatable end-to-end verification without spamming real employers.',
        solution:
          'Built DemoAutomationProvider targeting a controlled internal ATS flow so submission mechanics run deterministically without affecting external employers.',
      },
    ],

    testingAndEvaluation: {
      summary:
        '15 automated pytest test modules covering auth, security boundaries, state transitions, and provider contracts, plus TypeScript and Vite production build verification.',
      cases: [
        'test_prompt_injection.py: Verifies <untrusted> wrapping, truncation bounds, and immunity to injected instructions across system prompts.',
        'test_application_state_machine.py & test_prepare_application_without_match.py: Enforces valid state transitions and blocks unapproved submissions.',
        'test_jwt_auth.py, test_ownership.py, test_upload_validation.py, test_input_validation.py: Verifies JWT checks, cross-user isolation, and file magic-byte checks.',
        'test_ai_provider_contract.py, test_ats_adapters.py, test_browser_session_manager.py, test_matching_scoring.py: Validates deterministic behavior via MockAIProvider.',
      ],
    },

    limitationsAndFuture: {
      limitations: [
        'Job ranking uses keyword and title scoring in the MVP rather than full pgvector semantic retrieval at scale.',
        'Demo walkthrough relies on DemoAutomationProvider because external ATS bot protections vary by employer.',
        'Alembic migrations are maintained manually alongside SQLAlchemy models in supabase/migrations/.',
      ],
      futureImprovements: [
        'Enable pgvector embeddings across curated job subsets for hybrid keyword and semantic candidate retrieval.',
        'Add modular ATS adapter profiles for Greenhouse, Lever, and Workday form layouts.',
        'Introduce unified schema generation between Pydantic DTOs and TypeScript frontend types.',
      ],
    },

    screenshotsOrDemo: {
      demoNote:
        'Frontend web workspace is deployed on Vercel; backend automation requires Supabase and Gemini environment configuration.',
      sampleOutputTitle: 'Registered WebMCP Safety Boundary',
      sampleOutput: `Low-Risk Read Tools   -> get_profile, search_jobs, get_top_matches, get_application_log\nMedium-Risk Actions   -> prepare_application, fill_application, resume_after_login\nRestricted UI-Only    -> approve_application, continue_auto_apply (NOT exposed to WebMCP)\nHard State Gate       -> submit_application fails unless state == APPROVED`,
    },

    links: {
      githubUrl: 'https://github.com/Malesh245/ApplyFlowAI',
      liveUrl: 'https://apply-flow-ai-web.vercel.app/',
    },
  },

  {
    slug: 'vaniscribe',
    title: 'VaniScribe',
    subtitle: 'Multilingual Hindi, English & Hinglish Speech-to-Text Studio',
    category: 'Real-Time Speech AI',
    featured: true,
    timeframe: 'Nov 2026',
    stack: [
      'Python',
      'FastAPI',
      'Faster-Whisper',
      'WebSockets',
      'Web Audio API',
      'PostgreSQL',
      'SQLAlchemy 2',
      'React',
    ],
    recruiterSummary:
      'Engineered a local-first multilingual speech transcription studio supporting Hindi, English, and Hinglish via Web Audio 16kHz PCM16 WebSocket streaming, adaptive RMS VAD, Faster-Whisper, and PostgreSQL CRUD.',
    recruiterHighlights: [
      'Implemented RealtimeStreamingSession with 250ms onset pre-roll, adaptive noise-floor RMS VAD, and ~900ms chunked Faster-Whisper partial previews.',
      'Built Devanagari + Latin script heuristics (hi-en) for Hinglish and multilingual prompt conditioning without external STT API keys.',
      'Solved Vercel 250 MB serverless bundle constraints via dual deployment modes (local Faster-Whisper WebSocket vs serverless Browser/Remote fallback).',
    ],

    overview:
      'VaniScribe is a full-stack multilingual Speech-to-Text web studio supporting Hindi, English, and mixed Hindi-English (Hinglish) using local Faster-Whisper (tiny, cpu, int8) inference, FastAPI WebSocket streaming, React, and PostgreSQL.',
    problemStatement:
      'Commercial speech APIs incur per-minute costs, lock user audio to external clouds, and struggle with code-switched Hinglish, while local Whisper models lack native token-level streaming.',
    goalsAndRequirements: [
      'Deliver near-real-time partial transcription previews and clean finalized segments from microphone audio in Hindi, English, and Hinglish.',
      'Run locally with zero external STT API keys via CTranslate2 Faster-Whisper.',
      'Persist finalized transcripts in PostgreSQL with full CRUD, search, filtering, pinning, and .txt/.srt/.json exports.',
      'Handle mic denials, hardware disconnects, malformed WebSocket frames, and serverless hosting constraints cleanly.',
    ],
    myContribution: [
      'Designed and built the FastAPI backend, RealtimeStreamingSession audio buffer, adaptive VAD, and FasterWhisperProvider warmup lifecycle.',
      'Built the Web Audio API 16kHz mono PCM16 capture hook (useRealtimeTranscriber.js), waveform visualizer, and history CRUD dashboard in React.',
      'Set up PostgreSQL persistence with SQLAlchemy 2 + psycopg3, Docker Compose local Postgres, and Vercel multi-service deployment config.',
      'Wrote pytest coverage across audio utilities, streaming/silence skipping, STT factory resolution, database CRUD, and entrypoints.',
    ],

    architectureDiagramKey: 'vaniscribe',
    architectureSummary:
      'Browser Web Audio API streams 16kHz PCM16 frames over WS /ws/transcribe into RealtimeStreamingSession (pre-roll + adaptive RMS VAD), running thread-locked Faster-Whisper chunk inference and committing final segments to PostgreSQL.',

    workflowAndDataFlow: [
      {
        step: '01',
        title: '16kHz PCM16 Browser Audio Capture',
        detail:
          'Frontend captures microphone audio via Web Audio API, encodes 16kHz mono PCM16 frames, and streams binary chunks over WS /ws/transcribe.',
      },
      {
        step: '02',
        title: 'Pre-Roll & Adaptive Noise-Floor VAD',
        detail:
          'RealtimeStreamingSession keeps a 250ms circular pre-roll buffer and computes adaptive RMS energy thresholds (2.2x tracked noise floor, clamped to safe bounds) to detect active speech without clipping word onsets.',
      },
      {
        step: '03',
        title: 'Chunked Partial Inference (~900ms)',
        detail:
          'During active speech, buffered audio converts to in-memory WAV bytes and triggers FasterWhisperProvider (tiny, cpu, int8) under a thread lock to emit non-blocking partial UI previews.',
      },
      {
        step: '04',
        title: 'Script Detection & Final Commit',
        detail:
          'When speech pauses, finalized segments pass through Devanagari + Latin script detection (hi-en) and persist to the PostgreSQL transcriptions table via SQLAlchemy 2.',
      },
    ],

    technologyChoices: [
      {
        technology: 'Faster-Whisper (CTranslate2 tiny / cpu / int8)',
        role: 'Local Multilingual STT Engine',
        reasoning:
          'Delivers fast int8 CPU inference without external API costs or cloud audio dependency, cached locally via FastAPI lifespan warmup.',
      },
      {
        technology: 'FastAPI WebSockets + Thread-Locked Inference',
        role: 'Streaming Audio Pipeline',
        reasoning:
          'Handles bidirectional audio frames and control updates (mid-session language/model switches) while serializing CPU-bound model calls cleanly.',
      },
      {
        technology: 'PostgreSQL + SQLAlchemy 2 + psycopg3',
        role: 'Transcript Persistence & Querying',
        reasoning:
          'Supports structured transcript metadata, pinning, language filters, search queries, and multi-format export.',
      },
    ],

    implementationDetails: [
      {
        title: 'Simulating Streaming on Non-Streaming Whisper',
        detail:
          'Faster-Whisper processes complete audio segments rather than streaming tokens. RealtimeStreamingSession bridges this gap with a 250ms pre-roll buffer and periodic ~900ms partial inference jobs followed by final segment commits.',
        codeRef: 'backend/app/services/streaming.py',
      },
      {
        title: 'Multilingual & Hinglish Prompt Conditioning',
        detail:
          'Supports Auto Multilingual, Hinglish (Roman Script), Hindi, English, and Auto modes via dynamic Whisper parameter resolution and Devanagari/Latin script detection.',
        codeRef: 'backend/app/services/stt/base.py',
      },
      {
        title: 'Serverless Bundle Adaptation',
        detail:
          'Vercel Python serverless functions enforce a 250 MB bundle cap and disallow persistent WebSockets; backend/requirements.txt omits heavy local weights on Vercel and supports Browser Speech Recognition or optional remote Whisper HTTP chunk streaming.',
        codeRef: 'README.md & vercel.json',
      },
    ],

    challengesAndSolutions: [
      {
        challenge: 'Whisper lacks native real-time token streaming and clips word starts under naive VAD.',
        solution:
          'Added a 250ms onset pre-roll buffer and adaptive RMS noise-floor thresholding so speech beginnings are retained while pure silence chunks are skipped.',
      },
      {
        challenge: 'Vercel serverless size limits (250 MB) and lack of persistent WebSockets prevent deploying local CTranslate2 weights directly.',
        solution:
          'Split runtime dependencies cleanly (requirements.txt vs requirements-local.txt) and added HTTP WAV chunk streaming alongside browser Speech Recognition fallback for Vercel deployment.',
      },
    ],

    testingAndEvaluation: {
      summary:
        'Automated backend pytest suite (5 modules) using MockMultilingualSTTProvider and synthetic sine/silence PCM16 waveforms to test audio processing, streaming, and persistence.',
      cases: [
        'test_streaming.py: Verifies silence chunk skipping (skipped_silence=True), active speech chunk transcription, hi-en detection, and DB persistence on file upload.',
        'test_audio.py: Validates WAV header encapsulation and PCM16 RMS energy VAD thresholds.',
        'test_crud.py & test_database_and_entry.py: Tests PostgreSQL/SQLAlchemy CRUD, filtering, and FastAPI app entrypoints.',
        'test_stt_factory.py: Validates STT provider resolution and configuration behavior.',
      ],
    },

    limitationsAndFuture: {
      limitations: [
        'Local tiny int8 CPU inference trades maximum accuracy on heavy background noise for low latency; larger models require GPU or remote Whisper API.',
        'Live Vercel deployment uses browser Speech Recognition or optional remote Whisper endpoints instead of serverless WebSocket Faster-Whisper.',
      ],
      futureImprovements: [
        'Add speaker diarization and punctuation restoration post-processing for long-form meetings.',
        'Support quantized Silero VAD alongside RMS thresholding for noisy environments.',
        'Deploy the WebSocket Faster-Whisper worker on a dedicated container host alongside the Vercel frontend.',
      ],
    },

    screenshotsOrDemo: {
      demoNote:
        'Live application is deployed at vaniscribe.vercel.app; full local Faster-Whisper WebSocket mode runs via Docker Compose and uvicorn.',
    },

    links: {
      githubUrl: 'https://github.com/Malesh245/VaniScribe',
      liveUrl: 'https://vaniscribe.vercel.app/',
    },
  },

  {
    slug: 'studyitup',
    title: 'StudyItUp',
    subtitle: 'AI Study Planner & Adaptive Learning Platform',
    category: 'AI Learning Platform',
    featured: true,
    timeframe: '2025 – 2026',
    stack: ['React', 'FastAPI', 'Groq API', 'LangChain', 'TypeScript', 'Python'],
    recruiterSummary:
      'Built an AI-powered study-planning and learning productivity application for competitive exam preparation featuring intelligent scheduling, adaptive learning workflows, AI chat, quizzes, and gamified progress tracking.',
    recruiterHighlights: [
      'Full-stack React + TypeScript frontend integrated with a Python + FastAPI AI backend.',
      'Powered by Groq API and LangChain for study-plan generation, adaptive workflows, interactive quizzes, and AI learning chat.',
      'Live web application deployed at studyitup.vercel.app.',
    ],

    overview:
      'StudyItUp is an AI-powered study planning and productivity platform tailored for competitive exam preparation, combining intelligent schedule generation, adaptive learning features, AI-assisted study chat, interactive quizzes, progress analytics, and gamified study tracking.',
    problemStatement:
      'Students preparing for competitive exams struggle to convert broad syllabi into realistic daily study plans, balance revision cycles, and stay consistent without structured feedback and adaptive practice.',
    goalsAndRequirements: [
      'Generate personalized, structured study schedules aligned with student goals and exam timelines.',
      'Provide responsive AI-powered learning chat and interactive quiz generation.',
      'Track learning progress through analytics dashboards and gamified study experiences.',
    ],
    myContribution: [
      'Designed and built the full-stack application connecting a React/TypeScript frontend with Python/FastAPI endpoints.',
      'Integrated Groq API and LangChain workflows for study schedule generation, adaptive learning chat, and interactive quiz features.',
      'Implemented progress analytics, gamification elements, and deployed the web frontend to Vercel.',
    ],

    architectureDiagramKey: 'studyitup',
    architectureSummary:
      'React + TypeScript SPA communicates with a Python + FastAPI backend orchestrating LangChain workflows and Groq API inference for scheduling, learning chat, quizzes, and analytics.',

    workflowAndDataFlow: [
      {
        step: '01',
        title: 'Study Goal & Syllabus Input',
        detail:
          'Learners configure exam focus, study availability, and target topics inside the React dashboard.',
      },
      {
        step: '02',
        title: 'FastAPI + LangChain Orchestration',
        detail:
          'FastAPI endpoints route planning, quiz generation, and learning-chat requests through LangChain prompt workflows.',
      },
      {
        step: '03',
        title: 'Low-Latency Groq Inference',
        detail:
          'Groq API generates structured study schedules, quiz questions, and interactive explanations returned to the UI.',
      },
      {
        step: '04',
        title: 'Progress Analytics & Gamification',
        detail:
          'Dashboard tracks completed sessions, quiz progress, and gamified milestones to sustain study consistency.',
      },
    ],

    technologyChoices: [
      {
        technology: 'Groq API',
        role: 'Low-Latency LLM Inference',
        reasoning:
          'Selected for responsive interactive study chat, dynamic schedule generation, and real-time quiz workflows.',
      },
      {
        technology: 'LangChain + FastAPI',
        role: 'Prompt Orchestration & Backend APIs',
        reasoning:
          'Structures multi-step scheduling and adaptive learning chains behind typed FastAPI REST endpoints.',
      },
      {
        technology: 'React + TypeScript',
        role: 'Interactive Learning Dashboard',
        reasoning:
          'Enables responsive scheduling views, interactive quizzes, analytics charts, and 3D learning elements.',
      },
    ],

    implementationDetails: [
      {
        title: 'Personalized Study Planning & Gamification',
        detail:
          'Combines structured schedule generation, interactive quizzes, analytics views, AI learning chat, and gamified progress tracking inside a unified web platform.',
      },
      {
        title: 'FastAPI + LangChain Integration',
        detail:
          'Decouples frontend state and learning workflows from Groq inference calls via typed Python backend endpoints.',
      },
    ],

    challengesAndSolutions: [
      {
        challenge: 'Keeping multi-day study schedule generation structured and responsive during interactive planning sessions.',
        solution:
          'Paired LangChain prompt structuring with Groq fast inference behind FastAPI endpoints to return consistent schedule formats.',
      },
    ],

    testingAndEvaluation: {
      summary:
        'Validated end-to-end user flows across authentication, schedule generation, interactive quizzes, and learning chat on the live Vercel deployment.',
      cases: [
        'Verified schedule generation and adaptive updates through React frontend integration.',
        'Validated interactive quiz generation and learning chat responsiveness via Groq API.',
      ],
    },

    limitationsAndFuture: {
      limitations: [
        'Source repository is kept private while the frontend application is live on Vercel.',
      ],
      futureImprovements: [
        'Expand spaced-repetition tuning and adaptive difficulty calibration across exam subjects.',
      ],
    },

    screenshotsOrDemo: {
      demoNote: 'Live web application is accessible at studyitup.vercel.app.',
    },

    links: {
      liveUrl: 'https://studyitup.vercel.app/',
      githubNote: 'Private repository.',
    },
  },

  {
    slug: 'advanced-rag-system',
    title: 'Advanced RAG System',
    subtitle: 'Context-Grounded Retrieval & Content Administration Platform',
    category: 'RAG & Access Control',
    featured: true,
    timeframe: '2025 – 2026',
    stack: ['Python', 'FastAPI', 'React', 'RAG', 'LLMs', 'Embeddings', 'Vector Search'],
    recruiterSummary:
      'Developed a domain-specific Retrieval-Augmented Generation system with context-grounded response workflows, authentication, user management, and content administration.',
    recruiterHighlights: [
      'Combined FastAPI retrieval orchestration with a React frontend for end users and administrators.',
      'Built authentication, user management, and content administration alongside semantic embedding retrieval.',
      'Focused on context-grounded answers derived from curated domain documents.',
    ],

    overview:
      'Advanced RAG System is a full-stack Retrieval-Augmented Generation application built with FastAPI and React that delivers domain-specific, context-grounded LLM responses alongside authentication, user management, and content administration workflows.',
    problemStatement:
      'Deploying RAG in a practical workspace requires controlled knowledge ingestion, authenticated user access, and content administration tools so teams can curate domain documents and receive grounded responses.',
    goalsAndRequirements: [
      'Provide context-grounded LLM answers derived from curated domain documents via embeddings and vector search.',
      'Support user authentication and user management for controlled workspace access.',
      'Include content administration workflows to manage indexed domain knowledge.',
    ],
    myContribution: [
      'Developed the FastAPI retrieval and context-grounding backend workflows using embeddings and vector search.',
      'Built authentication, user management, and content administration capabilities alongside the React frontend.',
    ],

    architectureDiagramKey: 'advanced-rag-system',
    architectureSummary:
      'Authenticated React client sends admin content updates and user queries through FastAPI auth middleware into document embedding indexing, semantic vector retrieval, and context-grounded LLM synthesis.',

    workflowAndDataFlow: [
      {
        step: '01',
        title: 'Authentication & Admin Ingestion',
        detail:
          'Users authenticate before querying, while administrators manage domain knowledge sources through content administration routes.',
      },
      {
        step: '02',
        title: 'Embedding & Vector Indexing',
        detail:
          'Domain content is converted into dense embeddings and indexed for semantic similarity lookup.',
      },
      {
        step: '03',
        title: 'Semantic Vector Retrieval',
        detail:
          'Incoming user queries are embedded and matched against indexed vectors to retrieve relevant domain passages.',
      },
      {
        step: '04',
        title: 'Context-Grounded LLM Generation',
        detail:
          'Retrieved domain context grounds the LLM prompt to synthesize domain-aligned answers.',
      },
    ],

    technologyChoices: [
      {
        technology: 'FastAPI',
        role: 'Retrieval, Auth & Admin API Layer',
        reasoning:
          'Provides typed request validation, async orchestration, and clean separation between auth, admin CRUD, and retrieval routes.',
      },
      {
        technology: 'Embeddings + Vector Search',
        role: 'Semantic Knowledge Retrieval',
        reasoning:
          'Enables semantic matching over domain phrasing rather than relying solely on exact keyword overlap.',
      },
      {
        technology: 'React',
        role: 'Query & Content Administration UI',
        reasoning:
          'Supports interactive Q&A alongside user management and document administration panels.',
      },
    ],

    implementationDetails: [
      {
        title: 'Authentication & Content Administration Separation',
        detail:
          'Separates everyday retrieval querying from content administration and user management routes so knowledge updates remain controlled.',
      },
      {
        title: 'Context-Grounded Response Workflows',
        detail:
          'Pairs semantic embedding retrieval with prompt grounding so answers derive directly from curated domain context.',
      },
    ],

    challengesAndSolutions: [
      {
        challenge: 'Keeping retrieved domain context aligned with evolving knowledge sources under multi-user access.',
        solution:
          'Integrated content administration workflows and user authentication directly alongside the semantic retrieval pipeline.',
      },
    ],

    testingAndEvaluation: {
      summary:
        'Evaluated retrieval relevance, context grounding, and authenticated admin/query workflows across domain test queries.',
      cases: [
        'Verified authenticated query routes versus restricted content administration routes.',
        'Evaluated retrieved context grounding on domain-specific prompts to minimize off-context answers.',
      ],
    },

    limitationsAndFuture: {
      limitations: [
        'Private implementation; internal repository and live deployment URL are not publicly hosted.',
      ],
      futureImprovements: [
        'Expand automated retrieval regression benchmarks and hybrid sparse-plus-dense retrieval.',
      ],
    },

    screenshotsOrDemo: {
      demoNote: 'Private application built as part of domain RAG engineering work.',
    },

    links: {
      githubNote: 'Private repository.',
      liveNote: 'Not publicly hosted.',
    },
  },
];
