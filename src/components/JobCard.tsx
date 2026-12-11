import React, { useState } from 'react';
import {
  Bookmark,
  Briefcase,
  CheckCircle2,
  Clock,
  DollarSign,
  ExternalLink,
  EyeOff,
  Globe,
  Mail,
  MapPin,
  MoreHorizontal,
  Phone,
  ShieldCheck,
  User,
} from 'lucide-react';
import { ApplicationStatus, Job, UserRole } from '../types';
import { ALL_STATUSES, MATCH_COLORS, STATUS_COLORS } from '../data/tokens';

interface JobCardProps {
  job: Job;
  role: UserRole;
  onOpenDetails: (job: Job) => void;
  onUpdateStatus: (jobId: string, status: ApplicationStatus) => void;
}

export const JobCard: React.FC<JobCardProps> = ({
  job,
  role,
  onOpenDetails,
  onUpdateStatus,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const matchStyle = MATCH_COLORS[job.matchCategory];
  const statusStyle = STATUS_COLORS[job.status];
  const isSaved = job.status === 'Saved';
  const isApplied = job.status === 'Applied' || job.status === 'Submitted';

  return (
    <article className="bg-[#FFFFFF] border border-[#E2E8F0] hover:border-[#A5B4FC] rounded-[8px] p-4 cm-card-shadow flex flex-col justify-between gap-3.5 transition-colors duration-150 relative">
      <div className="space-y-3">
        {/* 1. Header: Avatar, Title, Company, Bookmark */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-start gap-3 min-w-0">
            <div
              className="w-10 h-10 rounded-[6px] flex items-center justify-center text-white text-[13px] font-semibold shrink-0"
              style={{ backgroundColor: job.companyColor }}
            >
              {job.companyInitials}
            </div>
            <div className="min-w-0">
              <button
                type="button"
                onClick={() => onOpenDetails(job)}
                className="text-left text-[16px] font-semibold text-[#0F172A] hover:text-[#4F46E5] leading-snug line-clamp-2 transition-colors duration-150 cursor-pointer"
              >
                {job.title}
              </button>
              <div className="text-[13px] font-medium text-[#475569] mt-0.5 flex items-center gap-1.5">
                <span className="truncate">{job.company}</span>
                {job.verified && (
                  <ShieldCheck
                    className="w-3.5 h-3.5 text-[#047857] shrink-0"
                    aria-label="Verified employer"
                  />
                )}
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={() =>
              onUpdateStatus(job.id, isSaved ? 'Not reviewed' : 'Saved')
            }
            className={`w-8 h-8 rounded-[6px] border flex items-center justify-center shrink-0 transition-colors duration-150 cursor-pointer ${
              isSaved
                ? 'bg-[#F5F3FF] border-[#DDD6FE] text-[#6D28D9]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#64748B] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
            }`}
            title={isSaved ? 'Remove from saved' : 'Save job'}
            aria-label={isSaved ? 'Remove from saved' : 'Save job'}
          >
            <Bookmark className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* 2. Metadata */}
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-[12px] text-[#475569]">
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

        {/* 3. Match: Score, category, relevant skills */}
        <div className="p-2.5 rounded-[6px] bg-[#F8FAFC] border border-[#E2E8F0] space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-baseline gap-2">
              <span
                className="text-[20px] font-bold leading-none"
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
                {matchStyle.label}
              </span>
            </div>
            <span className="text-[11px] font-medium text-[#64748B]">
              {job.matchInsights.matchedSkills.length} matched skills
            </span>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {job.skills.slice(0, 5).map((skill) => {
              const isMatched = job.matchInsights.matchedSkills.includes(skill);
              return (
                <span
                  key={skill}
                  className={`px-2 py-0.5 rounded-[4px] text-[11px] font-medium border ${
                    isMatched
                      ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                      : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569]'
                  }`}
                >
                  {skill}
                </span>
              );
            })}
            {job.skills.length > 5 && (
              <span className="px-1.5 py-0.5 text-[11px] text-[#64748B]">
                +{job.skills.length - 5}
              </span>
            )}
          </div>
        </div>

        {/* 4. Indicators: Visa, contact, source, verification */}
        <div className="flex flex-wrap items-center gap-1.5 text-[11px]">
          {job.visaFriendly && (
            <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] font-medium inline-flex items-center gap-1">
              <Globe className="w-3 h-3" />
              Visa friendly
            </span>
          )}
          {job.optFriendly && (
            <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] font-medium">
              OPT
            </span>
          )}
          {job.sponsorshipAvailable && (
            <span className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] font-medium">
              Sponsorship
            </span>
          )}
          {job.contactEmail && (
            <span
              className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] font-medium inline-flex items-center gap-1"
              title={job.contactEmail}
            >
              <Mail className="w-3 h-3" />
              Email
            </span>
          )}
          {job.contactPhone && (
            <span
              className="px-2 py-0.5 rounded-[4px] bg-[#F1F5F9] text-[#475569] font-medium inline-flex items-center gap-1"
              title={job.contactPhone}
            >
              <Phone className="w-3 h-3" />
              Phone
            </span>
          )}
          {(role === 'recruiter' || job.source !== 'LinkedIn Posts') && (
            <span
              className={`px-2 py-0.5 rounded-[4px] font-medium ${
                job.source === 'LinkedIn Posts'
                  ? 'bg-[#EEF2FF] text-[#4F46E5]'
                  : 'bg-[#F1F5F9] text-[#64748B]'
              }`}
            >
              {job.source}
            </span>
          )}
        </div>
      </div>

      {/* 5. Status / attribution & Actions */}
      <div className="pt-3 border-t border-[#E2E8F0] space-y-2.5">
        <div className="flex items-center justify-between gap-2">
          <span
            className="px-2 py-0.5 rounded-[4px] text-[12px] font-medium"
            style={{
              color: statusStyle.text,
              backgroundColor: statusStyle.bg,
            }}
          >
            {job.status}
          </span>

          {job.appliedBy && (
            <span className="text-[11px] text-[#64748B] inline-flex items-center gap-1 truncate">
              <User className="w-3 h-3 shrink-0" />
              <span className="truncate">{job.appliedBy}</span>
            </span>
          )}
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onOpenDetails(job)}
            className="flex-1 h-9 px-3 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium transition-colors duration-150 cursor-pointer"
          >
            Details
          </button>

          {job.hasValidApplyLink ? (
            <a
              href={job.applyUrl}
              target="_blank"
              rel="noreferrer"
              className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[13px] font-medium text-[#0F172A] inline-flex items-center gap-1.5 transition-colors duration-150"
            >
              <span>Apply</span>
              <ExternalLink className="w-3.5 h-3.5 text-[#64748B]" />
            </a>
          ) : (
            <button
              type="button"
              disabled
              className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#F1F5F9] text-[13px] font-medium text-[#94A3B8] cursor-not-allowed"
              title="Apply link unavailable"
            >
              No link
            </button>
          )}

          <button
            type="button"
            onClick={() =>
              onUpdateStatus(job.id, isApplied ? 'Not reviewed' : 'Applied')
            }
            className={`h-9 w-9 rounded-[6px] border flex items-center justify-center transition-colors duration-150 cursor-pointer ${
              isApplied
                ? 'bg-[#ECFDF5] border-[#A7F3D0] text-[#047857]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
            }`}
            title={isApplied ? 'Unmark applied' : 'Mark applied'}
            aria-label="Mark applied"
          >
            <CheckCircle2 className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={() =>
              onUpdateStatus(
                job.id,
                job.status === 'Ignored' ? 'Not reviewed' : 'Ignored'
              )
            }
            className={`h-9 w-9 rounded-[6px] border flex items-center justify-center transition-colors duration-150 cursor-pointer ${
              job.status === 'Ignored'
                ? 'bg-[#F1F5F9] border-[#CBD5E1] text-[#0F172A]'
                : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
            }`}
            title={job.status === 'Ignored' ? 'Restore job' : 'Ignore job'}
            aria-label="Ignore job"
          >
            <EyeOff className="w-4 h-4" />
          </button>

          {/* More status menu */}
          <div className="relative">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="h-9 w-9 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[#475569] hover:text-[#0F172A] flex items-center justify-center cursor-pointer"
              title="More actions"
              aria-label="More actions"
            >
              <MoreHorizontal className="w-4 h-4" />
            </button>
            {menuOpen && (
              <>
                <div
                  className="fixed inset-0 z-10"
                  onClick={() => setMenuOpen(false)}
                />
                <div className="absolute right-0 bottom-10 z-20 w-44 bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] py-1 cm-dropdown-shadow">
                  <div className="px-3 py-1.5 text-[11px] font-semibold text-[#64748B] uppercase">
                    Set Status
                  </div>
                  {ALL_STATUSES.map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => {
                        onUpdateStatus(job.id, st);
                        setMenuOpen(false);
                      }}
                      className={`w-full text-left px-3 py-1.5 text-[13px] hover:bg-[#F8FAFC] flex items-center justify-between cursor-pointer ${
                        job.status === st
                          ? 'text-[#4F46E5] font-medium bg-[#EEF2FF]/50'
                          : 'text-[#0F172A]'
                      }`}
                    >
                      <span>{st}</span>
                      {job.status === st && <span className="text-[11px]">✓</span>}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
