import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';
import {
  ApplicationStatus,
  EmploymentType,
  FilterState,
  MatchCategory,
  UserRole,
  WorkMode,
} from '../types';
import { ALL_MATCH_CATEGORIES, ALL_STATUSES } from '../data/tokens';
import { DEFAULT_FILTERS } from '../data/mockData';

interface FilterDrawerProps {
  open: boolean;
  role: UserRole;
  filters: FilterState;
  onClose: () => void;
  onApply: (next: FilterState) => void;
}

const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'Onsite'];
const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-time',
  'Contract',
  'W2 Contract',
  'C2C',
  'Part-time',
];

export const FilterDrawer: React.FC<FilterDrawerProps> = ({
  open,
  role,
  filters,
  onClose,
  onApply,
}) => {
  const [draft, setDraft] = useState<FilterState>(filters);

  useEffect(() => {
    if (open) {
      setDraft(filters);
    }
  }, [open, filters]);

  if (!open) return null;

  const toggleItem = <T,>(arr: T[], item: T): T[] =>
    arr.includes(item) ? arr.filter((x) => x !== item) : [...arr, item];

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-[#0F172A]/32 transition-opacity"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer panel: 400-440px desktop, full-screen <768px, 0px radius, 1px border */}
      <aside
        className="relative z-10 w-full md:w-[420px] h-dvh bg-[#FFFFFF] border-l border-[#E2E8F0] flex flex-col cm-drawer-slide"
        role="dialog"
        aria-modal="true"
        aria-label="Job filters"
      >
        {/* Sticky Header */}
        <div className="shrink-0 px-5 py-4 border-b border-[#E2E8F0] flex items-center justify-between bg-[#FFFFFF]">
          <h2 className="text-[18px] font-semibold text-[#0F172A]">Filters</h2>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setDraft(DEFAULT_FILTERS)}
              className="text-[13px] font-medium text-[#4F46E5] hover:text-[#4338CA] cursor-pointer"
            >
              Reset all
            </button>
            <button
              type="button"
              onClick={onClose}
              className="w-8 h-8 rounded-[6px] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:text-[#0F172A] hover:bg-[#F8FAFC] cursor-pointer"
              aria-label="Close filters"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 space-y-6">
          {/* 1. Search / location */}
          <section className="space-y-3">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Search &amp; Location
            </h3>
            <div className="space-y-2.5">
              <div>
                <label className="block text-[12px] font-medium text-[#475569] mb-1">
                  Keywords, title, company, or skills
                </label>
                <input
                  type="text"
                  value={draft.search}
                  onChange={(e) => setDraft({ ...draft, search: e.target.value })}
                  placeholder="e.g. React, TypeScript, Linearity..."
                  className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#475569] mb-1">
                  Location
                </label>
                <input
                  type="text"
                  value={draft.location}
                  onChange={(e) => setDraft({ ...draft, location: e.target.value })}
                  placeholder="e.g. San Francisco, Remote..."
                  className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
                />
              </div>
            </div>
          </section>

          {/* 2. Work / employment */}
          <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Work &amp; Employment
            </h3>
            <div className="space-y-2.5">
              <div>
                <span className="block text-[12px] font-medium text-[#475569] mb-1.5">
                  Work Mode
                </span>
                <div className="flex flex-wrap gap-2">
                  {WORK_MODES.map((wm) => {
                    const active = draft.workModes.includes(wm);
                    return (
                      <button
                        key={wm}
                        type="button"
                        onClick={() =>
                          setDraft({ ...draft, workModes: toggleItem(draft.workModes, wm) })
                        }
                        className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                            : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {wm}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <span className="block text-[12px] font-medium text-[#475569] mb-1.5">
                  Employment Type
                </span>
                <div className="flex flex-wrap gap-2">
                  {EMPLOYMENT_TYPES.map((et) => {
                    const active = draft.employmentTypes.includes(et);
                    return (
                      <button
                        key={et}
                        type="button"
                        onClick={() =>
                          setDraft({
                            ...draft,
                            employmentTypes: toggleItem(draft.employmentTypes, et),
                          })
                        }
                        className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                          active
                            ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                            : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1]'
                        }`}
                      >
                        {et}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </section>

          {/* 3. Experience / freshness */}
          <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Experience &amp; Freshness
            </h3>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[12px] font-medium text-[#475569] mb-1">
                  Experience Limit
                </label>
                <select
                  value={draft.experienceLimit}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      experienceLimit: e.target.value as FilterState['experienceLimit'],
                    })
                  }
                  className="w-full h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] bg-[#FFFFFF]"
                >
                  <option value="any">Any experience</option>
                  <option value="0-2">0–2 years</option>
                  <option value="3-5">3–5 years</option>
                  <option value="5-8">5–8 years</option>
                  <option value="8+">8+ years</option>
                </select>
              </div>
              <div>
                <label className="block text-[12px] font-medium text-[#475569] mb-1">
                  Posted Window
                </label>
                <select
                  value={draft.freshness}
                  onChange={(e) =>
                    setDraft({
                      ...draft,
                      freshness: e.target.value as FilterState['freshness'],
                    })
                  }
                  className="w-full h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] bg-[#FFFFFF]"
                >
                  <option value="any">Any time</option>
                  <option value="24h">Last 24 hours</option>
                  <option value="3d">Last 3 days</option>
                  <option value="7d">Last 7 days</option>
                  <option value="14d">Last 14 days</option>
                  <option value="30d">Last 30 days</option>
                  <option value="custom">Custom dates</option>
                </select>
              </div>
            </div>

            {draft.freshness === 'custom' && (
              <div className="grid grid-cols-2 gap-3 pt-1">
                <div>
                  <label className="block text-[12px] font-medium text-[#475569] mb-1">
                    From
                  </label>
                  <input
                    type="date"
                    value={draft.customDateFrom}
                    onChange={(e) =>
                      setDraft({ ...draft, customDateFrom: e.target.value })
                    }
                    className="w-full h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] text-[13px]"
                  />
                </div>
                <div>
                  <label className="block text-[12px] font-medium text-[#475569] mb-1">
                    To
                  </label>
                  <input
                    type="date"
                    value={draft.customDateTo}
                    onChange={(e) => setDraft({ ...draft, customDateTo: e.target.value })}
                    className="w-full h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] text-[13px]"
                  />
                </div>
              </div>
            )}
          </section>

          {/* 4. Compensation / eligibility */}
          <section className="space-y-2.5 pt-4 border-t border-[#E2E8F0]">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Compensation &amp; Eligibility
            </h3>
            <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.payrateOnly}
                onChange={(e) => setDraft({ ...draft, payrateOnly: e.target.checked })}
                className="w-4 h-4 accent-[#4F46E5] rounded"
              />
              Payrate / salary mentioned
            </label>
            <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.visaFriendly}
                onChange={(e) => setDraft({ ...draft, visaFriendly: e.target.checked })}
                className="w-4 h-4 accent-[#4F46E5] rounded"
              />
              Visa friendly
            </label>
            <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.optFriendly}
                onChange={(e) => setDraft({ ...draft, optFriendly: e.target.checked })}
                className="w-4 h-4 accent-[#4F46E5] rounded"
              />
              OPT friendly
            </label>
            <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.sponsorshipOnly}
                onChange={(e) =>
                  setDraft({ ...draft, sponsorshipOnly: e.target.checked })
                }
                className="w-4 h-4 accent-[#4F46E5] rounded"
              />
              H-1B Sponsorship available
            </label>
          </section>

          {/* 5. Contact / apply */}
          <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Contact &amp; Apply
            </h3>
            <div>
              <label className="block text-[12px] font-medium text-[#475569] mb-1">
                Recruiter / Hiring Contact
              </label>
              <select
                value={draft.contactFilter}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    contactFilter: e.target.value as FilterState['contactFilter'],
                  })
                }
                className="w-full h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] bg-[#FFFFFF]"
              >
                <option value="any">Any</option>
                <option value="has_contact">Has contact (email or phone)</option>
                <option value="email">Has email</option>
                <option value="phone">Has phone</option>
              </select>
            </div>
            <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] cursor-pointer">
              <input
                type="checkbox"
                checked={draft.validApplyLinkOnly}
                onChange={(e) =>
                  setDraft({ ...draft, validApplyLinkOnly: e.target.checked })
                }
                className="w-4 h-4 accent-[#4F46E5] rounded"
              />
              Valid apply link only
            </label>
          </section>

          {/* 6. Match / status / source */}
          <section className="space-y-3 pt-4 border-t border-[#E2E8F0]">
            <h3 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
              Match, Status &amp; Source
            </h3>
            <div>
              <span className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Match Category
              </span>
              <div className="flex flex-wrap gap-2">
                {ALL_MATCH_CATEGORIES.map((mc: MatchCategory) => {
                  const active = draft.matchCategories.includes(mc);
                  return (
                    <button
                      key={mc}
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          matchCategories: toggleItem(draft.matchCategories, mc),
                        })
                      }
                      className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium cursor-pointer ${
                        active
                          ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                          : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {mc}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <span className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Application Status
              </span>
              <div className="flex flex-wrap gap-1.5">
                {ALL_STATUSES.map((st: ApplicationStatus) => {
                  const active = draft.statuses.includes(st);
                  return (
                    <button
                      key={st}
                      type="button"
                      onClick={() =>
                        setDraft({
                          ...draft,
                          statuses: toggleItem(draft.statuses, st),
                        })
                      }
                      className={`h-7 px-2.5 rounded-[4px] border text-[12px] font-medium cursor-pointer ${
                        active
                          ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                          : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
                      }`}
                    >
                      {st}
                    </button>
                  );
                })}
              </div>
            </div>

            {role === 'recruiter' && (
              <label className="flex items-center gap-2.5 text-[13px] text-[#0F172A] pt-1 cursor-pointer">
                <input
                  type="checkbox"
                  checked={draft.linkedInPostsOnly}
                  onChange={(e) =>
                    setDraft({ ...draft, linkedInPostsOnly: e.target.checked })
                  }
                  className="w-4 h-4 accent-[#4F46E5] rounded"
                />
                <span>
                  LinkedIn Posts only{' '}
                  <span className="text-[11px] font-medium text-[#4F46E5] bg-[#EEF2FF] px-1.5 py-0.5 rounded-[4px] ml-1">
                    Recruiter
                  </span>
                </span>
              </label>
            )}
          </section>
        </div>

        {/* Sticky Footer */}
        <div className="shrink-0 px-5 py-3.5 border-t border-[#E2E8F0] bg-[#FFFFFF] flex items-center justify-end gap-2.5">
          <button
            type="button"
            onClick={onClose}
            className="h-9 px-4 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[13px] font-medium text-[#475569] hover:text-[#0F172A] cursor-pointer"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => {
              onApply(draft);
              onClose();
            }}
            className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-[13px] font-medium text-white cursor-pointer transition-colors duration-150"
          >
            Apply filters
          </button>
        </div>
      </aside>
    </div>
  );
};
