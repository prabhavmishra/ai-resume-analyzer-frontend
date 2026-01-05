import { useState, useCallback } from 'react';
import { Header } from '@/components/Header';
import { InputPanel } from '@/components/InputPanel';
import { AnalysisPanel } from '@/components/AnalysisPanel';
import { EmptyState } from '@/components/EmptyState';
import { ErrorMessage } from '@/components/ErrorMessage';
import { useAnalysis } from '@/hooks/useAnalysis';

const Index = () => {
  const [file, setFile] = useState<File | null>(null);
  const [jobDescription, setJobDescription] = useState('');
  
  const { isLoading, error, result, analyze, reset } = useAnalysis();

  const handleAnalyze = useCallback(() => {
    if (file && jobDescription.trim()) {
      analyze(file, jobDescription);
    }
  }, [file, jobDescription, analyze]);

  const handleReset = useCallback(() => {
    setFile(null);
    setJobDescription('');
    reset();
  }, [reset]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      <main className="container mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          {/* Left Panel - Inputs */}
          <div className="lg:col-span-4 lg:sticky lg:top-24 lg:self-start">
            <InputPanel
              file={file}
              jobDescription={jobDescription}
              isLoading={isLoading}
              hasResult={!!result}
              onFileChange={setFile}
              onJobDescriptionChange={setJobDescription}
              onAnalyze={handleAnalyze}
              onReset={handleReset}
            />
          </div>

          {/* Right Panel - Results */}
          <div className="lg:col-span-8">
            {error && (
              <div className="mb-6">
                <ErrorMessage message={error} onDismiss={reset} />
              </div>
            )}
            
            {result ? (
              <AnalysisPanel result={result} />
            ) : (
              <div className="bg-card rounded-xl border border-border shadow-soft">
                <EmptyState />
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border mt-16">
        <div className="container mx-auto px-4 py-6">
          <p className="text-center text-sm text-muted-foreground">
            AI Resume Analyzer — Demonstrating React, State Management & Data Visualization
          </p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
