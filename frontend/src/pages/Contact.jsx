import { useState, useEffect } from 'react';

export default function Contact() {
  const [status, setStatus] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      const orbs = document.querySelectorAll('.glow-orb');
      const x = e.clientX / window.innerWidth;
      const y = e.clientY / window.innerHeight;
      
      orbs.forEach((orb, i) => {
          const speed = (i + 1) * 20;
          orb.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
      });
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setStatus('Syncing with secure server...');
    
    setTimeout(() => {
      setStatus('Message successfully transmitted.');
      e.target.reset();
      
      setTimeout(() => {
        setStatus('');
        setIsSubmitting(false);
      }, 5000);
    }, 1500);
  };

  return (
    <main className="flex-grow pt-32 pb-section-gap relative grid-pattern overflow-hidden">
      {/* Atmospheric Orbs */}
      <div className="glow-orb bg-primary top-20 -left-20 transition-transform duration-100 ease-out"></div>
      <div className="glow-orb bg-secondary bottom-40 -right-20 transition-transform duration-100 ease-out"></div>
      
      <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
        {/* Hero Header */}
        <div className="mb-16 text-center md:text-left">
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg gradient-text mb-4">
            Start a Conversation
          </h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl">
            I'm currently available for freelance projects and full-time engineering roles. 
            Let's discuss how we can build something exceptional together.
          </p>
        </div>
        
        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Info */}
          <div className="lg:col-span-5 space-y-12">
            <div>
              <h2 className="font-headline-md text-headline-md text-primary mb-6">Get in Touch</h2>
              <div className="space-y-6">
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary border border-outline-variant/30 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">mail</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Email</p>
                    <p className="font-body-lg text-body-lg font-medium text-on-surface">narayan@np.dev</p>
                  </div>
                </div>
                
                <div className="flex items-start gap-4 group">
                  <div className="w-12 h-12 rounded-lg bg-surface-container-high flex items-center justify-center text-secondary border border-outline-variant/30 group-hover:scale-110 transition-transform">
                    <span className="material-symbols-outlined">location_on</span>
                  </div>
                  <div>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">Location</p>
                    <p className="font-body-lg text-body-lg font-medium text-on-surface">Guwahati, India</p>
                  </div>
                </div>
              </div>
            </div>
            
            <div>
              <h2 className="font-headline-md text-headline-md text-primary mb-6">Social Ecosystem</h2>
              <div className="flex flex-wrap gap-4">
                <a className="flex items-center gap-3 px-6 py-3 rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary/50 hover:bg-surface-container-high transition-all group" href="#">
                  <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-secondary">LinkedIn</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary">open_in_new</span>
                </a>
                <a className="flex items-center gap-3 px-6 py-3 rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary/50 hover:bg-surface-container-high transition-all group" href="#">
                  <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-secondary">GitHub</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary">code</span>
                </a>
                <a className="flex items-center gap-3 px-6 py-3 rounded-xl bg-surface-container-low border border-outline-variant/20 hover:border-secondary/50 hover:bg-surface-container-high transition-all group" href="#">
                  <span className="font-label-sm text-label-sm text-on-surface-variant group-hover:text-secondary">Twitter</span>
                  <span className="material-symbols-outlined text-on-surface-variant group-hover:text-secondary">share</span>
                </a>
              </div>
            </div>
            
            <div className="p-8 glass-card rounded-2xl border-l-4 border-secondary">
              <p className="font-body-md text-body-md italic text-on-surface-variant">
                "I believe in the synergy of clean code and compelling design. Whether it's a technical consultation or a creative partnership, I'm eager to explore high-impact opportunities."
              </p>
              <p className="mt-4 font-label-sm text-label-sm text-primary">— Narayan Phukan</p>
            </div>
          </div>
          
          {/* Right Column: Form */}
          <div className="lg:col-span-7">
            <form onSubmit={handleSubmit} className="glass-card p-8 md:p-12 rounded-3xl space-y-8 shadow-2xl relative overflow-hidden" id="contactForm">
              {/* Decorative glow */}
              <div className="absolute -top-24 -right-24 w-48 h-48 bg-primary/10 blur-3xl rounded-full"></div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-2">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-widest" htmlFor="name">Full Name</label>
                  <input className="w-full bg-surface-container-lowest/50 border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-md text-body-md" id="name" name="name" placeholder="Jane Doe" required type="text"/>
                </div>
                <div className="space-y-2">
                  <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-widest" htmlFor="email">Email Address</label>
                  <input className="w-full bg-surface-container-lowest/50 border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-md text-body-md" id="email" name="email" placeholder="jane@example.com" required type="email"/>
                </div>
              </div>
              
              <div className="space-y-2 relative z-10">
                <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-widest" htmlFor="subject">Subject</label>
                <input className="w-full bg-surface-container-lowest/50 border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-md text-body-md" id="subject" name="subject" placeholder="Project Collaboration Inquiry" required type="text"/>
              </div>
              
              <div className="space-y-2 relative z-10">
                <label className="font-label-sm text-label-sm text-on-surface-variant block uppercase tracking-widest" htmlFor="message">Message</label>
                <textarea className="w-full bg-surface-container-lowest/50 border border-outline-variant/30 rounded-xl px-4 py-4 text-on-surface focus:border-primary focus:ring-1 focus:ring-primary outline-none transition-all font-body-md text-body-md resize-none" id="message" name="message" placeholder="Tell me about your vision..." required rows="5"></textarea>
              </div>
              
              <button 
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-primary-container text-on-primary-container h-16 rounded-xl flex items-center justify-center gap-3 font-headline-md text-headline-md hover:brightness-110 active:scale-[0.98] transition-all group relative z-10 disabled:opacity-80 disabled:cursor-not-allowed"
              >
                Send Message
                <span className="material-symbols-outlined group-hover:translate-x-2 transition-transform">send</span>
              </button>
              
              {status && (
                <div className={`text-center font-body-md text-body-md pt-4 ${status.includes('successfully') ? 'text-secondary' : 'animate-pulse text-on-surface-variant'}`}>
                  {status}
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
      
      {/* Map Section (Asymmetric Aesthetic) */}
      <section className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop py-section-gap relative z-10">
        <div className="glass-card rounded-3xl overflow-hidden h-[400px] relative border border-outline-variant/20">
          <div className="absolute inset-0 bg-cover bg-center grayscale opacity-50 contrast-125" style={{backgroundImage: "url('https://lh3.googleusercontent.com/aida-public/AB6AXuDuSIiVHri6X9r8h6v1tG9Pik7dAsJOw7y2c6pvJNCtARhUhViu7lv3L3K10AwsHhQu-SkBiQ90AXg6n-6E6uijRjFPHJ5KLwKB76KhtP1yZF0TPnH_Q93JSwzByjZygNcrIliu9lwLyMF8zdgJ1ADlX_FxePq_mK72KpH0FXHuVJp7TP5gwLwyjB3Xm2pT_zkmNQDOVXDb2Yk-qpNtv5-bCwTrJkleaJFdj_Nz9_7J7JdGACi8XMV08KDHHoHdbPF7glRvzvxEgKA')"}}></div>
          <div className="absolute inset-0 bg-gradient-to-t from-background via-transparent to-transparent"></div>
          <div className="absolute bottom-8 left-8 p-6 glass-card rounded-2xl border border-white/5">
            <h3 className="font-headline-md text-headline-md text-secondary">Base of Operations</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mt-2">Guwahati, Assam, India (GMT+5:30)</p>
          </div>
        </div>
      </section>
    </main>
  );
}
