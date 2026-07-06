import { Link, useLocation } from 'react-router-dom';
import Logo from './Logo';

export default function TopNav() {
  const location = useLocation();

  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface-dim/80 backdrop-blur-xl border-b border-outline-variant/20 shadow-sm transition-all duration-300 ease-in-out">
      <div className="flex justify-between items-center h-16 px-gutter max-w-container-max mx-auto md:px-margin-desktop">
        <Link to="/" className="flex items-center gap-2 group hover-lift">
          <Logo className="h-8 w-auto text-on-surface" />
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8 font-label-sm text-label-sm">
          <Link className={`transition-colors hover:scale-105 duration-200 ${location.pathname === '/' ? 'text-primary dark:text-secondary-fixed border-b-2 border-primary pb-1' : 'text-on-surface-variant dark:text-on-surface-variant hover:text-primary'}`} to="/">
            Home
          </Link>
          <Link className={`transition-colors hover:scale-105 duration-200 ${location.pathname === '/projects' ? 'text-primary dark:text-secondary-fixed border-b-2 border-primary pb-1' : 'text-on-surface-variant dark:text-on-surface-variant hover:text-primary'}`} to="/projects">
            Projects
          </Link>
          <Link className={`transition-colors hover:scale-105 duration-200 ${location.pathname === '/skills' ? 'text-primary dark:text-secondary-fixed border-b-2 border-primary pb-1' : 'text-on-surface-variant dark:text-on-surface-variant hover:text-primary'}`} to="/skills">
            Skills
          </Link>
          <Link className={`transition-colors hover:scale-105 duration-200 ${location.pathname === '/contact' ? 'text-primary dark:text-secondary-fixed border-b-2 border-primary pb-1' : 'text-on-surface-variant dark:text-on-surface-variant hover:text-primary'}`} to="/contact">
            Contact
          </Link>
        </div>
        
        <div className="flex items-center gap-4">
          <Link to="/login" className="flex items-center justify-center p-2 rounded-full bg-primary/10 hover:bg-primary/20 text-primary transition-all group shadow-[0_0_15px_rgba(192,193,255,0.1)]" title="Admin Login">
            <span className="material-symbols-outlined group-hover:scale-110 transition-transform">account_circle</span>
          </Link>
          <button className="hidden md:flex items-center gap-2 bg-primary-container text-on-primary-container px-6 py-2 rounded-lg font-label-sm text-label-sm hover:opacity-90 active:scale-95 transition-all">
            <span className="material-symbols-outlined">terminal</span>
            Hire Me
          </button>
          <button className="md:hidden text-on-surface">
            <span className="material-symbols-outlined">menu</span>
          </button>
        </div>
      </div>
    </nav>
  );
}
