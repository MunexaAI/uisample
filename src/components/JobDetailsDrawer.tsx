import React, { useEffect, useState } from 'react';
import {
  AlertCircle,
  Bookmark,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Copy,
  DollarSign,
  ExternalLink,
  EyeOff,
  Globe,
  Mail,
  MapPin,
  Phone,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  User,
  X,
} from 'lucide-react';
import { ApplicationStatus, Job, UserRole } from '../types';
import { MATCH_COLORS, STATUS_COLORS } from '../data/tokens';

type DetailTab = 'overview' | 'match_insights' | 'jd_analysis' | 'resume_pointers';
type AIState = 'ready' | 'loading' | 'error';

interface JobDetailsDrawerProps {
  job: Job | null;
  role: UserRole;
  hasPrev: boolean;
  hasNext: boolean;
  onPrev: () => void;
  onNext: () => void;
  onClose: () => void;
  onUpdateStatus: (jobId: string, status: ApplicationStatus) => void;
}

export const JobDetailsDrawer: React.FC<JobDetailsDrawerProps> = ({
  job,
  role,
  hasPrev,
  hasNext,
  onPrev,
  onNext,
  onClose,
  onUpdateStatus,
}) => {
  const [activeTab, setActiveTab] = useState<DetailTab>('overview');
  const [aiState, setAiState] = useState<AIState>('ready');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    setAiState('ready');
  }, [job?.id]);

  if (!job) return null;

  const matchStyle = MATCH_COLORS[job.matchCategory];
  const statusStyle = STATUS_COLORS[job.status];
  const isSaved = job.status === 'Saved';
  const isApplied = job.status === 'Applied' || job.status === 'Submitted';

  const handleCopy = (text: string, id: string) => {
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  const triggerAIRegenerate = (simulateError = false) => {
    setAiState('loading');
    setTimeout(() => {
      setAiState(simulateError ? 'error' : 'ready');
    }, 850);
  };

  // Flatten 15-point JD analysis with exact numbering 1..15
  const jdSections = [
    {
      title: 'Role Summary',
      startNum: 1,
      items: job.jdAnalysis.roleSummary,
    },
    {
      title: 'Responsibilities',
      startNum: 4,
      items: job.jdAnalysis.responsibilities,
    },
    {
      title: 'Required Qualifications',
      startNum: 9,
      items: job.jdAnalysis.requiredQualifications,
    },
    {
      title: 'Preferred Qualifications',
      startNum: 12,
      items: job.jdAnalysis.preferredQualifications,
    },
    {
      title: 'Benefits',
      startNum: 14,
      items: [job.jdAnalysis.benefits],
    },
    {
      title: 'Hiring Information',
      startNum: 15,
      items: [job.jdAnalysis.hiringInfo],
    },
  ];

  const allJdText = jdSections
    .map(
      (sec) =>
        `${sec.title}\n` +
        sec.items.map((item, idx) => `${sec.startNum + idx}. ${item}`).join('\n')
    )
    .join('\n\n');

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-[#0F172A]/32"
        onClick={onClose}
        aria-hidden="true"
      />

      {/* Drawer: Desktop 720-900px max 75vw; Mobile 100vw; 100dvh; 0px radius */}
      <aside
        className="relative z-10 w-full md:w-[min(820px,75vw)] h-dvh bg-[#FFFFFF] border-l border-[#E2E8F0] flex flex-col cm-drawer-slide"
        role="dialog"
        aria-modal="true"
        aria-label={`Job details: ${job.title}`}
      >
        {/* Sticky Header */}
        <header className="shrink-0 px-5 sm:px-6 py-4 border-b border-[#E2E8F0] bg-[#FFFFFF] space-y-3">
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-start gap-3.5 min-w-0">
              <div
                className="w-11 h-11 rounded-[6px] flex items-center justify-center text-white text-[14px] font-semibold shrink-0"
                style={{ backgroundColor: job.companyColor }}
              >
                {job.companyInitials}
              </div>
              <div className="min-w-0">
                <h2 className="text-[18px] font-semibold text-[#0F172A] leading-snug">
                  {job.title}
                </h2>
                <div className="flex flex-wrap items-center gap-2 mt-1 text-[13px] text-[#475569]">
                  <span className="font-medium text-[#0F172A]">{job.company}</span>
                  {job.verified && (
                    <span className="inline-flex items-center gap-1 text-[12px] text-[#047857] font-medium">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      Verified
                    </span>
                  )}
                  <span
                    className="px-2 py-0.5 rounded-[4px] text-[12px] font-semibold border"
                    style={{
                      color: matchStyle.text,
                      backgroundColor: matchStyle.bg,
                      borderColor: matchStyle.border,
                    }}
                  >
                    {job.matchScore}% · {matchStyle.label}
                  </span>
                  <span
                    className="px-2 py-0.5 rounded-[4px] text-[12px] font-medium"
                    style={{
                      color: statusStyle.text,
                      backgroundColor: statusStyle.bg,
                    }}
                  >
                    {job.status}
                  </span>
                </div>
              </div>
            </div>

            {/* Prev / Next / Close */}
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={onPrev}
                disabled={!hasPrev}
                className="w-8 h-8 rounded-[6px] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] disabled:cursor-not-allowed cursor-pointer"
                title="Previous job"
                aria-label="Previous job"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onNext}
                disabled={!hasNext}
                className="w-8 h-8 rounded-[6px] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] disabled:bg-[#F1F5F9] disabled:text-[#94A3B8] disabled:cursor-not-allowed cursor-pointer"
                title="Next job"
                aria-label="Next job"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={onClose}
                className="w-8 h-8 rounded-[6px] border border-[#E2E8F0] flex items-center justify-center text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A] cursor-pointer ml-1"
                title="Close"
                aria-label="Close details"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Native Tabs */}
          <div className="flex items-center gap-5 border-b border-[#E2E8F0] -mb-4 overflow-x-auto">
            {(
              [
                { id: 'overview', label: 'Overview' },
                { id: 'match_insights', label: 'Match insights' },
                { id: 'jd_analysis', label: 'JD analysis (15-pt)' },
                { id: 'resume_pointers', label: 'Resume pointers' },
              ] as { id: DetailTab; label: string }[]
            ).map((tab) => {
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`relative py-2.5 text-[13px] font-medium whitespace-nowrap cursor-pointer transition-colors duration-150 ${
                    active ? 'text-[#4F46E5]' : 'text-[#64748B] hover:text-[#0F172A]'
                  }`}
                >
                  {tab.label}
                  {active && (
                    <span className="absolute bottom-0 left-0 right-0 h-[3px] bg-[#4F46E5]" />
                  )}
                </button>
              );
            })}
          </div>
        </header>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto p-5 sm:p-6 space-y-5">
          {activeTab === 'overview' && (
            <>
              {/* Key Metadata Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-4 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] text-[13px]">
                <div className="flex items-center gap-2 text-[#475569]">
                  <MapPin className="w-4 h-4 text-[#64748B] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] font-medium">Location:</strong>{' '}
                    {job.location} ({job.workMode})
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#475569]">
                  <Briefcase className="w-4 h-4 text-[#64748B] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] font-medium">Employment:</strong>{' '}
                    {job.employmentType} · {job.experienceRequired}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#475569]">
                  <DollarSign className="w-4 h-4 text-[#64748B] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] font-medium">Compensation:</strong>{' '}
                    {job.salary}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#475569]">
                  <Clock className="w-4 h-4 text-[#64748B] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] font-medium">Posted:</strong>{' '}
                    {job.postedLabel} · Source: {job.source}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-[#475569]">
                  <Globe className="w-4 h-4 text-[#64748B] shrink-0" />
                  <span>
                    <strong className="text-[#0F172A] font-medium">Eligibility:</strong>{' '}
                    {[
                      job.visaFriendly && 'Visa friendly',
                      job.optFriendly && 'OPT',
                      job.sponsorshipAvailable && 'Sponsorship',
                    ]
                      .filter(Boolean)
                      .join(', ') || 'US Work Authorization'}
                  </span>
                </div>
                {(job.contactEmail || job.contactPhone) && (
                  <div className="flex flex-wrap items-center gap-3 text-[#475569]">
                    {job.contactEmail && (
                      <span className="inline-flex items-center gap-1.5">
                        <Mail className="w-4 h-4 text-[#64748B]" />
                        {job.contactEmail}
                      </span>
                    )}
                    {job.contactPhone && (
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="w-4 h-4 text-[#64748B]" />
                        {job.contactPhone}
                      </span>
                    )}
                  </div>
                )}
              </div>

              {job.appliedBy && (
                <div className="p-3 rounded-[6px] bg-[#EEF2FF] border border-[#A5B4FC] text-[13px] text-[#0F172A] flex items-center gap-2">
                  <User className="w-4 h-4 text-[#4F46E5]" />
                  <span>
                    Applied by <strong>{job.appliedBy}</strong>{' '}
                    {job.appliedAt ? `(${job.appliedAt})` : ''}
                  </span>
                </div>
              )}

              {/* Full JD Description */}
              <div className="space-y-3">
                <h3 className="text-[15px] font-semibold text-[#0F172A]">
                  Job Description
                </h3>
                <p className="text-[14px] text-[#475569] leading-relaxed">
                  {job.description}
                </p>
              </div>

              {/* Responsibilities & Requirements preview */}
              <div className="space-y-2.5">
                <h4 className="text-[14px] font-semibold text-[#0F172A]">
                  Key Responsibilities
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-[#475569]">
                  {job.jdAnalysis.responsibilities.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="space-y-2.5">
                <h4 className="text-[14px] font-semibold text-[#0F172A]">
                  Required Qualifications
                </h4>
                <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-[#475569]">
                  {job.jdAnalysis.requiredQualifications.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              </div>

              {/* Skills */}
              <div className="space-y-2">
                <h4 className="text-[14px] font-semibold text-[#0F172A]">Skills</h4>
                <div className="flex flex-wrap gap-1.5">
                  {job.skills.map((skill) => {
                    const matched = job.matchInsights.matchedSkills.includes(skill);
                    return (
                      <span
                        key={skill}
                        className={`px-2.5 py-1 rounded-[4px] text-[12px] font-medium border ${
                          matched
                            ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#475569]'
                        }`}
                      >
                        {skill}
                      </span>
                    );
                  })}
                </div>
              </div>
            </>
          )}

          {activeTab === 'match_insights' && (
            <div className="space-y-5">
              {/* Score Banner */}
              <div
                className="p-4 rounded-[8px] border flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                style={{
                  backgroundColor: matchStyle.bg,
                  borderColor: matchStyle.border,
                }}
              >
                <div>
                  <div className="text-[12px] font-semibold uppercase tracking-wider text-[#475569]">
                    Overall Compatibility
                  </div>
                  <div className="flex items-baseline gap-2.5 mt-1">
                    <span
                      className="text-[28px] font-bold leading-none"
                      style={{ color: matchStyle.text }}
                    >
                      {job.matchScore}%
                    </span>
                    <span
                      className="text-[14px] font-semibold"
                      style={{ color: matchStyle.text }}
                    >
                      {matchStyle.label}
                    </span>
                  </div>
                </div>
                <div className="text-[13px] text-[#0F172A] space-y-0.5">
                  <div>{job.matchInsights.experienceRelevance}</div>
                  <div className="text-[#475569]">{job.matchInsights.roleRelevance}</div>
                </div>
              </div>

              {/* Matched vs Missing Skills */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] space-y-2.5">
                  <h4 className="text-[13px] font-semibold text-[#047857]">
                    Matched Skills ({job.matchInsights.matchedSkills.length})
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {job.matchInsights.matchedSkills.length > 0 ? (
                      job.matchInsights.matchedSkills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#ECFDF5] text-[#047857] border border-[#A7F3D0]"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-[13px] text-[#64748B]">
                        No direct skill matches detected
                      </span>
                    )}
                  </div>
                </div>

                <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] space-y-2.5">
                  <h4 className="text-[13px] font-semibold text-[#B45309]">
                    Missing / Gap Skills ({job.matchInsights.missingSkills.length})
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {job.matchInsights.missingSkills.length > 0 ? (
                      job.matchInsights.missingSkills.map((s) => (
                        <span
                          key={s}
                          className="px-2.5 py-1 rounded-[4px] text-[12px] font-medium bg-[#FFFBEB] text-[#B45309] border border-[#FDE68A]"
                        >
                          {s}
                        </span>
                      ))
                    ) : (
                      <span className="text-[13px] text-[#047857]">
                        No critical skill gaps
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Strengths & Gaps */}
              <div className="space-y-4">
                <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                  <h4 className="text-[14px] font-semibold text-[#0F172A]">
                    Strengths
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-[#475569]">
                    {job.matchInsights.strengths.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] space-y-2">
                  <h4 className="text-[14px] font-semibold text-[#0F172A]">
                    Potential Gaps
                  </h4>
                  <ul className="list-disc pl-5 space-y-1.5 text-[14px] text-[#475569]">
                    {job.matchInsights.gaps.map((g, i) => (
                      <li key={i}>{g}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          )}

          {(activeTab === 'jd_analysis' || activeTab === 'resume_pointers') && (
            <div className="space-y-4">
              {/* AI Action Bar (Neutral white surface, no dark gradient) */}
              <div className="p-3.5 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] flex flex-wrap items-center justify-between gap-2.5">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-[6px] bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <div className="text-[13px] font-semibold text-[#0F172A]">
                      {activeTab === 'jd_analysis'
                        ? '15-Point JD Breakdown'
                        : 'Tailored Resume Pointers'}
                    </div>
                    <div className="text-[11px] text-[#64748B]">
                      Simulated AI analysis for visual evaluation
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => triggerAIRegenerate(false)}
                    className="h-8 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[12px] font-medium text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    <RefreshCw className="w-3.5 h-3.5 text-[#4F46E5]" />
                    Regenerate
                  </button>
                  <button
                    type="button"
                    onClick={() => triggerAIRegenerate(true)}
                    className="h-8 px-2.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[12px] font-medium text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                    title="Test error state"
                  >
                    Test error
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      handleCopy(
                        activeTab === 'jd_analysis'
                          ? allJdText
                          : job.resumePointers.map((p) => `• ${p}`).join('\n'),
                        'copy-all'
                      )
                    }
                    className="h-8 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[12px] font-medium text-[#475569] hover:text-[#0F172A] inline-flex items-center gap-1.5 cursor-pointer"
                  >
                    {copiedId === 'copy-all' ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#047857]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        Copy all
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* Loading Skeleton (#E2E8F0) */}
              {aiState === 'loading' && (
                <div className="space-y-3 p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0]">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <div key={n} className="flex items-center gap-3 animate-pulse">
                      <div className="w-6 h-6 rounded-[4px] bg-[#E2E8F0] shrink-0" />
                      <div className="h-4 bg-[#E2E8F0] rounded w-full" />
                    </div>
                  ))}
                </div>
              )}

              {/* Error State */}
              {aiState === 'error' && (
                <div className="p-5 rounded-[8px] bg-[#FEF2F2] border border-[#FECACA] flex items-center justify-between gap-4">
                  <div className="flex items-start gap-2.5 text-[#B91C1C]">
                    <AlertCircle className="w-5 h-5 shrink-0 mt-0.5" />
                    <div>
                      <div className="text-[14px] font-semibold">
                        Unable to generate AI analysis
                      </div>
                      <div className="text-[13px] opacity-90">
                        Simulated error state. Click Retry to regenerate the breakdown.
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => triggerAIRegenerate(false)}
                    className="h-9 px-3.5 rounded-[6px] bg-[#FFFFFF] border border-[#FECACA] text-[13px] font-medium text-[#B91C1C] hover:bg-[#FEF2F2] cursor-pointer shrink-0"
                  >
                    Retry
                  </button>
                </div>
              )}

              {/* Ready Content: 15-point JD Analysis */}
              {aiState === 'ready' && activeTab === 'jd_analysis' && (
                <div className="space-y-4">
                  {jdSections.map((sec) => (
                    <div
                      key={sec.title}
                      className="p-4 rounded-[8px] bg-[#FFFFFF] border border-[#E2E8F0] space-y-2.5"
                    >
                      <h4 className="text-[13px] font-semibold text-[#0F172A] uppercase tracking-wider">
                        {sec.title}
                      </h4>
                      <div className="space-y-2">
                        {sec.items.map((item, idx) => {
                          const num = sec.startNum + idx;
                          return (
                            <div
                              key={num}
                              className="flex items-start gap-3 text-[14px] text-[#475569]"
                            >
                              <span className="w-6 h-6 rounded-[4px] bg-[#EEF2FF] text-[#4F46E5] text-[12px] font-bold flex items-center justify-center shrink-0 mt-0.5">
                                {num}
                              </span>
                              <span className="leading-relaxed">{item}</span>
                            </div>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Ready Content: Resume Pointers */}
              {aiState === 'ready' && activeTab === 'resume_pointers' && (
                <div className="space-y-2.5">
                  {job.resumePointers.map((pointer, idx) => {
                    const pid = `ptr-${idx}`;
                    return (
                      <div
                        key={idx}
                        className="p-3.5 rounded-[8px] bg-[#F8FAFC] border border-[#E2E8F0] flex items-start justify-between gap-3"
                      >
                        <div className="flex items-start gap-3 text-[14px] text-[#0F172A]">
                          <span className="w-6 h-6 rounded-[4px] bg-[#EEF2FF] text-[#4F46E5] text-[12px] font-bold flex items-center justify-center shrink-0">
                            {idx + 1}
                          </span>
                          <span className="leading-relaxed">{pointer}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleCopy(pointer, pid)}
                          className="h-8 px-2.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F1F5F9] text-[12px] font-medium text-[#475569] inline-flex items-center gap-1 shrink-0 cursor-pointer"
                          title="Copy bullet"
                        >
                          {copiedId === pid ? (
                            <Check className="w-3.5 h-3.5 text-[#047857]" />
                          ) : (
                            <Copy className="w-3.5 h-3.5" />
                          )}
                        </button>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </div>

        {/* Sticky Footer */}
        <footer className="shrink-0 px-5 sm:px-6 py-3.5 border-t border-[#E2E8F0] bg-[#FFFFFF] flex flex-wrap items-center justify-between gap-2.5">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateStatus(job.id, isSaved ? 'Not reviewed' : 'Saved')
              }
              className={`h-9 px-3 rounded-[6px] border text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                isSaved
                  ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
                  : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
              }`}
            >
              <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
              {isSaved ? 'Saved' : 'Save'}
            </button>

            <button
              type="button"
              onClick={() =>
                onUpdateStatus(
                  job.id,
                  job.status === 'Ignored' ? 'Not reviewed' : 'Ignored'
                )
              }
              className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[13px] font-medium text-[#475569] inline-flex items-center gap-1.5 cursor-pointer"
            >
              <EyeOff className="w-4 h-4" />
              {job.status === 'Ignored' ? 'Restore' : 'Ignore'}
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() =>
                onUpdateStatus(job.id, isApplied ? 'Not reviewed' : 'Applied')
              }
              className={`h-9 px-3.5 rounded-[6px] border text-[13px] font-medium inline-flex items-center gap-1.5 cursor-pointer ${
                isApplied
                  ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                  : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#0F172A] hover:bg-[#F8FAFC]'
              }`}
            >
              <CheckCircle2 className="w-4 h-4" />
              {isApplied
                ? role === 'recruiter'
                  ? 'Submitted'
                  : 'Applied'
                : 'Mark applied'}
            </button>

            {job.hasValidApplyLink && (
              <a
                href={job.applyUrl}
                target="_blank"
                rel="noreferrer"
                className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium inline-flex items-center gap-1.5 transition-colors duration-150"
              >
                <span>Apply on source</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            )}
          </div>
        </footer>
      </aside>
    </div>
  );
};
