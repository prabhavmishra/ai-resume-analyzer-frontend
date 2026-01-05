import { Check, X } from 'lucide-react';

interface SkillBadgeProps {
  skill: string;
  variant: 'matched' | 'missing';
}

export const SkillBadge = ({ skill, variant }: SkillBadgeProps) => {
  const isMatched = variant === 'matched';
  
  return (
    <span className={`
      inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-sm font-medium
      transition-all duration-200 hover:scale-105
      ${isMatched 
        ? 'bg-matched-bg text-matched border border-matched/20' 
        : 'bg-missing-bg text-missing border border-missing/20'
      }
    `}>
      {isMatched ? (
        <Check className="w-3.5 h-3.5" />
      ) : (
        <X className="w-3.5 h-3.5" />
      )}
      {skill}
    </span>
  );
};
