import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

function isDirectory(candidate) {
  try {
    return fs.statSync(candidate).isDirectory();
  } catch (error) {
    return false;
  }
}

function containsMarkdown(candidate) {
  try {
    return fs.readdirSync(candidate).some(file => file.endsWith('.md'));
  } catch (error) {
    return false;
  }
}

function resolveDefaultNewsDir() {
  const candidates = [];

  if (typeof import.meta !== 'undefined' && import.meta.url) {
    try {
      candidates.push(path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'news'));
    } catch (error) {
      // not a file URL (e.g. bundled code) - try the other candidates.
    }
  }

  if (typeof __dirname !== 'undefined') {
    candidates.push(path.join(__dirname, '..', 'news'));
    candidates.push(path.join(__dirname, 'news'));
  }

  const cwd = process.cwd();
  candidates.push(path.join(cwd, 'news'));
  candidates.push(path.join(cwd, 'backend', 'news'));
  candidates.push(path.join(path.dirname(cwd), 'news'));

  return candidates.find(containsMarkdown) || candidates.find(isDirectory) || candidates[0];
}

const defaultNewsDir = resolveDefaultNewsDir();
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
