'use client';

import Link from 'next/link';
import { useState, useEffect } from 'react';
import { useSession } from 'next-auth/react';
import GitHubButton from '@/components/Integration/GitHubButton';
import roadmapsData from '@/data/roadmaps.json';

export default function DashboardPage() {
  const { data: session } = useSession();
  const [isGithubConnected, setIsGithubConnected] = useState(false);
  const [stats, setStats] = useState({ xp: 0, unlocked: 0, streak: 1 });
  const [progress, setProgress] = useState({ percent: 0, current: 0, total: 0 });

  useEffect(() => {
    setIsGithubConnected(!!session);
    
    const calculateStats = () => {
      // Calculate Real Stats
      const verifiedJson = localStorage.getItem('verified_skills');
      const verifiedIds = verifiedJson ? JSON.parse(verifiedJson) : [];
      
      // XP Calculation (e.g. 500 XP per skill)
      const totalXP = verifiedIds.length * 500;
      
      // Progress Calculation for the first roadmap (Frontend)
      const activeMap = roadmapsData[0];
      const totalNodes = activeMap.nodes.length;
      const completedNodes = activeMap.nodes.filter(n => verifiedIds.includes(n.id)).length;
      const progressPercent = Math.round((completedNodes / totalNodes) * 100) || 0;
  
      setStats({
        xp: totalXP.toLocaleString(),
        unlocked: verifiedIds.length,
        streak: 1 
      });
  
      setProgress({
        percent: progressPercent,
        current: completedNodes,
        total: totalNodes
      });
    };

    calculateStats();
    window.addEventListener('skills_updated', calculateStats);
    return () => window.removeEventListener('skills_updated', calculateStats);

  }, [session]);

  return (
    <div>
      <header className="flex items-center justify-between mb-10">
        <div>
          <h1 className="text-3xl font-bold text-white mb-2">Mission Control</h1>
          <p className="text-text-secondary">Welcome back, {session?.user?.name || 'Developer'}. Your systems are online.</p>
        </div>
        <GitHubButton />
      </header>

      {/* Stats Grid */}
      <div className="grid gap-6 mb-10 md:grid-cols-3">
        {[
          { label: 'Total XP', value: stats.xp, color: 'text-accent-cyan' },
          { label: 'Skills Unlocked', value: stats.unlocked, color: 'text-accent-purple' },
          { label: 'Current Streak', value: `${stats.streak} Days`, color: 'text-accent-green' },
        ].map((stat, idx) => (
          <div key={idx} className="p-6 glass-panel">
            <p className="text-sm font-medium text-text-secondary uppercase tracking-wider">{stat.label}</p>
            <p className={`text-4xl font-bold mt-2 ${stat.color} drop-shadow-lg`}>{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Active Quests / Onboarding */}
      <section className="mb-10">
        <h2 className="text-xl font-bold text-white mb-4">Current Objectives</h2>
        <div className="glass-panel p-6">
          <ul className="space-y-4">
            <li className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${isGithubConnected ? 'bg-green-500 text-black' : 'border-2 border-gray-600'}`}>
                {isGithubConnected && '✓'}
              </div>
              <div className="flex-1">
                <p className={`font-bold ${isGithubConnected ? 'text-gray-400 line-through' : 'text-white'}`}>Sync Neural Link (Sign in with GitHub)</p>
                <p className="text-xs text-text-secondary">Required to verify completion of coding tasks.</p>
              </div>
              {!isGithubConnected && <span className="text-xs text-accent-cyan animate-pulse">Waiting...</span>}
            </li>
            <li className="flex items-center gap-4 p-3 rounded-lg bg-white/5 border border-white/5">
               <div className={`w-6 h-6 rounded-full flex items-center justify-center ${progress.current > 0 ? 'bg-green-500 text-black' : 'border-2 border-gray-600'}`}>
                  {progress.current > 0 && '✓'}
               </div>
               <div className="flex-1">
                 <p className={`font-bold ${progress.current > 0 ? 'text-gray-400 line-through' : 'text-white'}`}>Initialize Mastery Path</p>
                 <p className="text-xs text-text-secondary">Complete your first skill verification.</p>
               </div>
               {progress.current === 0 && (
                 <Link href="/dashboard/roadmaps" className="px-3 py-1 text-xs border border-accent-cyan text-accent-cyan rounded hover:bg-accent-cyan hover:text-black transition-colors">
                   Go Now
                 </Link>
               )}
            </li>
          </ul>
        </div>
      </section>

      {/* Active Roadmap */}
      <section>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-2xl font-bold text-white">Active Neural Path</h2>
            <Link href="/dashboard/roadmaps" className="text-accent-cyan hover:underline text-sm">View Full Map</Link>
          </div>
          
          <div className="p-8 border glass-panel border-accent-cyan/30 relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-64 h-64 bg-accent-cyan/10 rounded-full blur-3xl -mr-32 -mt-32"></div>
            
            <div className="relative z-10 flex items-start justify-between">
              <div>
                <div className="inline-block px-3 py-1 mb-4 text-xs font-bold text-black rounded bg-accent-cyan">
                  {progress.percent === 100 ? 'COMPLETED' : 'IN PROGRESS'}
                </div>
                <h3 className="mb-2 text-2xl font-bold text-white">{roadmapsData[0].title}</h3>
                <p className="max-w-xl mb-6 text-text-secondary">
                  {roadmapsData[0].description}
                </p>
                
                <div className="flex items-center gap-4">
                  <div className="w-full max-w-xs h-2 rounded-full bg-gray-800 overflow-hidden">
                    <div 
                      className="h-full bg-accent-cyan shadow-[0_0_10px_#00f3ff] transition-all duration-1000"
                      style={{ width: `${progress.percent}%` }}
                    ></div>
                  </div>
                  <span className="text-accent-cyan font-mono">{progress.percent}% Synced</span>
                </div>
              </div>
              
              <Link href="/dashboard/roadmaps" className="mt-8 px-6 py-2 border border-accent-cyan text-accent-cyan hover:bg-accent-cyan hover:text-black transition-all rounded font-bold uppercase text-sm">
                {progress.percent > 0 ? 'Resume Link' : 'Start Link'}
              </Link>
            </div>
          </div>
      </section>
    </div>
  );
}
