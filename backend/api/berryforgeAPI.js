const apiBase = 'https://git.blueson.tech/api/v1';

function buildHeader() {
  return {
    'Authorization': `token ${process.env.BERRYFORGE_API}`,
    'Accept': 'application/json',
    'User-Agent': 'daveberrys',
  }
}

async function fetchStats(path, isRepo) {
  const url = `${apiBase}/${isRepo ? 'repos' : 'users'}/${path}`;
  const response = await fetch(url, { headers: buildHeader() });

  if (!response.ok) throw new Error(`BerryForge API Error: ${response.status}`);

  const data = await response.json();
  if (isRepo) {
    return {
      stars: data.stars_count,
      forks: data.forks_count,
      type: 'repository',
    };
  }

  const reposResponse = await fetch(`${url}/repos`, { headers: buildHeader() });
  const repos = reposResponse.ok ? await reposResponse.json() : [];
  return {
    followers: data.followers_count || 0,
    repos: repos.length,
    type: 'profile',
  };
}

export async function GET(req) {
  const path = req.query.url;
  if (!path) throw new Error('Missing url query parameter');

  return fetchStats(path, path.includes('/'));
}
