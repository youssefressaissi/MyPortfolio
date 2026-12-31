import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { COVER_ASSETS } from '../data/initialPortfolio';
import { Project, ProjectCategory } from '../types/portfolio';

interface ProjectEditorModalProps {
  open: boolean;
  editingProject: Project | null;
  onClose: () => void;
  onSave: (project: Project) => void;
}

const CATEGORIES: ProjectCategory[] = [
  'NLP & AI',
  'Data Science',
  'Cybersecurity',
  'Full-Stack',
  'Systems',
  'Algorithms',
];

export function ProjectEditorModal({
  open,
  editingProject,
  onClose,
  onSave,
}: ProjectEditorModalProps) {
  const [title, setTitle] = useState('');
  const [tagline, setTagline] = useState('');
  const [category, setCategory] = useState<ProjectCategory>('NLP & AI');
  const [year, setYear] = useState('2026');
  const [primaryLanguage, setPrimaryLanguage] = useState('Rust');
  const [complexity, setComplexity] = useState('O(log N)');
  const [featured, setFeatured] = useState(false);
  const [coverImage, setCoverImage] = useState(COVER_ASSETS[0].src);
  const [summary, setSummary] = useState('');
  const [problem, setProblem] = useState('');
  const [architecture, setArchitecture] = useState('');
  const [stackInput, setStackInput] = useState('');
  const [repoUrl, setRepoUrl] = useState('');
  const [demoUrl, setDemoUrl] = useState('');
  const [codeTitle, setCodeTitle] = useState('src/main.rs');
  const [codeSnippet, setCodeSnippet] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    if (editingProject) {
      setTitle(editingProject.title);
      setTagline(editingProject.tagline);
      setCategory(editingProject.category);
      setYear(editingProject.year);
      setPrimaryLanguage(editingProject.primaryLanguage);
      setComplexity(editingProject.complexity);
      setFeatured(editingProject.featured);
      setCoverImage(editingProject.coverImage);
      setSummary(editingProject.summary);
      setProblem(editingProject.problem);
      setArchitecture(editingProject.architecture);
      setStackInput(editingProject.stack.join(', '));
      setRepoUrl(editingProject.repoUrl);
      setDemoUrl(editingProject.demoUrl);
      setCodeTitle(editingProject.codeTitle);
      setCodeSnippet(editingProject.codeSnippet);
    } else {
      setTitle('');
      setTagline('');
      setCategory('NLP & AI');
      setYear(String(new Date().getFullYear()));
      setPrimaryLanguage('Python');
      setComplexity('NLP · ML');
      setFeatured(false);
      setCoverImage('svg:graph');
      setSummary('');
      setProblem('');
      setArchitecture('');
      setStackInput('Python, PyTorch, NLP');
      setRepoUrl('https://github.com/youssefressaissi');
      setDemoUrl('');
      setCodeTitle('src/main.py');
      setCodeSnippet('# Add a key implementation excerpt here\ndef main():\n    pass');
    }
    setError('');
  }, [open, editingProject]);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !tagline.trim()) {
      setError('Please enter both a project title and a short tagline.');
      return;
    }

    const parsedStack = stackInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);

    const saved: Project = {
      id:
        editingProject?.id ??
        `proj-${title
          .toLowerCase()
          .replace(/[^a-z0-9]+/g, '-')
          .replace(/(^-|-$)/g, '')}-${Date.now()}`,
      title: title.trim(),
      tagline: tagline.trim(),
      category,
      year: year.trim() || '2026',
      primaryLanguage: primaryLanguage.trim() || 'TypeScript',
      complexity: complexity.trim() || '—',
      featured,
      coverImage,
      summary: summary.trim() || tagline.trim(),
      problem:
        problem.trim() ||
        'Designed to solve a core engineering challenge with clear abstractions and measurable performance.',
      architecture:
        architecture.trim() ||
        'Modular separation between core algorithmic logic, I/O boundaries, and automated verification.',
      tradeoffs: editingProject?.tradeoffs ?? [
        'Prioritized clean interfaces and reproducible benchmarks over premature micro-optimizations.',
      ],
      stack: parsedStack.length > 0 ? parsedStack : [primaryLanguage.trim() || 'CS'],
      metrics: editingProject?.metrics ?? [
        { label: 'Language', value: primaryLanguage.trim() || 'CS', context: 'Primary implementation' },
        { label: 'Complexity', value: complexity.trim() || '—', context: 'Core hot-path bound' },
      ],
      codeTitle: codeTitle.trim() || 'core/implementation',
      codeLanguage: primaryLanguage.trim() || 'Code',
      codeSnippet: codeSnippet || '// Implementation excerpt',
      repoUrl: repoUrl.trim(),
      demoUrl: demoUrl.trim(),
      architectureNodes: editingProject?.architectureNodes ?? [
        { label: 'Input Layer', detail: 'Parsing and schema validation' },
        { label: 'Core Engine', detail: 'Primary algorithm and data model' },
        { label: 'Output / API', detail: 'Structured serialization and interface' },
      ],
    };

    onSave(saved);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px] animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="editor-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-[700px] max-h-[90vh] bg-white dark:bg-[#11141B] rounded-2xl border border-[#E2E6ED] dark:border-[#232936] shadow-2xl overflow-hidden flex flex-col animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7EAF0] dark:border-[#1E2430] shrink-0">
          <h2
            id="editor-modal-title"
            className="font-display text-lg font-semibold text-[#111317] dark:text-[#F3F5F8]"
          >
            {editingProject ? `Edit ${editingProject.title}` : 'Add Project'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close editor"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#5B6270] dark:text-[#9CA5B4] hover:bg-[#F0F2F6] dark:hover:bg-[#1B212D]"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto flex-1 p-6 space-y-5">
          {error && (
            <p className="text-[13px] font-medium text-red-700 dark:text-red-400 bg-red-50 dark:bg-red-950/40 border border-red-200 dark:border-red-900 rounded-lg px-3.5 py-2.5">
              {error}
            </p>
          )}

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Project title
              </span>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g., HyperCache"
                required
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Category
              </span>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as ProjectCategory)}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              One-line tagline
            </span>
            <input
              type="text"
              value={tagline}
              onChange={(e) => setTagline(e.target.value)}
              placeholder="Concise description of what the system does"
              required
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Year
              </span>
              <input
                type="text"
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full px-3.5 py-2 text-[14px] tabular-nums rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Primary language
              </span>
              <input
                type="text"
                value={primaryLanguage}
                onChange={(e) => setPrimaryLanguage(e.target.value)}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Complexity / bound
              </span>
              <input
                type="text"
                value={complexity}
                onChange={(e) => setComplexity(e.target.value)}
                placeholder="O(log N)"
                className="w-full px-3.5 py-2 text-[14px] font-mono-code rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <div>
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-2">
              Cover visual
            </span>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
              {COVER_ASSETS.map((asset) => {
                const selected = coverImage === asset.src;
                return (
                  <button
                    key={asset.id}
                    type="button"
                    onClick={() => setCoverImage(asset.src)}
                    className={`px-3 py-2 text-[12px] font-medium rounded-lg border text-left transition-colors truncate ${
                      selected
                        ? 'border-[#2563EB] bg-[#EFF6FF] dark:bg-[#172542] text-[#1D4ED8] dark:text-[#93C5FD]'
                        : 'border-[#DCE1EA] dark:border-[#262D3B] text-[#4B5563] dark:text-[#9CA5B4] hover:border-[#94A3B8]'
                    }`}
                  >
                    {asset.label}
                  </button>
                );
              })}
            </div>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Summary
            </span>
            <textarea
              rows={3}
              value={summary}
              onChange={(e) => setSummary(e.target.value)}
              placeholder="Explain what you built and why it matters..."
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Problem statement
              </span>
              <textarea
                rows={2}
                value={problem}
                onChange={(e) => setProblem(e.target.value)}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>

            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Architecture notes
              </span>
              <textarea
                rows={2}
                value={architecture}
                onChange={(e) => setArchitecture(e.target.value)}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Technologies (comma separated)
            </span>
            <input
              type="text"
              value={stackInput}
              onChange={(e) => setStackInput(e.target.value)}
              placeholder="Rust, Tokio, gRPC, PostgreSQL"
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Repository URL
              </span>
              <input
                type="url"
                value={repoUrl}
                onChange={(e) => setRepoUrl(e.target.value)}
                placeholder="https://github.com/username/project"
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Live demo URL (optional)
              </span>
              <input
                type="url"
                value={demoUrl}
                onChange={(e) => setDemoUrl(e.target.value)}
                placeholder="https://..."
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label
                htmlFor="code-snippet-field"
                className="text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1]"
              >
                Code excerpt
              </label>
              <input
                type="text"
                value={codeTitle}
                onChange={(e) => setCodeTitle(e.target.value)}
                aria-label="Snippet file name"
                className="px-2.5 py-1 text-[12px] font-mono-code rounded-md bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7]"
              />
            </div>
            <textarea
              id="code-snippet-field"
              rows={5}
              value={codeSnippet}
              onChange={(e) => setCodeSnippet(e.target.value)}
              className="w-full px-3.5 py-2.5 text-[13px] font-mono-code rounded-lg bg-[#0F131A] text-[#E6ECF5] border border-[#283040] focus:outline-none focus:border-[#2563EB]"
            />
          </div>

          <label className="inline-flex items-center gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={featured}
              onChange={(e) => setFeatured(e.target.checked)}
              className="w-4 h-4 rounded accent-[#2563EB]"
            />
            <span className="text-[14px] text-[#374151] dark:text-[#CBD5E1]">
              Feature this project as a wide bento showcase card
            </span>
          </label>

          <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#E7EAF0] dark:border-[#1E2430]">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-[14px] font-medium text-[#525866] dark:text-[#9CA5B4] hover:text-[#111317] dark:hover:text-white transition-colors"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 text-[14px] font-medium text-white bg-[#2563EB] hover:bg-[#1D4ED8] rounded-lg transition-colors"
            >
              {editingProject ? 'Save changes' : 'Add project'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
