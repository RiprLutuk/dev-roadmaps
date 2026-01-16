export async function fetchUserRepos(username) {
  try {
    const response = await fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`);
    if (!response.ok) {
      if (response.status === 404) throw new Error('User not found');
      throw new Error('Failed to fetch repositories');
    }
    return await response.json();
  } catch (error) {
    console.error("GitHub API Error:", error);
    throw error;
  }
}

// Helper: Check if a repo has specific file types or filenames
async function checkRepoContent(username, repoName, validationRule) {
  if (!validationRule) return true; // No strict rule, just topic is enough

  try {
    const response = await fetch(`https://api.github.com/repos/${username}/${repoName}/contents`);
    if (!response.ok) return false;
    
    const files = await response.json();
    if (!Array.isArray(files)) return false;

    // Check for specific filename
    if (validationRule.files) {
      const found = files.some(f => validationRule.files.includes(f.name));
      if (found) return true;
    }

    // Check for specific extension
    if (validationRule.extensions) {
      const found = files.some(f => validationRule.extensions.some(ext => f.name.endsWith(ext)));
      if (found) return true;
    }
    
    return false;
  } catch (e) {
    console.error(`Failed to check contents for ${repoName}:`, e);
    return false;
  }
}

export async function verifySkillsAgainstRepos(skills, repos, username) {
  const verifiedMap = new Set();
  
  // 1. Identify potential matches via Topics
  const potentialMatches = [];
  
  repos.forEach(repo => {
    repo.topics?.forEach(topic => {
      const t = topic.toLowerCase();
      const skillId = t.startsWith('skill-') ? t.replace('skill-', '') : t;
      
      const skillNode = skills.find(s => s.id === skillId);
      if (skillNode) {
        potentialMatches.push({ skill: skillNode, repo });
      }
    });
  });

  // 2. Deep Verification (Check Content)
  // We verify in parallel to save time
  await Promise.all(potentialMatches.map(async ({ skill, repo }) => {
    const isContentValid = await checkRepoContent(username, repo.name, skill.validation);
    if (isContentValid) {
      verifiedMap.add(skill.id);
      console.log(`Verified skill: ${skill.id} via repo ${repo.name}`);
    } else {
      console.log(`Skill ${skill.id} matched topic but failed content validation on ${repo.name}`);
    }
  }));

  return skills.map(node => {
    if (verifiedMap.has(node.id)) {
      return { ...node, status: 'completed' };
    }
    return node;
  });
}
