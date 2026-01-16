'use client';

import { useSession } from 'next-auth/react';
import { useState, useEffect } from 'react';
import { fetchUserRepos } from '@/utils/github';
import roadmapsData from '@/data/roadmaps.json';

export default function DebugPage() {
  const { data: session } = useSession();
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const allSkillIds = roadmapsData.flatMap(r => r.nodes).map(n => n.id);

  useEffect(() => {
    if (session?.user?.username) {
      loadRepos(session.user.username);
    }
  }, [session]);

  const loadRepos = async (username) => {
    setLoading(true);
    try {
      const data = await fetchUserRepos(username);
      setRepos(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h1 className="text-3xl font-bold text-white mb-6">System Diagnostics (Debug)</h1>
      
      <div className="glass-panel p-6 mb-8">
        <h2 className="text-xl font-bold text-accent-cyan mb-4">User Session</h2>
        <pre className="bg-gray-900 p-4 rounded text-xs overflow-auto text-gray-300">
          {JSON.stringify(session, null, 2)}
        </pre>
      </div>

      <div className="glass-panel p-6">
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-xl font-bold text-white">Repository Scan</h2>
          <button 
            onClick={() => session?.user?.username && loadRepos(session.user.username)}
            disabled={loading}
            className="btn-primary text-xs px-3 py-1"
          >
            {loading ? 'Scanning...' : 'Refresh Data'}
          </button>
        </div>

        {error && <p className="text-red-400 mb-4">{error}</p>}

        {repos.length === 0 && !loading ? (
          <p className="text-text-secondary">No public repositories found or not connected.</p>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm text-gray-400">
              <thead className="bg-white/5 uppercase font-bold text-xs text-white">
                <tr>
                  <th className="p-3">Repository</th>
                  <th className="p-3">Topics Found</th>
                  <th className="p-3">Matched Skill ID</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-700">
                {repos.map((repo) => {
                  const topics = repo.topics || [];
                  const matchedSkills = topics.map(t => {
                    // Check exact match or skill- prefix
                    const simple = t.toLowerCase();
                    const prefixed = t.replace('skill-', '').toLowerCase();
                    
                    if (allSkillIds.includes(simple)) return simple;
                    if (t.startsWith('skill-') && allSkillIds.includes(prefixed)) return prefixed;
                    return null;
                  }).filter(Boolean);

                  return (
                    <tr key={repo.id} className="hover:bg-white/5">
                      <td className="p-3">
                        <a href={repo.html_url} target="_blank" className="text-accent-cyan hover:underline">
                          {repo.name}
                        </a>
                        <div className="text-xs text-gray-600">{repo.full_name}</div>
                      </td>
                      <td className="p-3">
                        {topics.length > 0 ? (
                          <div className="flex flex-wrap gap-1">
                            {topics.map(t => (
                              <span key={t} className="px-2 py-0.5 rounded-full bg-gray-700 text-xs text-white">
                                {t}
                              </span>
                            ))}
                          </div>
                        ) : (
                          <span className="text-gray-600 italic">No topics</span>
                        )}
                      </td>
                      <td className="p-3">
                        {matchedSkills.length > 0 ? (
                          matchedSkills.map(skill => (
                            <span key={skill} className="inline-block px-2 py-0.5 rounded bg-green-500/20 text-green-400 font-bold text-xs mr-1 border border-green-500/50">
                              ✓ {skill}
                            </span>
                          ))
                        ) : (
                          <span className="text-gray-600">-</span>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
