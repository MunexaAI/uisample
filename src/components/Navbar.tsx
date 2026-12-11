import React from 'react';
import {
  ArrowLeft,
  Briefcase,
  Clock,
  Layers,
  UserCheck,
  Users,
} from 'lucide-react';
import { UserRole } from '../types';

export type ActivePage = 'workspace' | 'preferences' | 'timesheets';
export type ViewSimulationMode = 'live' | 'loading' | 'error';

interface NavbarProps {
  role: UserRole;
  onRoleChange: (role: UserRole) => void;
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  candidateName: string;
  simMode: ViewSimulationMode;
  onSimModeChange: (mode: ViewSimulationMode) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  role,
  onRoleChange,
  activePage,
  onNavigate,
  candidateName,
  simMode,
  onSimModeChange,
}) => {
  return (
    <header className="sticky top-0 z-30 h-16 bg-[#FFFFFF] border-b border-[#E2E8F0]">
      <div className="max-w-[1440px] mx-auto h-full px-4 sm:px-6 flex items-center justify-between gap-4">
        {/* Left: Logo + Nav links */}
        <div className="flex items-center gap-6">
          <button
            type="button"
            onClick={() => onNavigate('workspace')}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-8 h-8 rounded-[6px] bg-[#4F46E5] flex items-center justify-center text-white shrink-0">
              <Briefcase className="w-4 h-4" />
            </div>
            <div className="leading-tight">
              <span className="text-[15px] font-bold text-[#0F172A] tracking-tight block">
                Career Match
              </span>
              <span className="text-[11px] font-medium text-[#64748B] block">
                HRMS Talent Suite
              </span>
            </div>
          </button>

          <nav className="hidden md:flex items-center gap-1">
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              className={`h-9 px-3 rounded-[6px] text-[13px] font-medium flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                activePage === 'workspace'
                  ? 'bg-[#EEF2FF] text-[#4F46E5]'
                  : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
              }`}
            >
              <Layers className="w-4 h-4" />
              Workspace
            </button>
            <button
              type="button"
              onClick={() => onNavigate('timesheets')}
              className={`h-9 px-3 rounded-[6px] text-[13px] font-medium flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                activePage === 'timesheets'
                  ? 'bg-[#EEF2FF] text-[#4F46E5]'
                  : 'text-[#475569] hover:bg-[#F8FAFC] hover:text-[#0F172A]'
              }`}
            >
              <Clock className="w-4 h-4" />
              Timesheets
            </button>
          </nav>
        </div>

        {/* Right: Back to dashboard (if subpage), State preview, Role switcher, Profile */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          {activePage !== 'workspace' && (
            <button
              type="button"
              onClick={() => onNavigate('workspace')}
              className="h-9 px-3 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] text-[13px] font-medium text-[#475569] hover:text-[#0F172A] flex items-center gap-1.5 transition-colors duration-150 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span className="hidden sm:inline">Back to dashboard</span>
            </button>
          )}

          {/* Prototype state tester for visual evaluation */}
          <div className="hidden lg:flex items-center bg-[#F1F5F9] p-0.5 rounded-[6px] border border-[#E2E8F0]">
            {(['live', 'loading', 'error'] as ViewSimulationMode[]).map((mode) => (
              <button
                key={mode}
                type="button"
                onClick={() => onSimModeChange(mode)}
                className={`px-2 py-1 rounded-[4px] text-[11px] font-medium capitalize transition-colors duration-150 cursor-pointer ${
                  simMode === mode
                    ? 'bg-[#FFFFFF] text-[#0F172A] shadow-xs'
                    : 'text-[#64748B] hover:text-[#0F172A]'
                }`}
                title={`Preview ${mode} UI state`}
              >
                {mode}
              </button>
            ))}
          </div>

          {/* Role switcher: Candidate vs Recruiter */}
          <div
            className="flex items-center bg-[#F1F5F9] p-0.5 rounded-[6px] border border-[#E2E8F0]"
            role="group"
            aria-label="Workspace role"
          >
            <button
              type="button"
              onClick={() => onRoleChange('candidate')}
              className={`h-8 px-2.5 rounded-[4px] text-[12px] font-medium flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                role === 'candidate'
                  ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <UserCheck className="w-3.5 h-3.5" />
              <span>Candidate</span>
            </button>
            <button
              type="button"
              onClick={() => onRoleChange('recruiter')}
              className={`h-8 px-2.5 rounded-[4px] text-[12px] font-medium flex items-center gap-1.5 transition-colors duration-150 cursor-pointer ${
                role === 'recruiter'
                  ? 'bg-[#FFFFFF] text-[#4F46E5] shadow-xs'
                  : 'text-[#64748B] hover:text-[#0F172A]'
              }`}
            >
              <Users className="w-3.5 h-3.5" />
              <span>Recruiter</span>
            </button>
          </div>

          {/* Profile pill */}
          <button
            type="button"
            onClick={() => onNavigate('preferences')}
            className="flex items-center gap-2 h-9 pl-1.5 pr-2.5 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] hover:border-[#CBD5E1] transition-colors duration-150 cursor-pointer"
            title="Open profile & preferences"
          >
            <div className="w-6 h-6 rounded-full bg-[#EEF2FF] text-[#4F46E5] text-[11px] font-semibold flex items-center justify-center">
              {role === 'recruiter' ? 'PN' : candidateName.split(' ').map((n) => n[0]).join('')}
            </div>
            <span className="hidden sm:inline text-[13px] font-medium text-[#0F172A] max-w-[120px] truncate">
              {role === 'recruiter' ? 'Priya Nair' : candidateName}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
};
