# AI Resume Analyzer

A modern, single-page React application that analyzes resumes against job descriptions, providing ATS-style match scores, skill gap analysis, and structured feedback through an intuitive dashboard UI.

## Features

- **Resume Upload** - Drag-and-drop PDF upload with file validation
- **Job Description Input** - Controlled textarea with character counter and validation
- **ATS Match Score** - Animated circular progress indicator showing compatibility
- **Skill Analysis** - Visual comparison of matched vs. missing skills with color-coded badges
- **Section Feedback** - Detailed cards for Experience, Skills, and Education sections
- **Skill Distribution Chart** - Interactive pie chart visualization using Recharts
- **Responsive Design** - Fully responsive layout optimized for all screen sizes

## Tech Stack

- **React 18** - Modern React with hooks and functional components
- **TypeScript** - Type-safe development with full type coverage
- **Vite** - Fast development server and build tool
- **Tailwind CSS** - Utility-first styling with custom design system
- **Recharts** - Data visualization library for charts
- **Lucide React** - Beautiful, consistent icon library
- **shadcn/ui** - Accessible component primitives

## React Concepts Demonstrated

- **Custom Hooks** - `useAnalysis` encapsulates all analysis logic, loading states, and error handling
- **Controlled Components** - All form inputs managed through React state
- **Component Composition** - Reusable components with prop-based configuration
- **Derived State** - Button disabled states computed from form validity
- **Conditional Rendering** - Dynamic UI based on analysis state
- **Callback Memoization** - `useCallback` for optimized event handlers
- **TypeScript Interfaces** - Strongly typed props and state

## Project Structure

```
src/
├── components/
│   ├── Header.tsx           # App header with branding
│   ├── InputPanel.tsx       # Container for input components
│   ├── ResumeUpload.tsx     # Drag-drop file upload
│   ├── JobDescriptionInput.tsx # Textarea with validation
│   ├── AnalysisPanel.tsx    # Results container
│   ├── ScoreVisualization.tsx # Animated circular progress
│   ├── SkillComparison.tsx  # Matched/missing skills display
│   ├── SkillBadge.tsx       # Individual skill badge
│   ├── SkillChart.tsx       # Pie chart component
│   ├── FeedbackCard.tsx     # Reusable feedback section
│   ├── EmptyState.tsx       # Initial state placeholder
│   └── ErrorMessage.tsx     # Error display component
├── hooks/
│   └── useAnalysis.ts       # Custom hook for analysis logic
├── pages/
│   └── Index.tsx            # Main application page
└── index.css                # Design system tokens
```

## Getting Started

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build
```

## Design System

The application uses a custom design system with:
- **Primary**: Teal/cyan for actions and highlights
- **Success/Matched**: Green for positive indicators
- **Missing**: Rose for skills to improve
- **Semantic tokens**: All colors defined as CSS variables for consistency

## Demo Mode

The analyzer runs in demo mode with simulated analysis results. The mock analysis generates realistic:
- Match scores (45-95%)
- Skill comparisons based on common tech skills
- Context-aware feedback messages

---

Built to demonstrate frontend engineering excellence with React, TypeScript, and modern web development practices.
# ai-resume-analyzer-frontend
