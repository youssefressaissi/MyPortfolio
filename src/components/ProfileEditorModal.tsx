import { FormEvent, useEffect, useState } from 'react';
import { X } from 'lucide-react';
import { ProfileInfo } from '../types/portfolio';

interface ProfileEditorModalProps {
  open: boolean;
  profile: ProfileInfo;
  onClose: () => void;
  onSave: (profile: ProfileInfo) => void;
}

export function ProfileEditorModal({
  open,
  profile,
  onClose,
  onSave,
}: ProfileEditorModalProps) {
  const [form, setForm] = useState<ProfileInfo>(profile);

  useEffect(() => {
    if (open) setForm(profile);
  }, [open, profile]);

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
    if (!form.name.trim()) return;
    onSave(form);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 bg-black/60 backdrop-blur-[2px] animate-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="profile-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full max-w-[580px] max-h-[88vh] bg-white dark:bg-[#11141B] rounded-2xl border border-[#E2E6ED] dark:border-[#232936] shadow-2xl overflow-hidden flex flex-col animate-modal-panel"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#E7EAF0] dark:border-[#1E2430]">
          <h2
            id="profile-modal-title"
            className="font-display text-lg font-semibold text-[#111317] dark:text-[#F3F5F8]"
          >
            Edit Profile
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile editor"
            className="inline-flex items-center justify-center w-8 h-8 rounded-lg text-[#5B6270] dark:text-[#9CA5B4] hover:bg-[#F0F2F6] dark:hover:bg-[#1B212D]"
          >
            <X className="w-4.5 h-4.5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="overflow-y-auto p-6 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Full name
              </span>
              <input
                type="text"
                required
                value={form.name}
                onChange={(e) => setForm({ ...form, name: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Email
              </span>
              <input
                type="email"
                required
                value={form.email}
                onChange={(e) => setForm({ ...form, email: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Phone
              </span>
              <input
                type="text"
                value={form.phone}
                onChange={(e) => setForm({ ...form, phone: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] tabular-nums rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                Location
              </span>
              <input
                type="text"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Hero kicker
            </span>
            <input
              type="text"
              value={form.roleKicker}
              onChange={(e) => setForm({ ...form, roleKicker: e.target.value })}
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Headline
            </span>
            <input
              type="text"
              value={form.headline}
              onChange={(e) => setForm({ ...form, headline: e.target.value })}
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Introduction
            </span>
            <textarea
              rows={3}
              value={form.lead}
              onChange={(e) => setForm({ ...form, lead: e.target.value })}
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                GitHub URL
              </span>
              <input
                type="url"
                value={form.githubUrl}
                onChange={(e) => setForm({ ...form, githubUrl: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
            <label className="block">
              <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
                LinkedIn URL
              </span>
              <input
                type="url"
                value={form.linkedinUrl}
                onChange={(e) => setForm({ ...form, linkedinUrl: e.target.value })}
                className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
              />
            </label>
          </div>

          <label className="block">
            <span className="block text-[13px] font-medium text-[#374151] dark:text-[#CBD5E1] mb-1.5">
              Availability note
            </span>
            <input
              type="text"
              value={form.availability}
              onChange={(e) => setForm({ ...form, availability: e.target.value })}
              className="w-full px-3.5 py-2 text-[14px] rounded-lg bg-[#F6F7F9] dark:bg-[#161B25] border border-[#DCE1EA] dark:border-[#262D3B] text-[#111317] dark:text-[#F1F3F7] focus:outline-none focus:border-[#2563EB]"
            />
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
              Save profile
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
