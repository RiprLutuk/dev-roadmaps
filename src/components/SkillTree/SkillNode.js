'use client';

import { useState } from 'react';

export default function SkillNode({ node, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  // Status-based styles
  // Status-based styles
  // Modern Soft aesthetics
  const statusStyles = {
    locked: "bg-gray-100 dark:bg-bg-tertiary/50 border-transparent text-gray-400 dark:text-text-dim grayscale opacity-70 shadow-none",
    unlocked: "bg-white dark:bg-bg-secondary border-gray-200 dark:border-border-color text-slate-600 dark:text-text-secondary hover:border-accent-cyan hover:text-accent-cyan hover:shadow-card",
    "in-progress": "bg-white dark:bg-bg-secondary border-accent-cyan text-accent-cyan ring-1 ring-accent-cyan/20 shadow-glow animate-pulse-slow",
    completed: "bg-emerald-50/50 dark:bg-accent-green/10 border-emerald-500/30 text-emerald-600 dark:text-accent-green shadow-sm"
  };

  return (
    <div 
      className={`absolute w-auto min-w-[180px] p-0 transition-all duration-500 transform -translate-x-1/2 -translate-y-1/2 group z-10 hover:z-20`}
      style={{ left: `${node.position.x}px`, top: `${node.position.y}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => node.status !== 'locked' && onClick(node)}
    >
      {/* Node Content (Modern Card) */}
      <div className={`relative px-5 py-4 border rounded-2xl backdrop-blur-xl transition-all duration-300 ${statusStyles[node.status]} cursor-pointer group-hover:scale-105 group-hover:-translate-y-1`}>
         
         <div className="flex items-center justify-between mb-2">
            <span className="text-[10px] font-bold uppercase tracking-widest opacity-60">{node.category}</span>
            {node.status === 'completed' && (
              <div className="w-5 h-5 rounded-full bg-accent-green text-black flex items-center justify-center text-xs font-bold">✓</div>
            )}
         </div>
         
         <div className="font-bold text-base tracking-tight mb-1">{node.title}</div>
         
         {/* Minimal Progress Line */}
         {node.status === 'in-progress' && (
           <div className="absolute bottom-0 left-0 w-full h-1 bg-accent-cyan/20 overflow-hidden rounded-b-2xl">
              <div className="h-full bg-accent-cyan w-1/3 animate-loading-bar"></div>
           </div>
         )}
      </div>
      
      {/* Tooltip */}
      {isHovered && (
        <div className="absolute top-14 left-1/2 transform -translate-x-1/2 w-48 p-4 text-left bg-[#0a0a0a] border border-white/10 rounded-xl shadow-2xl z-50 pointer-events-none animate-in fade-in zoom-in-95 duration-150">
          <div className="flex items-center justify-between mb-1">
             <span className="text-[10px] font-bold text-accent-cyan uppercase tracking-wider">{node.category}</span>
             <span className={`w-1.5 h-1.5 rounded-full ${node.status === 'completed' ? 'bg-green-500 shadow-[0_0_5px_#22c55e]' : 'bg-gray-600'}`}></span>
          </div>
          <p className="font-bold text-white text-sm mb-1">{node.title}</p>
          <p className="text-xs text-gray-400 leading-relaxed">{node.description}</p>
        </div>
      )}
    </div>
  );
}
