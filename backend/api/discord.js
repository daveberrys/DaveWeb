const userId = '1149685116042485781';
const offline = {
  displayName: null,
  username: null,
  state: null,
  status: 'offline',
  avatarUrl: null,
};

function avatarUrl(user) {
  return user.avatar
    ? `https://cdn.discordapp.com/avatars/${user.id}/${user.avatar}.png?size=256`
    : null;
}

export async function GET() {
  try {
    const response = await fetch(`https://api.lanyard.rest/v1/users/${userId}`);
    const payload = response.ok ? await response.json() : null;
    const presence = payload?.data;

    if (!payload?.success || !presence?.discord_user) {
      return { ...offline };
    }

    const user = presence.discord_user;
    const customStatus = presence.activities?.find(activity => activity.type === 4);

    return {
      displayName: user.global_name || user.username || null,
      username: user.username || null,
      state: customStatus?.state || null,
      status: presence.discord_status || 'offline',
      avatarUrl: avatarUrl(user),
    };
  } catch {
    return { ...offline };
  }
}
