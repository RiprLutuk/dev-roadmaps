import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[url('/grid.svg')] bg-center">
      {/* Hero Section */}
      <section className="container pt-32 pb-20 text-center">
        <div className="inline-block px-4 py-2 mb-6 border rounded-full border-accent-cyan/30 bg-accent-cyan/10 text-accent-cyan">
          <span className="text-sm font-bold tracking-wider uppercase animate-pulse">System Online</span>
        </div>
        
        <h1 className="mb-6 text-6xl font-bold md:text-8xl">
          <span className="text-white">Level Up Your </span>
          <br />
          <span className="text-gradient">Dev Skills</span>
        </h1>
        
        <p className="max-w-2xl mx-auto mb-10 text-xl text-text-secondary">
          Gamified learning paths for modern developers. Master new technologies, verify your code via GitHub, and build your ultimate skill tree.
        </p>
        
        <div className="flex justify-center gap-6">
          <Link href="/dashboard" className="btn-primary">
            Initialize Journey
          </Link>
          <button className="px-8 py-3 font-semibold transition-colors duration-300 border border-transparent text-text-secondary hover:text-white">
            View Roadmaps
          </button>
        </div>
      </section>

      {/* Features Grid */}
      <section className="container py-20">
        <div className="grid gap-8 md:grid-cols-3">
          {[
            {
              title: "Interactive Skill Trees",
              desc: "Visualize your progress with RPG-style node trees and dependencies.",
              icon: "⚡"
            },
            {
              title: "GitHub Verification",
              desc: "Link your repos to prove mastery and unlock achievement badges.",
              icon: "🔗"
            },
            {
              title: "Community Quests",
              desc: "Contribute to open source projects to earn rare loot (badges).",
              icon: "🛡️"
            }
          ].map((feature, idx) => (
            <div key={idx} className="p-8 transition-all duration-300 border glass-panel hover:border-accent-cyan/50 hover:shadow-[0_0_30px_rgba(0,243,255,0.1)] transform hover:scale-105 group">
              <div className="mb-4 text-4xl">{feature.icon}</div>
              <h3 className="mb-3 text-xl font-bold text-white group-hover:text-accent-cyan">{feature.title}</h3>
              <p className="text-text-secondary">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
