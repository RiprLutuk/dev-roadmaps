'use client';

import { useSession, signOut } from 'next-auth/react';
import ThemeToggle from '@/components/ThemeToggle';

export default function SettingsPage() {
  const { data: session } = useSession();

  const handleResetProgress = () => {
    if (confirm('Are you sure? This will clear all verified skills from this device.')) {
      localStorage.removeItem('verified_skills');
      window.location.reload();
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-2">Settings</h1>
      <p className="text-text-secondary mb-8">Manage your preferences and account data.</p>

      {/* Profile Section */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Profile</h2>
        <div className="glass-panel p-6">
          <div className="flex items-center gap-4 mb-6">
            <div className="w-16 h-16 rounded-full bg-gradient-to-br from-accent-cyan to-accent-purple flex items-center justify-center text-xl font-bold text-white uppercase">
              {session?.user?.name?.[0] || 'G'}
            </div>
            <div>
              <p className="text-lg font-bold text-white">{session?.user?.name || 'Guest User'}</p>
              <p className="text-sm text-text-secondary">{session?.user?.email || 'Not connected'}</p>
              {session?.user?.username && (
                 <p className="text-xs text-accent-cyan mt-1">@{session.user.username}</p>
              )}
            </div>
          </div>
          
          {session ? (
            <button 
              onClick={() => signOut()} 
              className="px-4 py-2 text-sm text-red-400 border border-red-400 rounded hover:bg-red-400/10 transition-colors"
            >
              Sign Out from GitHub
            </button>
          ) : (
            <p className="text-sm text-yellow-400">Sign in to sync your progress.</p>
          )}
        </div>
      </section>

      {/* Appearance Section */}
      <section className="mb-8">
        <h2 className="text-xl font-bold text-white mb-4">Appearance</h2>
        <div className="glass-panel p-6 flex items-center justify-between">
          <div>
            <p className="font-bold text-white">Theme Preference</p>
            <p className="text-sm text-text-secondary">Switch between Cyberpunk (Dark) and Corporate (Light) modes.</p>
          </div>
          <ThemeToggle />
        </div>
      </section>

      {/* Danger Zone */}
      <section>
        <h2 className="text-xl font-bold text-red-400 mb-4">Danger Zone</h2>
        <div className="glass-panel p-6 border-red-400/30">
          <div className="flex items-center justify-between">
            <div>
              <p className="font-bold text-white">Reset Local Progress</p>
              <p className="text-sm text-text-secondary">Clear all locally cached skill verifications. Does not affect GitHub data.</p>
            </div>
            <button 
              onClick={handleResetProgress}
              className="px-4 py-2 text-sm font-bold text-white bg-red-500/80 hover:bg-red-500 rounded transition-colors"
            >
              Reset Data
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
