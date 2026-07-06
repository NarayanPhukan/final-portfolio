import { useState, useEffect } from 'react';

// Skills array will be fetched from API

export default function Skills() {
  const [isFetching, setIsFetching] = useState(false);
  const [skills, setSkills] = useState([]);

  useEffect(() => {
    fetch('https://final-portfolio-beryl-two.vercel.app/api/skills')
      .then(res => res.json())
      .then(data => {
        setSkills(data.filter(s => s.is_visible !== false));
      })
      .catch(err => console.error(err));
  }, []);

  const handleFetchClick = () => {
    setIsFetching(true);
    setTimeout(() => {
      window.scrollTo({ top: document.body.scrollHeight, behavior: 'smooth' });
      setIsFetching(false);
    }, 1000);
  };

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex-1 relative">
      {/* Header Section */}
      <section className="mb-16">
        <div className="flex flex-col gap-4">
          <span className="font-label-sm text-label-sm text-secondary uppercase tracking-[0.2em]">Full Stack Capabilities</span>
          <h1 className="font-display-lg text-display-lg-mobile md:text-display-lg text-glow text-on-surface">Technical Arsenal</h1>
          <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl leading-relaxed">
            A curated collection of technologies I've mastered to build scalable, high-performance web applications and robust system architectures.
          </p>
        </div>
      </section>

      {/* Dynamic Skills Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-gutter">
        {skills.map((skill) => (
          <div key={skill.id || skill.name} className="glass-card p-6 rounded-xl group relative overflow-hidden">
            <div className="flex justify-between items-start mb-6">
              <div className={`w-12 h-12 rounded-lg bg-${skill.color || 'primary'}/10 flex items-center justify-center border border-${skill.color || 'primary'}/20 text-${skill.color || 'primary'}`}>
                <span className="material-symbols-outlined text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
                  {skill.icon || 'star'}
                </span>
              </div>
              <span className={`font-label-sm text-label-sm bg-${skill.color || 'primary'}/10 text-${skill.color || 'primary'} px-3 py-1 rounded-full border border-${skill.color || 'primary'}/20`}>
                {skill.level}
              </span>
            </div>
            
            <h3 className="font-headline-md text-headline-md mb-2 text-on-surface">{skill.name}</h3>
            <p className="font-body-md text-body-md text-on-surface-variant mb-6 h-12 line-clamp-2">
              {skill.description || 'Proficient in this technology.'}
            </p>
            
            <div className="space-y-2 mt-auto">
              <div className="flex justify-between font-label-sm text-[11px] text-on-surface-variant/70 uppercase">
                <span>Proficiency</span>
                <span>{skill.proficiency || 50}%</span>
              </div>
              <div className="skill-progress-bar">
                <div 
                  className="skill-progress-fill transition-all duration-1000 ease-out" 
                  style={{ width: `${skill.proficiency || 50}%` }}
                ></div>
              </div>
            </div>
          </div>
        ))}

        {/* Loader Placeholder (Simulating dynamic growth) */}
        <div 
          onClick={handleFetchClick}
          className="border-2 border-dashed border-outline-variant/30 rounded-xl flex flex-col items-center justify-center p-6 text-on-surface-variant/40 hover:text-primary/60 hover:border-primary/40 transition-all cursor-pointer group"
        >
          {isFetching ? (
            <div className="animate-spin text-primary">
              <span className="material-symbols-outlined text-4xl">sync</span>
            </div>
          ) : (
            <span className="material-symbols-outlined text-4xl mb-2 group-hover:rotate-180 transition-transform duration-500">add_circle</span>
          )}
          <span className="font-label-sm text-label-sm uppercase tracking-wider mt-2">
            {isFetching ? 'Fetching DB...' : 'Sync more tools'}
          </span>
        </div>
      </section>

      {/* Detail Decorative Element */}
      <div className="mt-20 pt-10 border-t border-outline-variant/20 flex flex-wrap gap-x-12 gap-y-6 opacity-60">
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary">verified</span>
          <span className="font-label-sm text-label-sm text-on-surface">Google Cloud Certified</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary">verified</span>
          <span className="font-label-sm text-label-sm text-on-surface">AWS Architect</span>
        </div>
        <div className="flex items-center gap-3">
          <span className="material-symbols-outlined text-secondary">verified</span>
          <span className="font-label-sm text-label-sm text-on-surface">MERN Specialist</span>
        </div>
      </div>
    </main>
  );
}
