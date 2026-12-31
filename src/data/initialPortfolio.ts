import {
  CertificationItem,
  CoverAssetOption,
  EducationItem,
  ExperienceItem,
  LanguageItem,
  ProfileInfo,
  Project,
  ProjectCategory,
  SkillGroup,
} from '../types/portfolio';

export const HERO_WORKSPACE_IMAGE = '/src/assets/images/hero_cs_workspace_1798727311236.jpg';

export const PROJECT_CATEGORIES: Array<'All' | ProjectCategory> = [
  'All',
  'NLP & AI',
  'Data Science',
  'Cybersecurity',
  'Full-Stack',
  'Systems',
  'Algorithms',
];

export const COVER_ASSETS: CoverAssetOption[] = [
  {
    id: 'compiler',
    label: 'Silicon & Prisms',
    src: '/src/assets/images/project_neural_compiler_1798727311479.jpg',
  },
  {
    id: 'query',
    label: 'Layered Storage',
    src: '/src/assets/images/project_query_engine_1798727311669.jpg',
  },
  {
    id: 'distributed',
    label: 'Compute Cluster',
    src: '/src/assets/images/project_distributed_kv_1798727311584.jpg',
  },
  {
    id: 'kernel',
    label: 'Circuit Architecture',
    src: '/src/assets/images/project_os_scheduler_1798727312082.jpg',
  },
  {
    id: 'raytracer',
    label: 'Glass Caustics',
    src: '/src/assets/images/project_raytracer_1798727311703.jpg',
  },
  {
    id: 'svg-crdt',
    label: 'Vector Lattice Diagram',
    src: 'svg:crdt',
  },
  {
    id: 'svg-graph',
    label: 'Dependency Graph Diagram',
    src: 'svg:graph',
  },
];

export const INITIAL_PROFILE: ProfileInfo = {
  name: 'Youssef Ressaissi',
  roleKicker: 'Computer Science Engineer · Data Science & Cybersecurity',
  headline: 'Applied NLP, secure systems, and full-stack engineering',
  lead: 'Computer Science Engineering graduate from ESPRIT (EUR-ACE accredited) specializing in Data Science, LLM fine-tuning, Cybersecurity, and web application development.',
  location: 'Tunis, Tunisia',
  phone: '+216 96 841 763',
  email: 'ressaissi.youssef@esprit.tn',
  githubUrl: 'https://github.com/youssefressaissi',
  linkedinUrl: 'https://linkedin.com/in/youssef-ressaissi',
  cvUrl: '/assets/aistudio/Youssef_Ressaissi_CV_5aeda2bf.pdf',
  availability: 'Based in Tunis · Bilingual English & French (C2)',
  resumeNote: 'All profile fields and projects can be edited directly in your browser.',
};

export const INITIAL_PROJECTS: Project[] = [
  {
    id: 'emiketic-sentiment-model',
    title: 'Takym — Aspect-Based Sentiment Analysis',
    tagline: 'Local multilingual aspect-based review classifier for the Takym (Takyim) business review platform — Final Studies Project at EMIKETIC',
    category: 'NLP & AI',
    year: '2026',
    primaryLanguage: 'Python',
    complexity: 'CRISP-DM · LoRA · TF-IDF',
    featured: true,
    coverImage: '/assets/takym/takym_profile.png',
    screenshots: [
      {
        src: '/assets/takym/takym_profile.png',
        label: 'Business Profile',
        caption: 'Takyim business profile page showing overall rating, star distribution bars, review volume, response metrics, and business details.',
      },
      {
        src: '/assets/takym/takym_directory.png',
        label: 'Business Directory',
        caption: 'Full directory view allowing visitors to filter Tunisian businesses by star rating and sector categories.',
      },
      {
        src: '/assets/takym/takym_search.png',
        label: 'Search & Categories',
        caption: 'Takyim discovery homepage pairing keyword search with structured local business categories.',
      },
      {
        src: '/assets/takym/takym_relabeling.png',
        label: 'Relabeling Pipeline',
        caption: 'Local Qwen2.5-3B-Instruct automatic annotation pipeline via Ollama uniting French, English, and Tunisian Arabizi reviews under 12 criteria.',
      },
      {
        src: '/assets/takym/takym_pipeline.png',
        label: 'Fusion Pipeline',
        caption: 'Scikit-learn parallel feature fusion combining SentenceTransformer embeddings, TF-IDF + TruncatedSVD, and scaled structured metadata.',
      },
      {
        src: '/assets/takym/takym_f1_chart.png',
        label: 'F1 Evaluation',
        caption: 'Per-class F1-score chart for the Logistic Regression baseline on the 2,800-sample held-out test set (0.68 accuracy, 0.69 weighted F1).',
      },
      {
        src: '/assets/takym/takym_architecture.png',
        label: 'Physical Architecture',
        caption: 'Deployment PoC linking browser clients over HTTPS to a Dockerized Node.js backend, PostgreSQL database, and Python/FastAPI GPU inference service.',
      },
      {
        src: '/assets/aistudio/Screencast_From_2026-09-08_17-45-55_58b408d6.mp4',
        label: 'Speed Demo Video',
        caption: 'Live 45s screen recording demonstrating real-time local inference responsiveness on an NVIDIA RTX 3050 Laptop GPU with unsloth/Qwen2.5-3B-Instruct-bnb-4bit across English, French, and Tunisian Arabizi reviews.',
        mediaType: 'video',
        poster: '/assets/takym/takym_video_poster.jpg',
      },
    ],
    summary:
      'Final Studies Project (ESPRIT 2025/2026) at EMIKETIC building a 100% local, zero-API-cost aspect-based sentiment classifier for Takym (Takyim), a Tunisian business review platform. Supervised by Nadine Mili and Mehdi Mahmoudi, the pipeline unifies ~127k French, English, and Tunisian Arabizi reviews into a 12-aspect taxonomy.',
    problem:
      'Relying on external GPT-4 APIs introduced data privacy exposure, recurring pay-per-token costs, and weak handling of Tunisian Arabizi dialects. The platform needed an offline, controllable model capable of running on consumer GPU hardware (NVIDIA RTX 3050).',
    architecture:
      'Followed CRISP-DM end-to-end: language-aware cleaning (preserving Arabizi digits 3, 7, 9), keyword-hint engineering, and local Qwen2.5-3B-Instruct relabeling via Ollama. Classical baselines (TF-IDF + SVD, embeddings, metadata fusion) were benchmarked against Unsloth 4-bit LoRA fine-tuned LLMs and wired as a FastAPI microservice behind Node.js and PostgreSQL.',
    tradeoffs: [
      'Logistic Regression outperformed 4-bit LoRA transformers on the 2,800-sample held-out split (0.68 accuracy / 0.69 weighted F1 vs. 0.3225 for Qwen2.5-3B-Instruct and 0.2243 for LLaMA-3.2-1B-Instruct).',
      'Kept inference 100% local on an RTX 3050 Laptop GPU ($0 API cost, full data sovereignty, and full retraining control compared to GPT-4 Mini).',
      'Normalized Ollama annotator outputs strictly against the 12-criterion taxonomy, falling back to Global_experience on invalid tokens to protect dataset consistency.',
    ],
    stack: [
      'Python 3.11',
      'Scikit-learn',
      'PyTorch',
      'Unsloth / LoRA',
      'Qwen2.5-3B-Instruct',
      'Ollama',
      'FastAPI',
      'Node.js',
      'PostgreSQL',
      'Docker',
    ],
    metrics: [
      { label: 'Best Test Accuracy', value: '0.68', context: 'Logistic Regression (2,800 split)' },
      { label: 'Weighted F1 / Macro', value: '0.69 / 0.48', context: 'Strongest on Delay, Price, Quality, Service' },
      { label: 'Unified Corpus', value: '~127k rows', context: 'TUNIZI (100k) · Kundan (25k) · Kinoux (2k)' },
    ],
    codeTitle: 'Evaluation comparison (2,800-sample held-out test set)',
    codeLanguage: 'Text',
    codeSnippet: `Model                      Type                 Accuracy  Macro-F1    Weighted-F1
---------------------------------------------------------------------------------
Logistic Regression        Classical (TF-IDF)   ~0.68     ~0.48-0.52  ~0.69-0.71
Qwen2.5-3B-Instruct        Unsloth + LoRA 4bit  0.3225    0.22        0.28
LLaMA-3.2-1B-Instruct      Unsloth + LoRA       0.2243    0.02        0.08

Unified Takyim Criteria Taxonomy (12 Aspects):
Food_quality · Presentation · Ambience · Service · Speed · Price_value
Cleanliness_hygiene · Product_quality · Availability · Information
Care_quality · Global_experience

Local Inference Comparison vs OpenAI GPT-4 Mini:
- Privacy: Fully local & offline (no external API)
- Cost:    $0 local inference on NVIDIA RTX 3050`,
    repoUrl: 'https://github.com/youssefressaissi',
    demoUrl: '',
    architectureNodes: [
      { label: 'Multilingual Corpus', detail: 'TUNIZI (100k Arabizi), Kundan (25k EN), Kinoux (2k FR)' },
      { label: 'Ollama Relabeling', detail: 'Language-aware cleaning + Qwen2.5-3B taxonomy annotation' },
      { label: 'Modeling & Eval', detail: 'Parallel fusion LogReg vs Unsloth LoRA (Qwen / LLaMA)' },
      { label: 'FastAPI Inference', detail: 'Dockerized GPU microservice behind Node.js & PostgreSQL' },
    ],
  },
  {
    id: 'tuke-slovak-summarizer',
    title: 'Slovak Abstractive Text Summarizer',
    tagline: 'QLoRA fine-tuning of Google Gemma-3-4B-IT on 165k Slovak pairs using DeepSpeed ZeRO-2 and Apptainer (TUKE internship)',
    category: 'NLP & AI',
    year: '2025',
    primaryLanguage: 'Python',
    complexity: 'QLoRA · DeepSpeed ZeRO-2',
    featured: true,
    coverImage: '/src/assets/images/project_query_engine_1798727311669.jpg',
    summary:
      'A 10-week research engineering internship at the Technical University of Košice (TUKE, Jul 1 – Sep 7, 2025), supervised by Prof. Daniel Hládek. Evaluated three model families before fine-tuning Google Gemma-3-4B-IT with 4-bit QLoRA across university GPU servers (NVIDIA A100 / RTX 3090) for Slovak abstractive summarization.',
    problem:
      'Slovak is an underserved West Slavic language (~5.5M speakers) with seven grammatical cases, flexible word order, diacritics, and scarce summarization corpora. The initial private legal dataset (>10,000 tokens per document, extractive summaries) exceeded Mistral-7B’s 8,192-token limit and caused a dataset-task mismatch.',
    architecture:
      'Pivoted to NaiveNeuron/slovaksum (~165,000 human-written article–summary pairs, 80/10/10 split, 2,048 max tokens). Migrated from Google Colab to TUKE SSH GPU servers inside a reproducible Apptainer container (compiling bitsandbytes from source for CUDA 12.1). Trained via Hugging Face Accelerate with DeepSpeed ZeRO Stage 2 across 4 GPUs, gradient checkpointing, bfloat16 precision, and paged optimizers.',
    tradeoffs: [
      'Pivoted from private long legal docs to NaiveNeuron/slovaksum after diagnosing extractive/context-length mismatch, aligning training directly with abstractive summarization.',
      'Systematically tested T5/mBART-50/FLAN-T5/UMT5/MT5, Slovak-specific models (Slovak-GPT-J-405M, Mistral-SK-7B), and foundation LLMs (Llama-3-8B, HPLT/hplt2c_slk) before selecting Gemma-3-4B-IT for efficiency and Slovak fluency.',
      'Compiled bitsandbytes from source inside Apptainer to resolve CUDA 12.1 runtime incompatibilities across multi-GPU university nodes.',
    ],
    stack: [
      'Python',
      'PyTorch',
      'Gemma-3-4B-IT',
      'QLoRA (4-bit NF4)',
      'DeepSpeed ZeRO-2',
      'Accelerate',
      'Apptainer',
      'CUDA 12.1',
      'bitsandbytes',
      'Hugging Face',
    ],
    metrics: [
      { label: 'ROUGE-1 Gain', value: '0.245 → 0.387', context: '+58% over base Gemma-3-4B-IT' },
      { label: 'ROUGE-2 / L Gain', value: '+75% / +63%', context: '0.156 ROUGE-2 · 0.328 ROUGE-L' },
      { label: 'BLEU Gain', value: '12.3 → 23.7', context: '+93% precision improvement' },
    ],
    codeTitle: 'Quantitative & qualitative benchmarks + QLoRA config',
    codeLanguage: 'Text',
    codeSnippet: `Model (SlovakSum Test)   ROUGE-1   ROUGE-2   ROUGE-L   BLEU
------------------------------------------------------------
Base Gemma-3-4B-IT       0.245     0.089     0.201     12.3
Fine-tuned (QLoRA)       0.387     0.156     0.328     23.7
Relative Improvement     +58%      +75%      +63%      +93%

Qualitative Evaluation (Human/Criteria Review):
Fluency 94% · Factual Accuracy 92% · Conciseness 91%
Coherence 89% · Completeness 87%

QLoRA & Training Config (finetune.py / DeepSpeed ZeRO-2):
quantization: 4-bit NF4, double_quant=True, compute=bfloat16
lora: r=16, alpha=32, dropout=0.05 (q,k,v,o,gate,up,down_proj)
train: batch=4, grad_accum=2, lr=2e-5, epochs=3, warmup=100
infra: 4× GPU via Accelerate + Apptainer (CUDA 12.1)`,
    repoUrl: 'https://github.com/youssefressaissi',
    demoUrl: '',
    architectureNodes: [
      { label: 'Dataset Pivot', detail: 'Legal docs (>10k tok) → NaiveNeuron/slovaksum (~165k pairs)' },
      { label: 'Model Selection', detail: '3-phase sweep ending in Google Gemma-3-4B-IT (4B)' },
      { label: 'HPC & QLoRA', detail: 'Apptainer (CUDA 12.1) + 4-GPU DeepSpeed ZeRO-2 + NF4' },
      { label: 'Evaluation', detail: 'ROUGE-1 +58%, ROUGE-2 +75%, ROUGE-L +63%, BLEU +93%' },
    ],
  },
  {
    id: 'hiremind-academic',
    title: 'HireMind',
    tagline: 'AI-powered recruitment and interview practice platform built as an academic project',
    category: 'Full-Stack',
    year: 'Academic Project',
    primaryLanguage: 'React / Node.js',
    complexity: 'Candidate & Recruiter Portals',
    featured: true,
    coverImage: '/assets/aistudio/image_943795c0.png',
    screenshots: [
      {
        src: '/assets/aistudio/image_943795c0.png',
        label: 'Recruiter Shortlist',
        caption: 'Recruiter Portal shortlist review with KPI cards (Total Shortlisted, Avg AI Fit Score, Approved, Pending Review), fit score ring, AI verdict trigger, and hiring manager sharing.',
      },
      {
        src: '/assets/aistudio/image_c7191404.png',
        label: 'Candidate Jobs',
        caption: 'Candidate Portal displaying available roles across the network with expandable job cards and sidebar navigation between Job Matches and Interview Practice.',
      },
      {
        src: '/assets/aistudio/image_29f30105.png',
        label: 'Fit Analysis Modal',
        caption: 'Interactive skill-input modal allowing candidates to submit their top skills for automated AI compatibility evaluation against a selected job description.',
      },
      {
        src: '/assets/aistudio/image_f27ccff4.png',
        label: 'AI Match Score',
        caption: 'Generated match analysis returning a quantified compatibility percentage paired with concise natural-language reasoning comparing candidate skills to role needs.',
      },
      {
        src: '/assets/aistudio/image_685b3959.png',
        label: 'Interview Practice',
        caption: 'Role-specific AI interview simulator prompting candidates with tailored behavioral questions tied to the target job title.',
      },
      {
        src: '/assets/aistudio/image_35cd8d84.png',
        label: 'AI Verdict',
        caption: 'Post-interview evaluation issuing a structured hiring verdict and candid feedback analyzing response quality and relevance.',
      },
    ],
    summary:
      'An academic full-stack web application streamlining recruitment with AI-assisted candidate screening, skill-based job-fit scoring, recruiter shortlist reviews, and automated interview practice.',
    problem:
      'Manual CV screening and unstructured initial interviews slow down hiring teams while giving candidates little feedback on how well their skills match open roles.',
    architecture:
      'Split into two focused workspaces: a Candidate Portal for browsing jobs, running skill-based fit analysis, and practicing AI interviews; and a Recruiter Portal covering job creation, candidate import, AI screening, shortlist review, and communication.',
    tradeoffs: [
      'Separated candidate and recruiter workflows into dedicated portals with clear sidebar navigation to keep each interface fast and uncluttered.',
      'Paired every AI match percentage and interview verdict with readable explanations so recruiters and candidates understand the reasoning behind scores.',
    ],
    stack: ['React', 'Node.js', 'REST APIs', 'AI Screening', 'Interview Evaluation'],
    metrics: [
      { label: 'Type', value: 'Academic', context: 'Computer Science Project' },
      { label: 'Portals', value: '2', context: 'Candidate & Recruiter' },
      { label: 'Core Flows', value: '6 Screens', context: 'Screening, matching & review' },
    ],
    codeTitle: 'Platform modules',
    codeLanguage: 'Text',
    codeSnippet: `HireMind — Dual-Portal Architecture
├── Candidate Portal
│   ├── Job Matches (expandable listings & AI fit analysis)
│   └── Interview Practice (role-specific questions & verdict)
└── Recruiter Portal
    ├── Create Job & Import Candidates
    ├── AI Screening & Shortlist Review (fit ring, approve/reject)
    └── Communication & Share with Hiring Manager`,
    repoUrl: 'https://github.com/youssefressaissi',
    demoUrl: '',
    architectureNodes: [
      { label: 'Candidate Portal', detail: 'Job matches, fit modal & AI interview practice' },
      { label: 'AI Analysis Engine', detail: 'Skill compatibility scoring & answer evaluation' },
      { label: 'Recruiter Portal', detail: 'Shortlist KPIs, verdicts & approve/reject workflow' },
      { label: 'Hiring Handoff', detail: 'Communication tools & share with hiring manager' },
    ],
  },
  {
    id: 'telnet-hrm-platform',
    title: 'Telnet Holding — HRM & Billing Platform',
    tagline: 'Dockerized full-stack HR resource management and client-billing web application for the Media & Energies division at Telnet Holding',
    category: 'Full-Stack',
    year: '2024',
    primaryLanguage: 'React / Node.js',
    complexity: '4-Service Docker · PostgreSQL',
    featured: true,
    coverImage: '/assets/telnet/telnet_resources.png',
    screenshots: [
      {
        src: '/assets/telnet/telnet_resources.png',
        label: 'Resources Directory',
        caption: 'Centralized employee index tracking serial number, position, education, grade, role, hire/recruitment dates, status, and departures.',
      },
      {
        src: '/assets/telnet/telnet_projects.png',
        label: 'Projects Index',
        caption: 'Project table managing active engagements, contract type (Récurrent), billing currency (Euro / Dollar), client links, and timestamps.',
      },
      {
        src: '/assets/telnet/telnet_clients.png',
        label: 'Clients & Projects',
        caption: 'Client-grouped portfolio view organizing projects for international Media & Energies clients including Chauvin Arnoux, ATEME, Twitch, and SoftAtHome.',
      },
      {
        src: '/assets/telnet/telnet_assign.png',
        label: 'Assign Resource',
        caption: 'Interactive assignment form linking a selected client, project, and employee resource into the ProjectResource junction table.',
      },
      {
        src: '/assets/telnet/telnet_income.png',
        label: 'Income & TJM',
        caption: 'Monthly revenue entry workflow recording year, month, average daily rate (TJM), workload (Charge), and assigned project resource.',
      },
      {
        src: '/assets/telnet/telnet_pgadmin.png',
        label: 'PostgreSQL / pgAdmin',
        caption: '9-table relational schema managed via Sequelize migrations, showing a SQL window-function query aggregating employee days off across 71 resources.',
      },
    ],
    summary:
      'A 6-week summer immersion internship (2024) in the Web Development department at Telnet Holding (Les Berges du Lac II, Tunis), supervised by Bilel Chihi. Built a full-stack human resource management and billing platform for the Media & Energies division to centralize employee records, project assignments, workloads, and client revenue calculations.',
    problem:
      'Employee records, project allocations, days off, and monthly client invoicing (in EUR and USD) were handled manually across fragmented spreadsheets, slowing operations and introducing billing errors for international clients.',
    architecture:
      'Containerized with Docker Compose into four services: a React.js + Vite frontend (port 8080), a Node.js + Express.js + Sequelize REST API backend (port 3000) with models, controllers, migrations, and seeders, a dedicated Node.js Excel-to-PostgreSQL migration ETL service (readData → normalizeMapData → bulk insert), and a PostgreSQL database (port 5432).',
    tradeoffs: [
      'Isolated the Excel ingestion scripts into a standalone migration container so raw HR spreadsheets could be parsed, normalized, and bulk-loaded cleanly into PostgreSQL without coupling ETL code to the API server.',
      'Modeled explicit relational entities (Client, Resource, Project, ProjectResource, DaysOff, Income, HR, Users) with Sequelize migrations and seeders for reproducible team setup across environments.',
      'Delivered iteratively with Agile Scrum short sprints, daily check-ins, and user-story task tracking under supervisor review.',
    ],
    stack: [
      'React.js',
      'Vite',
      'Node.js',
      'Express.js',
      'Sequelize ORM',
      'PostgreSQL',
      'Docker Compose',
      'REST APIs',
      'pgAdmin',
      'Agile Scrum',
    ],
    metrics: [
      { label: 'Architecture', value: '4 Services', context: 'Frontend · API · Migration · DB' },
      { label: 'Database', value: '9 Tables', context: 'PostgreSQL + Sequelize ORM' },
      { label: 'Duration', value: '6 Weeks', context: 'Summer 2024 · Agile Scrum' },
    ],
    codeTitle: 'Dockerized service layout & database schema',
    codeLanguage: 'Text',
    codeSnippet: `Telnet Holding — HRM & Billing Platform (Docker Compose)
├── frontend/     React.js + Vite UI        (port 80 -> localhost:8080)
│   └── Views: Resources · Projects · Clients · User · DaysOff · Incomes
├── backend/      Node.js + Express + Sequelize REST API (localhost:3000)
│   └── Layers: Models · Controllers · Routes · Migrations · Seeders
├── migration/    Excel ETL service (readData -> normalizeMapData -> bulk insert)
└── postgres/     PostgreSQL 5432 (managed via pgAdmin)
    └── Tables: Client · Resource · Project · ProjectResource
                DaysOff · Income · HR · Users · SequelizeMeta`,
    repoUrl: '',
    demoUrl: '',
    architectureNodes: [
      { label: 'React.js + Vite UI', detail: 'CRUD views for resources, projects, clients & billing (port 8080)' },
      { label: 'Express REST API', detail: 'Modular controllers, routes, auth & Sequelize ORM (port 3000)' },
      { label: 'Excel Migration ETL', detail: 'readData & normalizeMapData bulk-loading service' },
      { label: 'PostgreSQL + Docker', detail: '9-table schema orchestrated with Docker Compose (port 5432)' },
    ],
  },
  {
    id: 'marketmind-ai',
    title: 'MarketMind — Multimodal AI Marketing Assistant',
    tagline: 'Multimodal AI chatbot helping small businesses brainstorm marketing campaigns and generate visuals, voiceovers, and short animated videos',
    category: 'NLP & AI',
    year: 'Project',
    primaryLanguage: 'Multimodal AI',
    complexity: 'Text · Visual · Audio · Video',
    featured: true,
    coverImage: '/assets/aistudio/Screenshot_2026-12-31_172804_114f20b2.png',
    screenshots: [
      {
        src: '/assets/aistudio/Screenshot_2026-12-31_172804_114f20b2.png',
        label: 'Landing Page',
        caption: 'Public landing screen introducing MarketMind as an AI-powered social media and marketing assistant with account creation and login flows.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-31_172900_d7f78bc3.png',
        label: 'Business Chat',
        caption: 'Authenticated chat workspace where small business owners describe their business, ask marketing questions, and launch visual, audio, or video panels.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-31_172936_643d4c91.png',
        label: 'Visual Generation',
        caption: 'Integrated side panel for prompt-based image creation and optional input image upload powering image-to-image edits or downstream video generation.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-31_172948_fae15814.png',
        label: 'Audio Generation (TTS)',
        caption: 'Voiceover studio with language selection, XTTS speaker voice loading, script input from chat or custom text, and an inline generated audio player.',
      },
      {
        src: '/assets/aistudio/Screenshot_2026-12-31_172958_4ec05836.png',
        label: 'Video Generation',
        caption: 'Image-to-video (Img2Vid) panel that animates an uploaded or generated marketing visual into a GIF using an optional motion description.',
      },
    ],
    summary:
      'A multimodal AI marketing chatbot built to help small businesses plan social media campaigns and produce promotional assets from one workspace. Pairs conversational brainstorming with dedicated side panels for visual generation, text-to-speech voiceovers, and image-to-video animation.',
    problem:
      'Small business owners often juggle separate tools for copywriting, graphic design, voiceovers, and short promo clips, making consistent marketing slow and fragmented.',
    architecture:
      'Organized around an authenticated chat hub with collapsible multimodal tool drawers: Business Chat handles marketing Q&A and content ideas, while Visual Generation feeds generated or uploaded assets directly into Img2Img and Img2Vid workflows, alongside an XTTS-powered Audio Generation panel for voiceovers.',
    tradeoffs: [
      'Kept each generation modality inside a toggleable right-hand drawer beside the active chat so users can iterate on copy and assets without losing conversation context.',
      'Chained visual outputs directly into the Img2Vid panel (requiring a generated or uploaded source image) to prevent ungrounded video runs and simplify asset reuse.',
    ],
    stack: [
      'Multimodal AI',
      'AI Chat',
      'Image Generation (Img2Img)',
      'Text-to-Speech (XTTS)',
      'Image-to-Video (GIF)',
      'User Accounts',
    ],
    metrics: [
      { label: 'Modalities', value: '4 Tools', context: 'Chat · Visual · Audio · Video' },
      { label: 'Voiceover', value: 'XTTS', context: 'Multilingual TTS voice panel' },
      { label: 'Focus', value: 'SMB Marketing', context: 'Social content & campaign ideation' },
    ],
    codeTitle: 'Workspace & multimodal workflow',
    codeLanguage: 'Text',
    codeSnippet: `MarketMind — Multimodal Workspace
├── Auth & Onboarding    Landing Page · Create Account · Login / Logout
├── Business Chat        Marketing ideas, Q&A & content suggestions
└── Toggleable Side Panels
    ├── Visual Panel     Text prompt -> image & Img2Img upload
    ├── Audio (TTS)      Language · XTTS speaker voice · script -> audio
    └── Video (Img2Vid)  Source image + motion prompt -> animated GIF`,
    repoUrl: '',
    demoUrl: '',
    architectureNodes: [
      { label: 'Business Chat', detail: 'Conversational ideation for small-business marketing' },
      { label: 'Visual Generation', detail: 'Text-to-image prompts & Img2Img reference uploads' },
      { label: 'Audio / TTS', detail: 'Language & XTTS speaker voiceover generation' },
      { label: 'Video (Img2Vid)', detail: 'Animated GIF output driven by optional motion prompts' },
    ],
  },
  {
    id: 'lanterns-beat-the-karen',
    title: 'Beat the Karen — VR Level Design',
    tagline: 'First summer internship designing, blocking out, and optimizing 3 playable VR levels in Unreal Engine 4 at Lanterns Studios',
    category: 'Systems',
    year: '2022',
    primaryLanguage: 'Unreal Engine 4',
    complexity: '3 VR Levels · Blockout & Assets',
    featured: false,
    coverImage: '/assets/lanterns/lanterns_clothing_store.png',
    screenshots: [
      {
        src: '/assets/lanterns/lanterns_clothing_store.png',
        label: 'Clothing Store',
        caption: 'First level blocked out in UE4 with player navigation, collision bounds, racks, register counter, and store interior props (59.99 FPS viewport).',
      },
      {
        src: '/assets/lanterns/lanterns_diner.png',
        label: 'Diner Counter',
        caption: 'Second level featuring booths, counter seating, and props optimized by removing or lowering vertex counts on heavy meshes.',
      },
      {
        src: '/assets/lanterns/lanterns_kitchen.png',
        label: 'Diner Kitchen',
        caption: 'Back-of-house kitchen connected to the main diner floor with prep islands, appliances, and close-quarters combat layout.',
      },
      {
        src: '/assets/lanterns/lanterns_parking_lot.png',
        label: 'Parking Lot',
        caption: 'Third level set across a parking deck and adjacent office with vehicle meshes and surrounding cityscape geometry (60.01 FPS viewport).',
      },
    ],
    summary:
      'My first software & game development internship (June–August 2022) at Lanterns Studios in Tunis, supervised by Nabil Brahem (Head of Art & Design). Designed, blocked out, and populated three playable VR environments for "Beat the Karen", an interactive beat-’em-up scoring game built in Unreal Engine 4.',
    problem:
      'Translating concept art into playable VR arenas requires predictable player movement, tight collision boundaries, and balanced mesh complexity to hold steady frame rates during combat.',
    architecture:
      'Learned Unreal Engine 4 over the first 3 weeks, collaborated with a fellow intern on concept art, locations, and story outline, white-boxed three distinct arenas (Clothing Store, Diner, Parking Lot), populated meshes and textures, and trimmed high-vertex assets during final playtesting with the studio staff.',
    tradeoffs: [
      'Blocked out every level with white-box geometry first to validate player movement and collision limits with the programmer before dressing environments with 3D meshes.',
      'Removed and simplified high-vertex meshes in the Diner level when performance dropped during engine testing.',
    ],
    stack: ['Unreal Engine 4', 'Level Design', '3D Blockout', 'Collision & Optimization', 'VR Environments'],
    metrics: [
      { label: 'Organization', value: 'Lanterns Studios', context: 'Tunis · First internship' },
      { label: 'VR Levels', value: '3 Arenas', context: 'Clothing Store · Diner · Parking Lot' },
      { label: 'Period', value: 'Jun – Aug 2022', context: 'Supervised by Nabil Brahem' },
    ],
    codeTitle: 'Level design pipeline',
    codeLanguage: 'Text',
    codeSnippet: `Beat the Karen — UE4 Production Flow (Jun–Aug 2022)
├── Weeks 1–3: Unreal Engine 4 fundamentals & environment workflow
├── Week 4:    Concept art, location ideas & story collaboration
├── Week 5:    White-box blockouts + collision bounds (3 levels)
├── Week 6:    3D mesh placement, textures & prop dressing
└── Final wk:  Performance testing, vertex cleanup & studio demo`,
    repoUrl: '',
    demoUrl: '',
    architectureNodes: [
      { label: 'Pre-Production', detail: 'UE4 onboarding, concept art & location planning' },
      { label: 'Blockout & Bounds', detail: 'White-box layout, navigation & collision walls' },
      { label: 'Asset Dressing', detail: 'Meshes, props & textures across 3 VR arenas' },
      { label: 'Testing & Polish', detail: 'Mesh simplification & staff playtest demo' },
    ],
  },
];

export const INITIAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'exp-emiketic',
    role: 'Data Science Intern (Final Studies Project)',
    organization: 'EMIKETIC',
    period: 'Feb 2026 – Jun 2026',
    location: 'Tunis, Tunisia',
    summary:
      'Built a local, privacy-preserving aspect-based sentiment analysis module for Takym (Takyim), a Tunisian business review platform, replacing costly external GPT-4 API calls.',
    highlights: [
      'Unified ~127k French, English, and Tunisian Arabizi reviews (TUNIZI, Kundan, Kinoux) into a 12-aspect taxonomy using Qwen2.5-3B-Instruct via Ollama.',
      'Benchmarked classical parallel feature-fusion baselines against Unsloth 4-bit LoRA fine-tuned LLMs (Qwen2.5-3B and LLaMA-3.2-1B), reaching 0.68 accuracy and 0.69 weighted F1 with Logistic Regression.',
      'Designed a containerized FastAPI inference PoC running locally on an NVIDIA RTX 3050 behind Node.js and PostgreSQL.',
    ],
  },
  {
    id: 'exp-tuke',
    role: 'Data Science & NLP Research Intern',
    organization: 'TUKE (Technical University of Košice)',
    period: 'Jul 2025 – Sep 2025',
    location: 'Košice, Slovakia',
    summary:
      '10-week engineering internship supervised by Prof. Daniel Hládek focused on abstractive text summarization in Slovak across university GPU servers (NVIDIA A100 / RTX 3090).',
    highlights: [
      'Evaluated three generations of models (T5/mBART-50/FLAN-T5, Slovak-GPT-J-405M, Mistral-SK-7B, Llama-3-8B, HPLT) before selecting and fine-tuning Google Gemma-3-4B-IT with 4-bit QLoRA.',
      'Pivoted from long extractive legal docs to NaiveNeuron/slovaksum (~165k pairs), improving ROUGE-1 by +58% (0.245 → 0.387), ROUGE-2 by +75%, ROUGE-L by +63%, and BLEU by +93% (12.3 → 23.7).',
      'Built reproducible Apptainer containers (compiling bitsandbytes from source for CUDA 12.1) and scaled multi-GPU training with Accelerate + DeepSpeed ZeRO Stage 2.',
    ],
  },
  {
    id: 'exp-telnet',
    role: 'Web Development Intern',
    organization: 'Telnet Holding',
    period: 'Summer 2024 (6 wks)',
    location: 'Les Berges du Lac II, Tunis',
    summary:
      '6-week company immersion internship supervised by Bilel Chihi in the Web Development department, building an HRM & billing platform for the Media & Energies division (serving clients including Chauvin Arnoux, ATEME, Twitch, and SoftAtHome).',
    highlights: [
      'Engineered a 4-service Docker Compose stack pairing a React.js + Vite frontend (port 8080), Node.js + Express.js + Sequelize REST API (port 3000), PostgreSQL database (9 tables, port 5432), and a standalone Node.js Excel migration service.',
      'Implemented full CRUD workflows for employee lifecycle records, project allocations, days off, client portfolios, and monthly revenue tracking using daily rates (TJM) and workload (Charge) in EUR and USD.',
      'Worked under Agile Scrum with sprint planning, daily check-ins, version-controlled Sequelize migrations/seeders, and SQL analytics queries verified in pgAdmin.',
    ],
  },
  {
    id: 'exp-lanterns',
    role: 'Level & Game Design Intern (First Internship)',
    organization: 'Lanterns Studios',
    period: 'Jun 2022 – Aug 2022',
    location: 'Tunis, Tunisia',
    summary:
      'Summer internship supervised by Nabil Brahem (Head of Art & Design) creating playable Unreal Engine 4 VR environments for "Beat the Karen".',
    highlights: [
      'Learned Unreal Engine 4 environment design and collaborated on concept art, level locations, and story writing.',
      'Blocked out and dressed three playable VR levels (Clothing Store, Diner, and Parking Lot) with collision bounds and interactive props.',
      'Supported playtesting and studio demos by removing or simplifying high-vertex meshes that caused bugs or frame-rate drops.',
    ],
  },
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'edu-esprit',
    institution: 'ESPRIT — École Supérieure Privée d’Ingénierie et de Technologies',
    degree: 'Computer Science Engineering Degree (EUR-ACE Accredited)',
    specialization: 'MSc in Computer Science — Data Science',
    period: '2021 – 2026',
    location: 'Tunis, Tunisia',
    coursework: [
      'Cybersecurity & Network Security',
      'Artificial Intelligence',
      'Machine Learning',
      'Deep Learning',
      'Big Data',
      'Software Engineering',
      'Databases',
      'Computer Systems',
    ],
  },
];

export const INITIAL_CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'cert-intro-cyber',
    title: 'Introduction to Cybersecurity & Network Defense',
    issuer: 'Cisco Networking Academy',
    date: 'Nov 2025',
  },
  {
    id: 'cert-cyber-fundamentals',
    title: 'Cybersecurity Fundamentals & Threat Analysis',
    issuer: 'Information Security Certification',
    date: 'Oct 2025',
  },
  {
    id: 'cert-ccnp',
    title: 'Cisco Certified Network Professional (CCNP) — Security & Networks',
    issuer: 'Cisco Networking Academy',
    date: 'Apr 2024',
  },
];

export const INITIAL_LANGUAGES: LanguageItem[] = [
  { name: 'English', level: 'C2' },
  { name: 'French', level: 'C2' },
];

export const INITIAL_SKILLS: SkillGroup[] = [
  {
    number: '01.',
    title: 'AI, NLP & Data Science',
    description:
      'Fine-tuning pre-trained language models, building classification and summarization pipelines, and preparing clean synthetic datasets.',
    items: [
      'Machine Learning',
      'Deep Learning',
      'NLP',
      'LLMs',
      'Generative AI',
      'LoRA / QLoRA',
      'Prompt Engineering',
      'PyTorch',
      'TensorFlow/Keras',
      'Scikit-learn',
      'Pandas',
      'NumPy',
      'Synthetic Data',
      'Feature Engineering',
    ],
  },
  {
    number: '02.',
    title: 'Cybersecurity & Networks',
    description:
      'Network defense, vulnerability analysis, authentication architectures, REST API hardening, and Linux system security.',
    items: [
      'Network Security',
      'Vulnerability Analysis',
      'ML Anomaly Detection',
      'JWT / OAuth',
      'Applied Cryptography',
      'REST API Security',
      'TCP/IP',
      'Firewalls',
      'Linux Hardening',
    ],
  },
  {
    number: '03.',
    title: 'Engineering, Databases & MLOps',
    description:
      'Full-stack application development, relational database design, containerized deployment, and reproducible ML workflows.',
    items: [
      'Python',
      'C/C++',
      'JavaScript',
      'SQL',
      'FastAPI',
      'Flask',
      'Node.js',
      'React',
      'PHP',
      'PostgreSQL',
      'MySQL',
      'Git & GitHub',
      'Docker',
      'Docker Compose',
      'MLflow',
      'CI/CD',
      'AWS',
    ],
  },
];
