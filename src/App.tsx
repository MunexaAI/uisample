import React, { useMemo, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  ChevronLeft,
  ChevronRight,
  Clock,
  SearchX,
  SlidersHorizontal,
} from 'lucide-react';
import {
  ApplicationStatus,
  CandidateProfile,
  DiscoveryTab,
  FilterState,
  Job,
  UserRole,
} from './types';
import {
  CANDIDATE_PROFILES,
  DEFAULT_FILTERS,
  MOCK_JOBS,
} from './data/mockData';
import {
  ActivePage,
  Navbar,
  ViewSimulationMode,
} from './components/Navbar';
import {
  SearchAndToolbar,
  SortOption,
  StatusPill,
  ViewMode,
} from './components/SearchAndToolbar';
import { FilterDrawer } from './components/FilterDrawer';
import { JobCard } from './components/JobCard';
import { JobListRow } from './components/JobListRow';
import { JobDetailsDrawer } from './components/JobDetailsDrawer';
import { RecruiterBar } from './components/RecruiterBar';
import { PreferencesView } from './components/PreferencesView';

const PAGE_SIZE = 9;

function parseSalaryMax(salary: string): number {
  const nums = salary.match(/\d[\d,]*/g);
  if (!nums || nums.length === 0) return 0;
  const last = Number(nums[nums.length - 1].replace(/,/g, ''));
  // Normalize hourly rates roughly to annual for sorting
  return salary.includes('/ hr') ? last * 2080 : last;
}

export function App() {
  const [role, setRole] = useState<UserRole>('candidate');
  const [activePage, setActivePage] = useState<ActivePage>('workspace');
  const [simMode, setSimMode] = useState<ViewSimulationMode>('live');

  const [candidates, setCandidates] =
    useState<CandidateProfile[]>(CANDIDATE_PROFILES);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>(
    CANDIDATE_PROFILES[0].id
  );
  const selectedCandidate =
    candidates.find((c) => c.id === selectedCandidateId) || candidates[0];

  const [jobs, setJobs] = useState<Job[]>(MOCK_JOBS);
  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [filterDrawerOpen, setFilterDrawerOpen] = useState(false);

  const [activeTab, setActiveTab] = useState<DiscoveryTab>('best_matches');
  const [statusPill, setStatusPill] = useState<StatusPill>('all');
  const [sortBy, setSortBy] = useState<SortOption>('match_desc');
  const [viewMode, setViewMode] = useState<ViewMode>('grid');
  const [page, setPage] = useState(1);

  const [selectedJobId, setSelectedJobId] = useState<string | null>(null);

  const handleUpdateJobStatus = (jobId: string, status: ApplicationStatus) => {
    setJobs((prev) =>
      prev.map((j) =>
        j.id === jobId
          ? {
              ...j,
              status,
              appliedBy:
                status === 'Applied' || status === 'Submitted'
                  ? role === 'recruiter'
                    ? 'Priya Nair (Recruiter)'
                    : `${selectedCandidate.name} (Self)`
                  : j.appliedBy,
              appliedAt:
                status === 'Applied' || status === 'Submitted'
                  ? 'Just now'
                  : j.appliedAt,
            }
          : j
      )
    );
  };

  const handleAddManualConnection = (payload: {
    company: string;
    title: string;
    contact: string;
  }) => {
    const newJob: Job = {
      ...MOCK_JOBS[0],
      id: `manual-${Date.now()}`,
      title: payload.title,
      company: payload.company,
      companyInitials: payload.company.slice(0, 2).toUpperCase(),
      companyColor: '#4F46E5',
      location: selectedCandidate.location,
      workMode: 'Hybrid',
      employmentType: 'Full-time',
      salary: 'Disclosed in outreach',
      payrateMentioned: false,
      postedLabel: 'Just now',
      postedHoursAgo: 0,
      matchScore: 87,
      matchCategory: 'Strong',
      discoveryBucket: 'best_matches',
      status: 'Submitted',
      appliedBy: 'Priya Nair (Recruiter)',
      appliedAt: 'Just now',
      contactEmail: payload.contact.includes('@') ? payload.contact : undefined,
      source: 'Direct',
      verified: true,
      description: `Manually connected role at ${payload.company} for ${selectedCandidate.name}.`,
    };
    setJobs((prev) => [newJob, ...prev]);
    setActiveTab('best_matches');
    setStatusPill('all');
    setPage(1);
  };

  // Base filtered jobs (excluding discovery tab & status pill so counts remain accurate)
  const baseFilteredJobs = useMemo(() => {
    return jobs.filter((job) => {
      if (filters.search.trim()) {
        const q = filters.search.toLowerCase();
        const hay = `${job.title} ${job.company} ${job.skills.join(' ')} ${job.location}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      if (filters.location.trim()) {
        const lq = filters.location.toLowerCase();
        if (!`${job.location} ${job.workMode}`.toLowerCase().includes(lq)) {
          return false;
        }
      }
      if (
        filters.workModes.length > 0 &&
        !filters.workModes.includes(job.workMode)
      ) {
        return false;
      }
      if (
        filters.employmentTypes.length > 0 &&
        !filters.employmentTypes.includes(job.employmentType)
      ) {
        return false;
      }
      if (filters.experienceLimit !== 'any') {
        const min = job.experienceYearsMin;
        if (filters.experienceLimit === '0-2' && min > 2) return false;
        if (filters.experienceLimit === '3-5' && (min < 3 || min > 5)) return false;
        if (filters.experienceLimit === '5-8' && (min < 5 || min > 8)) return false;
        if (filters.experienceLimit === '8+' && min < 8) return false;
      }
      if (filters.freshness !== 'any' && filters.freshness !== 'custom') {
        const h = job.postedHoursAgo;
        if (filters.freshness === '24h' && h > 24) return false;
        if (filters.freshness === '3d' && h > 72) return false;
        if (filters.freshness === '7d' && h > 168) return false;
        if (filters.freshness === '14d' && h > 336) return false;
        if (filters.freshness === '30d' && h > 720) return false;
      }
      if (filters.payrateOnly && !job.payrateMentioned) return false;
      if (filters.visaFriendly && !job.visaFriendly) return false;
      if (filters.optFriendly && !job.optFriendly) return false;
      if (filters.sponsorshipOnly && !job.sponsorshipAvailable) return false;

      if (filters.contactFilter === 'has_contact' && !job.contactEmail && !job.contactPhone) {
        return false;
      }
      if (filters.contactFilter === 'email' && !job.contactEmail) return false;
      if (filters.contactFilter === 'phone' && !job.contactPhone) return false;

      if (filters.validApplyLinkOnly && !job.hasValidApplyLink) return false;

      if (
        filters.matchCategories.length > 0 &&
        !filters.matchCategories.includes(job.matchCategory)
      ) {
        return false;
      }
      if (
        filters.statuses.length > 0 &&
        !filters.statuses.includes(job.status)
      ) {
        return false;
      }
      if (
        role === 'recruiter' &&
        filters.linkedInPostsOnly &&
        job.source !== 'LinkedIn Posts'
      ) {
        return false;
      }
      return true;
    });
  }, [jobs, filters, role]);

  // Discovery tab counts (respecting base filters)
  const tabCounts = useMemo<Record<DiscoveryTab, number>>(() => {
    return {
      best_matches: baseFilteredJobs.filter((j) => j.discoveryBucket === 'best_matches')
        .length,
      related_jobs: baseFilteredJobs.filter((j) => j.discoveryBucket === 'related_jobs')
        .length,
      all_jobs: baseFilteredJobs.length,
    };
  }, [baseFilteredJobs]);

  // Jobs in active discovery tab
  const tabFilteredJobs = useMemo(() => {
    if (activeTab === 'all_jobs') return baseFilteredJobs;
    return baseFilteredJobs.filter((j) => j.discoveryBucket === activeTab);
  }, [baseFilteredJobs, activeTab]);

  // Independent status pill counts within active tab
  const statusCounts = useMemo<Record<StatusPill, number>>(() => {
    return {
      all: tabFilteredJobs.length,
      Saved: tabFilteredJobs.filter((j) => j.status === 'Saved').length,
      Applied: tabFilteredJobs.filter(
        (j) => j.status === 'Applied' || j.status === 'Submitted'
      ).length,
      Ignored: tabFilteredJobs.filter((j) => j.status === 'Ignored').length,
    };
  }, [tabFilteredJobs]);

  // Final filtered + sorted list
  const finalJobs = useMemo(() => {
    const byStatus =
      statusPill === 'all'
        ? tabFilteredJobs
        : tabFilteredJobs.filter((j) =>
            statusPill === 'Applied'
              ? j.status === 'Applied' || j.status === 'Submitted'
              : j.status === statusPill
          );

    return [...byStatus].sort((a, b) => {
      if (sortBy === 'match_desc') return b.matchScore - a.matchScore;
      if (sortBy === 'recent') return a.postedHoursAgo - b.postedHoursAgo;
      return parseSalaryMax(b.salary) - parseSalaryMax(a.salary);
    });
  }, [tabFilteredJobs, statusPill, sortBy]);

  const totalPages = Math.max(1, Math.ceil(finalJobs.length / PAGE_SIZE));
  const currentPage = Math.min(page, totalPages);
  const paginatedJobs = finalJobs.slice(
    (currentPage - 1) * PAGE_SIZE,
    currentPage * PAGE_SIZE
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (filters.location.trim()) count++;
    count += filters.workModes.length;
    count += filters.employmentTypes.length;
    if (filters.experienceLimit !== 'any') count++;
    if (filters.freshness !== 'any') count++;
    if (filters.payrateOnly) count++;
    if (filters.visaFriendly) count++;
    if (filters.optFriendly) count++;
    if (filters.sponsorshipOnly) count++;
    if (filters.contactFilter !== 'any') count++;
    if (filters.validApplyLinkOnly) count++;
    count += filters.matchCategories.length;
    count += filters.statuses.length;
    if (role === 'recruiter' && filters.linkedInPostsOnly) count++;
    return count;
  }, [filters, role]);

  const selectedJobIndex = finalJobs.findIndex((j) => j.id === selectedJobId);
  const selectedJob =
    selectedJobIndex >= 0 ? finalJobs[selectedJobIndex] : null;

  const resetAll = () => {
    setFilters(DEFAULT_FILTERS);
    setStatusPill('all');
    setPage(1);
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] flex flex-col">
      <Navbar
        role={role}
        onRoleChange={(nextRole) => {
          setRole(nextRole);
          setPage(1);
        }}
        activePage={activePage}
        onNavigate={setActivePage}
        candidateName={selectedCandidate.name}
        simMode={simMode}
        onSimModeChange={setSimMode}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto p-4 sm:p-6 space-y-4">
        {activePage === 'preferences' && (
          <PreferencesView
            profile={selectedCandidate}
            onSave={(updated) => {
              setCandidates((prev) =>
                prev.map((c) => (c.id === updated.id ? updated : c))
              );
            }}
            onCancel={() => setActivePage('workspace')}
            onViewMatches={() => setActivePage('workspace')}
          />
        )}

        {activePage === 'timesheets' && (
          <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-8 cm-card-shadow text-center space-y-3 max-w-xl mx-auto mt-8">
            <div className="w-12 h-12 rounded-[8px] bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center mx-auto">
              <Clock className="w-6 h-6" />
            </div>
            <h1 className="text-[20px] font-bold text-[#0F172A]">
              Timesheets Module
            </h1>
            <p className="text-[14px] text-[#475569]">
              Existing HRMS Timesheets module preserved in the global navigation.
              Use <strong>Back to dashboard</strong> or <strong>Workspace</strong> to
              return to Career Match.
            </p>
            <button
              type="button"
              onClick={() => setActivePage('workspace')}
              className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium cursor-pointer"
            >
              Return to Career Match
            </button>
          </div>
        )}

        {activePage === 'workspace' && (
          <>
            {role === 'recruiter' && (
              <RecruiterBar
                candidates={candidates}
                selectedCandidate={selectedCandidate}
                onSelectCandidate={(c) => {
                  setSelectedCandidateId(c.id);
                  setPage(1);
                }}
                onAddManualConnection={handleAddManualConnection}
              />
            )}

            <SearchAndToolbar
              role={role}
              candidateName={selectedCandidate.name}
              filters={filters}
              onFiltersChange={(next) => {
                setFilters(next);
                setPage(1);
              }}
              onOpenFilterDrawer={() => setFilterDrawerOpen(true)}
              onOpenPreferences={() => setActivePage('preferences')}
              activeTab={activeTab}
              onTabChange={(t) => {
                setActiveTab(t);
                setPage(1);
              }}
              tabCounts={tabCounts}
              statusPill={statusPill}
              onStatusPillChange={(p) => {
                setStatusPill(p);
                setPage(1);
              }}
              statusCounts={statusCounts}
              sortBy={sortBy}
              onSortChange={setSortBy}
              viewMode={viewMode}
              onViewModeChange={setViewMode}
              totalResults={finalJobs.length}
              activeFilterCount={activeFilterCount}
              onResetAll={resetAll}
            />

            {/* Loading State */}
            {simMode === 'loading' && (
              <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((n) => (
                  <div
                    key={n}
                    className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-4 space-y-3 animate-pulse"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-[6px] bg-[#E2E8F0]" />
                      <div className="flex-1 space-y-2">
                        <div className="h-4 bg-[#E2E8F0] rounded w-3/4" />
                        <div className="h-3 bg-[#E2E8F0] rounded w-1/2" />
                      </div>
                    </div>
                    <div className="h-16 bg-[#E2E8F0] rounded-[6px]" />
                    <div className="flex gap-2">
                      <div className="h-9 bg-[#E2E8F0] rounded-[6px] flex-1" />
                      <div className="h-9 bg-[#E2E8F0] rounded-[6px] w-20" />
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Error State */}
            {simMode === 'error' && (
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-10 text-center space-y-3 cm-card-shadow">
                <div className="w-12 h-12 rounded-full bg-[#FEF2F2] text-[#B91C1C] flex items-center justify-center mx-auto">
                  <AlertCircle className="w-6 h-6" />
                </div>
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  Unable to load job matches
                </h2>
                <p className="text-[14px] text-[#475569] max-w-md mx-auto">
                  We encountered a temporary issue fetching ranked roles. Your filters
                  and scroll position have been preserved.
                </p>
                <button
                  type="button"
                  onClick={() => setSimMode('live')}
                  className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium cursor-pointer"
                >
                  Retry
                </button>
              </div>
            )}

            {/* Live State: Empty or Results */}
            {simMode === 'live' && finalJobs.length === 0 && (
              <div className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-10 text-center space-y-3 cm-card-shadow">
                <div className="w-12 h-12 rounded-full bg-[#F1F5F9] text-[#64748B] flex items-center justify-center mx-auto">
                  {statusPill === 'Saved' ? (
                    <Bookmark className="w-6 h-6" />
                  ) : (
                    <SearchX className="w-6 h-6" />
                  )}
                </div>
                <h2 className="text-[18px] font-semibold text-[#0F172A]">
                  {statusPill === 'Saved'
                    ? 'No saved jobs in this view'
                    : 'No matching jobs found'}
                </h2>
                <p className="text-[14px] text-[#475569] max-w-md mx-auto">
                  {statusPill === 'Saved'
                    ? 'Click the bookmark icon on any job card to save it here for quick review.'
                    : 'Try broadening your search keywords or adjusting your active filters.'}
                </p>
                <div className="flex items-center justify-center gap-2.5 pt-1">
                  {statusPill !== 'Saved' && (
                    <button
                      type="button"
                      onClick={() => setFilterDrawerOpen(true)}
                      className="h-9 px-4 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Adjust filters
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={resetAll}
                    className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium cursor-pointer"
                  >
                    Reset all filters
                  </button>
                </div>
              </div>
            )}

            {simMode === 'live' && finalJobs.length > 0 && (
              <>
                {viewMode === 'grid' ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 min-[1440px]:grid-cols-3 gap-4">
                    {paginatedJobs.map((job) => (
                      <JobCard
                        key={job.id}
                        job={job}
                        role={role}
                        onOpenDetails={(j) => setSelectedJobId(j.id)}
                        onUpdateStatus={handleUpdateJobStatus}
                      />
                    ))}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {paginatedJobs.map((job) => (
                      <JobListRow
                        key={job.id}
                        job={job}
                        role={role}
                        onOpenDetails={(j) => setSelectedJobId(j.id)}
                        onUpdateStatus={handleUpdateJobStatus}
                      />
                    ))}
                  </div>
                )}

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-[13px] text-[#64748B]">
                      Page <strong className="text-[#0F172A]">{currentPage}</strong> of{' '}
                      <strong className="text-[#0F172A]">{totalPages}</strong>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        disabled={currentPage <= 1}
                        onClick={() => setPage((p) => Math.max(1, p - 1))}
                        className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                      >
                        <ChevronLeft className="w-4 h-4" />
                        Previous
                      </button>
                      {Array.from({ length: totalPages }, (_, idx) => idx + 1).map(
                        (p) => (
                          <button
                            key={p}
                            type="button"
                            onClick={() => setPage(p)}
                            className={`h-9 w-9 rounded-[6px] border text-[13px] font-medium cursor-pointer ${
                              p === currentPage
                                ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
                            }`}
                          >
                            {p}
                          </button>
                        )
                      )}
                      <button
                        type="button"
                        disabled={currentPage >= totalPages}
                        onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                        className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1 cursor-pointer disabled:cursor-not-allowed"
                      >
                        Next
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                )}
              </>
            )}
          </>
        )}
      </main>

      {/* Filter Drawer */}
      <FilterDrawer
        open={filterDrawerOpen}
        role={role}
        filters={filters}
        onClose={() => setFilterDrawerOpen(false)}
        onApply={(next) => {
          setFilters(next);
          setPage(1);
        }}
      />

      {/* Job Details Drawer */}
      <JobDetailsDrawer
        job={selectedJob}
        role={role}
        hasPrev={selectedJobIndex > 0}
        hasNext={selectedJobIndex >= 0 && selectedJobIndex < finalJobs.length - 1}
        onPrev={() => {
          if (selectedJobIndex > 0) {
            setSelectedJobId(finalJobs[selectedJobIndex - 1].id);
          }
        }}
        onNext={() => {
          if (selectedJobIndex < finalJobs.length - 1) {
            setSelectedJobId(finalJobs[selectedJobIndex + 1].id);
          }
        }}
        onClose={() => setSelectedJobId(null)}
        onUpdateStatus={handleUpdateJobStatus}
      />
    </div>
  );
}

export default App;
