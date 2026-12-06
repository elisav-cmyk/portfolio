import React from 'react';

interface FooterProps {
  onNavigate?: (page: string) => void;
  onScrollToTop?: () => void;
}

// Three cells in the modular grid: who, where to go, how to reach me.
export const Footer: React.FC<FooterProps> = ({ onNavigate, onScrollToTop }) => {
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (onScrollToTop) onScrollToTop();
  };

  const handleNavigation = (e: React.MouseEvent, page: string) => {
    // Let Cmd-click, Ctrl-click and middle-click open a new tab.
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    if (onNavigate) {
      e.preventDefault();
      onNavigate(page);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const linkClass = 'py-1.5 text-small text-foreground no-underline hover:text-primary';

  return (
    <footer className="bg-background">
      <div className="shell pb-10">
        <div className="cells grid-cols-1 md:grid-cols-3">
          <div className="px-5 pt-6 pb-8">
            <p className="m-0 font-heading text-h3">Elisa Vargas</p>
            <p className="m-0 mt-2 text-small leading-relaxed text-muted-foreground">
              Director, Product Design
              <br />
              Adjunct Faculty, Northwestern University
            </p>
          </div>
          <nav aria-label="Footer" className="px-5 pt-6 pb-8 flex flex-col">
            <a href="/" onClick={(e) => handleNavigation(e, 'home')} className={linkClass}>Home</a>
            <a href="/work" onClick={(e) => handleNavigation(e, 'work')} className={linkClass}>Work</a>
            <a href="/leadership" onClick={(e) => handleNavigation(e, 'leadership')} className={linkClass}>Leadership</a>
            <a href="/impact" onClick={(e) => handleNavigation(e, 'impact')} className={linkClass}>Impact</a>
          </nav>
          <div className="px-5 pt-6 pb-8 flex flex-col">
            <span className="cell-label mb-1">Connect</span>
            <a href="mailto:elisa.vargas@gmail.com" className={linkClass}>Email</a>
            <a href="https://linkedin.com/in/elisavargas/" target="_blank" rel="noopener noreferrer" className={linkClass}>LinkedIn</a>
            <button type="button" onClick={handleScrollToTop} className={`${linkClass} text-left !text-primary bg-transparent border-0 p-0 cursor-pointer font-body`}>
              Back to the top ↑
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
