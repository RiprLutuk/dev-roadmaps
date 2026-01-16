'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { verifySkillsAgainstRepos, fetchUserRepos } from '@/utils/github';
import roadmapsData from '@/data/roadmaps.json';
import ThemeToggle from '@/components/ThemeToggle';

export default function DashboardLayout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const { data: session } = useSession();
  const pathname = usePathname();

  // Verification Middleware: Runs on every dashboard page load if session exists
  useEffect(() => {
    if (session?.user?.username) {
      verifyUserRepos(session.user.username);
    }
  }, [session]);

  const verifyUserRepos = async (username) => {
    try {
      const repos = await fetchUserRepos(username);
      // Flatten all nodes checks
      const allNodes = roadmapsData.flatMap(r => r.nodes);
      
      // NEW: Await the deep verification
      const verifiedNodes = await verifySkillsAgainstRepos(allNodes, repos, username);
      
      // Extract IDs of completed nodes
      const completedIds = verifiedNodes
        .filter(n => n.status === 'completed')
        .map(n => n.id);
        
      localStorage.setItem('verified_skills', JSON.stringify(completedIds));
      
      // Notify active pages to update immediately
      window.dispatchEvent(new Event('skills_updated'));
      console.log("Skills verified and synced.");
    } catch (e) {
      console.error("Verification middleware failed:", e);
    }
  };

  return (
    <div className="flex flex-col min-h-screen bg-bg-primary relative overflow-x-hidden">
      <div className="fixed inset-0 z-0 opacity-10 pointer-events-none bg-[url('/grid.svg')] bg-center bg-fixed"></div>
      
      {/* Top Navigation Bar (Solid & Clean) */}
      <header className="fixed top-0 left-0 right-0 z-50 h-20 bg-bg-secondary border-b border-glass-border flex items-center px-6 md:px-10 transition-all duration-300 shadow-md">
        
        {/* Left Area: Logo + Nav */}
        <div className="flex items-center gap-12 flex-1">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group shrink-0">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-accent-cyan to-accent-purple flex items-center justify-center text-white font-bold text-xl shadow-glow group-hover:scale-110 transition-transform duration-300">
              D
            </div>
            <span className="text-xl font-bold tracking-tight text-text-primary hidden md:block group-hover:text-accent-cyan transition-colors">
              Dev<span className="text-text-secondary font-normal">Roadmap</span>
            </span>
          </Link>

          {/* Nav Links (Desktop - Left Aligned) */}
          <nav className="hidden md:flex items-center gap-2">
            {[
              { name: 'Mission Control', href: '/dashboard', icon: '🚀' },
              { name: 'Skill Trees', href: '/dashboard/roadmaps', icon: '⚡' },
              { name: 'Achievements', href: '/dashboard/badges', icon: '🏆' },
            ].map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link 
                  key={item.name} 
                  href={item.href}
                  className={`flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
                    isActive 
                      ? 'bg-white/10 text-white shadow-sm ring-1 ring-white/10' 
                      : 'text-text-secondary hover:text-white hover:bg-white/5'
                  }`}
                >
                  <span className={`${isActive ? 'opacity-100' : 'opacity-70 group-hover:opacity-100'}`}>{item.icon}</span>
                  {item.name}
                </Link>
              );
            })}
          </nav>
        </div>

        {/* Right Area: System & Profile */}
        <div className="flex items-center justify-end gap-3 md:gap-6 shrink-0">
          <div className="hidden md:flex items-center gap-2 pr-4 border-r border-glass-border">
             <Link href="/dashboard/settings" className="p-2.5 text-text-secondary hover:text-white transition-colors rounded-full hover:bg-white/10">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3"></circle><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1 0 2.83 2 2 0 0 1-2.83 0l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-2 2 2 2 0 0 1-2-2v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83 0 2 2 0 0 1 0-2.83l.06-.06a1.65 1.65 0 0 0 .33-1.82 1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1-2-2 2 2 0 0 1 2-2h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 0-2.83 2 2 0 0 1 2.83 0l.06.06a1.65 1.65 0 0 0 1.82.33H9a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 2-2 2 2 0 0 1 2 2v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 0 2 2 0 0 1 0 2.83l-.06.06a1.65 1.65 0 0 0-.33 1.82V9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 2 2 2 2 0 0 1-2 2h-.09a1.65 1.65 0 0 0-1.51 1z"></path></svg>
             </Link>
             <ThemeToggle />
          </div>

          <div className="flex items-center gap-3">
             <div className="text-right hidden lg:block">
               <p className="text-sm font-bold text-text-primary leading-none">{session?.user?.name || 'Guest'}</p>
               <p className="text-[10px] text-text-dim uppercase tracking-wider mt-1">Level 1</p>
             </div>
             <div className="w-10 h-10 rounded-full bg-gradient-to-tr from-accent-cyan to-accent-purple p-0.5 shadow-glow ring-2 ring-transparent hover:ring-accent-cyan/50 transition-all cursor-pointer">
                <div className="w-full h-full rounded-full bg-bg-secondary flex items-center justify-center">
                   <span className="text-white font-bold text-sm">{session?.user?.name?.[0] || 'G'}</span>
                </div>
             </div>
          </div>
          
          {/* Mobile Menu Button */}
          <button 
             onClick={() => setIsSidebarOpen(!isSidebarOpen)}
             className="md:hidden p-2 text-text-secondary hover:bg-white/5 rounded-lg"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </header>

      {/* Mobile Menu Dropdown (Simple) */}
      {isSidebarOpen && (
        <div className="fixed top-20 left-0 right-0 bg-bg-secondary border-b border-glass-border z-40 md:hidden animate-in slide-in-from-top-2 shadow-2xl">
           <nav className="p-4 space-y-2">
              {[
                { name: 'Mission Control', href: '/dashboard' },
                { name: 'Skill Trees', href: '/dashboard/roadmaps' },
                { name: 'Achievements', href: '/dashboard/badges' },
                { name: 'Settings', href: '/dashboard/settings' },
              ].map((item) => (
                <Link 
                  key={item.name} 
                  href={item.href}
                  onClick={() => setIsSidebarOpen(false)}
                  className={`block px-4 py-3 rounded-lg font-medium transition-colors ${
                    pathname === item.href ? 'bg-accent-cyan/10 text-accent-cyan' : 'text-text-secondary hover:bg-white/5 hover:text-text-primary'
                  }`}
                >
                  {item.name}
                </Link>
              ))}
              <div className="px-4 py-3 flex justify-between items-center border-t border-glass-border mt-2 pt-4">
                <span className="text-sm text-text-secondary">Theme</span>
                <ThemeToggle />
              </div>
           </nav>
        </div>
      )}

      {/* Main Content Area */}
      <main className="flex-1 pt-32 px-6 md:px-12 transition-all duration-300 max-w-screen-2xl mx-auto w-full">
        <div className="container mx-auto max-w-7xl">
          {children}
        </div>
      </main>
    </div>
  );
}
