import React from 'react';
import { TeamMember } from '../../data/teamMembers';

interface TeamCardProps {
  member: TeamMember;
}

export const TeamCard: React.FC<TeamCardProps> = ({ member }) => {
  return (
    <div className="bg-white rounded-3xl p-5 sm:p-6 border border-emerald-900/10 shadow-eco-card hover:shadow-eco-hover transition-all duration-200 flex flex-col items-center justify-between text-center h-full">
      <div className="flex flex-col items-center w-full">
        <span className="mb-3 px-2.5 py-1 rounded-full text-[11px] font-extrabold bg-eco-soft text-eco-forest border border-eco-leaf/30">
          {member.division}
        </span>

        {member.photoUrl ? (
          <img
            src={member.photoUrl}
            alt={member.name}
            className="w-16 h-16 rounded-2xl object-cover border-2 border-eco-leaf/30 mb-3"
          />
        ) : (
          <div
            className="w-16 h-16 rounded-2xl text-white font-extrabold text-xl flex items-center justify-center shadow-sm mb-3"
            style={{ backgroundColor: member.avatarColor }}
            aria-hidden="true"
          >
            {member.initials}
          </div>
        )}

        <h3 className="font-extrabold text-eco-forest text-base leading-snug min-h-[40px] flex items-center justify-center">
          <span>{member.name}</span>
        </h3>
        <span className="mt-1 px-2.5 py-0.5 rounded-full text-xs font-mono font-bold bg-slate-100 text-slate-600 border border-slate-200">
          NIM: {member.nimMasked}
        </span>
      </div>

      <div className="mt-4 pt-3.5 border-t border-slate-100 w-full flex-1 flex flex-col justify-between space-y-2">
        <div className="space-y-1.5">
          <p className="text-xs font-extrabold text-eco-secondary leading-snug">
            {member.roleTitle}
          </p>
          <p className="text-xs text-eco-muted leading-relaxed">
            {member.jobdesk}
          </p>
        </div>
        <p className="text-[11px] font-semibold text-eco-muted/80 pt-1">
          {member.academicInfo}
        </p>
      </div>
    </div>
  );
};
