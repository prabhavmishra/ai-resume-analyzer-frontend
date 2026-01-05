import { Briefcase, Code, GraduationCap, TrendingUp } from 'lucide-react';
import { SectionScore } from '@/hooks/useAnalysis';

interface ScoreBreakdownProps {
  sectionScores: {
    experience: SectionScore;
    skills: SectionScore;
    education: SectionScore;
  };
}

interface ProgressBarProps {
  score: number;
  label: string;
  title: string;
  icon: React.ReactNode;
  colorClass: string;
  delay: number;
}

const getColorValues = (colorClass: string) => {
  const colors: Record<string, { bg: string; text: string; bar: string }> = {
    primary: { bg: 'hsl(var(--primary) / 0.1)', text: 'hsl(var(--primary))', bar: 'hsl(var(--primary))' },
    success: { bg: 'hsl(var(--success) / 0.1)', text: 'hsl(var(--success))', bar: 'hsl(var(--success))' },
    matched: { bg: 'hsl(var(--matched) / 0.1)', text: 'hsl(var(--matched))', bar: 'hsl(var(--matched))' },
    warning: { bg: 'hsl(var(--warning) / 0.1)', text: 'hsl(var(--warning))', bar: 'hsl(var(--warning))' },
    missing: { bg: 'hsl(var(--missing) / 0.1)', text: 'hsl(var(--missing))', bar: 'hsl(var(--missing))' },
  };
  return colors[colorClass] || colors.primary;
};

const ProgressBar = ({ score, label, title, icon, colorClass, delay }: ProgressBarProps) => {
  const colors = getColorValues(colorClass);
  
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          {icon}
          <span className="text-sm font-medium text-foreground">{title}</span>
        </div>
        <div className="flex items-center gap-2">
          <span 
            className="text-xs font-medium px-2 py-0.5 rounded-full"
            style={{ backgroundColor: colors.bg, color: colors.text }}
          >
            {label}
          </span>
          <span className="text-sm font-bold text-foreground w-10 text-right">{score}%</span>
        </div>
      </div>
      <div className="h-3 bg-muted rounded-full overflow-hidden">
        <div 
          className="h-full rounded-full transition-all duration-1000 ease-out"
          style={{ 
            width: `${score}%`,
            backgroundColor: colors.bar,
            animation: `progressFill 1.2s ease-out ${delay}ms forwards`,
            transform: 'translateX(-100%)'
          }}
        />
      </div>
    </div>
  );
};

export const ScoreBreakdown = ({ sectionScores }: ScoreBreakdownProps) => {
  const sections = [
    {
      key: 'experience',
      title: 'Experience',
      icon: <Briefcase className="w-4 h-4 text-primary" />,
      data: sectionScores.experience,
      delay: 100
    },
    {
      key: 'skills',
      title: 'Technical Skills',
      icon: <Code className="w-4 h-4 text-success" />,
      data: sectionScores.skills,
      delay: 250
    },
    {
      key: 'education',
      title: 'Education',
      icon: <GraduationCap className="w-4 h-4 text-warning" />,
      data: sectionScores.education,
      delay: 400
    }
  ];

  return (
    <div className="bg-card rounded-xl border border-border shadow-soft p-5">
      <div className="flex items-center gap-2 mb-5">
        <div className="w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
          <TrendingUp className="w-4 h-4 text-primary" />
        </div>
        <div>
          <h3 className="font-semibold text-foreground">Score Breakdown</h3>
          <p className="text-xs text-muted-foreground">Individual section analysis</p>
        </div>
      </div>
      
      <div className="space-y-5">
        {sections.map((section) => (
          <ProgressBar
            key={section.key}
            score={section.data.score}
            label={section.data.label}
            title={section.title}
            icon={section.icon}
            colorClass={section.data.color}
            delay={section.delay}
          />
        ))}
      </div>

      <style>{`
        @keyframes progressFill {
          from {
            transform: translateX(-100%);
          }
          to {
            transform: translateX(0);
          }
        }
      `}</style>
    </div>
  );
};
