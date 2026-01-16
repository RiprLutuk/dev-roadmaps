'use client';

import { useState, useEffect, useRef } from 'react';
import SkillNode from './SkillNode';

export default function SkillCanvas({ nodes = [], onNodeClick }) {
  const [connections, setConnections] = useState([]);
  const containerRef = useRef(null);

  // Large fixed canvas size to ensure plenty of space
  const CANVAS_WIDTH = 2400;
  const CANVAS_HEIGHT = 1600;

  useEffect(() => {
    if (nodes.length > 0) {
      // Calculate connections logic...
      // (Keep existing logic)
      const links = [];
      nodes.forEach(node => {
        if (node.dependencies) {
          node.dependencies.forEach(depId => {
            const parent = nodes.find(n => n.id === depId);
            if (parent) {
              links.push({
                from: parent,
                to: node,
                status: node.status === 'locked' ? 'locked' : 'active'
              });
            }
          });
        }
      });
      setConnections(links);

      // Auto-Scroll to Center (Strategy: Center of First Node or fixed center)
      if (containerRef.current) {
        // Initial scroll to align somewhat with the first node (x=1200)
        // Viewport width might be ~1000-1400. Center is ~600-700.
        // We want 1200 to be in the middle. So scrollLeft = 1200 - (Viewport/2).
        const viewportWidth = containerRef.current.clientWidth;
        const scrollTarget = 1200 - (viewportWidth / 2);
        
        containerRef.current.scrollTo({
            left: scrollTarget > 0 ? scrollTarget : 0,
            top: 0,
            behavior: 'smooth'
        });
      }
    }
  }, [nodes]);

  const handleNodeClick = (node) => {
    if (onNodeClick) onNodeClick(node);
  };

  return (
    <div 
      className="relative w-full h-full overflow-auto bg-bg-secondary/20 scrollbar-hide cursor-grab active:cursor-grabbing" 
      ref={containerRef}
    >
      {/* Fixed Large Grid Container */}
      <div 
        className="relative"
        style={{ width: `${CANVAS_WIDTH}px`, height: `${CANVAS_HEIGHT}px` }}
      >
        {/* Grid Pattern */}
        <div 
            className="absolute inset-0 opacity-20 pointer-events-none"
            style={{ 
                backgroundImage: "url('/grid.svg')", 
                backgroundSize: '40px 40px' 
            }}
        ></div>
      
        {/* Connections Layer (SVG) */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
            <defs>
            <linearGradient id="line-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="var(--accent-cyan)" stopOpacity="0.4" />
                <stop offset="100%" stopColor="var(--accent-purple)" stopOpacity="0.7" />
            </linearGradient>
            </defs>
            
            {connections.map((link, idx) => (
            <line
                key={idx}
                x1={link.from.position.x}
                y1={link.from.position.y}
                x2={link.to.position.x}
                y2={link.to.position.y}
                stroke={link.status === 'locked' ? 'var(--text-dim)' : 'url(#line-gradient)'}
                strokeWidth="2"
                strokeDasharray={link.status === 'locked' ? "6,6" : "0"}
                className="transition-all duration-500"
            />
            ))}
        </svg>

        {/* Nodes Layer */}
        {nodes.map(node => (
            <SkillNode 
            key={node.id} 
            node={node} 
            onClick={handleNodeClick} 
            />
        ))}
      </div>
    </div>
  );
}
