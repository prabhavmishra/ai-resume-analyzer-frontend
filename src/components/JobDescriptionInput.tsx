import { Briefcase } from 'lucide-react';
import { Textarea } from '@/components/ui/textarea';

interface JobDescriptionInputProps {
  value: string;
  onChange: (value: string) => void;
  disabled?: boolean;
}

const MAX_CHARS = 5000;
const MIN_CHARS = 50;

export const JobDescriptionInput = ({ value, onChange, disabled }: JobDescriptionInputProps) => {
  const charCount = value.length;
  const isValid = charCount >= MIN_CHARS;
  const isNearLimit = charCount >= MAX_CHARS * 0.9;

  return (
    <div className="space-y-3">
      <label className="text-sm font-medium text-foreground flex items-center gap-2">
        <Briefcase className="w-4 h-4 text-primary" />
        Job Description
      </label>
      
      <div className="relative">
        <Textarea
          value={value}
          onChange={(e) => onChange(e.target.value.slice(0, MAX_CHARS))}
          placeholder="Paste the job description here to analyze how well your resume matches the requirements..."
          className={`
            min-h-[180px] resize-none bg-card border-border 
            focus:border-primary focus:ring-1 focus:ring-primary
            transition-all duration-200
            ${disabled ? 'opacity-50' : ''}
          `}
          disabled={disabled}
        />
        
        <div className="absolute bottom-3 right-3 flex items-center gap-2">
          {!isValid && charCount > 0 && (
            <span className="text-xs text-missing">
              Min {MIN_CHARS} chars
            </span>
          )}
          <span className={`
            text-xs font-medium px-2 py-0.5 rounded-full
            ${isNearLimit ? 'bg-warning/10 text-warning' : 'bg-muted text-muted-foreground'}
          `}>
            {charCount.toLocaleString()} / {MAX_CHARS.toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );
};
