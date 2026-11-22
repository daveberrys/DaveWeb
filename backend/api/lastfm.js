const username = 'daveberrycb';

function unavailable() {
  return { albumArt: null, artist: null, isPlaying: false, song: null };
}

export async function GET() {
  const apiKey = process.env.LASTFM_API_KEY;
  if (!apiKey) return unavailable();

  const url = `https://pylastfmcurrent.vercel.app/api/now_playing?user=${username}&api_key=${apiKey}`;

  try {
    const response = await fetch(url);
    return response.ok ? await response.json() : unavailable();
  } catch {
    return unavailable();
  }
}
