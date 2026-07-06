import { useEffect, useState } from 'react';

export default function Home() {
  const [profile, setProfile] = useState({});
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [highlights, setHighlights] = useState([]);

  useEffect(() => {
    fetch('https://final-portfolio-beryl-two.vercel.app/api/profile')
      .then(res => res.json())
      .then(data => setProfile(data))
      .catch(console.error);
      
    fetch('https://final-portfolio-beryl-two.vercel.app/api/projects')
      .then(res => res.json())
      .then(data => setProjects(data.slice(0, 3)))
      .catch(console.error);

    fetch('https://final-portfolio-beryl-two.vercel.app/api/skills')
      .then(res => res.json())
      .then(data => setSkills(data.filter(s => s.is_visible).slice(0, 8)))
      .catch(console.error);

    fetch('https://final-portfolio-beryl-two.vercel.app/api/highlights')
      .then(res => res.json())
      .then(data => setHighlights(data))
      .catch(console.error);
  }, []);

  useEffect(() => {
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

    document.querySelectorAll('section').forEach(section => {
      section.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
      observer.observe(section);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Hero Section */}
      <header className="relative min-h-screen flex items-center pt-16 overflow-hidden">
        <div className="relative z-10 max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-primary/30 bg-primary/10 text-primary font-label-sm text-label-sm backdrop-blur-md">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
              </span>
              Available for Projects
            </div>
            <h1 className="font-display-lg-mobile md:font-display-lg text-display-lg-mobile md:text-display-lg text-on-surface tracking-tight leading-tight">
              Building the Future of Web with <span className="text-primary text-glow">MERN Stack</span>
            </h1>
            <p className="font-body-lg text-body-lg text-on-surface-variant max-w-xl">
              {profile.academic_status ? `${profile.academic_status} | Full-Stack Developer | Project Architect. I bridge the gap between complex engineering and elegant user experiences.` : 'B.Sc Computer Science Student | Full-Stack Developer | Project Architect. I bridge the gap between complex engineering and elegant user experiences.'}
            </p>
            <div className="flex flex-wrap gap-4 pt-4">
              <button className="px-8 py-4 bg-primary text-on-primary font-headline-md text-body-md rounded-xl hover:scale-105 active:scale-95 transition-all shadow-lg shadow-primary/20">
                View Portfolio
              </button>
              <button className="px-8 py-4 border border-outline-variant bg-surface-variant/20 backdrop-blur-md text-on-surface font-headline-md text-body-md rounded-xl hover:bg-surface-variant/40 active:scale-95 transition-all">
                Contact Me
              </button>
            </div>
          </div>
          <div className="hidden lg:block relative">
            <div className="absolute -inset-4 bg-gradient-to-tr from-primary/20 to-secondary/20 blur-3xl rounded-full"></div>
            <div className="relative aspect-square glass-card rounded-[2rem] overflow-hidden flex items-center justify-center p-8 animate-float">
              <img className="w-full h-full object-cover rounded-2xl grayscale hover:grayscale-0 transition-all duration-700" alt="A high-tech, futuristic portrait of a developer" src={profile.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuCumoa5m9moFDEPhs8ijdF0UumemNLWQmUOpV2h4h_PMRs-VG4MCaXZikk5uij31dfsNuyS24UBj_yNZK-CDY_U596TGeSE0tOfxAAwvic2q8lHIU-XORzjdhPpza7pjSsomXiQOySV4A5V6LDlL3pLDXEcVNRPDxHk0AIZTxrwRmYuk13eU-Bg6kB-Ott-UOlxkksIvQ38gTnA7LPaYmDwjfYT2BqO0veP7VY8Gm0Obwu-aozcJlqY14Jx6flK5on3NG5ejMWIqxU"} />
            </div>
          </div>
        </div>
      </header>

      {/* About Section */}
      <section className="py-section-gap" id="portfolio">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 space-y-4">
              <h2 className="font-label-sm text-label-sm text-secondary-fixed-dim uppercase tracking-[0.2em]">Academic Journey</h2>
              <h3 className="font-headline-md text-headline-md text-on-surface">Blending Theory with Implementation</h3>
            </div>
            <div className="md:col-span-7 space-y-6">
              <p className="font-body-lg text-body-lg text-on-surface-variant">
                {profile.bio || "Currently navigating my academic journey, my focus has been more than just lectures. I thrive at the intersection of academic rigor and real-world execution. My passion lies in architecting scalable systems using the MERN stack—transforming abstract problems into fluid, high-performance web applications."}
              </p>
              <div className="grid grid-cols-2 gap-4">
                {highlights.length > 0 ? highlights.map(highlight => (
                  <div key={highlight.id} className="p-6 glass-card rounded-xl">
                    <span className={`material-symbols-outlined text-${highlight.color || 'primary'} mb-2`}>{highlight.icon || 'star'}</span>
                    <h4 className="font-headline-md text-body-md text-on-surface">{highlight.title}</h4>
                    <p className="font-label-sm text-label-sm text-on-surface-variant">{highlight.subtitle}</p>
                  </div>
                )) : (
                  <div className="col-span-2 text-center py-8 text-on-surface-variant opacity-50 font-label-sm">No highlights to display.</div>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Projects (Bento Grid Style) */}
      <section className="py-section-gap bg-surface-container-low/30" id="projects">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="text-center mb-16">
            <h2 className="font-display-lg-mobile md:font-headline-md text-on-surface mb-4">Engineering Showcase</h2>
            <p className="font-body-md text-on-surface-variant max-w-2xl mx-auto">Selected works that demonstrate full-stack proficiency, responsive design, and clean code architecture.</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {projects.map(project => (
              <div key={project.id} className="glass-card rounded-2xl overflow-hidden flex flex-col group">
                <div className="h-48 overflow-hidden relative flex items-center justify-center bg-surface-variant/30">
                  {project.image_url ? (
                    <img className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" alt={project.title} src={project.image_url} />
                  ) : (
                    <span className="material-symbols-outlined text-4xl text-on-surface-variant/50">image</span>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-surface-container-low/60 to-transparent"></div>
                </div>
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex gap-2 mb-4">
                    {project.tags && project.tags.slice(0, 2).map(tag => (
                      <span key={tag} className="px-2 py-0.5 rounded bg-white/10 backdrop-blur-md border border-white/10 text-on-surface-variant font-label-sm text-[10px] uppercase">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h4 className="font-headline-md text-headline-md text-on-surface mb-2">{project.title}</h4>
                  <p className="font-body-md text-on-surface-variant mb-6 flex-1 line-clamp-2">
                    {project.description || 'Project description goes here.'}
                  </p>
                  <a href={project.url || '#'} className="flex items-center justify-between w-full p-4 border border-outline-variant/30 rounded-lg bg-white/5 hover:bg-primary hover:text-on-primary transition-all font-label-sm backdrop-blur-sm">
                    {project.link_text || 'View Project'}
                    <span className="material-symbols-outlined">arrow_forward</span>
                  </a>
                </div>
              </div>
            ))}
            {projects.length === 0 && (
               <div className="col-span-3 text-center py-12 text-on-surface-variant">Fetching projects...</div>
            )}
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-section-gap" id="skills">
        <div className="max-w-container-max mx-auto px-margin-mobile md:px-margin-desktop">
          <div className="flex flex-col lg:flex-row gap-16">
            <div className="lg:w-1/3">
              <h2 className="font-display-lg-mobile text-on-surface mb-6">Technical Arsenal</h2>
              <p className="font-body-md text-on-surface-variant mb-8">
                My stack is built around performance, scalability, and maintainability. I constantly evolve my toolkit to match industry standards and emerging paradigms.
              </p>
              <div className="flex items-center gap-4 p-4 rounded-xl border border-primary/20 bg-primary/10 backdrop-blur-md">
                <span className="material-symbols-outlined text-primary text-3xl">auto_fix_high</span>
                <div>
                  <p className="font-headline-md text-body-md text-primary">Always Learning</p>
                  <p className="font-label-sm text-label-sm text-on-surface-variant">Currently exploring AI integration with React.</p>
                </div>
              </div>
            </div>
            <div className="lg:w-2/3 grid grid-cols-2 md:grid-cols-4 gap-4">
              {skills.map(skill => (
                <div key={skill.id || skill.name} className="glass-card p-6 flex flex-col items-center justify-center text-center rounded-2xl group">
                  <div className={`w-12 h-12 flex items-center justify-center rounded-full bg-white/5 border border-white/10 mb-4 group-hover:bg-${skill.color || 'primary'} transition-colors`}>
                    <span className={`material-symbols-outlined text-on-surface group-hover:text-on-${skill.color || 'primary'}`}>
                      {skill.icon || 'star'}
                    </span>
                  </div>
                  <span className="font-label-sm text-label-sm text-on-surface">{skill.name}</span>
                </div>
              ))}
              {skills.length === 0 && (
                <div className="col-span-4 text-center py-8 text-on-surface-variant">Fetching skills...</div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-section-gap px-margin-mobile" id="contact">
        <div className="max-w-[1000px] mx-auto glass-card rounded-[2.5rem] p-12 md:p-20 relative overflow-hidden text-center">
          <div className="absolute inset-0 bg-gradient-to-br from-primary/10 via-transparent to-secondary/10"></div>
          <div className="relative z-10 space-y-8">
            <h2 className="font-display-lg-mobile md:font-display-lg text-on-surface">Ready to start your next project?</h2>
            <p className="font-body-lg text-on-surface-variant max-w-xl mx-auto">
              I'm always looking for innovative projects and collaborations. Whether you have a question or just want to say hi, my inbox is always open.
            </p>
            <div className="flex flex-col md:flex-row justify-center gap-6">
              <a className="px-10 py-5 bg-primary text-on-primary rounded-2xl font-headline-md text-headline-md hover:shadow-2xl hover:shadow-primary/40 transition-all active:scale-95 flex items-center justify-center gap-3" href="mailto:contact@narayan.dev">
                <span className="material-symbols-outlined">mail</span>
                Send Email
              </a>
              <a className="px-10 py-5 border border-outline-variant bg-white/5 backdrop-blur-md rounded-2xl font-headline-md text-headline-md hover:bg-white/10 transition-all active:scale-95 flex items-center justify-center gap-3" href="#">
                <span className="material-symbols-outlined">description</span>
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
