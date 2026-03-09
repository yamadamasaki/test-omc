import { createContext, useContext } from 'react';
import { useDiagram } from '../hooks/useDiagram';

type DiagramContextValue = ReturnType<typeof useDiagram>;

const DiagramContext = createContext<DiagramContextValue | null>(null);

export function DiagramProvider({
  children,
  value,
}: {
  children: React.ReactNode;
  value: DiagramContextValue;
}) {
  return (
    <DiagramContext.Provider value={value}>
      {children}
    </DiagramContext.Provider>
  );
}

export function useDiagramContext(): DiagramContextValue {
  const ctx = useContext(DiagramContext);
  if (!ctx) {
    throw new Error('useDiagramContext must be used within DiagramProvider');
  }
  return ctx;
}
