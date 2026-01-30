import React from 'react';
import { AlertTriangle, Clock, ArrowRight } from 'lucide-react';

interface ExpiringMember {
  id: string;
  memberId: string;
  memberName: string;
  memberNumber: string;
  email: string;
  planName: string;
  endDate: string;
  daysRemaining: number;
}

interface AlertCardProps {
  title: string;
  members: ExpiringMember[];
  onViewAll?: () => void;
  onViewMember?: (memberId: string) => void;
}

const AlertCard: React.FC<AlertCardProps> = ({
  title,
  members,
  onViewAll,
  onViewMember,
}) => {
  if (members.length === 0) {
    return null;
  }

  return (
    <div className="bg-[#1A1A1A] rounded-2xl border border-amber-500/20 overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between p-5 bg-amber-500/5 border-b border-amber-500/20">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/10 flex items-center justify-center">
            <AlertTriangle size={20} className="text-amber-500" />
          </div>
          <div>
            <h3 className="text-white font-bold">{title}</h3>
            <p className="text-amber-500 text-xs font-bold uppercase tracking-widest">
              {members.length} member{members.length !== 1 ? 's' : ''}
            </p>
          </div>
        </div>
        {onViewAll && (
          <button
            onClick={onViewAll}
            className="text-[#F97316] text-xs font-bold uppercase tracking-widest flex items-center gap-1 hover:gap-2 transition-all"
          >
            View All <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* List */}
      <div className="divide-y divide-white/5">
        {members.slice(0, 5).map((member) => (
          <div
            key={member.id}
            onClick={() => onViewMember?.(member.memberId)}
            className="p-4 hover:bg-white/5 cursor-pointer transition-colors"
          >
            <div className="flex items-center justify-between">
              <div>
                <p className="text-white font-bold">{member.memberName}</p>
                <p className="text-gray-500 text-xs">
                  {member.memberNumber} - {member.planName}
                </p>
              </div>
              <div className="text-right">
                <div
                  className={`flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-bold ${
                    member.daysRemaining <= 3
                      ? 'bg-red-500/10 text-red-500'
                      : 'bg-amber-500/10 text-amber-500'
                  }`}
                >
                  <Clock size={12} />
                  {member.daysRemaining} day{member.daysRemaining !== 1 ? 's' : ''}
                </div>
                <p className="text-gray-500 text-[10px] mt-1">
                  {new Date(member.endDate).toLocaleDateString()}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AlertCard;
