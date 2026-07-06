import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Logo from '../components/Logo';

export default function Login() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    const email = e.target.email.value;
    const password = e.target.password.value;
    
    setIsLoading(true);
    setError('');
    
    // Mock login delay
    setTimeout(() => {
      setIsLoading(false);
      if (email === 'narayanphukan30@gmail.com' && password === 'Developer') {
        navigate('/admin');
      } else {
        setError('Invalid credentials. Access denied.');
      }
    }, 2000);
  };

  return (
    <div className="flex-1 w-full flex flex-col items-center justify-center relative overflow-hidden bg-background text-on-background font-body-md">
      {/* Decorative Elements */}
      <div className="absolute top-[-10%] left-[-5%] w-[40vw] h-[40vw] bg-primary/10 blur-[120px] rounded-full animate-float"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[30vw] h-[30vw] bg-secondary/10 blur-[100px] rounded-full animate-float" style={{ animationDelay: '-2s' }}></div>
      
      {/* Main Container */}
      <main className="relative z-10 w-full max-w-md px-margin-mobile">
        {/* Brand Identity */}
        <div className="mb-10 text-center flex flex-col items-center justify-center space-y-2">
          <Logo className="h-16 w-auto text-on-surface mb-2" />
          <p className="font-label-sm text-label-sm text-on-surface-variant uppercase tracking-widest">
            Internal Management Portal
          </p>
        </div>
        
        {/* Glass Login Card */}
        <div className="glass-card rounded-xl p-8 md:p-10 transition-all duration-300 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]">
          <header className="mb-8">
            <h2 className="font-headline-md text-headline-md text-on-surface mb-1">Welcome back</h2>
            <p className="font-body-md text-on-surface-variant">Enter your credentials to access the admin panel.</p>
          </header>
          
          <form className="space-y-6" onSubmit={handleLogin}>
            {/* Username Field */}
            <div className="space-y-2 group">
              <label className="font-label-sm text-label-sm text-on-surface-variant transition-colors group-focus-within:text-primary" htmlFor="email">
                USERNAME OR EMAIL
              </label>
              <div className="relative flex items-center input-glow rounded-lg bg-surface-container-lowest/40 border border-outline-variant/30 focus-within:border-primary transition-all duration-200">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant">person</span>
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 py-3 pl-12 pr-4 text-on-surface placeholder:text-outline/50 font-body-md" 
                  id="email" 
                  name="email" 
                  placeholder="admin@np.dev" 
                  type="text" 
                  required
                />
              </div>
            </div>
            
            {/* Password Field */}
            <div className="space-y-2 group">
              <div className="flex justify-between items-center">
                <label className="font-label-sm text-label-sm text-on-surface-variant transition-colors group-focus-within:text-primary" htmlFor="password">
                  PASSWORD
                </label>
                <a className="font-label-sm text-label-sm text-primary hover:text-secondary-fixed-dim transition-colors" href="#">Forgot?</a>
              </div>
              <div className="relative flex items-center input-glow rounded-lg bg-surface-container-lowest/40 border border-outline-variant/30 focus-within:border-primary transition-all duration-200">
                <span className="material-symbols-outlined absolute left-4 text-on-surface-variant">lock</span>
                <input 
                  className="w-full bg-transparent border-none focus:ring-0 py-3 pl-12 pr-12 text-on-surface placeholder:text-outline/50 font-body-md" 
                  id="password" 
                  name="password" 
                  placeholder="••••••••" 
                  type={showPassword ? 'text' : 'password'}
                  required
                />
                <button 
                  className="absolute right-4 text-on-surface-variant hover:text-on-surface transition-colors flex items-center" 
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>
            </div>
            
            {/* Remember Me */}
            <div className="flex items-center gap-3">
              <input 
                className="w-5 h-5 rounded border-outline-variant/30 bg-surface-container-lowest text-primary focus:ring-primary focus:ring-offset-background" 
                id="remember" 
                type="checkbox" 
              />
              <label className="font-body-md text-on-surface-variant cursor-pointer select-none" htmlFor="remember">
                Remember this session
              </label>
            </div>
            
            {/* Submit Button */}
            <button 
              className="login-btn-glow w-full py-4 bg-primary-container text-on-primary-container font-headline-md text-[18px] md:text-headline-md rounded-lg flex items-center justify-center gap-3 hover:bg-primary transition-all duration-300 active:scale-[0.98] mt-4 disabled:opacity-70 disabled:cursor-not-allowed" 
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? (
                <>
                  <svg className="animate-spin h-5 w-5 text-on-primary-container" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Authenticating...
                </>
              ) : (
                <>
                  Login to Dashboard
                  <span className="material-symbols-outlined">arrow_forward</span>
                </>
              )}
            </button>
            
            {error && (
              <div className="text-error bg-error/10 border border-error/20 p-3 rounded-lg text-sm font-bold text-center mt-4">
                {error}
              </div>
            )}
          </form>
          
          <footer className="mt-8 pt-6 border-t border-outline-variant/10 text-center">
            <p className="font-label-sm text-label-sm text-on-surface-variant">
              AUTHORIZED PERSONNEL ONLY
            </p>
          </footer>
        </div>
        
        {/* Help Link */}
        <div className="mt-8 text-center relative z-10">
          <a className="font-body-md text-on-surface-variant hover:text-on-surface transition-colors flex items-center justify-center gap-2 group" href="#">
            <span className="material-symbols-outlined text-[20px] group-hover:-translate-x-1 transition-transform">help</span>
            Need assistance?
          </a>
        </div>
      </main>
      
      {/* Global Footer Branding (Static) */}
      <div className="absolute bottom-8 w-full text-center pointer-events-none opacity-40 z-10">
        <p className="font-label-sm text-label-sm text-on-surface-variant">
          © 2024 Narayan Phukan. Built with MERN Stack.
        </p>
      </div>
    </div>
  );
}
