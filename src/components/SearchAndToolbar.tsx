import React, { useState } from 'react';
import {
  Bookmark,
  Calendar,
  Check,
  CheckCircle2,
  ChevronDown,
  EyeOff,
  LayoutGrid,
  List,
  MapPin,
  Search,
  SlidersHorizontal,
  X,
} from 'lucide-react';
import {
  ApplicationStatus,
  DiscoveryTab,
  FilterState,
  MatchCategory,
  UserRole,
  WorkMode,
} from '../types';

export type SortOption = 'match_desc' | 'recent' | 'salary_desc';
export type ViewMode = 'grid' | 'list';
export type StatusPill = 'all' | 'Saved' | 'Applied' | 'Ignored';

interface SearchAndToolbarProps {
  role: UserRole;
  candidateName: string;
  filters: FilterState;
  onFiltersChange: (next: FilterState) => void;
  onOpenFilterDrawer: () => void;
  onOpenPreferences: () => void;
  activeTab: DiscoveryTab;
  onTabChange: (tab: DiscoveryTab) => void;
  tabCounts: Record<DiscoveryTab, number>;
  statusPill: StatusPill;
  onStatusPillChange: (pill: StatusPill) => void;
  statusCounts: Record<StatusPill, number>;
  sortBy: SortOption;
  onSortChange: (sort: SortOption) => void;
  viewMode: ViewMode;
  onViewModeChange: (mode: ViewMode) => void;
  totalResults: number;
  activeFilterCount: number;
  onResetAll: () => void;
}

export const SearchAndToolbar: React.FC<SearchAndToolbarProps> = ({
  role,
  candidateName,
  filters,
  onFiltersChange,
  onOpenFilterDrawer,
  onOpenPreferences,
  activeTab,
  onTabChange,
  tabCounts,
  statusPill,
  onStatusPillChange,
  statusCounts,
  sortBy,
  onSortChange,
  viewMode,
  onViewModeChange,
  totalResults,
  activeFilterCount,
  onResetAll,
}) => {
  const [dateMenuOpen, setDateMenuOpen] = useState(false);

  const FRESHNESS_OPTIONS: {
    value: FilterState['freshness'];
    label: string;
  }[] = [
    { value: '24h', label: 'Last 24 hours' },
    { value: '3d', label: 'Last 3 days' },
    { value: '7d', label: 'Last 7 days' },
    { value: '14d', label: 'Last 14 days' },
    { value: '30d', label: 'Last 30 days' },
    { value: 'custom', label: 'Custom date range' },
    { value: 'any', label: 'Any time' },
  ];

  const activeFreshnessLabel =
    FRESHNESS_OPTIONS.find((o) => o.value === filters.freshness)?.label ??
    'Date posted';

  const toggleWorkMode = (mode: WorkMode) => {
    const exists = filters.workModes.includes(mode);
    onFiltersChange({
      ...filters,
      workModes: exists
        ? filters.workModes.filter((m) => m !== mode)
        : [...filters.workModes, mode],
    });
  };

  const toggleMatchCategory = (cat: MatchCategory) => {
    const exists = filters.matchCategories.includes(cat);
    onFiltersChange({
      ...filters,
      matchCategories: exists
        ? filters.matchCategories.filter((c) => c !== cat)
        : [...filters.matchCategories, cat],
    });
  };

  // Build removable chips
  const chips: { key: string; label: string; onRemove: () => void }[] = [];
  if (filters.location.trim()) {
    chips.push({
      key: 'loc',
      label: `Location: ${filters.location}`,
      onRemove: () => onFiltersChange({ ...filters, location: '' }),
    });
  }
  filters.workModes.forEach((m) =>
    chips.push({
      key: `wm-${m}`,
      label: m,
      onRemove: () => toggleWorkMode(m),
    })
  );
  filters.employmentTypes.forEach((et) =>
    chips.push({
      key: `et-${et}`,
      label: et,
      onRemove: () =>
        onFiltersChange({
          ...filters,
          employmentTypes: filters.employmentTypes.filter((x) => x !== et),
        }),
    })
  );
  if (filters.experienceLimit !== 'any') {
    chips.push({
      key: 'exp',
      label: `Exp: ${filters.experienceLimit} yrs`,
      onRemove: () => onFiltersChange({ ...filters, experienceLimit: 'any' }),
    });
  }
  if (filters.freshness !== 'any') {
    chips.push({
      key: 'fresh',
      label: `Posted: ${activeFreshnessLabel}`,
      onRemove: () => onFiltersChange({ ...filters, freshness: 'any' }),
    });
  }
  if (filters.payrateOnly) {
    chips.push({
      key: 'pay',
      label: 'Payrate mentioned',
      onRemove: () => onFiltersChange({ ...filters, payrateOnly: false }),
    });
  }
  if (filters.visaFriendly) {
    chips.push({
      key: 'visa',
      label: 'Visa friendly',
      onRemove: () => onFiltersChange({ ...filters, visaFriendly: false }),
    });
  }
  if (filters.optFriendly) {
    chips.push({
      key: 'opt',
      label: 'OPT friendly',
      onRemove: () => onFiltersChange({ ...filters, optFriendly: false }),
    });
  }
  if (filters.sponsorshipOnly) {
    chips.push({
      key: 'spons',
      label: 'Sponsorship',
      onRemove: () => onFiltersChange({ ...filters, sponsorshipOnly: false }),
    });
  }
  if (filters.contactFilter !== 'any') {
    chips.push({
      key: 'contact',
      label: `Contact: ${filters.contactFilter.replace('_', ' ')}`,
      onRemove: () => onFiltersChange({ ...filters, contactFilter: 'any' }),
    });
  }
  if (filters.validApplyLinkOnly) {
    chips.push({
      key: 'validLink',
      label: 'Valid apply link',
      onRemove: () => onFiltersChange({ ...filters, validApplyLinkOnly: false }),
    });
  }
  filters.matchCategories.forEach((mc) =>
    chips.push({
      key: `mc-${mc}`,
      label: `${mc} match`,
      onRemove: () => toggleMatchCategory(mc),
    })
  );
  filters.statuses.forEach((st: ApplicationStatus) =>
    chips.push({
      key: `st-${st}`,
      label: `Status: ${st}`,
      onRemove: () =>
        onFiltersChange({
          ...filters,
          statuses: filters.statuses.filter((x) => x !== st),
        }),
    })
  );
  if (role === 'recruiter' && filters.linkedInPostsOnly) {
    chips.push({
      key: 'li',
      label: 'LinkedIn Posts',
      onRemove: () => onFiltersChange({ ...filters, linkedInPostsOnly: false }),
    });
  }

  return (
    <div className="space-y-4">
      {/* Compact Heading + Edit Preferences */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-bold text-[#0F172A] leading-tight tracking-[-0.02em]">
            Job Matches
          </h1>
          <p className="text-[13px] text-[#475569] mt-0.5">
            {role === 'recruiter'
              ? `Reviewing curated roles for ${candidateName}`
              : 'Ranked opportunities tailored to your resume, skills, and target roles'}
          </p>
        </div>
        <button
          type="button"
          onClick={onOpenPreferences}
          className="h-9 px-3.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-2 self-start sm:self-auto transition-colors duration-150 cursor-pointer"
        >
          Edit preferences
        </button>
      </div>

      {/* Search + Horizontal Quick Filters */}
      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-3 cm-card-shadow space-y-3">
        <div className="flex flex-col lg:flex-row gap-2.5">
          {/* Keywords search (44px height, 6px radius) */}
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.search}
              onChange={(e) => onFiltersChange({ ...filters, search: e.target.value })}
              placeholder="Search keywords, job title, company, or skills..."
              className="w-full h-11 pl-9 pr-8 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#4F46E5] focus:outline-none transition-colors duration-150"
            />
            {filters.search && (
              <button
                type="button"
                onClick={() => onFiltersChange({ ...filters, search: '' })}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                aria-label="Clear search"
              >
                <X className="w-4 h-4" />
              </button>
            )}
          </div>

          {/* Location input */}
          <div className="relative w-full lg:w-56">
            <MapPin className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={filters.location}
              onChange={(e) => onFiltersChange({ ...filters, location: e.target.value })}
              placeholder="City, state, or Remote"
              className="w-full h-11 pl-9 pr-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] text-[14px] text-[#0F172A] placeholder:text-[#64748B] focus:border-[#4F46E5] focus:outline-none transition-colors duration-150"
            />
          </div>

          {/* Filters drawer trigger */}
          <button
            type="button"
            onClick={onOpenFilterDrawer}
            className={`h-11 px-4 rounded-[6px] border text-[13px] font-medium inline-flex items-center justify-center gap-2 transition-colors duration-150 cursor-pointer shrink-0 ${
              activeFilterCount > 0
                ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
            }`}
          >
            <SlidersHorizontal className="w-4 h-4" />
            <span>Filters</span>
            {activeFilterCount > 0 && (
              <span className="px-1.5 py-0.5 text-[11px] font-semibold rounded-[4px] bg-[#4F46E5] text-white leading-none">
                {activeFilterCount}
              </span>
            )}
          </button>
        </div>

        {/* Horizontal Quick Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[12px] font-medium text-[#64748B] mr-1">Quick filters:</span>

          {(['Remote', 'Hybrid', 'Onsite'] as WorkMode[]).map((mode) => {
            const selected = filters.workModes.includes(mode);
            return (
              <button
                key={mode}
                type="button"
                onClick={() => toggleWorkMode(mode)}
                className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  selected
                    ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                    : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                {mode}
              </button>
            );
          })}

          <div className="h-4 w-px bg-[#E2E8F0] mx-1 hidden sm:block" />

          {/* Compact Date Posted Dropdown */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setDateMenuOpen((v) => !v)}
              className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                filters.freshness !== 'any'
                  ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                  : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
              aria-haspopup="listbox"
              aria-expanded={dateMenuOpen}
            >
              <Calendar className="w-3.5 h-3.5 shrink-0" />
              <span>
                {filters.freshness === 'any' ? 'Date posted' : activeFreshnessLabel}
              </span>
              <ChevronDown className="w-3.5 h-3.5 shrink-0" />
            </button>

            {dateMenuOpen && (
              <>
                <div
                  className="fixed inset-0 z-20"
                  onClick={() => setDateMenuOpen(false)}
                />
                <div className="absolute left-0 top-9 z-30 w-60 bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] py-1.5 cm-dropdown-shadow">
                  {FRESHNESS_OPTIONS.map((opt) => {
                    const selected = filters.freshness === opt.value;
                    return (
                      <button
                        key={opt.value}
                        type="button"
                        onClick={() => {
                          onFiltersChange({ ...filters, freshness: opt.value });
                          if (opt.value !== 'custom') {
                            setDateMenuOpen(false);
                          }
                        }}
                        className={`w-full text-left px-3 py-1.5 text-[13px] flex items-center justify-between transition-colors duration-150 cursor-pointer ${
                          selected
                            ? 'bg-[#EEF2FF] text-[#4F46E5] font-medium'
                            : 'text-[#0F172A] hover:bg-[#F8FAFC]'
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                      </button>
                    );
                  })}

                  {filters.freshness === 'custom' && (
                    <div className="px-3 pt-2 pb-1.5 mt-1 border-t border-[#E2E8F0] space-y-2">
                      <div>
                        <label className="block text-[11px] font-medium text-[#475569] mb-0.5">
                          From
                        </label>
                        <input
                          type="date"
                          value={filters.customDateFrom}
                          onChange={(e) =>
                            onFiltersChange({
                              ...filters,
                              customDateFrom: e.target.value,
                            })
                          }
                          className="w-full h-8 px-2 rounded-[6px] border border-[#E2E8F0] text-[12px] text-[#0F172A]"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-medium text-[#475569] mb-0.5">
                          To
                        </label>
                        <input
                          type="date"
                          value={filters.customDateTo}
                          onChange={(e) =>
                            onFiltersChange({
                              ...filters,
                              customDateTo: e.target.value,
                            })
                          }
                          className="w-full h-8 px-2 rounded-[6px] border border-[#E2E8F0] text-[12px] text-[#0F172A]"
                        />
                      </div>
                      <button
                        type="button"
                        onClick={() => setDateMenuOpen(false)}
                        className="w-full h-8 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[12px] font-medium cursor-pointer"
                      >
                        Done
                      </button>
                    </div>
                  )}
                </div>
              </>
            )}
          </div>

          <div className="h-4 w-px bg-[#E2E8F0] mx-1 hidden sm:block" />

          {(['Strong', 'Good', 'Low'] as MatchCategory[]).map((cat) => {
            const selected = filters.matchCategories.includes(cat);
            return (
              <button
                key={cat}
                type="button"
                onClick={() => toggleMatchCategory(cat)}
                className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                  selected
                    ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                    : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                }`}
              >
                {cat} match
              </button>
            );
          })}

          <button
            type="button"
            onClick={() =>
              onFiltersChange({ ...filters, visaFriendly: !filters.visaFriendly })
            }
            className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
              filters.visaFriendly
                ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
            }`}
          >
            Visa friendly
          </button>

          {role === 'recruiter' && (
            <button
              type="button"
              onClick={() =>
                onFiltersChange({
                  ...filters,
                  linkedInPostsOnly: !filters.linkedInPostsOnly,
                })
              }
              className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium transition-colors duration-150 cursor-pointer ${
                filters.linkedInPostsOnly
                  ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                  : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
              }`}
            >
              LinkedIn Posts
            </button>
          )}
        </div>

        {/* Removable Active Filter Chips */}
        {chips.length > 0 && (
          <div className="flex flex-wrap items-center gap-1.5 pt-2 border-t border-[#E2E8F0]">
            {chips.map((chip) => (
              <span
                key={chip.key}
                className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[4px] bg-[#EEF2FF] border border-[#A5B4FC] text-[#4F46E5] text-[12px] font-medium"
              >
                {chip.label}
                <button
                  type="button"
                  onClick={chip.onRemove}
                  className="hover:text-[#4338CA] cursor-pointer"
                  aria-label={`Remove ${chip.label}`}
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </span>
            ))}
            <button
              type="button"
              onClick={onResetAll}
              className="text-[12px] font-medium text-[#64748B] hover:text-[#0F172A] px-2 py-1 cursor-pointer"
            >
              Reset all
            </button>
          </div>
        )}
      </div>

      {/* Discovery Tabs + Independent Application Status Controls */}
      <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] px-4 pt-1 pb-3 cm-card-shadow space-y-3">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-3 border-b border-[#E2E8F0]">
          {/* Discovery Tabs */}
          <div
            className="flex items-center gap-6 overflow-x-auto no-scrollbar"
            role="tablist"
            aria-label="Job discovery tabs"
          >
            {(
              [
                { id: 'best_matches', label: 'Best Matches' },
                { id: 'related_jobs', label: 'Related Jobs' },
                { id: 'all_jobs', label: 'All Jobs' },
              ] as { id: DiscoveryTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => onTabChange(tab.id)}
                  className={`relative py-3 text-[14px] font-medium whitespace-nowrap flex items-center gap-2 transition-colors duration-150 cursor-pointer ${
                    active ? 'text-[#4F46E5]' : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[12px] font-medium text-[#475569]">
                    {tabCounts[tab.id]}
                  </span>
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#4F46E5] rounded-t-sm" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Visually separate Application Status Controls */}
          <div
            className="flex items-center gap-1.5 pb-2 md:pb-0 overflow-x-auto"
            role="group"
            aria-label="Application status filter"
          >
            <span className="text-[12px] font-medium text-[#64748B] mr-1 whitespace-nowrap">
              Status:
            </span>
            {(
              [
                { id: 'all', label: 'All', icon: null },
                { id: 'Saved', label: 'Saved', icon: Bookmark },
                { id: 'Applied', label: 'Applied', icon: CheckCircle2 },
                { id: 'Ignored', label: 'Ignored', icon: EyeOff },
              ] as {
                id: StatusPill;
                label: string;
                icon: React.ComponentType<{ className?: string }> | null;
              }[]
            ).map((pill) => {
              const selected = statusPill === pill.id;
              const Icon = pill.icon;
              return (
                <button
                  key={pill.id}
                  type="button"
                  onClick={() => onStatusPillChange(pill.id)}
                  className={`h-8 px-2.5 rounded-[6px] border text-[12px] font-medium whitespace-nowrap inline-flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                    selected
                      ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                      : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] hover:text-[#0F172A]'
                  }`}
                >
                  {Icon && <Icon className="w-3.5 h-3.5" />}
                  <span>{pill.label}</span>
                  <span className="text-[11px] opacity-80">({statusCounts[pill.id]})</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Results count, Sort, Grid/List toggle */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="text-[13px] text-[#475569]">
            Showing <span className="font-semibold text-[#0F172A]">{totalResults}</span>{' '}
            {totalResults === 1 ? 'role' : 'roles'}
          </div>

          <div className="flex items-center gap-2.5">
            <label className="flex items-center gap-2 text-[13px] text-[#475569]">
              <span className="hidden sm:inline">Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => onSortChange(e.target.value as SortOption)}
                className="h-9 px-2.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] text-[13px] font-medium text-[#0F172A] focus:border-[#4F46E5] focus:outline-none cursor-pointer"
              >
                <option value="match_desc">Highest Match %</option>
                <option value="recent">Most Recent</option>
                <option value="salary_desc">Salary: High to Low</option>
              </select>
            </label>

            <div
              className="flex items-center border border-[#E2E8F0] rounded-[6px] p-0.5 bg-[#F8FAFC]"
              role="group"
              aria-label="Layout view"
            >
              <button
                type="button"
                onClick={() => onViewModeChange('grid')}
                className={`h-8 w-8 rounded-[4px] flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
                title="Grid view"
                aria-label="Grid view"
              >
                <LayoutGrid className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onViewModeChange('list')}
                className={`h-8 w-8 rounded-[4px] flex items-center justify-center transition-colors duration-150 cursor-pointer ${
                  viewMode === 'list'
                    ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
                title="List view"
                aria-label="List view"
              >
                <List className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
