// Serveur local. Il reproduit les règles de exemples/htaccess.exemple ; il ne les exécute pas.
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, resolve, extname, sep } from 'node:path';
import { pathToFileURL } from 'node:url';

const TYPES = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8', '.md': 'text/plain; charset=utf-8', '.yml': 'text/yaml; charset=utf-8', '.png': 'image/png', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon' };

export function creerServeur(dossier) {
  const racine = resolve(dossier);
  const lire = async (rel) => {
    const chemin = resolve(join(racine, rel));
    if (!chemin.startsWith(racine + sep)) return null;
    return (await stat(chemin).catch(() => null))?.isFile() ? { corps: await readFile(chemin), type: TYPES[extname(chemin)] ?? 'application/octet-stream' } : null;
  };
  return createServer(async (req, res) => {
    const envoyer = (code, corps, type = 'text/plain; charset=utf-8', plus = {}) => { res.writeHead(code, { 'Content-Type': type, 'X-Robots-Tag': 'noindex, nofollow', 'X-Content-Type-Options': 'nosniff', 'Cache-Control': 'no-store', ...plus }); res.end(req.method === 'HEAD' ? undefined : corps); };
    try {
      const url = new URL(req.url, 'http://localhost');
      const p = decodeURIComponent(url.pathname);
      const rediriger = (vers) => envoyer(301, '', undefined, { Location: vers + url.search });
      const absente = async () => { const f = await lire('404.html'); envoyer(404, f?.corps ?? 'Introuvable', f?.type); };
      if (!['GET', 'HEAD'].includes(req.method)) return envoyer(405, 'Méthode refusée');
      if (/(^|\/)\./.test(p)) return envoyer(403, 'Accès refusé');
      if (p === '/admin') return rediriger('/admin/');
      if (p === '/admin/') { const f = await lire('admin/index.html'); return f ? envoyer(200, f.corps, f.type) : absente(); }
      if (p === '/' || p === '/index') { if (p !== '/') return rediriger('/'); const f = await lire('index.html'); return envoyer(200, f.corps, f.type); }
      if (p === '/index.html') return rediriger('/');
      const direct = p.match(/^\/blog-articles\/([a-z0-9-]+)(?:\.html)?\/?$/);
      if (direct) return rediriger(`/blog/${direct[1]}`);
      const ext = p.match(/^\/([a-z0-9-]+)\.html$/);
      if (ext && ext[1] !== '404' && !ext[1].startsWith('google')) return rediriger(`/${ext[1]}`);
      if (/^\/(?:[a-z0-9-]+|blog\/[a-z0-9-]+)\/$/.test(p)) return rediriger(p.slice(0, -1));
      const article = p.match(/^\/blog\/([a-z0-9-]+)$/);
      const f = await lire(article ? `blog-articles/${article[1]}.html` : /^\/[a-z0-9-]+$/.test(p) ? `${p}.html` : p);
      return f ? envoyer(200, f.corps, f.type) : absente();
    } catch { envoyer(400, 'Requête invalide'); }
  });
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) {
  const port = Number(process.env.PORT || 4173);
  creerServeur(process.argv[2] ?? 'dist-demo').listen(port, '127.0.0.1', () => console.log(`Prototype : http://localhost:${port}/blog   (Ctrl+C pour arrêter)`));
}
