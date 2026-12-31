import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Command,
  Copy,
  FileDown,
  Maximize2,
  Moon,
  Play,
  Sun,
} from 'lucide-react';
import { CommandPalette } from './components/CommandPalette';
import { Header } from './components/Header';
import { ImageLightbox } from './components/ImageLightbox';
import { ProfileEditorModal } from './components/ProfileEditorModal';
import { ProjectEditorModal } from './components/ProjectEditorModal';
import { ProjectModal } from './components/ProjectModal';
import { SpotlightCard } from './components/SpotlightCard';
import { TopologyCanvas } from './components/TopologyCanvas';
import {
  INITIAL_CERTIFICATIONS,
  INITIAL_EDUCATION,
  INITIAL_EXPERIENCE,
  INITIAL_LANGUAGES,
  INITIAL_PROFILE,
  INITIAL_PROJECTS,
  INITIAL_SKILLS,
} from './data/initialPortfolio';
import { ProfileInfo, Project } from './types/portfolio';

const STORAGE_PROJECTS = 'yr_portfolio_projects_v12';
const STORAGE_PROFILE = 'yr_portfolio_profile_v10';
const STORAGE_THEME = 'yr_portfolio_theme';

function loadStored<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [projects, setProjects] = useState<Project[]>(() =>
    loadStored<Project[]>(STORAGE_PROJECTS, INITIAL_PROJECTS)
  );
  const [profile, setProfile] = useState<ProfileInfo>(() =>
    loadStored<ProfileInfo>(STORAGE_PROFILE, INITIAL_PROFILE)
  );
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    try {
      return localStorage.getItem(STORAGE_THEME) === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  // Interactive UI states
  const [activeExpId, setActiveExpId] = useState<string>(INITIAL_EXPERIENCE[0].id);
  const [takymShotIdx, setTakymShotIdx] = useState<number>(0);
  const [hiremindShotIdx, setHiremindShotIdx] = useState<number>(0);
  const [lightboxState, setLightboxState] = useState<{
    projectId: string;
    index: number;
  } | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [editorOpen, setEditorOpen] = useState(false);
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [profileEditorOpen, setProfileEditorOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROJECTS, JSON.stringify(projects));
    } catch {}
  }, [projects]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_PROFILE, JSON.stringify(profile));
    } catch {}
  }, [profile]);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      localStorage.setItem(STORAGE_THEME, theme);
    } catch {}
  }, [theme]);

  // Global Cmd+K / Ctrl+K listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const showToast = (message: string) => {
    setToast(message);
    window.setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 2200);
  };

  const handleCopyText = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      showToast(`${label} copied`);
    } catch {
      showToast(`Could not copy ${label.toLowerCase()}`);
    }
  };

  const activeProject = useMemo(
    () => projects.find((p) => p.id === activeProjectId) ?? null,
    [projects, activeProjectId]
  );

  const primaryProject = projects.find((p) => p.id === 'emiketic-sentiment-model') ?? projects[0] ?? null;
  const secondaryProject = projects.find((p) => p.id === 'tuke-slovak-summarizer') ?? projects[1] ?? null;
  const hiremindProject = projects.find((p) => p.id === 'hiremind-academic') ?? null;
  const extraProjects = useMemo(
    () =>
      projects.filter(
        (p) =>
          p.id !== primaryProject?.id &&
          p.id !== secondaryProject?.id &&
          p.id !== hiremindProject?.id
      ),
    [projects, primaryProject?.id, secondaryProject?.id, hiremindProject?.id]
  );

  const activeExperience = useMemo(
    () => INITIAL_EXPERIENCE.find((e) => e.id === activeExpId) ?? INITIAL_EXPERIENCE[0],
    [activeExpId]
  );

  const lightboxProject = useMemo(
    () =>
      lightboxState
        ? projects.find((p) => p.id === lightboxState.projectId) ?? null
        : null,
    [projects, lightboxState]
  );

  const handleSaveProject = (saved: Project) => {
    setProjects((prev) => {
      const exists = prev.some((p) => p.id === saved.id);
      return exists ? prev.map((p) => (p.id === saved.id ? saved : p)) : [...prev, saved];
    });
    setActiveProjectId(saved.id);
    showToast('Project saved');
  };

  const handleDeleteProject = (id: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== id));
    if (activeProjectId === id) setActiveProjectId(null);
    showToast('Project removed');
  };

  const handleOpenNewProject = () => {
    setEditingProject(null);
    setEditorOpen(true);
  };

  const handleOpenEditProject = (project: Project) => {
    setActiveProjectId(null);
    setEditingProject(project);
    setEditorOpen(true);
  };

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  return (
    <div id="top" className="min-h-screen bg-[#FAFAFA] dark:bg-[#09090B] text-zinc-950 dark:text-zinc-100 flex flex-col">
      <Header name={profile.name} cvUrl={profile.cvUrl} />

      <main className="flex-1">
        {/* Hero Masthead with Interactive Topology Canvas */}
        <section className="relative overflow-hidden border-b border-zinc-200/80 dark:border-zinc-800/70">
          <div className="hero-grid absolute inset-0 pointer-events-none" aria-hidden="true" />
          <TopologyCanvas theme={theme} />

          <div className="relative z-10 max-w-[1160px] mx-auto px-6 pt-20 pb-20 lg:pt-28 lg:pb-24">
            <div className="max-w-[820px]">
              <p className="text-[13.5px] font-medium text-zinc-500 dark:text-zinc-400 mb-6">
                Computer Science Engineer
                <span className="mx-2.5 text-zinc-300 dark:text-zinc-700" aria-hidden="true">/</span>
                {profile.location}
              </p>

              <h1 className="font-display text-[clamp(2.9rem,6.8vw,5.4rem)] font-semibold tracking-[-0.04em] leading-[0.98] text-zinc-950 dark:text-white text-balance">
                Youssef Ressaissi
              </h1>

              <p className="mt-7 text-[clamp(1.1rem,1.8vw,1.38rem)] leading-[1.52] text-zinc-600 dark:text-zinc-400 max-w-[54ch] text-balance">
                ESPRIT engineering graduate specializing in{' '}
                <span className="text-zinc-950 dark:text-zinc-100 font-medium">
                  applied NLP, LLM fine-tuning
                </span>
                , and{' '}
                <span className="text-zinc-950 dark:text-zinc-100 font-medium">
                  cybersecurity
                </span>
                . Building reliable models and resilient systems with clear business impact.
              </p>

              <div className="mt-10 flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors duration-150 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                >
                  Explore work
                  <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
                </a>

                <button
                  type="button"
                  onClick={() => handleCopyText(profile.email, 'Email')}
                  className="inline-flex items-center gap-2 px-4 py-2.5 text-[14px] font-medium text-zinc-800 dark:text-zinc-200 bg-white/80 dark:bg-zinc-900/70 hover:bg-zinc-100 dark:hover:bg-zinc-800 border border-zinc-200 dark:border-zinc-800 rounded-lg transition-colors whitespace-nowrap"
                >
                  <Copy className="w-3.5 h-3.5 text-zinc-500 dark:text-zinc-400" aria-hidden="true" />
                  Copy email
                </button>

                <div className="flex items-center gap-5 pl-1 text-[14px] font-medium text-zinc-500 dark:text-zinc-400">
                  <a
                    href={profile.githubUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    GitHub
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                  <a
                    href={profile.linkedinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
                  >
                    LinkedIn
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>

            {/* Quiet command palette shortcut + real CV key figures */}
            <div className="mt-16 pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-col md:flex-row md:items-end justify-between gap-8">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-x-10 gap-y-6">
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    +58%
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                    ROUGE-1 gain at TUKE
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    {projects.length}
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                    Featured projects
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    3
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                    Security & CCNP certs
                  </div>
                </div>
                <div>
                  <div className="font-display text-2xl sm:text-[26px] font-semibold tracking-tight text-zinc-950 dark:text-white tabular-nums">
                    C2
                  </div>
                  <div className="mt-0.5 text-[12.5px] text-zinc-500 dark:text-zinc-400">
                    English & French
                  </div>
                </div>
              </div>

              <button
                type="button"
                onClick={() => setPaletteOpen(true)}
                className="inline-flex items-center gap-2 text-[12.5px] font-medium text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors self-start md:self-auto whitespace-nowrap"
              >
                <Command className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Quick menu</span>
                <span className="font-mono-code text-[11px] text-zinc-400 dark:text-zinc-500 border border-zinc-200 dark:border-zinc-800 rounded px-1.5 py-0.5">
                  ⌘K
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* Asymmetric Curated Bento Showcase */}
        <section id="work" className="max-w-[1160px] mx-auto px-6 py-24 lg:py-28 scroll-mt-16">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                Selected Work
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-white">
                Projects & Proof of Work
              </h2>
            </div>
            <p className="text-[14.5px] text-zinc-500 dark:text-zinc-400 max-w-[38ch]">
              Grounded directly in internship engineering, research results, and verified credentials.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            {/* Flagship Bento 1: Takym / EMIKETIC Aspect-Based Sentiment Analysis */}
            {primaryProject && (
              <SpotlightCard className="lg:col-span-12 p-7 sm:p-8 lg:p-9">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left details column */}
                  <div className="lg:col-span-5 flex flex-col h-full">
                    <div className="flex items-center gap-2 text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                      <span>EMIKETIC · Final Studies Project</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-code tabular-nums">Feb–Jun 2026</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-[32px] font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white leading-tight">
                      {primaryProject.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
                      {primaryProject.summary}
                    </p>

                    {/* Compact factual evaluation strip */}
                    <div className="mt-5 grid grid-cols-3 gap-3 py-3.5 border-y border-zinc-200/80 dark:border-zinc-800/80">
                      <div>
                        <div className="font-display text-lg font-semibold text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                          0.68
                        </div>
                        <div className="text-[11.5px] text-zinc-500 dark:text-zinc-400">
                          Test accuracy
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-lg font-semibold text-zinc-950 dark:text-white tabular-nums">
                          ~127k
                        </div>
                        <div className="text-[11.5px] text-zinc-500 dark:text-zinc-400">
                          Multilingual rows
                        </div>
                      </div>
                      <div>
                        <div className="font-display text-lg font-semibold text-zinc-950 dark:text-white tabular-nums">
                          12
                        </div>
                        <div className="text-[11.5px] text-zinc-500 dark:text-zinc-400">
                          Aspect criteria
                        </div>
                      </div>
                    </div>

                    {/* Screen switcher buttons */}
                    {primaryProject.screenshots && (
                      <>
                        <div className="mt-5 grid grid-cols-2 gap-2">
                          {primaryProject.screenshots.map((shot, idx) => {
                            const active = takymShotIdx === idx;
                            return (
                              <button
                                key={shot.src}
                                type="button"
                                onClick={() => setTakymShotIdx(idx)}
                                className={`text-left px-3 py-2 rounded-lg border text-[12.5px] font-medium transition-colors truncate ${
                                  active
                                    ? 'bg-zinc-900 dark:bg-zinc-800 border-zinc-900 dark:border-[#3B82F6]/70 text-white'
                                    : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700'
                                }`}
                              >
                                <span
                                  className={`font-mono-code text-[11px] mr-1.5 ${
                                    active ? 'text-[#93C5FD]' : 'text-zinc-400 dark:text-zinc-600'
                                  }`}
                                >
                                  0{idx + 1}
                                </span>
                                {shot.label}
                              </button>
                            );
                          })}
                        </div>

                        <p className="mt-4 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400 min-h-[40px]">
                          {primaryProject.screenshots[takymShotIdx]?.caption}
                        </p>
                      </>
                    )}

                    <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                      <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400 truncate">
                        Python · Qwen2.5 · Scikit-learn
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProjectId(primaryProject.id)}
                        className="inline-flex items-center gap-1 text-[13.5px] font-medium text-zinc-950 dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                      >
                        Full case study
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>

                  {/* Right extracted demo viewer */}
                  {primaryProject.screenshots && primaryProject.screenshots.length > 0 && (
                    <div className="lg:col-span-7">
                      <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 shadow-xl shadow-black/5 dark:shadow-black/40">
                        <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-[12px]">
                          <span className="font-mono-code text-zinc-500 dark:text-zinc-400 truncate">
                            takym / {primaryProject.screenshots[takymShotIdx]?.label.toLowerCase().replace(/\s+/g, '-')}
                          </span>
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="font-mono-code text-[11px] text-zinc-400 dark:text-zinc-500 mr-1.5 tabular-nums">
                              {takymShotIdx + 1}/{primaryProject.screenshots.length}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  projectId: primaryProject.id,
                                  index: takymShotIdx,
                                })
                              }
                              aria-label="Open Takym screenshot fullscreen"
                              className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                            >
                              <Maximize2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        <div className="relative group bg-white">
                          {primaryProject.screenshots[takymShotIdx]?.mediaType === 'video' ? (
                            <div className="w-full aspect-[16/9] bg-[#101014] flex items-center justify-center overflow-hidden">
                              <video
                                key={primaryProject.screenshots[takymShotIdx]?.src}
                                src={primaryProject.screenshots[takymShotIdx]?.src}
                                poster={primaryProject.screenshots[takymShotIdx]?.poster}
                                controls
                                playsInline
                                preload="metadata"
                                aria-label={`Takym — ${primaryProject.screenshots[takymShotIdx]?.label}`}
                                className="w-full h-full object-contain animate-panel-swap"
                              />
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  projectId: primaryProject.id,
                                  index: takymShotIdx,
                                })
                              }
                              className="block w-full aspect-[16/9] cursor-zoom-in overflow-hidden bg-white"
                              aria-label={`Zoom ${primaryProject.screenshots[takymShotIdx]?.label}`}
                            >
                              <img
                                key={primaryProject.screenshots[takymShotIdx]?.src}
                                src={primaryProject.screenshots[takymShotIdx]?.src}
                                alt={`Takym — ${primaryProject.screenshots[takymShotIdx]?.label}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-contain bg-white animate-panel-swap"
                              />
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() =>
                              setTakymShotIdx(
                                (takymShotIdx - 1 + primaryProject.screenshots!.length) %
                                  primaryProject.screenshots!.length
                              )
                            }
                            aria-label="Previous Takym demo image"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/70 hover:bg-zinc-900 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                          >
                            <ChevronLeft className="w-4.5 h-4.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setTakymShotIdx(
                                (takymShotIdx + 1) % primaryProject.screenshots!.length
                              )
                            }
                            aria-label="Next Takym demo image"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/70 hover:bg-zinc-900 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                          >
                            <ChevronRight className="w-4.5 h-4.5" />
                          </button>
                        </div>
                      </div>

                      {/* Mini thumbnail strip (2 clean rows of 4) */}
                      <div className="mt-3 grid grid-cols-4 gap-2">
                        {primaryProject.screenshots.map((shot, idx) => (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setTakymShotIdx(idx)}
                            aria-label={`Show ${shot.label}`}
                            className={`relative aspect-[16/10] rounded-md overflow-hidden border bg-white transition-all ${
                              idx === takymShotIdx
                                ? 'border-[#2563EB] ring-1 ring-[#2563EB] opacity-100'
                                : 'border-zinc-200 dark:border-zinc-800 opacity-55 hover:opacity-100'
                            }`}
                          >
                            <img
                              src={
                                shot.mediaType === 'video' && shot.poster
                                  ? shot.poster
                                  : shot.src
                              }
                              alt={shot.label}
                              referrerPolicy="no-referrer"
                              className="w-full h-full object-cover object-top"
                            />
                            {shot.mediaType === 'video' && (
                              <span
                                className="absolute inset-0 flex items-center justify-center bg-black/35 text-white"
                                aria-hidden="true"
                              >
                                <Play className="w-4 h-4 fill-white" />
                              </span>
                            )}
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </SpotlightCard>
            )}

            {/* Flagship Bento 2: HireMind (Academic Project) with Interactive Screenshot Gallery */}
            {hiremindProject && hiremindProject.screenshots && hiremindProject.screenshots.length > 0 && (
              <SpotlightCard className="lg:col-span-12 p-7 sm:p-8 lg:p-9">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                  {/* Left on desktop / bottom on mobile: real screenshot viewer */}
                  <div className="lg:col-span-7 order-2 lg:order-1">
                    <div className="rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950 shadow-xl shadow-black/5 dark:shadow-black/40">
                      <div className="flex items-center justify-between gap-3 px-3.5 py-2 bg-zinc-100 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-[12px]">
                        <span className="font-mono-code text-zinc-500 dark:text-zinc-400 truncate">
                          hiremind / {hiremindProject.screenshots[hiremindShotIdx]?.label.toLowerCase().replace(/\s+/g, '-')}
                        </span>
                        <div className="flex items-center gap-1 shrink-0">
                          <span className="font-mono-code text-[11px] text-zinc-400 dark:text-zinc-500 mr-1.5 tabular-nums">
                            {hiremindShotIdx + 1}/{hiremindProject.screenshots.length}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              setLightboxState({
                                projectId: hiremindProject.id,
                                index: hiremindShotIdx,
                              })
                            }
                            aria-label="Open screenshot fullscreen"
                            className="p-1 rounded hover:bg-zinc-200 dark:hover:bg-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white transition-colors"
                          >
                            <Maximize2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>

                      <div className="relative group bg-white">
                        <button
                          type="button"
                          onClick={() =>
                            setLightboxState({
                              projectId: hiremindProject.id,
                              index: hiremindShotIdx,
                            })
                          }
                          className="block w-full aspect-[16/9] cursor-zoom-in overflow-hidden bg-white"
                          aria-label={`Zoom ${hiremindProject.screenshots[hiremindShotIdx]?.label}`}
                        >
                          <img
                            key={hiremindProject.screenshots[hiremindShotIdx]?.src}
                            src={hiremindProject.screenshots[hiremindShotIdx]?.src}
                            alt={`HireMind — ${hiremindProject.screenshots[hiremindShotIdx]?.label}`}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-contain object-top animate-panel-swap"
                          />
                        </button>

                        <button
                          type="button"
                          onClick={() =>
                            setHiremindShotIdx(
                              (hiremindShotIdx - 1 + hiremindProject.screenshots!.length) %
                                hiremindProject.screenshots!.length
                            )
                          }
                          aria-label="Previous HireMind screenshot"
                          className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/70 hover:bg-zinc-900 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                        >
                          <ChevronLeft className="w-4.5 h-4.5" />
                        </button>
                        <button
                          type="button"
                          onClick={() =>
                            setHiremindShotIdx(
                              (hiremindShotIdx + 1) % hiremindProject.screenshots!.length
                            )
                          }
                          aria-label="Next HireMind screenshot"
                          className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-zinc-900/70 hover:bg-zinc-900 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                        >
                          <ChevronRight className="w-4.5 h-4.5" />
                        </button>
                      </div>
                    </div>

                    {/* Mini thumbnail strip */}
                    <div className="mt-3 grid grid-cols-6 gap-2">
                      {hiremindProject.screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setHiremindShotIdx(idx)}
                          aria-label={`Show ${shot.label}`}
                          className={`aspect-[16/10] rounded-md overflow-hidden border bg-white transition-all ${
                            idx === hiremindShotIdx
                              ? 'border-[#2563EB] ring-1 ring-[#2563EB] opacity-100'
                              : 'border-zinc-200 dark:border-zinc-800 opacity-55 hover:opacity-100'
                          }`}
                        >
                          <img
                            src={shot.src}
                            alt={shot.label}
                            referrerPolicy="no-referrer"
                            className="w-full h-full object-cover object-top"
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Right on desktop / top on mobile: details */}
                  <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col h-full">
                    <div className="flex items-center gap-2 text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                      <span>Academic Project</span>
                      <span aria-hidden="true">·</span>
                      <span>Full-Stack Web & AI</span>
                    </div>

                    <h3 className="font-display text-3xl sm:text-[34px] font-semibold tracking-[-0.03em] text-zinc-950 dark:text-white leading-tight">
                      {hiremindProject.title}
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
                      {hiremindProject.summary}
                    </p>

                    {/* Screen switcher buttons */}
                    <div className="mt-6 grid grid-cols-2 gap-2">
                      {hiremindProject.screenshots.map((shot, idx) => {
                        const active = hiremindShotIdx === idx;
                        return (
                          <button
                            key={shot.src}
                            type="button"
                            onClick={() => setHiremindShotIdx(idx)}
                            className={`text-left px-3 py-2 rounded-lg border text-[12.5px] font-medium transition-colors truncate ${
                              active
                                ? 'bg-zinc-900 dark:bg-zinc-800 border-zinc-900 dark:border-[#3B82F6]/70 text-white'
                                : 'bg-zinc-50 dark:bg-zinc-900/50 border-zinc-200/80 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-300 dark:hover:border-zinc-700'
                            }`}
                          >
                            <span
                              className={`font-mono-code text-[11px] mr-1.5 ${
                                active ? 'text-[#93C5FD]' : 'text-zinc-400 dark:text-zinc-600'
                              }`}
                            >
                              0{idx + 1}
                            </span>
                            {shot.label}
                          </button>
                        );
                      })}
                    </div>

                    <p className="mt-4 text-[13px] leading-relaxed text-zinc-500 dark:text-zinc-400 min-h-[40px]">
                      {hiremindProject.screenshots[hiremindShotIdx]?.caption}
                    </p>

                    <div className="mt-auto pt-5 flex items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                      <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400 truncate">
                        {hiremindProject.stack.slice(0, 3).join(' · ')}
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveProjectId(hiremindProject.id)}
                        className="inline-flex items-center gap-1 text-[13.5px] font-medium text-zinc-950 dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                      >
                        Full case study
                        <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                      </button>
                    </div>
                  </div>
                </div>
              </SpotlightCard>
            )}

            {/* Bento 3: TUKE Slovak Summarizer */}
            {secondaryProject && (
              <SpotlightCard className="lg:col-span-6 p-7 sm:p-8">
                <div className="flex items-center justify-between gap-3 text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                  <span>TUKE · Slovakia</span>
                  <span className="font-mono-code tabular-nums">Jul–Sep 2025</span>
                </div>

                <h3 className="font-display text-xl sm:text-[24px] font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white leading-snug">
                  {secondaryProject.title}
                </h3>
                <p className="mt-2.5 text-[14.5px] leading-[1.62] text-zinc-600 dark:text-zinc-400">
                  QLoRA fine-tuning of Google Gemma-3-4B-IT on ~165k NaiveNeuron/slovaksum pairs using Apptainer (CUDA 12.1) and 4-GPU DeepSpeed ZeRO-2.
                </p>

                <div className="mt-6 pt-5 border-t border-zinc-200/80 dark:border-zinc-800/80 space-y-3">
                  <div className="flex items-baseline justify-between">
                    <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400">
                      Base Gemma-3-4B-IT → Fine-tuned
                    </span>
                    <span className="font-mono-code text-[11.5px] text-zinc-400 dark:text-zinc-500">
                      SlovakSum test
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-x-5 gap-y-3">
                    {[
                      { label: 'ROUGE-1', before: '0.245', after: '0.387', delta: '+58%', widthClass: 'w-[58%]' },
                      { label: 'ROUGE-2', before: '0.089', after: '0.156', delta: '+75%', widthClass: 'w-[75%]' },
                      { label: 'ROUGE-L', before: '0.201', after: '0.328', delta: '+63%', widthClass: 'w-[63%]' },
                      { label: 'BLEU', before: '12.3', after: '23.7', delta: '+93%', widthClass: 'w-[93%]' },
                    ].map((row) => (
                      <div key={row.label} className="space-y-1">
                        <div className="flex items-baseline justify-between text-[12px]">
                          <span className="font-medium text-zinc-800 dark:text-zinc-200">
                            {row.label}
                          </span>
                          <span className="font-mono-code text-[#2563EB] dark:text-[#60A5FA] tabular-nums font-medium">
                            {row.delta}
                          </span>
                        </div>
                        <div className="h-1.5 rounded-full bg-zinc-100 dark:bg-zinc-800 overflow-hidden">
                          <div
                            className={`h-full rounded-full bg-[#2563EB] dark:bg-[#3B82F6] ${row.widthClass}`}
                          />
                        </div>
                        <div className="font-mono-code text-[10.5px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                          {row.before} → {row.after}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="mt-auto pt-5 flex items-center justify-between gap-3 border-t border-zinc-200/80 dark:border-zinc-800/80">
                  <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400 truncate">
                    Gemma-3-4B-IT · QLoRA · DeepSpeed · Apptainer
                  </span>
                  <button
                    type="button"
                    onClick={() => setActiveProjectId(secondaryProject.id)}
                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-zinc-950 dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                  >
                    Case study
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                </div>
              </SpotlightCard>
            )}

            {/* Bento 4: Cybersecurity & CCNP Credentials */}
            <SpotlightCard className="lg:col-span-6 p-7 sm:p-8">
              <div className="flex items-center justify-between text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                <span>Security & Networking</span>
                <span className="font-mono-code tabular-nums">2024–2025</span>
              </div>

              <h3 className="font-display text-xl sm:text-[24px] font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white leading-snug">
                Verified Security Track
              </h3>

              <div className="mt-5 divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-t border-b border-zinc-200/80 dark:border-zinc-800/80">
                {INITIAL_CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="py-3.5 flex items-baseline justify-between gap-3">
                    <span className="text-[13.5px] font-medium text-zinc-800 dark:text-zinc-200 leading-snug">
                      {cert.title}
                    </span>
                    <span className="font-mono-code text-[11.5px] text-zinc-400 dark:text-zinc-500 whitespace-nowrap shrink-0">
                      {cert.date}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-auto pt-5 text-[13px] text-zinc-500 dark:text-zinc-400 leading-relaxed">
                JWT / OAuth · Applied Cryptography · REST API Hardening · Firewalls
              </p>
            </SpotlightCard>

            {/* Additional & internship projects (Telnet Holding HRM, MarketMind AI, Lanterns Studios VR) */}
            {extraProjects.map((project, extraIdx) => {
              const shots = project.screenshots ?? [];
              const spanFull = shots.length > 0;
              const isTelnet = project.id === 'telnet-hrm-platform';
              const isMarketMind = project.id === 'marketmind-ai';
              const isLanterns = project.id === 'lanterns-beat-the-karen';
              const kickerLabel = isTelnet
                ? 'Telnet Holding · Immersion Internship'
                : isMarketMind
                  ? 'Multimodal AI · Web App'
                  : isLanterns
                    ? 'Lanterns Studios · First Internship'
                    : project.category;
              const periodLabel = isTelnet
                ? 'Summer 2024'
                : isMarketMind
                  ? 'Marketing Assistant'
                  : isLanterns
                    ? 'Jun–Aug 2022'
                    : project.year;
              const isFiveShot = shots.length === 5;
              const gridCols = isFiveShot
                ? 'grid-cols-2 sm:grid-cols-6'
                : shots.length >= 6
                  ? 'grid-cols-2 sm:grid-cols-3'
                  : 'grid-cols-2';
              const displayedShots = isFiveShot
                ? shots.slice(0, 5)
                : shots.length >= 6
                  ? shots.slice(0, 6)
                  : shots.slice(0, 4);
              const mediaLeft = extraIdx % 2 === 0;
              const showMetrics = (isTelnet || isMarketMind) && project.metrics.length > 0;

              return (
                <SpotlightCard
                  key={project.id}
                  className={spanFull ? 'lg:col-span-12 p-7 sm:p-8' : 'lg:col-span-6 p-7 sm:p-8'}
                >
                  {spanFull ? (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                      <div
                        className={`lg:col-span-5 flex flex-col h-full ${
                          mediaLeft ? 'order-1 lg:order-2' : ''
                        }`}
                      >
                        <div className="flex items-center justify-between gap-3 text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                          <span>{kickerLabel}</span>
                          <span className="font-mono-code tabular-nums shrink-0">{periodLabel}</span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.025em] text-zinc-950 dark:text-white leading-tight">
                          {project.title}
                        </h3>
                        <p className="mt-3 text-[14.5px] leading-[1.65] text-zinc-600 dark:text-zinc-400">
                          {project.summary}
                        </p>
                        {showMetrics && (
                          <div className="mt-5 grid grid-cols-3 gap-3 py-3.5 border-y border-zinc-200/80 dark:border-zinc-800/80">
                            {project.metrics.map((m, idx) => (
                              <div key={m.label}>
                                <div
                                  className={`font-display text-lg font-semibold tabular-nums ${
                                    idx === 0
                                      ? 'text-[#2563EB] dark:text-[#60A5FA]'
                                      : 'text-zinc-950 dark:text-white'
                                  }`}
                                >
                                  {m.value}
                                </div>
                                <div className="text-[11.5px] text-zinc-500 dark:text-zinc-400">
                                  {m.label}
                                </div>
                              </div>
                            ))}
                          </div>
                        )}
                        <div className="mt-auto pt-6 flex items-center justify-between gap-4 border-t border-zinc-200/80 dark:border-zinc-800/80">
                          <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400 truncate">
                            {project.stack.slice(0, 3).join(' · ')}
                          </span>
                          <button
                            type="button"
                            onClick={() => setActiveProjectId(project.id)}
                            className="inline-flex items-center gap-1 text-[13.5px] font-medium text-zinc-950 dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors whitespace-nowrap shrink-0"
                          >
                            Case study
                            <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                          </button>
                        </div>
                      </div>

                      <div
                        className={`lg:col-span-7 grid ${gridCols} gap-3 ${
                          mediaLeft ? 'order-2 lg:order-1' : ''
                        }`}
                      >
                        {displayedShots.map((shot, idx) => {
                          const spanClass = isFiveShot
                            ? idx < 2
                              ? idx === 0
                                ? 'col-span-2 sm:col-span-3'
                                : 'sm:col-span-3'
                              : 'sm:col-span-2'
                            : '';
                          return (
                            <button
                              key={shot.src}
                              type="button"
                              onClick={() =>
                                setLightboxState({
                                  projectId: project.id,
                                  index: idx,
                                })
                              }
                              aria-label={`View ${project.title} — ${shot.label}`}
                              className={`group relative aspect-[16/10] rounded-lg overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-white dark:bg-zinc-900 cursor-zoom-in ${spanClass}`}
                            >
                              <img
                                src={shot.src}
                                alt={`${project.title} — ${shot.label}`}
                                referrerPolicy="no-referrer"
                                className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                              />
                              <span className="absolute inset-x-0 bottom-0 px-2.5 py-1.5 bg-gradient-to-t from-black/80 via-black/45 to-transparent text-left text-[11.5px] font-medium text-white truncate">
                                {shot.label}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex items-center justify-between text-[12.5px] text-zinc-500 dark:text-zinc-400 mb-4">
                        <span>{project.category}</span>
                        <span className="font-mono-code tabular-nums">{project.year}</span>
                      </div>
                      <h3 className="font-display text-xl font-semibold text-zinc-950 dark:text-white">
                        {project.title}
                      </h3>
                      <p className="mt-2 text-[14.5px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                        {project.tagline}
                      </p>
                      <div className="mt-auto pt-6 flex items-center justify-between border-t border-zinc-200/80 dark:border-zinc-800/80">
                        <span className="text-[12.5px] text-zinc-500 dark:text-zinc-400 truncate">
                          {project.stack.slice(0, 4).join(' · ')}
                        </span>
                        <button
                          type="button"
                          onClick={() => setActiveProjectId(project.id)}
                          className="inline-flex items-center gap-1 text-[13.5px] font-medium text-zinc-950 dark:text-white hover:text-[#2563EB] dark:hover:text-[#60A5FA]"
                        >
                          Case study
                          <ArrowUpRight className="w-4 h-4" />
                        </button>
                      </div>
                    </>
                  )}
                </SpotlightCard>
              );
            })}
          </div>
        </section>

        {/* Interactive Tabbed Experience Switcher */}
        <section
          id="experience"
          className="border-t border-zinc-200/80 dark:border-zinc-800/70 scroll-mt-16"
        >
          <div className="max-w-[1160px] mx-auto px-6 py-24 lg:py-28">
            <div className="mb-12">
              <p className="text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                Experience
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-white">
                Where I’ve worked
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
              {/* Role selector */}
              <div
                role="tablist"
                aria-label="Experience timeline"
                className="lg:col-span-4 flex lg:flex-col gap-1 overflow-x-auto pb-2 lg:pb-0 border-b lg:border-b-0 border-zinc-200 dark:border-zinc-800"
              >
                {INITIAL_EXPERIENCE.map((item) => {
                  const selected = item.id === activeExperience.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveExpId(item.id)}
                      className={`text-left px-4 py-3.5 rounded-xl transition-colors whitespace-nowrap lg:whitespace-normal shrink-0 ${
                        selected
                          ? 'bg-zinc-900 dark:bg-zinc-800/85 text-white'
                          : 'text-zinc-600 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 hover:text-zinc-950 dark:hover:text-zinc-100'
                      }`}
                    >
                      <div className="font-display text-[15.5px] font-semibold">
                        {item.organization.split('(')[0].trim()}
                      </div>
                      <div
                        className={`mt-0.5 text-[12.5px] font-mono-code tabular-nums ${
                          selected ? 'text-zinc-300' : 'text-zinc-400 dark:text-zinc-500'
                        }`}
                      >
                        {item.period}
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Role detail panel */}
              <div
                key={activeExperience.id}
                role="tabpanel"
                className="lg:col-span-8 animate-panel-swap"
              >
                <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                  <h3 className="font-display text-2xl sm:text-[26px] font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
                    {activeExperience.role}
                  </h3>
                  <span className="font-mono-code text-[12.5px] text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                    {activeExperience.period}
                  </span>
                </div>

                <p className="mt-1.5 text-[14px] text-zinc-500 dark:text-zinc-400">
                  {activeExperience.organization}
                  <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                  {activeExperience.location}
                </p>

                <p className="mt-5 text-[15.5px] leading-[1.68] text-zinc-600 dark:text-zinc-300 max-w-[64ch]">
                  {activeExperience.summary}
                </p>

                <ul className="mt-6 space-y-3 border-t border-zinc-200/80 dark:border-zinc-800/80 pt-6">
                  {activeExperience.highlights.map((hl, i) => (
                    <li
                      key={i}
                      className="text-[15px] leading-[1.62] text-zinc-700 dark:text-zinc-300 flex gap-3.5"
                    >
                      <span className="font-mono-code text-[12px] text-[#2563EB] dark:text-[#60A5FA] pt-1 shrink-0 tabular-nums">
                        0{i + 1}
                      </span>
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Education & Languages */}
        <section
          id="education"
          className="border-t border-zinc-200/80 dark:border-zinc-800/70 scroll-mt-16"
        >
          <div className="max-w-[1160px] mx-auto px-6 py-24 lg:py-28">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
              <div className="lg:col-span-4">
                <p className="text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                  Academic Foundation
                </p>
                <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.6rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-white">
                  Education
                </h2>
              </div>

              <div className="lg:col-span-8 space-y-10">
                {INITIAL_EDUCATION.map((edu) => (
                  <div key={edu.id} className="space-y-3">
                    <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
                      <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-zinc-950 dark:text-white">
                        {edu.institution}
                      </h3>
                      <span className="font-mono-code text-[12.5px] text-zinc-500 dark:text-zinc-400 tabular-nums shrink-0">
                        {edu.period}
                      </span>
                    </div>
                    <p className="text-[15.5px] font-medium text-zinc-800 dark:text-zinc-200">
                      {edu.degree}
                      <span className="mx-2 text-zinc-300 dark:text-zinc-700" aria-hidden="true">·</span>
                      {edu.specialization}
                    </p>
                    <p className="text-[14px] leading-[1.75] text-zinc-500 dark:text-zinc-400 max-w-[68ch]">
                      Coursework: {edu.coursework.join(' · ')}
                    </p>
                  </div>
                ))}

                <div className="pt-8 border-t border-zinc-200/80 dark:border-zinc-800/80 flex flex-wrap items-center gap-x-8 gap-y-3">
                  <span className="text-[13px] font-medium text-zinc-500 dark:text-zinc-400">
                    Languages
                  </span>
                  {INITIAL_LANGUAGES.map((lang) => (
                    <div key={lang.name} className="flex items-baseline gap-2">
                      <span className="font-display text-[17px] font-semibold text-zinc-950 dark:text-white">
                        {lang.name}
                      </span>
                      <span className="font-mono-code text-[12.5px] text-zinc-500 dark:text-zinc-400">
                        {lang.level}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Hover-Interactive Technical Skills Index */}
        <section
          id="skills"
          className="border-t border-zinc-200/80 dark:border-zinc-800/70 scroll-mt-16"
        >
          <div className="max-w-[1160px] mx-auto px-6 py-24 lg:py-28">
            <div className="mb-12">
              <p className="text-[13px] font-medium text-[#2563EB] dark:text-[#60A5FA] mb-2">
                Capabilities
              </p>
              <h2 className="font-display text-[clamp(1.85rem,3.4vw,2.75rem)] font-semibold tracking-[-0.03em] leading-[1.08] text-zinc-950 dark:text-white">
                Technical Index
              </h2>
            </div>

            <div
              className="divide-y divide-zinc-200/80 dark:divide-zinc-800/80 border-t border-b border-zinc-200/80 dark:border-zinc-800/80"
              onMouseLeave={() => setHoveredSkill(null)}
            >
              {INITIAL_SKILLS.map((group) => {
                const dimmed = hoveredSkill !== null && hoveredSkill !== group.number;
                return (
                  <div
                    key={group.number}
                    onMouseEnter={() => setHoveredSkill(group.number)}
                    className={`py-8 grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-baseline transition-opacity duration-200 ${
                      dimmed ? 'opacity-40' : 'opacity-100'
                    }`}
                  >
                    <div className="lg:col-span-4 flex items-baseline gap-3">
                      <span className="font-mono-code text-[13px] text-[#2563EB] dark:text-[#60A5FA] tabular-nums">
                        {group.number}
                      </span>
                      <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-zinc-950 dark:text-white">
                        {group.title}
                      </h3>
                    </div>
                    <p className="lg:col-span-8 text-[14.5px] leading-[1.8] text-zinc-600 dark:text-zinc-400">
                      {group.items.join(' · ')}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Minimal Editorial Closing Contact Band */}
        <section
          id="contact"
          className="border-t border-zinc-200/80 dark:border-zinc-800/70 scroll-mt-16"
        >
          <div className="max-w-[1160px] mx-auto px-6 py-24 lg:py-32">
            <p className="text-[13.5px] font-medium text-[#2563EB] dark:text-[#60A5FA] mb-4">
              Get in touch
            </p>
            <h2 className="font-display text-[clamp(2.2rem,5vw,4.1rem)] font-semibold tracking-[-0.035em] leading-[1.03] text-zinc-950 dark:text-white text-balance max-w-[18ch]">
              Let’s build something reliable.
            </h2>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href={`mailto:${profile.email}`}
                className="font-display text-[clamp(1.25rem,2.4vw,1.9rem)] font-medium tracking-[-0.02em] text-zinc-800 dark:text-zinc-200 hover:text-[#2563EB] dark:hover:text-[#60A5FA] transition-colors underline underline-offset-8 decoration-zinc-300 dark:decoration-zinc-700 hover:decoration-[#2563EB] break-all"
              >
                {profile.email}
              </a>
              <button
                type="button"
                onClick={() => handleCopyText(profile.email, 'Email')}
                aria-label="Copy email address"
                className="inline-flex items-center justify-center w-9 h-9 rounded-lg border border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white hover:border-zinc-400 dark:hover:border-zinc-600 transition-colors"
              >
                <Copy className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-3 text-[14.5px] font-medium text-zinc-600 dark:text-zinc-400">
              <button
                type="button"
                onClick={() => handleCopyText(profile.phone, 'Phone')}
                className="hover:text-zinc-950 dark:hover:text-white transition-colors tabular-nums"
              >
                {profile.phone}
              </button>
              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                GitHub
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                LinkedIn
                <ArrowUpRight className="w-4 h-4" />
              </a>
              <a
                href={profile.cvUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-white transition-colors"
              >
                <FileDown className="w-4 h-4" />
                Download CV
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Whisper-quiet Footer */}
      <footer className="border-t border-zinc-200/80 dark:border-zinc-800/70">
        <div className="max-w-[1160px] mx-auto px-6 py-7 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[13px] text-zinc-500 dark:text-zinc-500">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="text-zinc-700 dark:text-zinc-300 font-medium">{profile.name}</span>
            <span aria-hidden="true">·</span>
            <span>{profile.location}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{new Date().getFullYear()}</span>
          </div>

          <div className="flex flex-wrap items-center gap-5">
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
            >
              <Command className="w-3.5 h-3.5" aria-hidden="true" />
              ⌘K
            </button>
            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex items-center gap-1.5 hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
            >
              {theme === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" aria-hidden="true" />
                  Light
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" aria-hidden="true" />
                  Dark
                </>
              )}
            </button>
            <button
              type="button"
              onClick={handleOpenNewProject}
              className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
            >
              Add project
            </button>
            <button
              type="button"
              onClick={() => setProfileEditorOpen(true)}
              className="hover:text-zinc-950 dark:hover:text-zinc-200 transition-colors whitespace-nowrap"
            >
              Edit
            </button>
          </div>
        </div>
      </footer>

      {/* Subtle inline confirmation toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-zinc-900 dark:bg-zinc-100 text-white dark:text-zinc-950 text-[13px] font-medium shadow-lg animate-modal-panel"
        >
          <Check className="w-3.5 h-3.5 text-emerald-400 dark:text-emerald-600" />
          {toast}
        </div>
      )}

      {/* Interactive Modals & Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        profile={profile}
        projects={projects}
        theme={theme}
        onToggleTheme={toggleTheme}
        onOpenProject={(id) => setActiveProjectId(id)}
        onOpenNewProject={handleOpenNewProject}
        onOpenProfileEditor={() => setProfileEditorOpen(true)}
        onCopyText={handleCopyText}
      />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProjectId(null)}
        onEdit={handleOpenEditProject}
        onDelete={handleDeleteProject}
      />

      <ProjectEditorModal
        open={editorOpen}
        editingProject={editingProject}
        onClose={() => setEditorOpen(false)}
        onSave={handleSaveProject}
      />

      <ProfileEditorModal
        open={profileEditorOpen}
        profile={profile}
        onClose={() => setProfileEditorOpen(false)}
        onSave={setProfile}
      />

      {lightboxProject?.screenshots && (
        <ImageLightbox
          screenshots={lightboxProject.screenshots}
          index={lightboxState?.index ?? null}
          projectTitle={lightboxProject.title}
          onClose={() => setLightboxState(null)}
          onChangeIndex={(next) => {
            if (!lightboxState) return;
            setLightboxState({ projectId: lightboxState.projectId, index: next });
            if (lightboxState.projectId === hiremindProject?.id) {
              setHiremindShotIdx(next);
            } else if (lightboxState.projectId === primaryProject?.id) {
              setTakymShotIdx(next);
            }
          }}
        />
      )}
    </div>
  );
}
