import { Briefcase, Code, GraduationCap, BarChart3 } from 'lucide-react';
import { AnalysisResult } from '@/hooks/useAnalysis';
import { ScoreVisualization } from './ScoreVisualization';
import { ScoreBreakdown } from './ScoreBreakdown';
import { SkillComparison } from './SkillComparison';
import { FeedbackCard } from './FeedbackCard';
import { SkillChart } from './SkillChart';

interface AnalysisPanelProps {
  result: AnalysisResult;
}

export const AnalysisPanel = ({ result }: AnalysisPanelProps) => {
  return (
    <div className="space-y-6 animate-fade-in">
      {/* Score Section - Main Score + Breakdown */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-card rounded-xl border border-border shadow-elevated">
          <div className="p-4 border-b border-border">
            <div className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5 text-primary" />
              <h2 className="text-lg font-semibold text-foreground">ATS Match Score</h2>
            </div>
          </div>
          <ScoreVisualization score={result.score} />
        </div>
        
        <ScoreBreakdown sectionScores={result.sectionScores} />
      </div>

      {/* Skill Comparison */}
      <SkillComparison 
        matchedSkills={result.matchedSkills} 
        missingSkills={result.missingSkills} 
      />

      {/* Chart & Feedback Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <SkillChart 
          matchedCount={result.matchedSkills.length} 
          missingCount={result.missingSkills.length} 
        />
        
        <div className="lg:col-span-2 space-y-4">
          <h3 className="font-semibold text-foreground flex items-center gap-2">
            <span className="w-1.5 h-5 bg-primary rounded-full"></span>
            Section Feedback
          </h3>
          <FeedbackCard 
            title="Experience" 
            feedback={result.feedback.experience}
            icon={Briefcase}
            iconColor="text-primary"
          />
          <FeedbackCard 
            title="Skills" 
            feedback={result.feedback.skills}
            icon={Code}
            iconColor="text-success"
          />
          <FeedbackCard 
            title="Education" 
            feedback={result.feedback.education}
            icon={GraduationCap}
            iconColor="text-warning"
          />
        </div>
      </div>
    </div>
  );
};
