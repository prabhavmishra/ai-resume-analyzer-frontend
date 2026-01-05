import { CheckCircle2, AlertCircle } from 'lucide-react';
import { SkillBadge } from './SkillBadge';

interface SkillComparisonProps {
  matchedSkills: string[];
  missingSkills: string[];
}

export const SkillComparison = ({ matchedSkills, missingSkills }: SkillComparisonProps) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      {/* Matched Skills */}
      <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-matched-bg flex items-center justify-center">
            <CheckCircle2 className="w-4 h-4 text-matched" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Matched Skills</h3>
            <p className="text-xs text-muted-foreground">{matchedSkills.length} skills found</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {matchedSkills.map((skill) => (
            <SkillBadge key={skill} skill={skill} variant="matched" />
          ))}
        </div>
      </div>

      {/* Missing Skills */}
      <div className="bg-card rounded-xl p-5 border border-border shadow-soft">
        <div className="flex items-center gap-2 mb-4">
          <div className="w-8 h-8 rounded-lg bg-missing-bg flex items-center justify-center">
            <AlertCircle className="w-4 h-4 text-missing" />
          </div>
          <div>
            <h3 className="font-semibold text-foreground">Missing Skills</h3>
            <p className="text-xs text-muted-foreground">{missingSkills.length} skills to add</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-2">
          {missingSkills.map((skill) => (
            <SkillBadge key={skill} skill={skill} variant="missing" />
          ))}
        </div>
      </div>
    </div>
  );
};
