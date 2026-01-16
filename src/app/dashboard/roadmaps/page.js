'use client';

import { useState, useEffect } from 'react';
import SkillCanvas from '@/components/SkillTree/SkillCanvas';
import roadmapsData from '@/data/roadmaps.json';

import InstructionModal from '@/components/SkillTree/InstructionModal';

export default function RoadmapsPage() {
  const [activeRoadmap, setActiveRoadmap] = useState(roadmapsData[0]);
  const [selectedNode, setSelectedNode] = useState(null);

  const handleNodeClick = (node) => {
    setSelectedNode(node);
  };

  useEffect(() => {
    const loadSkills = () => {
      const verifiedJson = localStorage.getItem('verified_skills');
      if (verifiedJson) {
        const verifiedIds = JSON.parse(verifiedJson);
        // Always update map to reflect latest storage
        setActiveRoadmap(prev => ({
          ...prev,
          nodes: prev.nodes.map(node => ({
            ...node,
            status: verifiedIds.includes(node.id) ? 'completed' : (node.status === 'completed' ? 'unlocked' : node.status)
          }))
        }));
      }
    };

    // Initial load
    loadSkills();

    // Listen for updates from Layout
    window.addEventListener('skills_updated', loadSkills);
    return () => window.removeEventListener('skills_updated', loadSkills);
  }, []);

  return (
    <div className="flex flex-col min-h-[85vh]">
      {/* Roadmap Selector (Header) */}
      <div className="shrink-0 mb-6">
        <div className="inline-flex p-1 bg-bg-secondary border border-glass-border rounded-xl">
          {roadmapsData.map(map => (
             <button
               key={map.id}
               onClick={() => setActiveRoadmap(map)}
               className={`px-6 py-2 rounded-lg text-sm font-bold transition-all duration-200 ${
                 activeRoadmap.id === map.id 
                   ? 'bg-accent-cyan text-bg-primary shadow-glow' 
                   : 'text-text-secondary hover:text-white hover:bg-white/5'
               }`}
             >
               {map.title}
             </button>
          ))}
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 relative overflow-hidden bg-bg-secondary/50 backdrop-blur-sm border border-glass-border rounded-2xl shadow-inner">
         <div className="absolute inset-0 bg-modern-grid opacity-20 pointer-events-none"></div>
         
         <SkillCanvas 
           nodes={activeRoadmap.nodes} 
           onNodeClick={handleNodeClick}
         />
      </div>

      {/* Modal */}
      {selectedNode && (
        <InstructionModal 
          node={selectedNode} 
          onClose={() => setSelectedNode(null)} 
        />
      )}
    </div>
  );
}
