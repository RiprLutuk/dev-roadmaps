export default function Badge({ badge }) {
  const rarityColors = {
    common: "border-gray-500 text-gray-400 bg-gray-900/50",
    rare: "border-accent-cyan text-accent-cyan bg-accent-cyan/10 shadow-neon-cyan",
    epic: "border-accent-purple text-accent-purple bg-accent-purple/10 shadow-neon-pink",
    legendary: "border-yellow-400 text-yellow-400 bg-yellow-400/10 shadow-[0_0_20px_rgba(255,215,0,0.5)] animate-pulse"
  };

  return (
    <div className={`relative p-4 text-center border-2 rounded-xl transition-transform hover:scale-105 ${rarityColors[badge.rarity]} ${!badge.unlocked && 'opacity-50 grayscale'}`}>
      <div className="text-4xl mb-3">{badge.icon}</div>
      <h3 className="font-bold uppercase tracking-wider text-sm mb-1">{badge.name}</h3>
      <p className="text-xs opacity-80">{badge.description}</p>
      
      {!badge.unlocked && (
        <div className="absolute inset-0 flex items-center justify-center bg-black/60 rounded-xl">
          <span className="text-xs font-bold tracking-widest uppercase text-white border border-white/30 px-2 py-1 bg-black/50 backdrop-blur-sm">Locked</span>
        </div>
      )}
    </div>
  );
}
