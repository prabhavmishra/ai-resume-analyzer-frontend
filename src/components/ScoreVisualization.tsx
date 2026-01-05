import { useMemo } from 'react';

interface ScoreVisualizationProps {
  score: number;
}

export const ScoreVisualization = ({ score }: ScoreVisualizationProps) => {
  const { strokeDashoffset, color, label } = useMemo(() => {
    const circumference = 283; // 2 * π * 45
    const offset = circumference - (score / 100) * circumference;
    
    let scoreColor: string;
    let scoreLabel: string;
    
    if (score >= 80) {
      scoreColor = 'hsl(var(--success))';
      scoreLabel = 'Excellent Match';
    } else if (score >= 60) {
      scoreColor = 'hsl(var(--primary))';
      scoreLabel = 'Good Match';
    } else if (score >= 40) {
      scoreColor = 'hsl(var(--warning))';
      scoreLabel = 'Needs Improvement';
    } else {
      scoreColor = 'hsl(var(--missing))';
      scoreLabel = 'Low Match';
    }
    
    return { strokeDashoffset: offset, color: scoreColor, label: scoreLabel };
  }, [score]);

  return (
    <div className="flex flex-col items-center justify-center p-6">
      <div className="relative w-40 h-40">
        {/* Background circle */}
        <svg className="w-full h-full transform -rotate-90">
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke="hsl(var(--border))"
            strokeWidth="12"
            fill="none"
          />
          {/* Progress circle */}
          <circle
            cx="80"
            cy="80"
            r="70"
            stroke={color}
            strokeWidth="12"
            fill="none"
            strokeLinecap="round"
            strokeDasharray="440"
            strokeDashoffset={strokeDashoffset}
            className="animate-score-fill transition-all duration-1000"
            style={{ 
              '--score-offset': strokeDashoffset,
              filter: `drop-shadow(0 0 8px ${color}40)`
            } as React.CSSProperties}
          />
        </svg>
        
        {/* Score text */}
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-4xl font-bold text-foreground">{score}</span>
          <span className="text-sm text-muted-foreground">Score</span>
        </div>
      </div>
      
      <div className="mt-4 text-center">
        <span 
          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-sm font-medium"
          style={{ backgroundColor: `${color}15`, color }}
        >
          {label}
        </span>
      </div>
    </div>
  );
};
