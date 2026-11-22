const apiBase = 'https://api.github.com';

function buildHeader() {
  return {
    'Authorization': `Bearer ${process.env.GITHUB_API}`,
    'Accept': 'application/vnd.github+json',
    'User-Agent': 'daveberrys',
  };
}

async function fetchStats(path, isRepo) {
  const url = `${apiBase}/${isRepo ? 'repos' : 'orgs'}/${path}`;
  const response = await fetch(url, { headers: buildHeader() });

  if (!response.ok) throw new Error(`GitHub API Error: ${response.status}`);

  const data = await response.json();
  return isRepo
    ? { stars: data.stargazers_count, forks: data.forks, type: 'repository' }
    : { followers: data.followers, repos: data.public_repos, type: 'organization' };
}

export async function GET(req) {
  const path = req.query.url;
  if (!path) throw new Error('Missing url query parameter');

  return fetchStats(path, path.includes('/'));
}
