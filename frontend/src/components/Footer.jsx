import { Link } from 'react-router-dom';
import Logo from './Logo';

export default function Footer() {
  return (
    <footer className="w-full py-12 bg-surface-container-lowest dark:bg-surface-dim border-t border-outline-variant/10 mt-auto">
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop flex flex-col md:flex-row justify-between items-center gap-4">
        <div className="space-y-2 text-center md:text-left">
          {/* Brand & Mission */}
          <div className="space-y-4">
            <Link to="/" className="inline-block hover-lift">
              <Logo className="h-8 w-auto text-on-surface" />
            </Link>
          </div>
          <p className="font-body-md text-body-md text-on-surface-variant">© 2024 Narayan Phukan. Built with MERN Stack.</p>
        </div>
        <div className="flex gap-8">
          <a className="font-body-md text-on-surface-variant hover:text-secondary transition-opacity" href="#">LinkedIn</a>
          <a className="font-body-md text-on-surface-variant hover:text-secondary transition-opacity" href="#">GitHub</a>
          <a className="font-body-md text-on-surface-variant hover:text-secondary transition-opacity" href="#">Twitter</a>
          <a className="font-body-md text-on-surface-variant hover:text-secondary transition-opacity" href="#">Email</a>
        </div>
      </div>
    </footer>
  );
}
