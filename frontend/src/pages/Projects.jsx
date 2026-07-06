import { useState, useEffect } from 'react';

// Projects array will be fetched from API

export default function Projects() {
  const [filter, setFilter] = useState('all');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    fetch('https://final-portfolio-beryl-two.vercel.app/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data))
      .catch(err => console.error(err));
  }, []);

  useEffect(() => {
    // Micro-interaction: Smooth Reveal on Scroll
    const observerOptions = {
      threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100', 'translate-y-0');
          entry.target.classList.remove('opacity-0', 'translate-y-10');
        }
      });
    }, observerOptions);

    document.querySelectorAll('.project-card').forEach(card => {
      card.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(card);
    });

    return () => observer.disconnect();
  }, [filter, projects]); // Re-observe when filter or projects changes

  const filteredProjects = projects.filter(
    p => filter === 'all' || p.category === filter
  );

  return (
    <main className="pt-32 pb-section-gap px-margin-mobile md:px-margin-desktop max-w-container-max mx-auto flex-1">
      {/* Hero & Filters */}
      <section className="mb-16">
        <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg mb-6 text-on-surface">
          Engineering <span className="text-primary">Impactful</span> Solutions
        </h1>
        <p className="font-body-lg text-body-lg text-on-surface-variant max-w-2xl mb-10">
          A curated selection of MERN stack applications, ranging from high-concurrency backends to fluid, micro-interaction rich user interfaces.
        </p>
        
        <div className="flex flex-wrap gap-3 items-center">
          <button 
            onClick={() => setFilter('all')}
            className={`glass-chip px-6 py-2 rounded-full font-label-sm text-label-sm transition-all ${filter === 'all' ? 'active-filter' : 'text-on-surface-variant'}`}
          >
            All Projects
          </button>
          <button 
            onClick={() => setFilter('full-stack')}
            className={`glass-chip px-6 py-2 rounded-full font-label-sm text-label-sm transition-all ${filter === 'full-stack' ? 'active-filter' : 'text-on-surface-variant'}`}
          >
            Full-Stack
          </button>
          <button 
            onClick={() => setFilter('ui-ux')}
            className={`glass-chip px-6 py-2 rounded-full font-label-sm text-label-sm transition-all ${filter === 'ui-ux' ? 'active-filter' : 'text-on-surface-variant'}`}
          >
            UI/UX
          </button>
          <button 
            onClick={() => setFilter('backend')}
            className={`glass-chip px-6 py-2 rounded-full font-label-sm text-label-sm transition-all ${filter === 'backend' ? 'active-filter' : 'text-on-surface-variant'}`}
          >
            Backend
          </button>
        </div>
      </section>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {filteredProjects.map((project) => (
          <article 
            key={project.id} 
            className="project-card glass-card flex flex-col rounded-xl overflow-hidden group"
          >
            <div className="relative h-56 overflow-hidden bg-surface-variant/30 flex items-center justify-center">
              {project.image_url ? (
                <img 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" 
                  src={project.image_url} 
                />
              ) : (
                <span className="material-symbols-outlined text-4xl text-on-surface-variant/50">image</span>
              )}
              <div className="shimmer-overlay"></div>
              
              {project.badge_text && (
                <div className="absolute top-4 right-4 flex gap-2">
                  <span className={`bg-${project.badge_color || 'primary'}/20 backdrop-blur-md text-${project.badge_color || 'primary'} font-label-sm text-[10px] px-2 py-1 rounded border border-${project.badge_color || 'primary'}/30`}>
                    {project.badge_text}
                  </span>
                </div>
              )}
            </div>
            
            <div className="p-6 flex flex-col flex-grow">
              <h3 className="font-headline-md text-headline-md text-primary mb-2">{project.title}</h3>
              <p className="font-body-md text-body-md text-on-surface-variant mb-6 line-clamp-3">
                {project.description || 'No description available for this project.'}
              </p>
              
              <div className="flex flex-wrap gap-2 mb-8 mt-auto">
                {project.tags && project.tags.map(tag => (
                  <span key={tag} className="font-label-sm text-[11px] text-secondary bg-secondary/10 px-2 py-0.5 rounded border border-secondary/20">
                    {tag}
                  </span>
                ))}
              </div>
              
              <div className="mt-auto flex justify-between items-center">
                <a className="flex items-center gap-2 text-primary font-label-sm hover:underline" href={project.url || '#'}>
                  {project.link_text || 'View Project'} <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </a>
                <div className="flex gap-3">
                  {project.category === 'full-stack' && (
                    <>
                      <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">link</span>
                      <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">code</span>
                    </>
                  )}
                  {project.category === 'ui-ux' && (
                    <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">palette</span>
                  )}
                  {project.category === 'backend' && (
                    <span className="material-symbols-outlined text-on-surface-variant hover:text-primary cursor-pointer transition-colors">storage</span>
                  )}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </main>
  );
}
