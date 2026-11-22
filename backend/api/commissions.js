function buildEmbed({ selections, total, extraInfo, contact }) {
  const selectionLines = Object.entries(selections)
    .map(([group, item]) => `**${group}:** ${item}`)
    .join('\n');

  const fields = [
    { name: 'Selections', value: selectionLines || '*No selections*' },
    { name: 'Total', value: `$${total}`, inline: true },
  ];

  if (extraInfo) {
    fields.push({ name: 'Extra Info', value: extraInfo });
  }

  return {
    title: 'New Commission Request',
    color: 0x008BFF,
    fields,
    footer: { text: `Contact: ${contact}` },
  };
}

export async function POST(req) {
  const webhookUrl = process.env.DISCORD_WEBHOOK_URL;
  if (!webhookUrl) throw new Error('Discord webhook URL is not configured');

  const response = await fetch(webhookUrl, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ embeds: [buildEmbed(req.body)] }),
  });

  if (!response.ok) throw new Error('Discord webhook failed');

  return { success: true };
}
