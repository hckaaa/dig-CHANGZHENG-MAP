import { createContext, useContext, type ReactNode } from 'react';
import { useLearningProgress as useLearningProgressState } from '../hooks/useLearningProgress';

type LearningProgressContextValue = ReturnType<typeof useLearningProgressState>;

const LearningProgressContext = createContext<LearningProgressContextValue | null>(null);

export function LearningProgressProvider({ children }: { children: ReactNode }) {
  const value = useLearningProgressState();
  return (
    <LearningProgressContext.Provider value={value}>{children}</LearningProgressContext.Provider>
  );
}

export function useLearningProgress() {
  const ctx = useContext(LearningProgressContext);
  if (!ctx) {
    throw new Error('useLearningProgress must be used within a LearningProgressProvider');
  }
  return ctx;
}
