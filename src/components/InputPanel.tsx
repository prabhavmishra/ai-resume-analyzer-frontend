import { Loader2, Sparkles, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { ResumeUpload } from './ResumeUpload';
import { JobDescriptionInput } from './JobDescriptionInput';

interface InputPanelProps {
  file: File | null;
  jobDescription: string;
  isLoading: boolean;
  hasResult: boolean;
  onFileChange: (file: File | null) => void;
  onJobDescriptionChange: (value: string) => void;
  onAnalyze: () => void;
  onReset: () => void;
}

export const InputPanel = ({
  file,
  jobDescription,
  isLoading,
  hasResult,
  onFileChange,
  onJobDescriptionChange,
  onAnalyze,
  onReset
}: InputPanelProps) => {
  const isValid = file && jobDescription.trim().length >= 50;

  return (
    <div className="bg-card rounded-xl border border-border shadow-elevated p-6 space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-semibold text-foreground">Input Details</h2>
        {hasResult && (
          <Button
            variant="ghost"
            size="sm"
            onClick={onReset}
            className="text-muted-foreground hover:text-foreground"
          >
            <RotateCcw className="w-4 h-4 mr-1.5" />
            Reset
          </Button>
        )}
      </div>

      <ResumeUpload 
        file={file} 
        onFileChange={onFileChange}
        disabled={isLoading}
      />
      
      <JobDescriptionInput 
        value={jobDescription}
        onChange={onJobDescriptionChange}
        disabled={isLoading}
      />

      <Button
        onClick={onAnalyze}
        disabled={!isValid || isLoading}
        className="w-full h-12 text-base font-medium shadow-soft hover:shadow-elevated transition-all duration-300"
        size="lg"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-5 h-5 mr-2 animate-spin" />
            Analyzing Resume...
          </>
        ) : (
          <>
            <Sparkles className="w-5 h-5 mr-2" />
            Analyze Match
          </>
        )}
      </Button>

      {!isValid && !isLoading && (
        <p className="text-xs text-muted-foreground text-center">
          {!file && !jobDescription.trim() 
            ? 'Upload a resume and paste a job description to begin'
            : !file 
            ? 'Please upload your resume (PDF)'
            : 'Job description must be at least 50 characters'}
        </p>
      )}
    </div>
  );
};
