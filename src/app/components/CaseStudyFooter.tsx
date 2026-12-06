import React from 'react';
import { caseStudyPath, isPlainClick, neighbors } from '../data/caseStudies';

interface CaseStudyFooterProps {
  currentProjectId: string;
  onNavigate?: (caseStudyId: string) => void;
}

// Previous and next case studies as two cells of the modular grid.
export const CaseStudyFooter: React.FC<CaseStudyFooterProps> = ({ currentProjectId, onNavigate }) => {
  const { previous, next } = neighbors(currentProjectId);

  const go = (id: string) => (e: React.MouseEvent) => {
    if (!onNavigate || !isPlainClick(e)) return;
    e.preventDefault();
    onNavigate(id);
  };

  const cell = 'group block px-5 pt-6 pb-7 no-underline text-foreground hover:bg-secondary transition-colors';

  return (
    <nav aria-label="More case studies" className="cells grid-cols-1 sm:grid-cols-2 mt-16">
      <a href={caseStudyPath(previous.id)} onClick={go(previous.id)} className={cell}>
        <span className="block text-small text-muted-foreground">← Previous</span>
        <span className="block mt-1.5 font-heading text-h3 group-hover:text-primary">{previous.title}</span>
      </a>
      <a href={caseStudyPath(next.id)} onClick={go(next.id)} className={`${cell} sm:text-right`}>
        <span className="block text-small text-muted-foreground">Next →</span>
        <span className="block mt-1.5 font-heading text-h3 group-hover:text-primary">{next.title}</span>
      </a>
    </nav>
  );
};
