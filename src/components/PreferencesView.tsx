import React, { useState } from 'react';
import {
  FileText,
  MapPin,
  Plus,
  Search,
  Star,
  Upload,
  X,
} from 'lucide-react';
import { CandidateProfile, EmploymentType, WorkMode } from '../types';

interface PreferencesViewProps {
  profile: CandidateProfile;
  onSave: (updated: CandidateProfile) => void;
  onCancel: () => void;
  onViewMatches: () => void;
}

const ROLE_SUGGESTIONS = [
  'Senior Frontend Engineer',
  'Full Stack Engineer',
  'Staff UI Engineer',
  'Product Engineer',
  'Design Systems Engineer',
  'Frontend Architect',
  'Backend Node.js Engineer',
];

const LOCATION_SUGGESTIONS = [
  'San Francisco, CA',
  'New York, NY',
  'Seattle, WA',
  'Austin, TX',
  'Boston, MA',
  'Remote (US)',
];

const WORK_MODES: WorkMode[] = ['Remote', 'Hybrid', 'Onsite'];
const EMPLOYMENT_TYPES: EmploymentType[] = [
  'Full-time',
  'Contract',
  'W2 Contract',
  'C2C',
  'Part-time',
];

export const PreferencesView: React.FC<PreferencesViewProps> = ({
  profile,
  onSave,
  onCancel,
  onViewMatches,
}) => {
  const [draft, setDraft] = useState<CandidateProfile>(profile);
  const [roleQuery, setRoleQuery] = useState('');
  const [skillQuery, setSkillQuery] = useState('');
  const [locQuery, setLocQuery] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  const toggleWorkMode = (wm: WorkMode) => {
    const exists = draft.preferredWorkModes.includes(wm);
    setDraft({
      ...draft,
      preferredWorkModes: exists
        ? draft.preferredWorkModes.filter((x) => x !== wm)
        : [...draft.preferredWorkModes, wm],
    });
  };

  const toggleEmployment = (et: EmploymentType) => {
    const exists = draft.preferredEmploymentTypes.includes(et);
    setDraft({
      ...draft,
      preferredEmploymentTypes: exists
        ? draft.preferredEmploymentTypes.filter((x) => x !== et)
        : [...draft.preferredEmploymentTypes, et],
    });
  };

  const addRole = (roleName: string) => {
    if (!roleName.trim() || draft.targetRoles.includes(roleName)) return;
    setDraft({ ...draft, targetRoles: [...draft.targetRoles, roleName] });
    setRoleQuery('');
  };

  const addLocation = (loc: string) => {
    if (!loc.trim() || draft.preferredLocations.includes(loc)) return;
    setDraft({
      ...draft,
      preferredLocations: [...draft.preferredLocations, loc],
    });
    setLocQuery('');
  };

  const updateSkillRating = (skillName: string, rating: number) => {
    setDraft({
      ...draft,
      skills: draft.skills.map((s) =>
        s.name === skillName ? { ...s, rating } : s
      ),
    });
  };

  const filteredSkills = draft.skills.filter((s) =>
    s.name.toLowerCase().includes(skillQuery.toLowerCase())
  );

  const handleSave = () => {
    onSave(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-[26px] font-bold text-[#0F172A] tracking-[-0.02em]">
            Matching Preferences
          </h1>
          <p className="text-[13px] text-[#475569] mt-0.5">
            Configure resume, target roles, skill ratings, and work preferences for{' '}
            <strong className="text-[#0F172A]">{draft.name}</strong>
          </p>
        </div>
        {savedNotice && (
          <span className="px-3 py-1.5 rounded-[6px] bg-[#ECFDF5] border border-[#A7F3D0] text-[#047857] text-[13px] font-medium">
            Preferences saved
          </span>
        )}
      </div>

      {/* 1. Resume */}
      <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-5 cm-card-shadow space-y-4">
        <h2 className="text-[16px] font-semibold text-[#0F172A]">Resume</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <label className="border-2 border-dashed border-[#CBD5E1] hover:border-[#4F46E5] rounded-[8px] p-5 flex flex-col items-center justify-center text-center cursor-pointer transition-colors duration-150 bg-[#F8FAFC]">
            <Upload className="w-6 h-6 text-[#4F46E5] mb-2" />
            <span className="text-[13px] font-medium text-[#0F172A]">
              Click to upload updated resume (PDF / DOCX)
            </span>
            <span className="text-[12px] text-[#64748B] mt-0.5">
              Max 5MB · Mock upload preview
            </span>
            <input
              type="file"
              accept=".pdf,.doc,.docx"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  setDraft({
                    ...draft,
                    resumeFileName: file.name,
                    resumeUpdatedAt: 'Updated just now',
                  });
                }
              }}
            />
          </label>

          <div className="p-4 rounded-[8px] border border-[#E2E8F0] bg-[#FFFFFF] flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-10 h-10 rounded-[6px] bg-[#EEF2FF] text-[#4F46E5] flex items-center justify-center shrink-0">
                <FileText className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <div className="text-[13px] font-semibold text-[#0F172A] truncate">
                  {draft.resumeFileName}
                </div>
                <div className="text-[12px] text-[#64748B]">
                  {draft.resumeUpdatedAt}
                </div>
              </div>
            </div>
            <span className="px-2 py-0.5 rounded-[4px] bg-[#ECFDF5] text-[#047857] text-[11px] font-medium shrink-0">
              Active
            </span>
          </div>
        </div>
      </section>

      {/* 2. Target Roles & Experience */}
      <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-5 cm-card-shadow space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          <div className="md:col-span-2 space-y-3">
            <h2 className="text-[16px] font-semibold text-[#0F172A]">
              Target Roles
            </h2>
            <div className="relative">
              <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={roleQuery}
                onChange={(e) => setRoleQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addRole(roleQuery);
                  }
                }}
                placeholder="Search or add target role..."
                className="w-full h-9 pl-9 pr-3 rounded-[6px] border border-[#E2E8F0] text-[13px] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>

            {roleQuery.trim() && (
              <div className="flex flex-wrap gap-1.5">
                {ROLE_SUGGESTIONS.filter(
                  (r) =>
                    r.toLowerCase().includes(roleQuery.toLowerCase()) &&
                    !draft.targetRoles.includes(r)
                ).map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => addRole(r)}
                    className="h-7 px-2.5 rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] hover:border-[#A5B4FC] text-[12px] text-[#0F172A] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-[#4F46E5]" />
                    {r}
                  </button>
                ))}
              </div>
            )}

            <div className="flex flex-wrap gap-1.5">
              {draft.targetRoles.map((roleName) => (
                <span
                  key={roleName}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[4px] bg-[#EEF2FF] border border-[#A5B4FC] text-[#4F46E5] text-[12px] font-medium"
                >
                  {roleName}
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        targetRoles: draft.targetRoles.filter((x) => x !== roleName),
                      })
                    }
                    className="cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="text-[16px] font-semibold text-[#0F172A]">
              Experience
            </h2>
            <div>
              <label className="block text-[12px] font-medium text-[#475569] mb-1">
                Total years of experience
              </label>
              <input
                type="number"
                min={0}
                max={30}
                value={draft.experienceYears}
                onChange={(e) =>
                  setDraft({
                    ...draft,
                    experienceYears: Math.max(0, Number(e.target.value)),
                  })
                }
                className="w-full h-9 px-3 rounded-[6px] border border-[#E2E8F0] text-[13px] text-[#0F172A] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Skills (1-10 ratings; highlight 7+ core skills) */}
      <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-5 cm-card-shadow space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <h2 className="text-[16px] font-semibold text-[#0F172A]">
              Skills &amp; Proficiency (1–10)
            </h2>
            <p className="text-[12px] text-[#64748B]">
              Core skills rated 7+ are highlighted and weighted higher in match scoring.
            </p>
          </div>
          <div className="relative w-full sm:w-56">
            <Search className="w-3.5 h-3.5 text-[#64748B] absolute left-2.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={skillQuery}
              onChange={(e) => setSkillQuery(e.target.value)}
              placeholder="Filter skills..."
              className="w-full h-8 pl-8 pr-2.5 rounded-[6px] border border-[#E2E8F0] text-[12px] focus:border-[#4F46E5] focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {filteredSkills.map((skill) => {
            const isCore = skill.rating >= 7;
            return (
              <div
                key={skill.name}
                className={`p-3 rounded-[6px] border space-y-2 ${
                  isCore
                    ? 'bg-[#EEF2FF]/60 border-[#A5B4FC]'
                    : 'bg-[#F8FAFC] border-[#E2E8F0]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[13px] font-semibold text-[#0F172A] flex items-center gap-1.5">
                    {isCore && (
                      <Star className="w-3.5 h-3.5 text-[#4F46E5] fill-current" />
                    )}
                    {skill.name}
                  </span>
                  <span
                    className={`px-1.5 py-0.5 rounded-[4px] text-[11px] font-bold ${
                      isCore
                        ? 'bg-[#4F46E5] text-white'
                        : 'bg-[#E2E8F0] text-[#475569]'
                    }`}
                  >
                    {skill.rating}/10
                  </span>
                </div>
                <input
                  type="range"
                  min={1}
                  max={10}
                  value={skill.rating}
                  onChange={(e) =>
                    updateSkillRating(skill.name, Number(e.target.value))
                  }
                  className="w-full accent-[#4F46E5] cursor-pointer"
                />
              </div>
            );
          })}
        </div>
      </section>

      {/* 4. Employment & Location */}
      <section className="bg-[#FFFFFF] border border-[#E2E8F0] rounded-[8px] p-5 cm-card-shadow space-y-4">
        <h2 className="text-[16px] font-semibold text-[#0F172A]">
          Employment &amp; Locations
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="space-y-3">
            <div>
              <span className="block text-[12px] font-medium text-[#475569] mb-1.5">
                Preferred Work Modes
              </span>
              <div className="flex flex-wrap gap-2">
                {WORK_MODES.map((wm) => {
                  const active = draft.preferredWorkModes.includes(wm);
                  return (
                    <button
                      key={wm}
                      type="button"
                      onClick={() => toggleWorkMode(wm)}
                      className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium cursor-pointer ${
                        active
                          ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                          : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569]'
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
                Employment Types
              </span>
              <div className="flex flex-wrap gap-2">
                {EMPLOYMENT_TYPES.map((et) => {
                  const active = draft.preferredEmploymentTypes.includes(et);
                  return (
                    <button
                      key={et}
                      type="button"
                      onClick={() => toggleEmployment(et)}
                      className={`h-8 px-3 rounded-[6px] border text-[13px] font-medium cursor-pointer ${
                        active
                          ? 'bg-[#EEF2FF] border-[#A5B4FC] text-[#4F46E5]'
                          : 'bg-[#FFFFFF] border-[#E2E8F0] text-[#475569]'
                      }`}
                    >
                      {et}
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-2.5">
            <span className="block text-[12px] font-medium text-[#475569]">
              Preferred Locations
            </span>
            <div className="relative">
              <MapPin className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={locQuery}
                onChange={(e) => setLocQuery(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') {
                    e.preventDefault();
                    addLocation(locQuery);
                  }
                }}
                placeholder="Add city or Remote..."
                className="w-full h-9 pl-9 pr-3 rounded-[6px] border border-[#E2E8F0] text-[13px] focus:border-[#4F46E5] focus:outline-none"
              />
            </div>
            {locQuery.trim() && (
              <div className="flex flex-wrap gap-1.5">
                {LOCATION_SUGGESTIONS.filter(
                  (l) =>
                    l.toLowerCase().includes(locQuery.toLowerCase()) &&
                    !draft.preferredLocations.includes(l)
                ).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => addLocation(l)}
                    className="h-7 px-2.5 rounded-[4px] border border-[#E2E8F0] bg-[#F8FAFC] text-[12px] text-[#0F172A] inline-flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3 h-3 text-[#4F46E5]" />
                    {l}
                  </button>
                ))}
              </div>
            )}
            <div className="flex flex-wrap gap-1.5">
              {draft.preferredLocations.map((loc) => (
                <span
                  key={loc}
                  className="inline-flex items-center gap-1.5 h-7 px-2.5 rounded-[4px] bg-[#F1F5F9] text-[#0F172A] text-[12px] font-medium"
                >
                  {loc}
                  <button
                    type="button"
                    onClick={() =>
                      setDraft({
                        ...draft,
                        preferredLocations: draft.preferredLocations.filter(
                          (x) => x !== loc
                        ),
                      })
                    }
                    className="text-[#64748B] hover:text-[#0F172A] cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Actions */}
      <div className="flex flex-wrap items-center justify-end gap-2.5 pb-6">
        <button
          type="button"
          onClick={onCancel}
          className="h-9 px-4 rounded-[6px] border border-[#E2E8F0] bg-[#FFFFFF] hover:bg-[#F8FAFC] text-[13px] font-medium text-[#475569] cursor-pointer"
        >
          Cancel
        </button>
        <button
          type="button"
          onClick={handleSave}
          className="h-9 px-4 rounded-[6px] bg-[#4F46E5] hover:bg-[#4338CA] text-white text-[13px] font-medium cursor-pointer transition-colors duration-150"
        >
          Save preferences
        </button>
        <button
          type="button"
          onClick={onViewMatches}
          className="h-9 px-4 rounded-[6px] border border-[#A5B4FC] bg-[#EEF2FF] hover:bg-[#E0E7FF] text-[#4F46E5] text-[13px] font-medium cursor-pointer"
        >
          View matches
        </button>
      </div>
    </div>
  );
};
