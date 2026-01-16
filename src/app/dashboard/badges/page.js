import Badge from '@/components/Gamification/Badge';

export default function BadgesPage() {
  const badges = [
    { id: 1, name: "Hello World", description: "Created your first roadmap.", icon: "🌱", rarity: "common", unlocked: true },
    { id: 2, name: "Bug Hunter", description: "Resolved 5 GitHub issues.", icon: "🐛", rarity: "rare", unlocked: true },
    { id: 3, name: "Full Stack Hero", description: "Completed Frontend & Backend trees.", icon: "⚡", rarity: "legendary", unlocked: false },
    { id: 4, name: "Open Sourcerer", description: "Contributed to 10 projects.", icon: "🧙‍♂️", rarity: "epic", unlocked: false },
  ];

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-8">Achievements</h1>
      
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {badges.map(badge => (
          <Badge key={badge.id} badge={badge} />
        ))}
      </div>
    </div>
  );
}
