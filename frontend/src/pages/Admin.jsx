import { useState, useEffect } from 'react';
import Logo from '../components/Logo';

export default function Admin() {
  const [activeSection, setActiveSection] = useState('overview');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isSkillModalOpen, setIsSkillModalOpen] = useState(false);
  
  const [projects, setProjects] = useState([]);
  const [skills, setSkills] = useState([]);
  const [highlights, setHighlights] = useState([]);
  const [isHighlightModalOpen, setIsHighlightModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  
  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(''), 3000);
  };

  const [profile, setProfile] = useState({ display_name: 'Narayan Phukan', academic_status: 'B.Sc Semester 5', bio: 'MERN Stack Developer with a passion for building high-performance, scalable web applications. Currently pursuing B.Sc and exploring modern UI/UX paradigms and cloud infrastructure.', github_url: '', linkedin_url: '', twitter_url: '' });
  const [stats, setStats] = useState({ pageViews: 0, projectClicks: 0, sessionDuration: '00:00', inquiries: 0, trafficChart: [] });

  const fetchProjects = async () => {
    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/projects');
      const data = await res.json();
      setProjects(data);
    } catch (err) { console.error("Error fetching projects:", err); }
  };

  const fetchSkills = async () => {
    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/skills');
      const data = await res.json();
      setSkills(data);
    } catch (err) { console.error("Error fetching skills:", err); }
  };

  const fetchProfile = async () => {
    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/profile');
      const data = await res.json();
      if (data && Object.keys(data).length > 0) {
        setProfile(data);
      }
    } catch (err) { console.error("Error fetching profile:", err); }
  };

  const fetchStats = async () => {
    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/analytics/stats');
      const data = await res.json();
      setStats(data);
    } catch (err) { console.error("Error fetching stats:", err); }
  };

  const fetchHighlights = async () => {
    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/highlights');
      const data = await res.json();
      setHighlights(data);
    } catch (err) { console.error("Error fetching highlights:", err); }
  };

  const handleDeleteProject = async (id) => {
    if(!confirm("Are you sure you want to delete this project?")) return;
    try {
      await fetch(`https://final-portfolio-beryl-two.vercel.app/api/projects/${id}`, { method: 'DELETE' });
      fetchProjects();
    } catch (err) { console.error("Error deleting project:", err); }
  };

  const handleCreateProject = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newProject = {
      title: formData.get('title'),
      category: formData.get('category'),
      status: formData.get('status'),
      url: formData.get('url'),
      image_url: formData.get('image_url'),
      description: formData.get('description'),
      badge_text: formData.get('badge_text'),
      badge_color: formData.get('badge_color'),
      link_text: formData.get('link_text'),
      tags: formData.get('tags') ? formData.get('tags').split(',').map(t => t.trim()) : [],
    };
    try {
      await fetch('https://final-portfolio-beryl-two.vercel.app/api/projects', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newProject)
      });
      fetchProjects();
      setIsModalOpen(false);
    } catch (err) { console.error("Error creating project:", err); }
  };

  const handleDeleteSkill = async (id) => {
    if(!confirm("Are you sure you want to delete this skill?")) return;
    try {
      await fetch(`https://final-portfolio-beryl-two.vercel.app/api/skills/${id}`, { method: 'DELETE' });
      fetchSkills();
    } catch (err) { console.error("Error deleting skill:", err); }
  };

  const handleToggleSkillVisibility = async (id, currentVisibility) => {
    try {
      await fetch(`https://final-portfolio-beryl-two.vercel.app/api/skills/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ is_visible: !currentVisibility })
      });
      fetchSkills();
    } catch (err) { console.error("Error updating skill:", err); }
  };

  const handleCreateSkill = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newSkill = {
      name: formData.get('name'),
      level: formData.get('level'),
      is_visible: true,
      icon: formData.get('icon'),
      color: formData.get('color'),
      proficiency: parseInt(formData.get('proficiency'), 10) || 50,
      description: formData.get('description')
    };
    try {
      await fetch('https://final-portfolio-beryl-two.vercel.app/api/skills', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newSkill)
      });
      fetchSkills();
      setIsSkillModalOpen(false);
    } catch (err) { console.error("Error creating skill:", err); }
  };

  const handleDeleteHighlight = async (id) => {
    if(!confirm("Are you sure you want to delete this highlight?")) return;
    try {
      await fetch(`https://final-portfolio-beryl-two.vercel.app/api/highlights/${id}`, { method: 'DELETE' });
      fetchHighlights();
    } catch (err) { console.error("Error deleting highlight:", err); }
  };

  const handleCreateHighlight = async (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const newHighlight = {
      title: formData.get('title'),
      subtitle: formData.get('subtitle'),
      icon: formData.get('icon'),
      color: formData.get('color')
    };
    try {
      await fetch('https://final-portfolio-beryl-two.vercel.app/api/highlights', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newHighlight)
      });
      fetchHighlights();
      setIsHighlightModalOpen(false);
    } catch (err) { console.error("Error creating highlight:", err); }
  };

  const handleUpdateProfile = async () => {
    try {
      await fetch('https://final-portfolio-beryl-two.vercel.app/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(profile)
      });
      showToast("Profile settings saved successfully!");
    } catch (err) { console.error("Error updating profile:", err); }
  };

  const handlePhotoChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('image', file);

    try {
      const res = await fetch('https://final-portfolio-beryl-two.vercel.app/api/upload', {
        method: 'POST',
        body: formData
      });
      const data = await res.json();
      if (data.url) {
        const updatedProfile = { ...profile, avatar_url: data.url };
        setProfile(updatedProfile);
        
        await fetch('https://final-portfolio-beryl-two.vercel.app/api/profile', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(updatedProfile)
        });
        showToast("Profile photo updated!");
      }
    } catch (err) {
      console.error("Error uploading photo:", err);
    }
  };

  const handlePhotoRemove = async () => {
    const updatedProfile = { ...profile, avatar_url: "" };
    setProfile(updatedProfile);
    try {
      await fetch('https://final-portfolio-beryl-two.vercel.app/api/profile', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updatedProfile)
      });
      showToast("Profile photo removed!");
    } catch (err) { console.error("Error removing photo:", err); }
  };

  useEffect(() => {
    fetchProjects();
    fetchSkills();
    fetchProfile();
    fetchStats();
    fetchHighlights();
  }, []);

  const getPageTitle = () => {
    switch (activeSection) {
      case 'overview': return 'Dashboard';
      case 'manage-projects': return 'Project Repository';
      case 'skills': return 'Skills Stack';
      case 'highlights': return 'Highlights & Achievements';
      case 'profile-settings': return 'Profile Settings';
      case 'analytics': return 'Analytics Insights';
      default: return 'Dashboard';
    }
  };

  return (
    <div className="flex h-screen bg-surface-dim overflow-hidden font-body-md text-on-surface relative">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="absolute top-8 right-8 z-[200] bg-secondary text-on-secondary px-6 py-3 rounded-lg font-bold shadow-2xl flex items-center gap-3 animate-in slide-in-from-top-4 duration-300">
          <span className="material-symbols-outlined">check_circle</span>
          {toastMessage}
        </div>
      )}

      {/* Sidebar Navigation Shell */}
      <aside className="w-64 fixed left-0 top-0 h-screen glass-sidebar flex flex-col py-8 z-50">
        <div className="px-6 mb-12">
          <Logo className="h-10 w-auto text-on-surface mb-2 -ml-2" />
          <p className="font-label-sm text-[11px] text-on-surface-variant/60 uppercase tracking-widest">Admin Control Center</p>
        </div>
        
        <nav className="flex-1 space-y-1">
          <button 
            onClick={() => setActiveSection('overview')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'overview' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">dashboard</span>
            <span className="font-label-sm text-sm">Dashboard</span>
          </button>
          
          <button 
            onClick={() => setActiveSection('manage-projects')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'manage-projects' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">folder_special</span>
            <span className="font-label-sm text-sm">Projects</span>
          </button>

          <button 
            onClick={() => setActiveSection('skills')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'skills' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">award_star</span>
            <span className="font-label-sm text-sm">Skills Stack</span>
          </button>
          
          <button 
            onClick={() => setActiveSection('highlights')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'highlights' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">workspace_premium</span>
            <span className="font-label-sm text-sm">Highlights</span>
          </button>
          
          <button 
            onClick={() => setActiveSection('profile-settings')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'profile-settings' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">person_edit</span>
            <span className="font-label-sm text-sm">Profile</span>
          </button>
          
          <button 
            onClick={() => setActiveSection('analytics')}
            className={`w-full flex items-center gap-3 px-6 py-3.5 hover:text-on-surface hover:bg-surface-variant/20 transition-all duration-200 ${activeSection === 'analytics' ? 'text-primary nav-active' : 'text-on-surface-variant'}`}
          >
            <span className="material-symbols-outlined text-xl">monitoring</span>
            <span className="font-label-sm text-sm">Analytics</span>
          </button>
        </nav>
        
        <div className="px-6 mt-auto">
          <div className="flex items-center gap-3 mb-6 p-3 rounded-2xl bg-surface-container-high/20 border border-outline-variant/10">
            <img className="w-10 h-10 rounded-full border border-outline-variant/30" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBET5wWtkoTQtnJ-6lnLDQvkhpXPhYagUm_QsTCHqcu005Kgy9xLOFhDgy8NIa_JAV5bGH5kpNKEYXVm-DPylEuBadPi9FWNhgh92JmKtndgtMWsMuOwZ7TlVpij9zr5cscqFWTgUIN167O_mlGZKPN_NM-EZXjYbyz43oiXdJMA2jw31hBoGiwPU1Zu_zGyFoJ7rOlFNmBluZc5UgKzpYQP5vQ88hQZdp0lHG0nuCIETSUPQMLS7FvJJdpcg2CMUCuAsZRhqSSsfU" alt="Profile" />
            <div className="overflow-hidden text-left w-full">
              <p className="text-sm font-bold truncate text-on-surface">{profile.display_name}</p>
              <p className="text-[10px] text-on-surface-variant/70 truncate uppercase tracking-tighter">{profile.academic_status}</p>
            </div>
          </div>
          <button className="w-full py-3.5 rounded-xl border border-error/20 text-error font-bold text-xs uppercase tracking-widest hover:bg-error/10 transition-all flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-sm">logout</span>
            Sign Out
          </button>
        </div>
      </aside>

      {/* Main Content Canvas */}
      <main className="ml-64 flex-1 h-screen overflow-y-auto relative bg-surface-dim">
        <header className="sticky top-0 z-40 glass-header border-b border-outline-variant/10 px-margin-desktop py-5 flex justify-between items-center">
          <h2 className="font-headline-md text-2xl text-on-surface tracking-tight">{getPageTitle()}</h2>
          <div className="flex items-center gap-5">
            <button className="relative p-2 rounded-full hover:bg-surface-container-high/50 text-on-surface-variant transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full ring-2 ring-surface-dim"></span>
            </button>
            <div className="h-6 w-px bg-outline-variant/20"></div>
            <div className="flex items-center gap-2.5 bg-secondary-container/10 rounded-full px-4 py-1.5 border border-secondary/20">
              <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_8px_rgba(76,215,246,0.6)]"></span>
              <span className="text-[10px] font-label-sm uppercase tracking-widest text-secondary font-bold">System Live</span>
            </div>
          </div>
        </header>

        <div className="p-margin-desktop space-y-10 pb-20">
          {/* OVERVIEW SECTION */}
          {activeSection === 'overview' && (
            <section className="animate-in fade-in duration-700">
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-10">
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary">visibility</span>
                    </div>
                    <span className="text-secondary-fixed text-xs font-bold bg-secondary-container/20 px-2 py-0.5 rounded">+12%</span>
                  </div>
                  <p className="text-on-surface-variant font-label-sm uppercase tracking-widest text-[10px] mb-1">Total Page Views</p>
                  <h3 className="font-headline-md text-3xl tabular-nums">{stats.pageViews.toLocaleString()}</h3>
                </div>
                
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-secondary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-secondary">ads_click</span>
                    </div>
                    <span className="text-secondary-fixed text-xs font-bold bg-secondary-container/20 px-2 py-0.5 rounded">+5.4%</span>
                  </div>
                  <p className="text-on-surface-variant font-label-sm uppercase tracking-widest text-[10px] mb-1">Project Clicks</p>
                  <h3 className="font-headline-md text-3xl tabular-nums">{stats.projectClicks.toLocaleString()}</h3>
                </div>
                
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-tertiary/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-tertiary">schedule</span>
                    </div>
                    <span className="text-on-surface-variant/60 text-[10px] uppercase font-bold tracking-widest">Avg. Time</span>
                  </div>
                  <p className="text-on-surface-variant font-label-sm uppercase tracking-widest text-[10px] mb-1">Session Duration</p>
                  <h3 className="font-headline-md text-3xl tabular-nums">{stats.sessionDuration}</h3>
                </div>
                
                <div className="glass-card p-6 rounded-2xl">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-10 h-10 rounded-xl bg-primary-container/10 flex items-center justify-center">
                      <span className="material-symbols-outlined text-primary-container">chat</span>
                    </div>
                    <span className="text-primary text-[10px] uppercase font-bold tracking-widest bg-primary/20 px-2 py-0.5 rounded">{stats.inquiries > 0 ? `${stats.inquiries} New` : '0 New'}</span>
                  </div>
                  <p className="text-on-surface-variant font-label-sm uppercase tracking-widest text-[10px] mb-1">Recent Inquiries</p>
                  <h3 className="font-headline-md text-3xl tabular-nums">{stats.inquiries}</h3>
                </div>
              </div>
              
              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 glass-card rounded-2xl p-8 h-[450px] flex flex-col">
                  <div className="flex justify-between items-center mb-10">
                    <div>
                      <h4 className="font-headline-md text-xl">Portfolio Traffic</h4>
                      <p className="text-on-surface-variant text-xs mt-1">Growth analysis over time</p>
                    </div>
                    <div className="flex gap-2 p-1 bg-surface-container-highest/30 rounded-xl border border-outline-variant/10">
                      <button className="px-4 py-1.5 rounded-lg bg-primary text-on-primary text-[10px] font-bold uppercase tracking-widest shadow-lg shadow-primary/30 transition-all">7 Days</button>
                      <button className="px-4 py-1.5 rounded-lg hover:bg-surface-container-highest/50 text-on-surface-variant text-[10px] font-bold uppercase tracking-widest transition-colors">30 Days</button>
                    </div>
                  </div>
                  <div className="flex-1 flex items-end gap-3 px-2">
                    {stats.trafficChart && stats.trafficChart.length > 0 ? (
                      stats.trafficChart.map((dayData, i) => {
                        const maxViews = Math.max(...stats.trafficChart.map(d => d.views), 1);
                        const heightPct = Math.max(5, (dayData.views / maxViews) * 100);
                        const isMax = dayData.views === maxViews && maxViews > 0;
                        return (
                          <div key={dayData.day} className="group relative flex-1 h-full flex flex-col justify-end">
                            <div className={`${isMax ? 'bg-primary border-primary shadow-[0_0_20px_rgba(192,193,255,0.3)]' : 'bg-primary/20 border-primary/30 group-hover:bg-primary/40'} rounded-t-lg transition-all duration-500 border-t w-full`} style={{ height: `${heightPct}%` }}></div>
                            <div className={`absolute left-1/2 -translate-x-1/2 ${isMax ? 'bg-primary text-on-primary font-bold' : 'bg-surface-container-highest text-on-surface'} text-[10px] py-1 px-2 rounded opacity-0 group-hover:opacity-100 transition-opacity`} style={{ bottom: `calc(${heightPct}% + 10px)` }}>{dayData.views}</div>
                          </div>
                        );
                      })
                    ) : (
                      <div className="w-full text-center text-on-surface-variant/50 text-sm py-10">No traffic data available</div>
                    )}
                  </div>
                  <div className="flex justify-between pt-6 px-2 text-[10px] font-label-sm text-on-surface-variant/50 uppercase tracking-widest">
                    {stats.trafficChart && stats.trafficChart.length > 0 ? (
                      stats.trafficChart.map(d => <span key={`label-${d.day}`}>{d.day}</span>)
                    ) : (
                      <><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span></>
                    )}
                  </div>
                </div>
                
                <div className="glass-card rounded-2xl p-8 flex flex-col">
                  <h4 className="font-headline-md text-xl mb-8">Recent Activity</h4>
                  <div className="flex-1 space-y-8 relative">
                    <div className="absolute left-0.5 top-2 bottom-2 w-px bg-outline-variant/10"></div>
                    <div className="flex gap-5 relative group">
                      <div className="w-1.5 h-1.5 rounded-full bg-secondary mt-2 shadow-[0_0_8px_rgba(76,215,246,0.5)] z-10"></div>
                      <div>
                        <p className="text-sm font-bold group-hover:text-secondary transition-colors">New Project Added</p>
                        <p className="text-xs text-on-surface-variant mt-1">2 hours ago • "SaaS Dashboard"</p>
                      </div>
                    </div>
                    <div className="flex gap-5 relative group">
                      <div className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shadow-[0_0_8px_rgba(192,193,255,0.5)] z-10"></div>
                      <div>
                        <p className="text-sm font-bold group-hover:text-primary transition-colors">Inquiry Received</p>
                        <p className="text-xs text-on-surface-variant mt-1">5 hours ago • techcorp.io</p>
                      </div>
                    </div>
                    <div className="flex gap-5 relative group">
                      <div className="w-1.5 h-1.5 rounded-full bg-tertiary mt-2 shadow-[0_0_8px_rgba(255,178,183,0.5)] z-10"></div>
                      <div>
                        <p className="text-sm font-bold group-hover:text-tertiary transition-colors">Bio Updated</p>
                        <p className="text-xs text-on-surface-variant mt-1">Yesterday • Profile settings</p>
                      </div>
                    </div>
                    <div className="flex gap-5 relative group">
                      <div className="w-1.5 h-1.5 rounded-full bg-outline mt-2 z-10"></div>
                      <div>
                        <p className="text-sm font-bold text-on-surface-variant">System Update</p>
                        <p className="text-xs text-on-surface-variant/60 mt-1">2 days ago • V2.4.0 Deployment</p>
                      </div>
                    </div>
                  </div>
                  <button className="w-full mt-10 py-3.5 text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 rounded-xl hover:bg-surface-variant/20 transition-all">
                    View All Logs
                  </button>
                </div>
              </div>
            </section>
          )}

          {/* MANAGE PROJECTS SECTION */}
          {activeSection === 'manage-projects' && (
            <section className="animate-in slide-in-from-bottom-4 duration-700">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h2 className="font-display-lg text-[32px] md:text-[40px] text-on-surface mb-2 tracking-tight">Project Matrix</h2>
                  <p className="text-on-surface-variant font-body-lg max-w-xl">Curate and synchronize your professional portfolio across global regions and tech environments.</p>
                </div>
                <div className="flex gap-4">
                  <button className="px-6 py-2.5 glass-card rounded-lg flex items-center gap-2 text-label-sm font-label-sm hover:bg-surface-variant/60 active:scale-95 transition-all">
                    <span className="material-symbols-outlined">filter_list</span>
                    Filter
                  </button>
                  <button 
                    onClick={() => setIsModalOpen(true)}
                    className="px-6 py-2.5 bg-secondary text-on-secondary rounded-lg flex items-center gap-2 text-label-sm font-label-sm font-bold shadow-lg shadow-secondary/10 hover:brightness-110 active:scale-95 transition-all"
                  >
                    <span className="material-symbols-outlined">rocket_launch</span>
                    Add New Project
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-12 gap-6">
                <div className="col-span-12 glass-card rounded-2xl overflow-hidden">
                  <div className="p-6 border-b border-outline-variant/20 flex justify-between items-center bg-surface-container-low/40">
                    <h3 className="font-headline-md text-xl flex items-center gap-2">
                      <span className="material-symbols-outlined text-primary">inventory_2</span>
                      Active Repository
                    </h3>
                    <div className="flex gap-2">
                      <span className="px-3 py-1 bg-surface-variant rounded-full text-label-sm font-label-sm text-secondary border border-secondary/20">{projects.length} Projects</span>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                      <thead>
                        <tr className="bg-surface-container-low/20">
                          <th className="px-6 py-4 text-label-sm font-label-sm text-on-surface-variant border-b border-outline-variant/10">Project Title</th>
                          <th className="px-6 py-4 text-label-sm font-label-sm text-on-surface-variant border-b border-outline-variant/10">Tech Stack</th>
                          <th className="px-6 py-4 text-label-sm font-label-sm text-on-surface-variant border-b border-outline-variant/10">Visibility</th>
                          <th className="px-6 py-4 text-label-sm font-label-sm text-on-surface-variant border-b border-outline-variant/10">Performance</th>
                          <th className="px-6 py-4 text-label-sm font-label-sm text-on-surface-variant border-b border-outline-variant/10 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/10">
                        {projects.length === 0 ? (
                          <tr>
                            <td colSpan="5" className="px-6 py-10 text-center text-on-surface-variant">
                              No projects found. Add one to get started!
                            </td>
                          </tr>
                        ) : projects.map((project, idx) => (
                          <tr key={project.id || idx} className="hover:bg-surface-variant/20 transition-colors group">
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-4">
                                <div className={`w-12 h-12 rounded-lg ${idx % 3 === 0 ? 'bg-primary-container/20 border-primary/20 text-primary' : idx % 3 === 1 ? 'bg-secondary-container/20 border-secondary/20 text-secondary' : 'bg-tertiary-container/20 border-tertiary/20 text-tertiary'} flex items-center justify-center border`}>
                                  <span className="material-symbols-outlined">{idx % 3 === 0 ? 'cloud_sync' : idx % 3 === 1 ? 'security' : 'database'}</span>
                                </div>
                                <div>
                                  <div className="font-bold text-on-surface">{project.title}</div>
                                  <div className="text-label-sm font-label-sm text-on-surface-variant/60 mt-1">{project.url || 'No URL provided'}</div>
                                </div>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex gap-2 flex-wrap max-w-[200px]">
                                <span className="px-2 py-0.5 bg-surface-variant/50 rounded text-[11px] font-label-sm text-primary uppercase tracking-wider">{project.category}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-2">
                                <span className={`w-2 h-2 rounded-full ${project.status === 'Active / Live' ? 'bg-secondary' : 'bg-outline'}`}></span>
                                <span className="text-label-sm font-label-sm">{project.status}</span>
                              </div>
                            </td>
                            <td className="px-6 py-5">
                              <div className="flex items-center gap-3">
                                <div className="flex-1 h-1.5 bg-outline-variant/20 rounded-full overflow-hidden w-24">
                                  <div className="h-full bg-primary w-[100%]"></div>
                                </div>
                                <span className="text-label-sm font-label-sm text-primary">100%</span>
                              </div>
                            </td>
                            <td className="px-6 py-5 text-right">
                              <div className="flex justify-end gap-2">
                                <button onClick={() => handleDeleteProject(project.id)} className="p-2 hover:bg-error-container/20 rounded-lg text-on-surface-variant hover:text-error transition-all">
                                  <span className="material-symbols-outlined text-[18px]">delete</span>
                                </button>
                                {project.url && (
                                  <a href={project.url} target="_blank" rel="noreferrer" className="p-2 hover:bg-surface-variant rounded-lg text-on-surface-variant hover:text-secondary transition-all flex">
                                    <span className="material-symbols-outlined text-[18px]">open_in_new</span>
                                  </a>
                                )}
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  <div className="p-4 border-t border-outline-variant/20 flex justify-between items-center bg-surface-container-lowest/30">
                    <span className="text-label-sm font-label-sm text-on-surface-variant">Showing {projects.length} of {projects.length} active deployments</span>
                    <div className="flex gap-2">
                      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 hover:border-primary text-on-surface-variant transition-colors">
                        <span className="material-symbols-outlined text-[18px]">chevron_left</span>
                      </button>
                      <button className="w-8 h-8 flex items-center justify-center rounded bg-primary text-on-primary font-bold text-label-sm">1</button>
                      <button className="w-8 h-8 flex items-center justify-center rounded border border-outline-variant/30 hover:border-primary text-on-surface-variant transition-colors">
                        <span className="material-symbols-outlined text-[18px]">chevron_right</span>
                      </button>
                    </div>
                  </div>
                </div>
                

              </div>
            </section>
          )}

          {/* SKILLS MANAGEMENT SECTION */}
          {activeSection === 'skills' && (
            <section className="animate-in slide-in-from-right-4 duration-700">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h4 className="font-headline-md text-2xl">Skills Stack</h4>
                  <p className="text-on-surface-variant text-sm mt-1">Manage technologies you've mastered for your profile showcase</p>
                </div>
                <button onClick={() => setIsSkillModalOpen(true)} className="flex items-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl text-sm font-bold shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-lg">bolt</span>
                  Add Skill
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {skills.map((skill, idx) => (
                  <div key={skill.id || idx} className="glass-card p-6 rounded-2xl flex flex-col group">
                    <div className="flex justify-between items-start mb-6">
                      <div className={`w-12 h-12 rounded-2xl ${idx % 3 === 0 ? 'bg-primary/10 border-primary/20 text-primary' : idx % 3 === 1 ? 'bg-secondary/10 border-secondary/20 text-secondary' : 'bg-tertiary/10 border-tertiary/20 text-tertiary'} border flex items-center justify-center`}>
                        <span className="material-symbols-outlined">{idx % 3 === 0 ? 'data_object' : idx % 3 === 1 ? 'javascript' : 'database'}</span>
                      </div>
                      <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:text-primary transition-colors"><span className="material-symbols-outlined text-sm">edit</span></button>
                        <button onClick={() => handleDeleteSkill(skill.id)} className="p-2 hover:text-error transition-colors"><span className="material-symbols-outlined text-sm">delete</span></button>
                      </div>
                    </div>
                    <div className="flex justify-between items-center mb-2">
                      <h5 className="font-bold text-lg">{skill.name}</h5>
                      <span className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant/70">{skill.level}</span>
                    </div>
                    <div className="flex items-center justify-between pt-4 border-t border-outline-variant/10">
                      <span className="text-[10px] font-label-sm uppercase tracking-widest text-on-surface-variant/60">Display on Profile</span>
                      <div className="relative inline-block w-8 h-4 align-middle select-none">
                        <input checked={skill.is_visible} onChange={() => handleToggleSkillVisibility(skill.id, skill.is_visible)} className="toggle-checkbox absolute block w-4 h-4 rounded-full bg-white border-2 border-outline-variant appearance-none cursor-pointer z-10 checked:border-primary" id={`toggle-${skill.id}`} type="checkbox" />
                        <label className="toggle-label block overflow-hidden h-4 rounded-full bg-outline-variant/30 cursor-pointer transition-colors" htmlFor={`toggle-${skill.id}`}></label>
                      </div>
                    </div>
                  </div>
                ))}
                {skills.length === 0 && (
                  <div className="col-span-3 text-center py-12 text-on-surface-variant">No skills found. Add some to get started!</div>
                )}
              </div>
            </section>
          )}

          {/* HIGHLIGHTS SECTION */}
          {activeSection === 'highlights' && (
            <section className="animate-in slide-in-from-right-4 duration-700">
              <div className="flex justify-between items-end mb-8">
                <div>
                  <h4 className="font-headline-md text-2xl">Highlights & Achievements</h4>
                  <p className="text-on-surface-variant text-sm mt-1">Manage the Academic Journey cards displayed on your home page</p>
                </div>
                <button onClick={() => setIsHighlightModalOpen(true)} className="flex items-center gap-2 bg-secondary text-on-secondary px-6 py-3 rounded-xl text-sm font-bold shadow-xl shadow-secondary/20 hover:scale-[1.02] active:scale-95 transition-all">
                  <span className="material-symbols-outlined text-lg">add</span>
                  Add Highlight
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {highlights.map(highlight => (
                  <div key={highlight.id} className="glass-card p-6 rounded-xl flex flex-col relative group">
                    <button onClick={() => handleDeleteHighlight(highlight.id)} className="absolute top-4 right-4 w-8 h-8 bg-error/10 text-error rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-error hover:text-white">
                      <span className="material-symbols-outlined text-[16px]">delete</span>
                    </button>
                    <span className={`material-symbols-outlined text-${highlight.color || 'primary'} mb-4 text-3xl`}>{highlight.icon || 'star'}</span>
                    <h4 className="font-headline-md text-lg text-on-surface">{highlight.title}</h4>
                    <p className="font-label-sm text-sm text-on-surface-variant mt-2">{highlight.subtitle}</p>
                  </div>
                ))}
                {highlights.length === 0 && (
                  <div className="col-span-3 text-center py-12 text-on-surface-variant bg-surface-container-low/30 rounded-2xl border border-dashed border-outline-variant/30">
                    No highlights added yet. Click "Add Highlight" to create one.
                  </div>
                )}
              </div>
            </section>
          )}

          {/* PROFILE SETTINGS SECTION */}
          {activeSection === 'profile-settings' && (
            <section className="animate-in slide-in-from-right-4 duration-700">
              <div className="flex-1 space-y-6">
                {/* Header Section */}
                <div className="flex justify-between items-end pb-6 border-b border-outline-variant/20">
                  <div>
                    <h2 className="font-display-lg text-[32px] md:text-[40px] text-on-surface tracking-tight">Account Identity</h2>
                    <p className="font-body-lg text-on-surface-variant mt-1">Customize how you appear to the developer community.</p>
                  </div>
                  <button onClick={handleUpdateProfile} className="px-8 py-3 bg-secondary text-on-secondary font-bold rounded-lg glow-button hover:scale-105 transition-all flex items-center gap-2">
                    <span className="material-symbols-outlined text-[18px]">save</span>
                    Save Changes
                  </button>
                </div>

                {/* Bento Settings Layout */}
                <div className="grid grid-cols-12 gap-6">
                  {/* Profile Picture Card (Left Tall) */}
                  <div className="col-span-12 md:col-span-4 glass-card p-8 flex flex-col items-center justify-center text-center rounded-2xl">
                    <div className="relative group">
                      <div className="w-48 h-48 rounded-full border-2 border-primary/20 p-2 group-hover:border-primary transition-colors duration-300">
                        <img className="w-full h-full rounded-full object-cover" data-alt="Profile" src={profile.avatar_url || "https://lh3.googleusercontent.com/aida-public/AB6AXuDLlnftC3T688ZLe_Q8AC_PXY3bWw20GqmLZbYORVVNe-Tuxi-2hW_VoBznlvu_H0qAWhykDgnouKgaiQkqU3dqFpI2NPGd7bkXTOP3_gpDKTSPZr7JbGqZr8YmjeT0j0ONppYEwREDaHZHqLD1qCG3mscfxEAFZK3C6x__PCD7tFVApY7qr8PZS2t1b18zrOz9m6D4Kd8q8NcZkRM9Gos7UFqyApkRTnLTKc_c9XfenDHmcf5uKuNBJ5iBJuhkU4exlXZiFji0Hgs"} alt="Profile" />
                      </div>
                      <div className="absolute inset-0 bg-background/60 rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                        <span className="material-symbols-outlined text-primary text-4xl">photo_camera</span>
                      </div>
                    </div>
                    <h3 className="font-headline-md text-2xl mt-6 text-on-surface">{profile.display_name}</h3>
                    <p className="font-label-sm text-secondary mb-8">{profile.academic_status}</p>
                    <div className="space-y-3 w-full">
                      <label className="w-full py-2 border border-outline-variant text-on-surface rounded-lg hover:bg-surface-variant transition-colors flex items-center justify-center gap-2 font-label-sm text-sm cursor-pointer">
                        <span className="material-symbols-outlined text-sm">upload</span> Change Photo
                        <input type="file" className="hidden" accept="image/*" onChange={handlePhotoChange} />
                      </label>
                      <button onClick={handlePhotoRemove} className="w-full py-2 text-error font-label-sm text-sm hover:underline">Remove Image</button>
                    </div>
                  </div>

                  {/* Bio & Personal Info (Right Top) */}
                  <div className="col-span-12 md:col-span-8 glass-card p-8 rounded-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-primary">person</span>
                      <h3 className="font-headline-md text-2xl text-on-surface">Biography</h3>
                    </div>
                    <div className="space-y-6">
                      <div className="space-y-2">
                        <label className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[11px]">Professional Bio</label>
                        <textarea value={profile.bio} onChange={(e) => setProfile({...profile, bio: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-xl p-4 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface font-body-md leading-relaxed resize-none" rows="6"></textarea>
                      </div>
                      <div className="grid grid-cols-2 gap-6">
                        <div className="space-y-2">
                          <label className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[11px]">Full Name</label>
                          <input value={profile.display_name} onChange={(e) => setProfile({...profile, display_name: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface" type="text" />
                        </div>
                        <div className="space-y-2">
                          <label className="font-label-sm text-on-surface-variant uppercase tracking-widest text-[11px]">Academic Status</label>
                          <input value={profile.academic_status} onChange={(e) => setProfile({...profile, academic_status: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface" type="text" />
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Technical Skills Chips (Left Bottom) */}
                  <div className="col-span-12 md:col-span-4 glass-card p-8 rounded-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-primary">terminal</span>
                      <h3 className="font-headline-md text-2xl text-on-surface">Tech Stack</h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">React</span>
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">Node.js</span>
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">MongoDB</span>
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">TypeScript</span>
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">Three.js</span>
                      <span className="bg-primary/10 text-primary border border-primary/20 px-3 py-1 rounded-full font-label-sm text-[11px]">Tailwind</span>
                      <span className="bg-secondary/10 text-secondary border border-secondary/20 px-3 py-1 rounded-full font-label-sm text-[11px] cursor-pointer hover:bg-secondary/20">+ Add New</span>
                    </div>
                  </div>

                  {/* Social Connectivity (Right Bottom) */}
                  <div className="col-span-12 md:col-span-8 glass-card p-8 rounded-2xl">
                    <div className="flex items-center gap-3 mb-6">
                      <span className="material-symbols-outlined text-primary">link</span>
                      <h3 className="font-headline-md text-2xl text-on-surface">Social Connections</h3>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="material-symbols-outlined text-lg">code</span>
                          <span className="font-label-sm text-sm">GitHub</span>
                        </div>
                        <input value={profile.github_url} onChange={(e) => setProfile({...profile, github_url: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface text-sm" placeholder="github.com/username" type="text" />
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="material-symbols-outlined text-lg">work</span>
                          <span className="font-label-sm text-sm">LinkedIn</span>
                        </div>
                        <input value={profile.linkedin_url} onChange={(e) => setProfile({...profile, linkedin_url: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface text-sm" placeholder="linkedin.com/in/username" type="text" />
                      </div>
                      <div className="space-y-3">
                        <div className="flex items-center gap-2 text-on-surface-variant">
                          <span className="material-symbols-outlined text-lg">share</span>
                          <span className="font-label-sm text-sm">Twitter / X</span>
                        </div>
                        <input value={profile.twitter_url} onChange={(e) => setProfile({...profile, twitter_url: e.target.value})} className="w-full bg-surface-container-low border border-outline-variant/30 rounded-lg p-3 focus:ring-2 focus:ring-primary/50 focus:outline-none transition-all text-on-surface text-sm" placeholder="@username" type="text" />
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          )}

          {/* ANALYTICS SECTION */}
          {activeSection === 'analytics' && (
            <section className="animate-in slide-in-from-right-4 duration-700">
              <div className="space-y-8">
                {/* Header Section */}
                <div className="flex justify-between items-end mb-8">
                  <div>
                    <h2 className="font-display-lg text-[32px] md:text-[40px] text-on-surface tracking-tight">Analytics Insights</h2>
                    <p className="font-body-lg text-on-surface-variant mt-2 max-w-2xl">Real-time performance metrics for your portfolio ecosystem and project deployments.</p>
                  </div>
                  <div className="flex gap-3">
                    <button className="glass-card px-4 py-2 rounded-lg flex items-center gap-2 text-label-sm">
                      <span className="material-symbols-outlined text-[18px]">calendar_today</span>
                      Last 30 Days
                    </button>
                    <button className="bg-secondary text-on-secondary px-6 py-2 rounded-lg font-bold flex items-center gap-2 active:scale-95 transition-transform">
                      <span className="material-symbols-outlined text-[18px]">download</span>
                      Export Report
                    </button>
                  </div>
                </div>

                {/* Bento Grid - Key Metrics */}
                <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>visibility</span>
                    </div>
                    <p className="font-label-sm text-on-surface-variant uppercase mb-2">Total Page Views</p>
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-4xl font-bold text-primary">{stats.pageViews > 1000 ? (stats.pageViews / 1000).toFixed(1) + 'k' : stats.pageViews}</h3>
                      <span className="text-secondary text-sm font-bold flex items-center">+12.5% <span className="material-symbols-outlined text-sm">trending_up</span></span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
                      <div className="bg-primary h-full w-[75%]"></div>
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>person</span>
                    </div>
                    <p className="font-label-sm text-on-surface-variant uppercase mb-2">Project Clicks</p>
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-4xl font-bold text-secondary">{stats.projectClicks > 1000 ? (stats.projectClicks / 1000).toFixed(1) + 'k' : stats.projectClicks}</h3>
                      <span className="text-secondary text-sm font-bold flex items-center">+8.2% <span className="material-symbols-outlined text-sm">trending_up</span></span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
                      <div className="bg-secondary h-full w-[45%]"></div>
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>timer</span>
                    </div>
                    <p className="font-label-sm text-on-surface-variant uppercase mb-2">Avg. Session Time</p>
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-4xl font-bold text-tertiary">{stats.sessionDuration}</h3>
                      <span className="text-tertiary text-sm font-bold flex items-center">-2.1% <span className="material-symbols-outlined text-sm">trending_down</span></span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
                      <div className="bg-tertiary h-full w-[60%]"></div>
                    </div>
                  </div>
                  
                  <div className="glass-card p-6 rounded-2xl relative overflow-hidden group">
                    <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                      <span className="material-symbols-outlined text-[64px]" style={{ fontVariationSettings: "'FILL' 1" }}>ads_click</span>
                    </div>
                    <p className="font-label-sm text-on-surface-variant uppercase mb-2">Recent Inquiries</p>
                    <div className="flex items-baseline gap-3">
                      <h3 className="text-4xl font-bold text-on-surface">{stats.inquiries}</h3>
                      <span className="text-secondary text-sm font-bold flex items-center">+0.5% <span className="material-symbols-outlined text-sm">trending_up</span></span>
                    </div>
                    <div className="mt-4 h-1 w-full bg-surface-container rounded-full overflow-hidden">
                      <div className="bg-on-surface h-full w-[38%]"></div>
                    </div>
                  </div>
                </div>

                {/* Charts Section */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                  {/* Traffic Flow Chart */}
                  <div className="lg:col-span-2 glass-card p-8 rounded-2xl">
                    <div className="flex justify-between items-center mb-10">
                      <div>
                        <h4 className="font-headline-md text-on-surface text-xl">Traffic Flow</h4>
                        <p className="font-label-sm text-on-surface-variant">Daily page views vs. project clicks</p>
                      </div>
                      <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                          <span className="w-3 h-3 rounded-full bg-primary"></span>
                          <span className="text-xs font-label-sm">Views</span>
                        </div>
                      </div>
                    </div>
                    
                    <div className="h-64 flex items-end justify-between gap-2 px-2">
                      {stats.trafficChart && stats.trafficChart.length > 0 ? (
                        stats.trafficChart.map((dayData) => {
                          const maxViews = Math.max(...stats.trafficChart.map(d => d.views), 1);
                          const heightPct = Math.max(5, (dayData.views / maxViews) * 100);
                          const isMax = dayData.views === maxViews && maxViews > 0;
                          return (
                            <div key={`flow-${dayData.day}`} className="flex-1 flex flex-col items-center group h-full justify-end">
                              <div className="w-full flex items-end gap-1 h-full">
                                <div className={`${isMax ? 'bg-primary shadow-[0_0_15px_rgba(192,193,255,0.4)]' : 'bg-primary/20 group-hover:bg-primary/40 transition-colors'} w-full rounded-t-sm`} style={{ height: `${heightPct}%` }}></div>
                              </div>
                              <span className={`mt-4 text-[10px] font-label-sm ${isMax ? 'text-on-surface' : 'text-outline'}`}>{dayData.day.toUpperCase()}</span>
                            </div>
                          );
                        })
                      ) : (
                        <div className="w-full h-full flex items-center justify-center text-on-surface-variant/50">No traffic data available</div>
                      )}
                    </div>
                  </div>

                  {/* Device Distribution */}
                  <div className="glass-card p-8 rounded-2xl flex flex-col">
                    <h4 className="font-headline-md text-on-surface text-xl mb-2">Device Reach</h4>
                    <p className="font-label-sm text-on-surface-variant mb-8">Access by platform</p>
                    <div className="flex-1 flex flex-col justify-center space-y-6">
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-label-sm">
                          <span>Desktop</span>
                          <span className="text-primary font-bold">64%</span>
                        </div>
                        <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                          <div className="bg-primary h-full w-[64%]"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-label-sm">
                          <span>Mobile</span>
                          <span className="text-secondary font-bold">28%</span>
                        </div>
                        <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                          <div className="bg-secondary h-full w-[28%]"></div>
                        </div>
                      </div>
                      <div className="space-y-2">
                        <div className="flex justify-between text-xs font-label-sm">
                          <span>Tablet / Other</span>
                          <span className="text-tertiary font-bold">8%</span>
                        </div>
                        <div className="h-2 w-full bg-surface-container rounded-full overflow-hidden">
                          <div className="bg-tertiary h-full w-[8%]"></div>
                        </div>
                      </div>
                    </div>
                    <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center">
                      <a className="text-primary font-bold hover:underline transition-all text-sm" href="#">View detailed logs</a>
                    </div>
                  </div>
                </div>

                {/* Project Specific Table */}
                <div className="glass-card rounded-2xl overflow-hidden">
                  <div className="p-8 border-b border-outline-variant/30 flex justify-between items-center">
                    <h4 className="font-headline-md text-on-surface text-xl">Project Performance</h4>
                    <div className="flex items-center gap-2 px-3 py-1 bg-surface-container-high rounded-lg text-xs font-label-sm text-on-surface">
                      <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></span>
                      Live Updates
                    </div>
                  </div>
                  <div className="overflow-x-auto custom-scrollbar">
                    <table className="w-full text-left">
                      <thead className="bg-surface-container-low text-on-surface-variant font-label-sm uppercase tracking-wider text-[11px]">
                        <tr>
                          <th className="px-8 py-4">Project Name</th>
                          <th className="px-8 py-4">Views</th>
                          <th className="px-8 py-4">Unique Clicks</th>
                          <th className="px-8 py-4">Bounce Rate</th>
                          <th className="px-8 py-4 text-right">Status</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-outline-variant/20 text-sm">
                        <tr className="hover:bg-surface-variant/20 transition-colors">
                          <td className="px-8 py-5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-secondary">
                              <span className="material-symbols-outlined">api</span>
                            </div>
                            <div>
                              <p className="font-bold text-on-surface">Quantum CRM v2.0</p>
                              <p className="text-xs text-on-surface-variant">Next.js + Tailwind</p>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-label-sm">18,204</td>
                          <td className="px-8 py-5 font-label-sm">3,450</td>
                          <td className="px-8 py-5">
                            <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded">12.4%</span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold rounded-full border border-green-500/20">STABLE</span>
                          </td>
                        </tr>
                        <tr className="hover:bg-surface-variant/20 transition-colors">
                          <td className="px-8 py-5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-primary">
                              <span className="material-symbols-outlined">eco</span>
                            </div>
                            <div>
                              <p className="font-bold text-on-surface">EcoTrack Mobile</p>
                              <p className="text-xs text-on-surface-variant">React Native + Firebase</p>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-label-sm">12,501</td>
                          <td className="px-8 py-5 font-label-sm">2,110</td>
                          <td className="px-8 py-5">
                            <span className="text-xs font-bold px-2 py-1 bg-primary/10 text-primary rounded">24.1%</span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <span className="px-3 py-1 bg-green-500/10 text-green-400 text-[10px] font-bold rounded-full border border-green-500/20">STABLE</span>
                          </td>
                        </tr>
                        <tr className="hover:bg-surface-variant/20 transition-colors">
                          <td className="px-8 py-5 flex items-center gap-3">
                            <div className="w-10 h-10 rounded-lg bg-surface-container-high border border-outline-variant/30 flex items-center justify-center text-tertiary">
                              <span className="material-symbols-outlined">payments</span>
                            </div>
                            <div>
                              <p className="font-bold text-on-surface">PayPulse Gateway</p>
                              <p className="text-xs text-on-surface-variant">Express + Stripe API</p>
                            </div>
                          </td>
                          <td className="px-8 py-5 font-label-sm">8,940</td>
                          <td className="px-8 py-5 font-label-sm">945</td>
                          <td className="px-8 py-5">
                            <span className="text-xs font-bold px-2 py-1 bg-tertiary/10 text-tertiary rounded">42.8%</span>
                          </td>
                          <td className="px-8 py-5 text-right">
                            <span className="px-3 py-1 bg-yellow-500/10 text-yellow-400 text-[10px] font-bold rounded-full border border-yellow-500/20">MAINTENANCE</span>
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>
          )}
        </div>
      </main>

      {/* Highlight Modal */}
      {isHighlightModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="glass-card relative z-10 w-full max-w-lg rounded-3xl p-8 shadow-2xl border border-secondary/30 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-display-lg text-[32px] md:text-[40px] text-secondary">New Highlight</h3>
              <button className="p-2 hover:bg-surface-variant rounded-full text-on-surface-variant transition-colors" onClick={() => setIsHighlightModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="space-y-6" onSubmit={handleCreateHighlight}>
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Title</label>
                <input name="title" required className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="e.g. CS Excellence" type="text" />
              </div>
              <div>
                <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Subtitle</label>
                <input name="subtitle" required className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="e.g. Algorithms & Data Structures" type="text" />
              </div>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Material Icon Name</label>
                  <input name="icon" required className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="e.g. school" type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Color Theme</label>
                  <select name="color" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all appearance-none">
                    <option value="primary">Primary (Indigo)</option>
                    <option value="secondary">Secondary (Cyan)</option>
                    <option value="tertiary">Tertiary (Purple)</option>
                    <option value="error">Error (Red)</option>
                  </select>
                </div>
              </div>
              <div className="pt-4 flex justify-end gap-3 border-t border-outline-variant/10">
                <button type="button" onClick={() => setIsHighlightModalOpen(false)} className="px-6 py-3 font-bold text-on-surface-variant hover:bg-surface-variant rounded-xl transition-colors">Cancel</button>
                <button type="submit" className="px-8 py-3 bg-secondary text-on-secondary font-bold rounded-xl shadow-lg shadow-secondary/20 hover:scale-105 active:scale-95 transition-all">Create Highlight</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Project Upload Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-background/80 backdrop-blur-sm">
          <div className="glass-card relative z-10 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border border-primary/30 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-display-lg text-[32px] md:text-[40px] text-primary">New Project</h3>
              <button className="p-2 hover:bg-surface-variant rounded-full text-on-surface-variant transition-colors" onClick={() => setIsModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="space-y-6" onSubmit={handleCreateProject}>
              <div className="grid grid-cols-2 gap-6">
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Project Name</label>
                  <input name="title" required className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="Enter project title..." type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Category</label>
                  <select name="category" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all appearance-none">
                    <option>SaaS Platform</option>
                    <option>Mobile App</option>
                    <option>AI/ML Model</option>
                    <option>E-commerce</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Status</label>
                  <select name="status" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all appearance-none">
                    <option>Active / Live</option>
                    <option>In Development</option>
                    <option>Under Maintenance</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">GitHub Repository URL</label>
                  <input name="url" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="https://github.com/narayan/project" type="url" />
                </div>
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Image URL</label>
                  <input name="image_url" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="https://example.com/image.jpg" type="url" />
                </div>
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Description</label>
                  <textarea name="description" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="Project description..."></textarea>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Badge Text</label>
                  <input name="badge_text" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="e.g. MERN" type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Badge Color</label>
                  <select name="badge_color" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all appearance-none">
                    <option value="">None</option>
                    <option value="primary">Primary</option>
                    <option value="secondary">Secondary</option>
                    <option value="tertiary">Tertiary</option>
                    <option value="error">Error</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Link Text</label>
                  <input name="link_text" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="e.g. View Case Study" type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Tags (comma separated)</label>
                  <input name="tags" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary/50 outline-none transition-all" placeholder="React, Node.js, MongoDB" type="text" />
                </div>
              </div>
              <div className="flex justify-end gap-4 mt-8">
                <button className="px-8 py-3 rounded-xl border border-outline-variant/30 font-bold hover:bg-surface-variant transition-colors" onClick={() => setIsModalOpen(false)} type="button">Cancel</button>
                <button className="px-8 py-3 bg-primary text-on-primary rounded-xl font-bold hover:brightness-110 shadow-lg shadow-primary/20" type="submit">Create Project</button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* NEW SKILL MODAL */}
      {isSkillModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-background/80 backdrop-blur-sm" onClick={() => setIsSkillModalOpen(false)}></div>
          <div className="glass-card relative z-10 w-full max-w-2xl rounded-3xl p-8 shadow-2xl border border-secondary/30 animate-in zoom-in-95 duration-300">
            <div className="flex justify-between items-center mb-8">
              <h3 className="font-display-lg text-[32px] md:text-[40px] text-secondary">New Skill</h3>
              <button className="p-2 hover:bg-surface-variant rounded-full text-on-surface-variant transition-colors" onClick={() => setIsSkillModalOpen(false)}>
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <form className="space-y-6" onSubmit={handleCreateSkill}>
              <div className="grid grid-cols-2 gap-6">
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Skill Name</label>
                  <input name="name" required className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="e.g. React.js" type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Level</label>
                  <select name="level" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all appearance-none">
                    <option value="Beginner">Beginner</option>
                    <option value="Intermediate">Intermediate</option>
                    <option value="Advanced">Advanced</option>
                    <option value="Expert">Expert</option>
                    <option value="Master">Master</option>
                  </select>
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Icon Name (Material Symbols)</label>
                  <input name="icon" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="e.g. javascript" type="text" />
                </div>
                <div>
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Color</label>
                  <select name="color" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all appearance-none">
                    <option value="primary">Primary</option>
                    <option value="secondary">Secondary</option>
                    <option value="tertiary">Tertiary</option>
                  </select>
                </div>
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Proficiency % (0 - 100)</label>
                  <input name="proficiency" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" defaultValue="50" type="number" min="0" max="100" />
                </div>
                <div className="col-span-2">
                  <label className="block font-label-sm text-label-sm text-on-surface-variant mb-2 uppercase tracking-tighter">Description</label>
                  <textarea name="description" className="w-full bg-surface-container-high border border-outline-variant/30 rounded-xl px-4 py-3 focus:ring-2 focus:ring-secondary/50 outline-none transition-all" placeholder="Brief explanation of your experience with this tech..."></textarea>
                </div>
              </div>
              <div className="flex justify-end gap-4 mt-8">
                <button className="px-8 py-3 rounded-xl border border-outline-variant/30 font-bold hover:bg-surface-variant transition-colors" onClick={() => setIsSkillModalOpen(false)} type="button">Cancel</button>
                <button className="px-8 py-3 bg-secondary text-on-secondary rounded-xl font-bold hover:brightness-110 shadow-lg shadow-secondary/20" type="submit">Create Skill</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
