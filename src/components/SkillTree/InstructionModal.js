'use client';

'use client';

export default function InstructionModal({ node, isOpen, onClose }) {
  if (!isOpen || !node) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="relative w-full max-w-lg overflow-hidden bg-[#0a0a0a] border border-white/10 rounded-2xl shadow-2xl animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Decorative Top Line */}
        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-accent-cyan to-accent-purple opacity-50"></div>

        {/* Header */}
        <div className="px-8 pt-8 pb-4">
          <div className="flex items-start justify-between">
            <div>
              <span className="inline-block px-2 py-1 mb-3 text-[10px] font-bold tracking-widest text-accent-cyan uppercase bg-accent-cyan/10 rounded">
                MISSION BRIEFING
              </span>
              <h2 className="text-3xl font-bold text-white">{node.title}</h2>
              <p className="mt-2 text-text-secondary leading-relaxed">{node.description}</p>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 -mr-2 text-gray-500 transition-colors rounded-full hover:bg-white/5 hover:text-white"
            >
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="px-8 pb-8 space-y-8">
          
          {/* Step 1 */}
          <div className="relative pl-6 border-l border-gray-800">
            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-gray-600 ring-4 ring-[#0a0a0a]"></div>
            <h3 className="text-sm font-semibold text-white">Objective</h3>
            <p className="mt-1 text-sm text-gray-400">
              Push a repository to GitHub that demonstrates your mastery of this skill.
            </p>
          </div>

          {/* Step 2 */}
          <div className="relative pl-6 border-l border-gray-800">
            <div className="absolute -left-[5px] top-0 w-2.5 h-2.5 rounded-full bg-accent-cyan ring-4 ring-[#0a0a0a]"></div>
            <h3 className="text-sm font-semibold text-white">Verification Tag</h3>
            <p className="mt-1 text-sm text-gray-400 mb-3">
              1. Add topic <strong>{node.id}</strong> to your repo.
            </p>
            <div className="group flex items-center justify-between p-3 mb-4 bg-gray-900/50 border border-white/10 rounded-lg hover:border-accent-cyan/50 transition-colors cursor-pointer" onClick={() => navigator.clipboard.writeText(node.id)}>
              <code className="font-mono text-accent-cyan font-bold">{node.id}</code>
              <span className="text-xs text-gray-600 group-hover:text-white transition-colors">Copy</span>
            </div>

            <div className="pl-4 border-l-2 border-dashed border-gray-800">
               <p className="text-sm font-bold text-white mb-1">Code Requirement:</p>
               <p className="text-xs text-text-secondary">
                 Your repo MUST contain {node.validation?.files ? `file: ${node.validation.files.join(' or ')}` : 'relevant code'}.
                 {node.validation?.extensions && ` (Extension: ${node.validation.extensions.join(', ')})`}
               </p>
            </div>
          </div>

          {/* Action */}
          <div className="pt-4 mt-6">
            <a 
              href="https://github.com/new" 
              target="_blank" 
              className="flex items-center justify-center w-full gap-2 px-6 py-3 font-semibold text-black transition-all rounded-lg bg-white hover:bg-accent-cyan hover:scale-[1.02]"
            >
              <span>Initialize Mission on GitHub</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"></path><polyline points="15 3 21 3 21 9"></polyline><line x1="10" y1="14" x2="21" y2="3"></line></svg>
            </a>
          </div>
        </div>

      </div>
    </div>
  );
}
