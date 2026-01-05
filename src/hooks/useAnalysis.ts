import { useState, useCallback } from 'react';

export interface SectionScore {
  score: number;
  label: string;
  color: string;
}

export interface AnalysisResult {
  score: number;
  sectionScores: {
    experience: SectionScore;
    skills: SectionScore;
    education: SectionScore;
  };
  matchedSkills: string[];
  missingSkills: string[];
  feedback: {
    experience: string;
    skills: string;
    education: string;
  };
  keywords: {
    matched: string[];
    missing: string[];
  };
}

interface UseAnalysisReturn {
  isLoading: boolean;
  error: string | null;
  result: AnalysisResult | null;
  analyze: (file: File, jobDescription: string) => Promise<void>;
  reset: () => void;
}

const generateMockAnalysis = (jobDescription: string): AnalysisResult => {
  const jobKeywords = jobDescription.toLowerCase().match(/\b[a-z]{3,}\b/g) || [];
  const uniqueKeywords = [...new Set(jobKeywords)].slice(0, 20);
  
  const technicalSkills = [
    'React', 'TypeScript', 'JavaScript', 'Node.js', 'Python', 'AWS', 
    'Docker', 'Git', 'SQL', 'REST API', 'GraphQL', 'CI/CD', 'Agile',
    'CSS', 'HTML', 'MongoDB', 'PostgreSQL', 'Redis', 'Kubernetes'
  ];
  
  const matchedCount = Math.floor(Math.random() * 8) + 4;
  const missingCount = Math.floor(Math.random() * 6) + 2;
  
  const shuffled = [...technicalSkills].sort(() => Math.random() - 0.5);
  const matchedSkills = shuffled.slice(0, matchedCount);
  const missingSkills = shuffled.slice(matchedCount, matchedCount + missingCount);
  
  const score = Math.min(95, Math.max(45, Math.floor((matchedCount / (matchedCount + missingCount)) * 100) + Math.floor(Math.random() * 15)));
  
  // Generate individual section scores
  const experienceScore = Math.min(100, Math.max(40, score + Math.floor(Math.random() * 20) - 10));
  const skillsScore = Math.min(100, Math.max(35, score + Math.floor(Math.random() * 25) - 12));
  const educationScore = Math.min(100, Math.max(50, score + Math.floor(Math.random() * 15) - 5));

  const getScoreLabel = (s: number): string => {
    if (s >= 80) return 'Excellent';
    if (s >= 60) return 'Good';
    if (s >= 40) return 'Fair';
    return 'Needs Work';
  };
  
  const matchedKeywords = uniqueKeywords.slice(0, Math.floor(uniqueKeywords.length * 0.6));
  const missingKeywords = uniqueKeywords.slice(Math.floor(uniqueKeywords.length * 0.6));

  return {
    score,
    sectionScores: {
      experience: {
        score: experienceScore,
        label: getScoreLabel(experienceScore),
        color: experienceScore >= 70 ? 'primary' : experienceScore >= 50 ? 'warning' : 'missing'
      },
      skills: {
        score: skillsScore,
        label: getScoreLabel(skillsScore),
        color: skillsScore >= 70 ? 'success' : skillsScore >= 50 ? 'warning' : 'missing'
      },
      education: {
        score: educationScore,
        label: getScoreLabel(educationScore),
        color: educationScore >= 70 ? 'matched' : educationScore >= 50 ? 'warning' : 'missing'
      }
    },
    matchedSkills,
    missingSkills,
    feedback: {
      experience: score >= 70 
        ? "Your experience section demonstrates strong alignment with the role requirements. Consider quantifying your achievements with specific metrics to further strengthen your application."
        : "Your experience section could better highlight relevant accomplishments. Focus on adding specific examples that demonstrate the skills mentioned in the job description.",
      skills: matchedSkills.length >= 6
        ? "Your technical skills are well-matched to the position. Make sure these skills are also reflected in your work experience bullet points."
        : "Consider expanding your skills section to include more technologies mentioned in the job posting. Highlight any relevant projects or certifications.",
      education: "Your educational background meets the requirements. Consider adding relevant coursework, certifications, or online courses that align with the role."
    },
    keywords: {
      matched: matchedKeywords,
      missing: missingKeywords
    }
  };
};

export const useAnalysis = (): UseAnalysisReturn => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<AnalysisResult | null>(null);

  const analyze = useCallback(async (file: File, jobDescription: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      if (!file) {
        throw new Error('Please upload a resume file');
      }
      
      if (file.type !== 'application/pdf') {
        throw new Error('Please upload a PDF file');
      }

      if (jobDescription.trim().length < 50) {
        throw new Error('Job description must be at least 50 characters');
      }

      // Simulate API call with delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      const analysisResult = generateMockAnalysis(jobDescription);
      setResult(analysisResult);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Analysis failed. Please try again.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const reset = useCallback(() => {
    setResult(null);
    setError(null);
  }, []);

  return { isLoading, error, result, analyze, reset };
};
