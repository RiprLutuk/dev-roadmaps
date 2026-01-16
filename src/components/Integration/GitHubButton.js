'use client';

import { useSession, signIn, signOut } from "next-auth/react";

export default function GitHubButton() {
  const { data: session, status } = useSession();

  if (status === 'loading') {
    return (
      <button className="flex items-center gap-2 px-4 py-2 font-bold text-white bg-gray-800 border border-gray-600 rounded opacity-50 cursor-not-allowed">
        Loading...
      </button>
    );
  }

  if (session) {
    return (
      <button 
        onClick={() => signOut()}
        className="flex items-center gap-2 px-4 py-2 font-bold text-green-400 bg-green-400/10 border border-green-400 rounded hover:bg-green-400/20 transition-all group"
        title="Click to sign out"
      >
        <img 
          src={session.user.image} 
          alt={session.user.name}
          className="w-6 h-6 rounded-full border border-green-400" 
        />
        <span className="group-hover:hidden">@{session.user.username || session.user.name}</span>
        <span className="hidden group-hover:inline">Sign Out</span>
      </button>
    );
  }

  return (
    <button 
      onClick={() => signIn('github')}
      className="flex items-center gap-2 px-4 py-2 font-bold text-white transition-all bg-gray-800 border border-gray-600 rounded hover:bg-gray-700 hover:border-white hover:scale-105 transform"
    >
      <span className="text-xl"></span> Sign in with GitHub
    </button>
  );
}

