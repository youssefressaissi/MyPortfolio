import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Copy,
  FileDown,
  Globe,
  Moon,
  Plus,
  Search,
  Sun,
  User,
  X,
} from 'lucide-react';
import { ProfileInfo, Project } from '../types/portfolio';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  profile: ProfileInfo;
  projects: Project[];
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onOpenProject: (id: string) => void;
  onOpenNewProject: () => void;
  onOpenProfileEditor: () => void;
  onCopyText: (value: string, label: string) => void;
}

interface PaletteItem {
  id: string;
  group: string;
  label: string;
  hint?: string;
  action: () => void;
  icon: 'arrow' | 'copy' | 'file' | 'globe' | 'theme' | 'plus' | 'user';
}

export function CommandPalette({
  open,
  onClose,
  profile,
  projects,
  theme,
  onToggleTheme,
  onOpenProject,
  onOpenNewProject,
  onOpenProfileEditor,
  onCopyText,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const items: PaletteItem[] = useMemo(() => {
    const jump = (id: string) => {
      onClose();
      setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    };

    const list: PaletteItem[] = [
      { id: 'nav-work', group: 'Navigate', label: 'Selected Work', hint: '#work', action: () => jump('work'), icon: 'arrow' },
      { id: 'nav-exp', group: 'Navigate', label: 'Experience', hint: '#experience', action: () => jump('experience'), icon: 'arrow' },
      { id: 'nav-edu', group: 'Navigate', label: 'Education & Certifications', hint: '#education', action: () => jump('education'), icon: 'arrow' },
      { id: 'nav-skills', group: 'Navigate', label: 'Technical Skills', hint: '#skills', action: () => jump('skills'), icon: 'arrow' },
      { id: 'nav-contact', group: 'Navigate', label: 'Contact', hint: '#contact', action: () => jump('contact'), icon: 'arrow' },
      ...projects.map((p) => ({
        id: `proj-${p.id}`,
        group: 'Projects',
        label: p.title,
        hint: `${p.category} · ${p.year}`,
        action: () => {
          onClose();
          onOpenProject(p.id);
        },
        icon: 'arrow' as const,
      })),
      {
        id: 'act-email',
        group: 'Actions',
        label: `Copy email (${profile.email})`,
        action: () => {
          onCopyText(profile.email, 'Email');
          onClose();
        },
        icon: 'copy',
      },
      {
        id: 'act-phone',
        group: 'Actions',
        label: `Copy phone (${profile.phone})`,
        action: () => {
          onCopyText(profile.phone, 'Phone');
          onClose();
        },
        icon: 'copy',
      },
      {
        id: 'act-cv',
        group: 'Actions',
        label: 'Download CV (PDF)',
        action: () => {
          window.open(profile.cvUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
        icon: 'file',
      },
      {
        id: 'act-github',
        group: 'Actions',
        label: 'Open GitHub profile',
        hint: 'github.com/youssefressaissi',
        action: () => {
          window.open(profile.githubUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
        icon: 'globe',
      },
      {
        id: 'act-linkedin',
        group: 'Actions',
        label: 'Open LinkedIn profile',
        hint: 'linkedin.com/in/youssef-ressaissi',
        action: () => {
          window.open(profile.linkedinUrl, '_blank', 'noopener,noreferrer');
          onClose();
        },
        icon: 'globe',
      },
      {
        id: 'act-theme',
        group: 'Preferences',
        label: theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode',
        action: () => {
          onToggleTheme();
          onClose();
        },
        icon: 'theme',
      },
      {
        id: 'act-add',
        group: 'Manage',
        label: 'Add a project',
        action: () => {
          onClose();
          onOpenNewProject();
        },
        icon: 'plus',
      },
      {
        id: 'act-profile',
        group: 'Manage',
        label: 'Edit profile details',
        action: () => {
          onClose();
          onOpenProfileEditor();
        },
        icon: 'user',
      },
    ];
    return list;
  }, [
    onClose,
    onCopyText,
    onOpenNewProject,
    onOpenProfileEditor,
    onOpenProject,
    onToggleTheme,
    profile,
    projects,
    theme,
  ]);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return items;
    return items.filter(
      (item) =>
        item.label.toLowerCase().includes(q) ||
        item.group.toLowerCase().includes(q) ||
        (item.hint && item.hint.toLowerCase().includes(q))
    );
  }, [items, query]);

  useEffect(() => {
    if (open) {
      setQuery('');
      setActiveIndex(0);
      setTimeout(() => inputRef.current?.focus(), 20);
    }
  }, [open]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        setActiveIndex((prev) => (filtered.length ? (prev + 1) % filtered.length : 0));
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        setActiveIndex((prev) =>
          filtered.length ? (prev - 1 + filtered.length) % filtered.length : 0
        );
      } else if (e.key === 'Enter' && filtered[activeIndex]) {
        e.preventDefault();
        filtered[activeIndex].action();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, filtered, activeIndex, onClose]);

  if (!open) return null;

  const renderIcon = (kind: PaletteItem['icon']) => {
    switch (kind) {
      case 'copy':
        return <Copy className="w-4 h-4" />;
      case 'file':
        return <FileDown className="w-4 h-4" />;
      case 'globe':
        return <Globe className="w-4 h-4" />;
      case 'theme':
        return theme === 'dark' ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />;
      case 'plus':
        return <Plus className="w-4 h-4" />;
      case 'user':
        return <User className="w-4 h-4" />;
      default:
        return <ArrowRight className="w-4 h-4" />;
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[14vh] px-4 bg-black/60 backdrop-blur-[3px] animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-label="Command menu"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[560px] rounded-2xl bg-white dark:bg-[#111114] border border-zinc-200 dark:border-zinc-800 shadow-2xl overflow-hidden animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200 dark:border-zinc-800">
          <Search className="w-4 h-4 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Jump to section, copy contact, open CV..."
            className="flex-1 bg-transparent text-[14.5px] text-zinc-900 dark:text-zinc-100 placeholder:text-zinc-400 dark:placeholder:text-zinc-500 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command menu"
            className="p-1 text-zinc-400 hover:text-zinc-900 dark:hover:text-zinc-100 rounded-md"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[360px] overflow-y-auto p-2">
          {filtered.length === 0 ? (
            <p className="py-10 text-center text-[13.5px] text-zinc-500">
              No commands match “{query}”.
            </p>
          ) : (
            filtered.map((item, idx) => {
              const showGroup = idx === 0 || filtered[idx - 1].group !== item.group;
              const isSelected = idx === activeIndex;
              return (
                <div key={item.id}>
                  {showGroup && (
                    <div className="px-3 pt-2.5 pb-1 text-[11.5px] font-medium text-zinc-400 dark:text-zinc-500">
                      {item.group}
                    </div>
                  )}
                  <button
                    type="button"
                    onMouseEnter={() => setActiveIndex(idx)}
                    onClick={item.action}
                    className={`w-full flex items-center justify-between gap-3 px-3 py-2.5 rounded-lg text-left text-[14px] transition-colors ${
                      isSelected
                        ? 'bg-zinc-100 dark:bg-zinc-800/80 text-zinc-950 dark:text-white'
                        : 'text-zinc-600 dark:text-zinc-300'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 min-w-0 truncate">
                      <span className="text-zinc-400 dark:text-zinc-500 shrink-0">
                        {renderIcon(item.icon)}
                      </span>
                      <span className="truncate">{item.label}</span>
                    </span>
                    {item.hint && (
                      <span className="font-mono-code text-[11.5px] text-zinc-400 dark:text-zinc-500 shrink-0 hidden sm:inline">
                        {item.hint}
                      </span>
                    )}
                  </button>
                </div>
              );
            })
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-zinc-200 dark:border-zinc-800 text-[11.5px] text-zinc-400 dark:text-zinc-500">
          <span>Use ↑ ↓ to navigate, Enter to select</span>
          <span className="font-mono-code">ESC</span>
        </div>
      </div>
    </div>
  );
}
