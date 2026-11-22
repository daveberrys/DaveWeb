import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const defaultNewsDir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'news');
const dateLine = /\*{0,2}Date\*{0,2}\s*:\s*(.+?)(?:\s*<br\s*\/?\s*>)?\s*$/i;

function findDate(content) {
  const line = content.split('\n').find(line => dateLine.test(line));
  return line ? line.match(dateLine)[1].trim() : '';
}

function toTimestamp(dateStr) {
  const timestamp = Date.parse(dateStr.replace(/(\d+)(?:st|nd|rd|th)/i, '$1'));
  return Number.isNaN(timestamp) ? 0 : timestamp;
}

export async function fetchAll(newsDir = defaultNewsDir) {
  return fs.readdirSync(newsDir)
    .filter(file => file.endsWith('.md'))
    .map(file => ({
      file,
      dateStr: findDate(fs.readFileSync(path.join(newsDir, file), 'utf8')),
    }))
    .sort((a, b) => toTimestamp(b.dateStr) - toTimestamp(a.dateStr));
}

export async function fetch(newsName, newsDir = defaultNewsDir) {
  if (!newsName || path.basename(newsName) !== newsName) {
    throw new Error('Invalid news name');
  }

  const filePath = path.join(newsDir, `${newsName}.md`);
  if (!fs.existsSync(filePath)) {
    throw new Error('News not found');
  }

  return fs.readFileSync(filePath, 'utf8');
}
