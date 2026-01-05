import { FileSearch, Sparkles } from 'lucide-react';

export const Header = () => {
  return (
    <header className="border-b border-border bg-card/80 backdrop-blur-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary flex items-center justify-center shadow-soft">
            <FileSearch className="w-5 h-5 text-primary-foreground" />
          </div>
          <div>
            <h1 className="text-xl font-semibold text-foreground flex items-center gap-2">
              Resume Analyzer
              <Sparkles className="w-4 h-4 text-primary" />
            </h1>
            <p className="text-xs text-muted-foreground">AI-Powered ATS Analysis</p>
          </div>
        </div>
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent">
          <span className="w-2 h-2 rounded-full bg-success animate-pulse-soft"></span>
          <span className="text-xs font-medium text-accent-foreground">Demo Mode</span>
        </div>
      </div>
    </header>
  );
};
