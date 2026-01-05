import { FileSearch, ArrowLeft } from 'lucide-react';

export const EmptyState = () => {
  return (
    <div className="h-full min-h-[400px] flex flex-col items-center justify-center text-center p-8">
      <div className="w-20 h-20 rounded-2xl bg-accent flex items-center justify-center mb-6">
        <FileSearch className="w-10 h-10 text-primary" />
      </div>
      <h3 className="text-xl font-semibold text-foreground mb-2">
        Ready to Analyze
      </h3>
      <p className="text-muted-foreground max-w-sm mb-6">
        Upload your resume and paste a job description to see how well your profile matches the requirements.
      </p>
      <div className="flex items-center gap-2 text-sm text-primary">
        <ArrowLeft className="w-4 h-4" />
        <span>Start by filling the input form</span>
      </div>
    </div>
  );
};
