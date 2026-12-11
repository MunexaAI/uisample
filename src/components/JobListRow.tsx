import React from 'react';
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  MapPin,
  ShieldCheck,
} from 'lucide-react';
import { ApplicationStatus, Job, UserRole } from '../types';
import { MATCH_COLORS, STATUS_COLORS } from '../data/tokens';

interface JobListRowProps {
  job: Job;
  role: UserRole;
  onOpenDetails: (job: Job) => void;
  onUpdateStatus: (jobId: string, status: ApplicationStatus) => void;
}

export const JobListRow: React.FC<JobListRowProps> = ({
  job,
  role,
  onOpenDetails,
  onUpdateStatus,
}) => {
  const matchStyle = MATCH_COLORS[job.matchCategory];
  const statusStyle = STATUS_COLORS[job.status];
  const isSaved = job.status === 'Saved';
  const isApplied = job.status === 'Applied' || job.status === 'Submitted';

  return (
    <article className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#A5B4FC] rounded-[8px] p-4 cm-card-shadow flex flex-col lg:flex-row lg:items-center justify-between gap-4 transition-colors duration-150">
      {/* Left: Avatar + Title + Metadata */}
      <div className="flex items-start gap-3.5 min-w-0 flex-1">
        <div
          className="w-10 h-10 rounded-[6px] flex items-center justify-center text-white text-[13px] font-semibold shrink-0"
          style={{ backgroundColor: job.companyColor }}
        >
          {job.companyInitials}
        </div>
        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onOpenDetails(job)}
              className="text-left text-[16px] font-semibold text-[#0F172A] hover:text-[#4F46E5] transition-colors duration-150 cursor-pointer"
            >
              {job.title}
            </button>
            <span className="text-[13px] font-medium text-[#475569] inline-flex items-center gap-1">
              · {job.company}
              {job.verified && (
                <ShieldCheck className="w-3.5 h-3.5 text-[#047857]" />
              )}
            </span>
            {role === 'recruiter' && job.source === 'LinkedIn Posts' && (
              <span className="px-2 py-0.5 rounded-[4px] bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-medium">
                LinkedIn Posts
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[12px] text-[#475569]">
            <span className="inline-flex items-center gap-1">
              <MapPin className="w-3.5 h-3.5 text-[#64748B]" />
              {job.location}
            </span>
            <span className="inline-flex items-center gap-1">
              <Briefcase className="w-3.5 h-3.5 text-[#64748B]" />
              {job.workMode} · {job.employmentType}
            </span>
            <span className="inline-flex items-center gap-1">
              <DollarSign className="w-3.5 h-3.5 text-[#64748B]" />
              {job.salary}
            </span>
            <span>Exp: {job.experienceRequired}</span>
            <span className="inline-flex items-center gap-1 text-[#64748B]">
              <Clock className="w-3.5 h-3.5" />
              {job.postedLabel}
            </span>
          </div>
        </div>
      </div>

      {/* Right: Match + Status + Actions */}
      <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0">
        <div className="flex items-center gap-2">
          <span
            className="text-[18px] font-bold"
            style={{ color: matchStyle.text }}
          >
            {job.matchScore}%
          </span>
          <span
            className="px-2 py-0.5 rounded-[4px] text-[11px] font-semibold border"
            style={{
              color: matchStyle.text,
              backgroundColor: matchStyle.bg,
              borderColor: matchStyle.border,
            }}
          >
            {job.matchCategory}
          </span>
        </div>

        <span
          className="px-2 py-0.5 rounded-[4px] text-[12px] font-medium"
          style={{
            color: statusStyle.text,
            backgroundColor: statusStyle.bg,
          }}
        >
          {job.status}
        </span>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() =>
              onUpdateStatus(job.id, isSaved ? 'Not reviewed' : 'Saved')
            }
            className={`h-9 w-9 rounded-[6px] border flex items-center justify-center cursor-pointer ${
              isSaved
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC]'
            }`}
            title={isSaved ? 'Unsave' : 'Save'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateStatus(job.id, isApplied ? 'Not reviewed' : 'Applied')
            }
            className={`h-9 w-9 rounded-[6px] border flex items-center justify-center cursor-pointer ${
              isApplied
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC]'
            }`}
            title={isApplied ? 'Unmark applied' : 'Mark applied'}
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>

          {job.hasValidApplyLink && (
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1"
            >
              Apply
              <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
            </a>
          )}

          <button
            type="button"
            onClick={() => onOpenDetails(job)}
            className="h-9 px-3.5 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium cursor-pointer"
          >
            Details
          </button>
        </div>
      </div>
    </article>
  );
};
