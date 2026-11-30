export type Accent = "cyan" | "green" | "amber";

export type ArchitectureNode = {
  label: string;
  detail: string;
};

export type Decision = {
  title: string;
  body: string;
};

export type FeaturedProject = {
  slug: string;
  index: string;
  name: string;
  eyebrow: string;
  summary: string;
  focus: string;
  engineering: string;
  stack: string[];
  source: string;
  demo: string | null;
  accent: Accent;
  role: string;
  status: string;
  overview: string;
  problem: string[];
  solution: string[];
  architectureCaption: string;
  architecture: ArchitectureNode[];
  decisions: Decision[];
  challenges: string[];
  reliability: string[];
  limitations: string[];
  improvements: string[];
};

export type AdditionalProject = {
  name: string;
  description: string;
  focus: string;
  stack: string[];
  source: string;
  demo: string | null;
};

export const featuredProjects: FeaturedProject[] = [
  {
    slug: "scribeflow",
    index: "01",
    name: "ScribeFlow",
    eyebrow: "Meeting intelligence · Team project",
    summary:
      "Meeting decisions disappear inside long recordings. ScribeFlow turns audio into searchable, evidence-linked transcripts, summaries, and action items.",
    focus: "Reliable AI processing pipeline",
    engineering:
      "Resumable private uploads feed an idempotent transcription, analysis, persistence, and pgvector indexing workflow.",
    stack: ["TypeScript", "React", "Express", "PostgreSQL", "pgvector", "Vitest"],
    source: "https://github.com/nipun172006/ScribeFlow",
    demo: "https://scribeflow.onrender.com/",
    accent: "cyan",
    role:
      "Team project contributor. The repository does not assign individual feature ownership; commit and pull-request history remain the source of truth.",
    status: "Live demo available · source available",
    overview:
      "An AI meeting-intelligence platform that connects speaker-labelled transcripts, structured analysis, action items, and semantic search back to timestamped evidence.",
    problem: [
      "Raw meeting audio is slow to review and difficult to search. Important decisions and responsibilities are easy to lose when summaries are separated from their source.",
      "The system also has to coordinate large uploads and multiple external AI services without exposing credentials or silently presenting incomplete results as success.",
    ],
    solution: [
      "ScribeFlow uses direct resumable uploads to private storage, normalizes Deepgram transcription and diarisation, asks Gemini for schema-constrained analysis, and persists summaries, topics, and action items with evidence references.",
      "After analysis, transcript and summary chunks are embedded and stored in pgvector so retrieval results can point back to the relevant meeting span.",
    ],
    architectureCaption:
      "Verified repository flow: audio is uploaded to private Supabase Storage before the API coordinates transcription, structured analysis, persistence, and semantic indexing.",
    architecture: [
      { label: "Audio", detail: "Resumable TUS upload" },
      { label: "Storage", detail: "Private Supabase bucket" },
      { label: "Deepgram", detail: "Transcription + diarisation" },
      { label: "Gemini", detail: "Schema-bound analysis" },
      { label: "Postgres", detail: "Atomic persisted records" },
      { label: "pgvector", detail: "Evidence-linked retrieval" },
    ],
    decisions: [
      {
        title: "Keep audio off the API process",
        body: "The browser uploads through a short-lived, path-scoped signed TUS token. Express verifies the object after completion instead of buffering large audio files.",
      },
      {
        title: "Make processing repeat-safe",
        body: "Transcription, analysis, and indexing check persisted state before repeating provider calls. Database RPCs replace related records atomically.",
      },
      {
        title: "Treat evidence as product data",
        body: "Structured summaries and tasks retain transcript segment IDs and timestamps; semantic chunks also keep source spans and speaker metadata.",
      },
    ],
    challenges: [
      "Coordinating upload, transcription, analysis, and indexing states while keeping retries understandable.",
      "Normalizing provider output into typed records without leaking secrets or storing raw privileged responses.",
      "Keeping AI-generated findings reviewable through transcript evidence instead of presenting unsupported summaries.",
    ],
    reliability: [
      "Shared Zod schemas validate API payloads and model responses across the web, API, and shared packages.",
      "Vitest suites, CI, type checking, linting, formatting checks, builds, and opt-in provider verification scripts are documented.",
      "Idempotent handlers avoid repeated provider calls; indexing failures are logged without discarding an already persisted analysis.",
      "Pino redacts authorization headers, signed tokens, and signatures from logs.",
    ],
    limitations: [
      "End-to-end provider checks require configured Deepgram, Gemini, and Supabase accounts and may incur usage costs.",
      "Transcription and generated analysis vary with audio quality, accents, overlap, and model configuration.",
      "The deployment design targets a portfolio/demo workload, not a formally audited multi-tenant production system.",
    ],
    improvements: [
      "Add live streaming transcription and stronger background-job isolation.",
      "Introduce workspace authentication and per-user authorization boundaries.",
      "Expand multilingual evaluation and export formats while keeping evidence links intact.",
    ],
  },
  {
    slug: "search-typeahead",
    index: "02",
    name: "Distributed Search Typeahead System",
    eyebrow: "Distributed systems · Full stack",
    summary:
      "A Redis-backed typeahead system with consistent hashing, targeted cache invalidation, batched event writes, and graceful SQLite fallback.",
    focus: "Redis · consistent hashing · batching · fallback",
    engineering:
      "Three Redis nodes route keys through a virtual-node hash ring; affected prefixes are invalidated after committed batches and reads fall back to the database on cache failure.",
    stack: ["Redis", "Consistent hashing", "Cache invalidation", "Batching", "SQLite fallback", "Spring Boot"],
    source: "https://github.com/nipun172006/search-typeahead-system",
    demo: null,
    accent: "green",
    role: "Student project · repository owner",
    status: "Local systems project · source available · no public deployment",
    overview:
      "A full-stack distributed typeahead system built to study Redis routing, consistent hashing, targeted cache invalidation, batched event writes, ranking, and graceful database fallback under partial failure.",
    problem: [
      "Typeahead has to respond on every few keystrokes while ranking suggestions from historical and recent activity. Writing every search event immediately creates unnecessary storage pressure.",
      "Caching reduces read cost, but the design must decide where keys live, what to invalidate after writes, and what happens when a cache node cannot respond.",
    ],
    solution: [
      "A Spring Boot service queries a 120,000-row local SQLite dataset, aggregates search events in memory, writes them in batches, and supports overall and recency-weighted trending ranking.",
      "Suggestion keys route across three standalone Redis nodes using SHA-256 consistent hashing with virtual nodes. Reads fall back to SQLite when Redis is unavailable.",
    ],
    architectureCaption:
      "Implemented read path: a debounced React query reaches Spring Boot, checks the responsible Redis node, falls back to SQLite on a miss or cache failure, and returns ranked suggestions.",
    architecture: [
      { label: "Query", detail: "Debounced React input" },
      { label: "Service", detail: "Spring Boot API" },
      { label: "Hash ring", detail: "Virtual-node routing" },
      { label: "Redis", detail: "Three cache nodes" },
      { label: "SQLite", detail: "Ranked source data" },
      { label: "Suggestions", detail: "Overall or trending" },
    ],
    decisions: [
      {
        title: "Use direct JDBC over SQLite",
        body: "The data layer stays explicit and local for the assignment: ranking queries, transactions, and schema behavior are visible without an ORM or cloud dependency.",
      },
      {
        title: "Route keys with consistent hashing",
        body: "SHA-256 and virtual nodes distribute cache keys across three Redis instances while limiting remapping when the configured ring changes.",
      },
      {
        title: "Invalidate only affected prefixes",
        body: "After a successful batch commit, overall and trending prefix keys plus global trending are invalidated. TTL remains the recovery mechanism if invalidation fails.",
      },
    ],
    challenges: [
      "Combining historical and recent candidates while preserving deterministic tie ordering.",
      "Reducing logical write volume without losing accepted events during normal shutdown.",
      "Keeping cache failures from becoming API failures while still reporting the result source for inspection.",
    ],
    reliability: [
      "Redis connection failures and timeouts are treated as cache misses and fall back to SQLite.",
      "Batch writes run in one SQLite transaction and invalidation happens only after a successful commit.",
      "The repository documents backend tests, frontend component tests, CI, build checks, and deterministic demo scripts.",
      "The React UI handles debounce, stale-request cancellation, keyboard navigation, loading, error, and empty states.",
    ],
    limitations: [
      "Invalidation is process-local; multiple API instances would require a shared invalidation channel.",
      "Accepted events that have not yet flushed can be lost on a hard process crash.",
      "The deterministic local dataset and ranking are educational; the project does not implement machine-learned ranking or cloud deployment.",
    ],
    improvements: [
      "Move accepted events to a durable stream or log before batching.",
      "Add a distributed invalidation channel and observable cache-node health.",
      "Benchmark repeatable p50/p95 behavior under controlled load before making latency claims.",
    ],
  },
  {
    slug: "lexguard",
    index: "03",
    name: "LexGuard",
    eyebrow: "Applied AI · Legal technology",
    summary:
      "Contracts hide practical risk inside dense clauses. LexGuard structures those risks into consequences, obligations, and questions worth negotiating.",
    focus: "Safe, structured model integration",
    engineering:
      "Server-side Gemini access, strict structured output, normalization, and a deterministic fallback keep the report interface predictable.",
    stack: ["TypeScript", "React", "Express", "Gemini", "Vertex AI", "Vite"],
    source: "https://github.com/nipun172006/lexguard",
    demo: "https://lexguard-fawn.vercel.app/",
    accent: "amber",
    role: "Hackathon prototype · repository owner",
    status: "Prototype · live demo available · source available",
    overview:
      "A contract-intelligence prototype that extracts risky clauses and converts them into plain-language consequences, obligation timelines, and negotiation prompts.",
    problem: [
      "Legal and quasi-legal documents can contain one-sided obligations, broad rights assignments, renewals, arbitration terms, or liability exposure that are difficult to spot before signing.",
      "A generic summary is not enough: the output has to preserve source excerpts, separate severity from confidence, and make model uncertainty visible.",
    ],
    solution: [
      "The React interface accepts pasted text, common document formats, and supported images. An Express endpoint sends a structured risk prompt to Gemini through Vertex AI or the Gemini Developer API.",
      "The server normalizes and clamps the returned JSON before the UI renders severity-based findings, consequences, scenarios, obligations, negotiation questions, and safer wording.",
    ],
    architectureCaption:
      "Verified repository workflow: supported files or pasted text go to the Express analysis boundary, Gemini returns structured JSON, and server normalization prepares a predictable report stored for the browser session.",
    architecture: [
      { label: "Document", detail: "Text, PDF, DOCX or image" },
      { label: "API", detail: "Express analysis endpoint" },
      { label: "Gemini", detail: "Vertex AI or developer API" },
      { label: "Normalize", detail: "Clamp + validate output" },
      { label: "Report", detail: "Risks, obligations, questions" },
    ],
    decisions: [
      {
        title: "Keep model credentials server-side",
        body: "The Vercel demo calls the Gemini Developer API with a server-only key. The original Cloud Run setup supported Vertex AI through its service identity. Neither setup exposes provider credentials to the frontend.",
      },
      {
        title: "Design around a report schema",
        body: "The prompt requests strict JSON and the server normalizes severities, scores, and missing fields so the interface does not depend on free-form model prose.",
      },
      {
        title: "Preserve a deterministic demo path",
        body: "A clearly labelled sample fallback keeps the product explainable without an API key; it is not presented as analysis of the uploaded document.",
      },
    ],
    challenges: [
      "Extracting usable text across document and image formats before model analysis.",
      "Turning probabilistic model output into a stable, readable risk-report contract.",
      "Communicating legal and privacy boundaries without presenting generated analysis as professional legal advice.",
    ],
    reliability: [
      "Server normalization clamps scores, normalizes severity labels, and supplies safe structural fallbacks.",
      "Deterministic analyzer tests run without depending on live provider output.",
      "The public methodology and legal-awareness panels explain how findings are produced and how they should be reviewed.",
      "Credentials stay outside the browser bundle and local environment files remain uncommitted.",
    ],
    limitations: [
      "Model output can miss clauses or misclassify risk and must be checked against the quoted source text.",
      "Submitted documents may be sent to the configured Gemini service; confidential material requires an appropriate deployment and provider configuration.",
      "This is a hackathon prototype for legal awareness, not legal advice or an audited contract-review product.",
    ],
    improvements: [
      "Add a document-retention policy and clearer deletion controls.",
      "Build a labelled evaluation set for clause detection and report consistency.",
      "Add authenticated workspaces and human review states before considering sensitive use cases.",
    ],
  },
];

export const additionalProjects: AdditionalProject[] = [
  {
    name: "Python HTTP/1.1 Server",
    description:
      "A dependency-free server built on Python sockets with bounded worker concurrency, keep-alive, streamed static files, safe path handling, and JSON uploads.",
    focus: "Networking & concurrency",
    stack: ["Python", "Sockets", "HTTP/1.1", "Unit tests"],
    source: "https://github.com/nipun172006/python-http-server",
    demo: null,
  },
  {
    name: "Math Animation Generator",
    description:
      "An AI-assisted educational animation pipeline with structured math modes, flexible Manim code generation, sanitizers, and a React interface for rendering step-by-step visuals.",
    focus: "Guarded AI code generation",
    stack: ["Python", "FastAPI", "React", "Manim", "Gemini", "Ollama"],
    source: "https://github.com/nipun172006/math-animation-generator",
    demo: null,
  },
  {
    name: "University Library Platform",
    description:
      "A multi-tenant library application with university-scoped inventory, student and administrator roles, lending workflows, CSV imports, and HttpOnly cookie sessions.",
    focus: "Multi-tenant full-stack platform",
    stack: ["React", "Express", "MongoDB", "JWT", "Role-based access"],
    source: "https://github.com/nipun172006/university-library-platform",
    demo: "https://mern-final-project-phi.vercel.app/",
  },
  {
    name: "RideShare Backend",
    description:
      "A Spring Boot service with JWT authentication, user and driver roles, validated ride workflows, MongoDB persistence, global error handling, and an end-to-end API script.",
    focus: "Authenticated backend workflows",
    stack: ["Java", "Spring Boot", "Spring Security", "MongoDB", "JWT"],
    source: "https://github.com/nipun172006/rideshare-backend",
    demo: null,
  },
  {
    name: "Anvil Retrieval Controller",
    description:
      "A team hackathon submission exploring a guarded precision controller for corrupted retrieval queries, with deterministic checks, multi-seed experiments, and documented contribution boundaries.",
    focus: "Retrieval robustness & benchmarking",
    stack: ["Python", "NumPy", "Retrieval", "Optimization", "Benchmarks"],
    source: "https://github.com/nipun172006/anvil",
    demo: null,
  },
];

export const foundationProjects: AdditionalProject[] = [
  {
    name: "MiniProjectMERN",
    description: "A focused notes API for practising Express routing, controller boundaries, Mongoose models, and environment configuration.",
    focus: "MERN foundations",
    stack: ["JavaScript", "Express", "MongoDB", "Mongoose"],
    source: "https://github.com/nipun172006/MiniProjectMERN",
    demo: null,
  },
  {
    name: "e-commerceSpring",
    description: "Coursework modelling products, carts, orders, and simulated payments through validated DTOs and Spring service boundaries.",
    focus: "Spring foundations",
    stack: ["Java", "Spring Boot", "MongoDB", "JUnit"],
    source: "https://github.com/nipun172006/e-commerceSpring",
    demo: null,
  },
  {
    name: "Low-Level Design Exercises",
    description: "Standalone Java models for elevators, parking, movie booking, games, strategies, factories, state, and domain services.",
    focus: "Object-oriented design",
    stack: ["Java", "SOLID", "Design patterns", "Domain modelling"],
    source: "https://github.com/nipun172006/java-lld-case-studies",
    demo: null,
  },
];

export function getProject(slug: string) {
  return featuredProjects.find((project) => project.slug === slug);
}
