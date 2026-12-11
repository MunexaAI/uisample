import React, { useState } from 'react';
import {
  Check,
  ChevronDown,
  Link2,
  Plus,
  Search,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { CandidateProfile } from '../types';

interface RecruiterBarProps {
  candidates: CandidateProfile[];
  selectedCandidate: CandidateProfile;
  onSelectCandidate: (candidate: CandidateProfile) => void;
  onAddManualConnection: (payload: {
    company: string;
    title: string;
    contact: string;
  }) => void;
}

export const RecruiterBar: React.FC<RecruiterBarProps> = ({
  candidates,
  selectedCandidate,
  onSelectCandidate,
  onAddManualConnection,
}) => {
  const [switcherOpen, setSwitcherOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [manualOpen, setManualOpen] = useState(false);
  const [company, setCompany] = useState('');
  const [title, setTitle] = useState('');
  const [contact, setContact] = useState('');

  const filteredCandidates = candidates.filter(
    (c) =>
      c.name.toLowerCase().includes(query.toLowerCase()) ||
      c.title.toLowerCase().includes(query.toLowerCase())
  );

  const handleManualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!company.trim() || !title.trim()) return;
    onAddManualConnection({
      company: company.trim(),
      title: title.trim(),
      contact: contact.trim(),
    });
    setCompany('');
    setTitle('');
    setContact('');
    setManualOpen(false);
  };

  return (
    <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-4 cm-card-shadow space-y-3">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Searchable Candidate Switcher */}
        <div className="flex flex-wrap items-center gap-3">
          <div className="relative">
            <button
              type="button"
              onClick={() => setSwitcherOpen((v) => !v)}
              className="h-10 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] flex items-center gap-2.5 text-left cursor-pointer"
            >
              <div className="w-6 h-6 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold flex items-center justify-center">
                {selectedCandidate.name
                  .split(' ')
                  .map((n) => n[0])
                  .join('')}
              </div>
              <div className="leading-tight">
                <div className="text-[13px] font-semibold text-[#0F172A]">
                  {selectedCandidate.name}
                </div>
                <div className="text-[11px] text-[#64748B] truncate max-w-[200px]">
                  {selectedCandidate.title}
                </div>
              </div>
              <ChevronDown className="w-4 h-4 text-[#64748B] ml-1" />
            </button>

            {switcherOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setSwitcherOpen(false)}
                />
                <div className="absolute left-0 top-11 z-30 w-80 bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-2 cm-dropdown-shadow space-y-2">
                  <div className="relative">
                    <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={query}
                      onChange={(e) => setQuery(e.target.value)}
                      placeholder="Search candidate..."
                      className="w-full h-8 pl-8 pr-2.5 rounded-[6px] border border-[#E2E8F0] text-[12px] focus:border-[#4F46E5] focus:outline-none"
                      autoFocus
                    />
                  </div>
                  <div className="max-h-56 overflow-y-auto space-y-1">
                    {filteredCandidates.map((c) => {
                      const active = c.id === selectedCandidate.id;
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => {
                            onSelectCandidate(c);
                            setSwitcherOpen(false);
                            setQuery('');
                          }}
                          className={`w-full text-left px-2.5 py-2 rounded-[6px] flex items-center justify-between gap-2 cursor-pointer ${
                            active
                              ? 'bg-[#EEF2FF] text-[#4F46E5]'
                              : 'hover:bg-[#F8FAFC] text-[#0F172A]'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="text-[13px] font-medium truncate">
                              {c.name}
                            </div>
                            <div className="text-[11px] text-[#64748B] truncate">
                              {c.title} · {c.location}
                            </div>
                          </div>
                          {active && <Check className="w-4 h-4 shrink-0" />}
                        </button>
                      );
                    })}
                    {filteredCandidates.length === 0 && (
                      <div className="px-2.5 py-3 text-[12px] text-[#64748B] text-center">
                        No matching candidates
                      </div>
                    )}
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Candidate Stats */}
          <div className="flex flex-wrap items-center gap-2 text-[12px]">
            <div className="px-2.5 py-1.5 rounded-[6px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] font-medium inline-flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{selectedCandidate.stats.strongMatches} Strong</span>
            </div>
            <div className="px-2.5 py-1.5 rounded-[6px] bg-[#F1F5F9] text-[#475569] font-medium">
              {selectedCandidate.stats.appliedCount} Applied
            </div>
            <div className="px-2.5 py-1.5 rounded-[6px] bg-[#F5F3FF] text-[#6D28D9] font-medium">
              {selectedCandidate.stats.savedCount} Saved
            </div>
            <div className="px-2.5 py-1.5 rounded-[6px] bg-[#EFF6FF] text-[#1D4ED8] font-medium inline-flex items-center gap-1">
              <User className="w-3.5 h-3.5" />
              {selectedCandidate.stats.interviewsCount} Interviews
            </div>
          </div>
        </div>

        {/* Manual Connection Toggle */}
        <button
          type="button"
          onClick={() => setManualOpen((v) => !v)}
          className="h-9 px-3.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1.5 self-start lg:self-auto cursor-pointer"
        >
          <Plus className="w-4 h-4 text-[#4F46E5]" />
          <span>Manual connection</span>
        </button>
      </div>

      {/* Expandable Manual Connection Form */}
      {manualOpen && (
        <form
          onSubmit={handleManualSubmit}
          className="pt-3 border-t border-[#E2E8F0] grid grid-cols-1 sm:grid-cols-4 gap-2.5 items-end"
        >
          <div>
            <label className="block text-[11px] font-medium text-[#475569] mb-1">
              Company *
            </label>
            <input
              type="text"
              required
              value={company}
              onChange={(e) => setCompany(e.target.value)}
              placeholder="e.g. Stripe"
              className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] focus:border-[#4F46E5] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#475569] mb-1">
              Role Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. Staff Frontend Engineer"
              className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] focus:border-[#4F46E5] focus:outline-none"
            />
          </div>
          <div>
            <label className="block text-[11px] font-medium text-[#475569] mb-1">
              Hiring Contact / LinkedIn URL
            </label>
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="hiring@company.com"
              className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] focus:border-[#4F46E5] focus:outline-none"
            />
          </div>
          <div className="flex items-center gap-2">
            <button
              type="submit"
              className="flex-1 h-9 px-3 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium inline-flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Link2 className="w-3.5 h-3.5" />
              Add &amp; Submit
            </button>
            <button
              type="button"
              onClick={() => setManualOpen(false)}
              className="h-9 w-9 rounded-[6px] border border-[#E2E8F0] flex items-center justify-center text-[#64748B] hover:text-[#0F172A] cursor-pointer"
              aria-label="Close manual connection form"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </form>
      )}
    </div>
  );
};
