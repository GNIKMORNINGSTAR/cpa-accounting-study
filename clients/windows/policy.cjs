'use strict';
const fs = require('node:fs/promises');
const path = require('node:path');

const entry = 'study://app/index.html';
const contentTypes = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8',
  '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.webmanifest': 'application/manifest+json',
  '.svg': 'image/svg+xml', '.png': 'image/png', '.webp': 'image/webp', '.jpg': 'image/jpeg',
  '.woff2': 'font/woff2', '.mp3': 'audio/mpeg'
};
const csp = [
  "default-src 'none'", "script-src 'self' 'unsafe-inline'", "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:", "font-src 'self'", "media-src 'self' blob:", "manifest-src 'self'",
  "connect-src 'self' https://api.github.com", "object-src 'none'", "base-uri 'none'",
  "frame-ancestors 'none'", "form-action 'none'"
].join('; ');

// Never map arbitrary paths from renderer messages to the host filesystem.
function localResource(raw) {
  const url = new URL(raw);
  if (url.protocol !== 'study:' || url.host !== 'app' || url.username || url.password) return null;
  const name = url.pathname.slice(1);
  if (!/^[a-zA-Z0-9_-][a-zA-Z0-9._-]*$/.test(name)) return null;
  const type = contentTypes[path.extname(name)];
  if (!type || (name.endsWith('.html') && name !== 'index.html')) return null;
  return { name, type };
}
function permitted(raw, method) {
  try {
    if (localResource(raw)) return method === 'GET';
    const u = new URL(raw);
    if (u.origin !== 'https://api.github.com' || u.username || u.password) return false;
    const base = '/repos/GNIKMORNINGSTAR/cpa-study-data';
    if (u.pathname === base + '/contents/study.enc.json') return ['GET','PUT','OPTIONS'].includes(method);
    return ['GET','OPTIONS'].includes(method) &&
      (u.pathname === base || /^\/git\/blobs\/[0-9a-f]{40}$/.test(u.pathname.slice(base.length)) && u.pathname.startsWith(base));
  } catch { return false; }
}
function external(raw) {
  if (typeof raw !== 'string' || raw.length > 2048) return null;
  try {
    const u = new URL(raw);
    if (u.protocol !== 'https:' || u.username || u.password || u.port ||
        !/^[a-z0-9.-]+\.[a-z]{2,}$/i.test(u.hostname) || /\.(local|localhost|internal)$/i.test(u.hostname)) return null;
    return u.href;
  } catch { return null; }
}
function exportFile({name, base64}) {
  if (typeof name !== 'string' || typeof base64 !== 'string' || !/\.(docx|json)$/i.test(name) ||
      /[\x00-\x1f\\/:*?"<>|]/.test(name) || name.length > 180 || !base64.length ||
      base64.length > 64 * 1024 * 1024 || base64.length % 4 || /[^a-zA-Z0-9+/=]/.test(base64)) {
    throw Error('Invalid export');
  }
  const bytes = Buffer.from(base64, 'base64');
  const ext = path.extname(name).slice(1).toLowerCase();
  if (ext === 'docx' && bytes.readUInt32LE(0) !== 0x04034b50) throw Error('Invalid DOCX');
  if (ext === 'json') JSON.parse(bytes.toString('utf8'));
  return { name, ext, bytes };
}

// One key per OS user. Preserve operation order if disconnect races with remember.
function vault(folder, safeStorage, platform = process.platform) {
  const target = path.join(folder, 'study-credential.dat');
  let pending = Promise.resolve();
  async function run(op, value) {
    if (op === 'clear') {
      await fs.rm(target, {force:true});
      await fs.rm(target + '.new', {force:true});
      return '';
    }
    if (op !== 'load' && op !== 'save') throw Error('Unsupported operation');
    let encrypted;
    if (op === 'load') {
      try { encrypted = await fs.readFile(target); }
      catch (error) { if (error.code === 'ENOENT') return ''; throw error; }
    }
    if (platform !== 'win32' || !await safeStorage.isAsyncEncryptionAvailable()) throw Error('Unavailable');
    if (op === 'load') return (await safeStorage.decryptStringAsync(encrypted)).result;
    if (typeof value !== 'string' || value.length > 4096 || !/^CPS1\.[A-Za-z0-9_-]+$/.test(value)) throw Error('Invalid profile');
    const bytes = await safeStorage.encryptStringAsync(value);
    const tmp = target + '.new';
    await fs.writeFile(tmp, bytes, {mode:0o600, flush:true});
    await fs.rename(tmp, target);
    return '';
  }
  return (op, value) => {
    const job = pending.then(() => run(op, value));
    pending = job.catch(() => {});
    return job;
  };
}

module.exports = { entry, csp, localResource, permitted, external, exportFile, vault };
