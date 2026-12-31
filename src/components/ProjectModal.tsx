import { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  Maximize2,
  Pencil,
  Play,
  Trash2,
  X,
} from 'lucide-react';
import { Project } from '../types/portfolio';
import { ImageLightbox } from './ImageLightbox';
import { ProjectVisual } from './ProjectVisual';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
  onEdit: (project: Project) => void;
  onDelete: (id: string) => void;
}

type ModalTab = 'screenshots' | 'overview' | 'architecture' | 'code';

export function ProjectModal({
  project,
  onClose,
  onEdit,
  onDelete,
}: ProjectModalProps) {
  const hasScreenshots = Boolean(project?.screenshots && project.screenshots.length > 0);
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const [shotIndex, setShotIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [copiedCode, setCopiedCode] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  useEffect(() => {
    setActiveTab(project?.screenshots?.length ? 'screenshots' : 'overview');
    setShotIndex(0);
    setLightboxIndex(null);
    setCopiedCode(false);
    setConfirmDelete(false);
  }, [project?.id, project?.screenshots?.length]);

  useEffect(() => {
    if (!project || lightboxIndex !== null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [project, lightboxIndex, onClose]);

  if (!project) return null;

  const screenshots = project.screenshots ?? [];
  const activeShot = screenshots[shotIndex];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(project.codeSnippet);
      setCopiedCode(true);
      setTimeout(() => setCopiedCode(false), 1800);
    } catch {
      setCopiedCode(false);
    }
  };

  const hasVideo = screenshots.some((s) => s.mediaType === 'video');
  const tabs: Array<{ id: ModalTab; label: string }> = [
    ...(hasScreenshots
      ? [
          {
            id: 'screenshots' as const,
            label: `${hasVideo ? 'Media' : 'Screenshots'} (${screenshots.length})`,
          },
        ]
      : []),
    { id: 'overview', label: 'Overview' },
    { id: 'architecture', label: 'Architecture' },
    { id: 'code', label: 'Structure' },
  ];

  return (
    <>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 md:p-8 bg-black/70 backdrop-blur-[3px] animate-modal-backdrop"
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        onClick={onClose}
      >
        <div
          className="relative w-full max-w-[980px] max-h-[90vh] bg-white dark:bg-[#111114] rounded-2xl border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden flex flex-col animate-modal-panel"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Top bar */}
          <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-zinc-200 dark:border-zinc-800 shrink-0">
            <div className="flex items-center gap-2 text-[13px] text-zinc-500 dark:text-zinc-400 min-w-0 truncate">
              <span className="font-medium text-zinc-900 dark:text-zinc-100">
                {project.category}
              </span>
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{project.year}</span>
              <span aria-hidden="true">·</span>
              <span>{project.primaryLanguage}</span>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={() => onEdit(project)}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap"
              >
                <Pencil className="w-3.5 h-3.5" aria-hidden="true" />
                Edit
              </button>

              {confirmDelete ? (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => {
                      onDelete(project.id);
                      onClose();
                    }}
                    className="px-3 py-1.5 text-[13px] font-medium text-white bg-red-600 hover:bg-red-700 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Confirm delete
                  </button>
                  <button
                    type="button"
                    onClick={() => setConfirmDelete(false)}
                    className="px-2.5 py-1.5 text-[13px] font-medium text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors whitespace-nowrap"
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmDelete(true)}
                  aria-label="Delete project"
                  className="inline-flex items-center justify-center w-8 h-8 text-zinc-500 dark:text-zinc-400 hover:text-red-600 dark:hover:text-red-400 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
                >
                  <Trash2 className="w-4 h-4" aria-hidden="true" />
                </button>
              )}

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center justify-center w-8 h-8 text-zinc-900 dark:text-zinc-100 hover:bg-zinc-100 dark:hover:bg-zinc-800 rounded-lg transition-colors"
              >
                <X className="w-4.5 h-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Scrollable body */}
          <div className="overflow-y-auto flex-1">
            {/* Compact header banner */}
            {hasScreenshots ? (
              <div className="px-6 sm:px-8 pt-6 pb-2">
                <h2
                  id="project-modal-title"
                  className="font-display text-2xl sm:text-4xl font-semibold tracking-tight text-zinc-950 dark:text-white leading-tight text-balance"
                >
                  {project.title}
                </h2>
                <p className="mt-2 text-[15px] text-zinc-600 dark:text-zinc-400 max-w-2xl leading-relaxed">
                  {project.tagline}
                </p>
              </div>
            ) : (
              <div className="relative w-full aspect-[16/8] sm:aspect-[21/9] bg-zinc-100 dark:bg-zinc-900 overflow-hidden">
                <ProjectVisual
                  src={project.coverImage}
                  alt={`${project.title} visual showcase`}
                  title={project.title}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent pointer-events-none" />
                <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8 text-white">
                  <h2
                    id="project-modal-title"
                    className="font-display text-2xl sm:text-4xl font-semibold tracking-tight leading-tight text-balance"
                  >
                    {project.title}
                  </h2>
                  <p className="mt-2 text-[14px] sm:text-[15px] text-white/90 max-w-2xl leading-relaxed">
                    {project.tagline}
                  </p>
                </div>
              </div>
            )}

            <div className="p-6 sm:p-8">
              {/* Benchmarks strip */}
              {project.metrics.length > 0 && (
                <div className="grid grid-cols-2 md:grid-cols-3 gap-6 pb-6 mb-6 border-b border-zinc-200 dark:border-zinc-800">
                  {project.metrics.map((metric, idx) => (
                    <div key={idx}>
                      <div className="font-mono-code text-lg font-medium text-zinc-950 dark:text-white tabular-nums">
                        {metric.value}
                      </div>
                      <div className="mt-0.5 text-[13px] font-medium text-zinc-700 dark:text-zinc-300">
                        {metric.label}
                      </div>
                      <div className="text-[12px] text-zinc-500 dark:text-zinc-500">
                        {metric.context}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Tabs */}
              <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
                <div
                  role="tablist"
                  aria-label="Case study sections"
                  className="inline-flex items-center gap-1 p-1 bg-zinc-100 dark:bg-zinc-900 rounded-lg overflow-x-auto max-w-full"
                >
                  {tabs.map((tab) => (
                    <button
                      key={tab.id}
                      type="button"
                      role="tab"
                      aria-selected={activeTab === tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`px-3.5 py-1.5 text-[13px] font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                        activeTab === tab.id
                          ? 'bg-white dark:bg-zinc-800 text-zinc-950 dark:text-white shadow-sm'
                          : 'text-zinc-500 dark:text-zinc-400 hover:text-zinc-950 dark:hover:text-white'
                      }`}
                    >
                      {tab.label}
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-4 text-[13px] font-medium">
                  {project.repoUrl && (
                    <a
                      href={project.repoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-[#2563EB] dark:text-[#60A5FA] hover:underline whitespace-nowrap"
                    >
                      Source code
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                  {project.demoUrl && project.demoUrl !== project.repoUrl && (
                    <a
                      href={project.demoUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-zinc-900 dark:text-zinc-100 hover:text-[#2563EB] hover:underline whitespace-nowrap"
                    >
                      Live demo
                      <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                    </a>
                  )}
                </div>
              </div>

              {/* Screenshots Gallery Tab */}
              {activeTab === 'screenshots' && activeShot && (
                <div className="space-y-4">
                  <div className="relative rounded-xl overflow-hidden border border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
                    {/* Browser chrome bar */}
                    <div className="flex items-center justify-between gap-4 px-4 py-2 bg-zinc-100/90 dark:bg-zinc-900 border-b border-zinc-200 dark:border-zinc-800 text-[12px] text-zinc-500 dark:text-zinc-400">
                      <span className="truncate font-medium text-zinc-700 dark:text-zinc-300">
                        {activeShot.label}
                        <span className="ml-2 font-mono-code text-[11px] text-zinc-400 dark:text-zinc-500 tabular-nums">
                          {shotIndex + 1} / {screenshots.length}
                        </span>
                      </span>
                      <button
                        type="button"
                        onClick={() => setLightboxIndex(shotIndex)}
                        className="inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-600 dark:text-zinc-300 hover:text-zinc-950 dark:hover:text-white transition-colors whitespace-nowrap"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                        Fullscreen
                      </button>
                    </div>

                    <div className="relative group">
                      {activeShot.mediaType === 'video' ? (
                        <div className="w-full bg-black flex items-center justify-center">
                          <video
                            key={activeShot.src}
                            src={activeShot.src}
                            poster={activeShot.poster}
                            controls
                            playsInline
                            preload="metadata"
                            aria-label={`${project.title} — ${activeShot.label}`}
                            className="w-full max-h-[460px] object-contain animate-panel-swap"
                          />
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={() => setLightboxIndex(shotIndex)}
                          className="block w-full bg-white cursor-zoom-in"
                          aria-label={`Open ${activeShot.label} in fullscreen`}
                        >
                          <img
                            key={activeShot.src}
                            src={activeShot.src}
                            alt={`${project.title} — ${activeShot.label}`}
                            referrerPolicy="no-referrer"
                            className="w-full max-h-[460px] object-contain object-top animate-panel-swap"
                          />
                        </button>
                      )}

                      {screenshots.length > 1 && (
                        <>
                          <button
                            type="button"
                            onClick={() =>
                              setShotIndex(
                                (shotIndex - 1 + screenshots.length) % screenshots.length
                              )
                            }
                            aria-label="Previous screenshot"
                            className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                          >
                            <ChevronLeft className="w-4.5 h-4.5" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setShotIndex((shotIndex + 1) % screenshots.length)
                            }
                            aria-label="Next screenshot"
                            className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-black/55 hover:bg-black/75 text-white inline-flex items-center justify-center transition-opacity sm:opacity-0 sm:group-hover:opacity-100 focus:opacity-100"
                          >
                            <ChevronRight className="w-4.5 h-4.5" />
                          </button>
                        </>
                      )}
                    </div>
                  </div>

                  <p className="text-[14px] leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {activeShot.caption}
                  </p>

                  {/* Thumbnails */}
                  <div
                    className={`grid gap-2.5 pt-1 ${
                      screenshots.length === 6
                        ? 'grid-cols-3 sm:grid-cols-6'
                        : screenshots.length === 5
                          ? 'grid-cols-2 sm:grid-cols-5'
                          : 'grid-cols-2 sm:grid-cols-4'
                    }`}
                  >
                    {screenshots.map((shot, idx) => {
                      const active = idx === shotIndex;
                      return (
                        <button
                          key={shot.src}
                          type="button"
                          onClick={() => setShotIndex(idx)}
                          className={`group text-left rounded-lg overflow-hidden border transition-all ${
                            active
                              ? 'border-[#2563EB] ring-1 ring-[#2563EB]'
                              : 'border-zinc-200 dark:border-zinc-800 opacity-70 hover:opacity-100'
                          }`}
                        >
                          <div className="relative aspect-[16/10] bg-white overflow-hidden">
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
                          </div>
                          <div className="px-2 py-1 text-[11px] font-medium text-zinc-700 dark:text-zinc-300 truncate bg-zinc-50 dark:bg-zinc-900">
                            {shot.label}
                          </div>
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Overview Tab */}
              {activeTab === 'overview' && (
                <div className="space-y-6 max-w-[70ch]">
                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-zinc-950 dark:text-white mb-2">
                      Summary
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-zinc-600 dark:text-zinc-300">
                      {project.summary}
                    </p>
                  </div>

                  <div>
                    <h3 className="font-display text-[17px] font-semibold text-zinc-950 dark:text-white mb-2">
                      Problem Statement
                    </h3>
                    <p className="text-[15px] leading-[1.68] text-zinc-600 dark:text-zinc-300">
                      {project.problem}
                    </p>
                  </div>

                  {project.tradeoffs.length > 0 && (
                    <div>
                      <h3 className="font-display text-[17px] font-semibold text-zinc-950 dark:text-white mb-2.5">
                        Key Design Decisions
                      </h3>
                      <ul className="space-y-2.5">
                        {project.tradeoffs.map((item, idx) => (
                          <li
                            key={idx}
                            className="text-[15px] leading-[1.65] text-zinc-600 dark:text-zinc-300 pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.65em] before:w-1.5 before:h-[1.5px] before:bg-[#2563EB]"
                          >
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  <div className="pt-4 border-t border-zinc-200 dark:border-zinc-800 text-[13px] text-zinc-500 dark:text-zinc-400 flex flex-wrap items-center gap-x-2 gap-y-1">
                    <span className="font-medium text-zinc-900 dark:text-zinc-200">
                      Stack:
                    </span>
                    {project.stack.map((tech, i) => (
                      <span key={tech} className="inline-flex items-center gap-2">
                        {i > 0 && <span aria-hidden="true">·</span>}
                        <span>{tech}</span>
                      </span>
                    ))}
                    <span aria-hidden="true">·</span>
                    <span className="font-mono-code text-[12px] text-[#2563EB] dark:text-[#60A5FA]">
                      {project.complexity}
                    </span>
                  </div>
                </div>
              )}

              {/* Architecture Tab */}
              {activeTab === 'architecture' && (
                <div className="space-y-7">
                  <p className="text-[15px] leading-[1.68] text-zinc-600 dark:text-zinc-300 max-w-[70ch]">
                    {project.architecture}
                  </p>

                  {project.architectureNodes.length > 0 && (
                    <div>
                      <h3 className="font-display text-[16px] font-semibold text-zinc-950 dark:text-white mb-4">
                        Component Pipeline
                      </h3>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                        {project.architectureNodes.map((node, idx) => (
                          <div
                            key={idx}
                            className="p-4 rounded-xl bg-zinc-50 dark:bg-zinc-900/70 border border-zinc-200 dark:border-zinc-800"
                          >
                            <div className="font-mono-code text-[11px] text-[#2563EB] dark:text-[#60A5FA] tabular-nums mb-1.5">
                              0{idx + 1}.
                            </div>
                            <div className="font-display text-[15px] font-semibold text-zinc-950 dark:text-white">
                              {node.label}
                            </div>
                            <div className="mt-1 text-[13px] leading-snug text-zinc-500 dark:text-zinc-400">
                              {node.detail}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Structure / Code Tab */}
              {activeTab === 'code' && (
                <div>
                  <div className="flex items-center justify-between gap-4 px-4 py-2.5 bg-zinc-900 text-zinc-300 rounded-t-xl border border-b-0 border-zinc-800">
                    <span className="font-mono-code text-[12px] truncate">
                      {project.codeTitle || 'snippet'}
                      <span className="mx-2 text-zinc-600">·</span>
                      <span className="text-zinc-400">{project.codeLanguage}</span>
                    </span>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 text-[12px] font-medium text-zinc-300 hover:text-white transition-colors whitespace-nowrap"
                    >
                      {copiedCode ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-400" aria-hidden="true" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="p-5 bg-[#09090B] text-zinc-200 rounded-b-xl border border-zinc-800 overflow-x-auto text-[13px] leading-[1.65] font-mono-code">
                    <code>{project.codeSnippet}</code>
                  </pre>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <ImageLightbox
        screenshots={screenshots}
        index={lightboxIndex}
        projectTitle={project.title}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </>
  );
}
