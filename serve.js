// Local preview: double-click start.bat, or run "node serve.js". Not needed once the site is hosted.
const http = require('http'), fs = require('fs'), path = require('path'), { exec } = require('child_process');
const types = { html: 'text/html', js: 'text/javascript', css: 'text/css', png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', svg: 'image/svg+xml', pdf: 'application/pdf', mp4: 'video/mp4' };
const server = http.createServer((req, res) => {
  let name;
  try { name = decodeURIComponent(req.url.split('?')[0]); } catch { name = '/'; }
  const file = path.join(__dirname, name.endsWith('/') ? name + 'index.html' : name);
  if (!file.startsWith(__dirname + path.sep)) { res.writeHead(403); return res.end(); }
  fs.readFile(file, (err, data) => {
    res.writeHead(err ? 404 : 200, { 'Content-Type': types[path.extname(file).slice(1).toLowerCase()] || 'application/octet-stream', 'Cache-Control': 'no-store' });
    res.end(err ? 'Not found' : data);
  });
});
let port = 4173;
server.on('error', e => { if (e.code !== 'EADDRINUSE') throw e; server.listen(++port, '127.0.0.1'); });
server.on('listening', () => {
  const url = `http://localhost:${port}`;
  console.log(`Portfolio running at ${url}  (close this window to stop)`);
  if (process.platform === 'win32' && !process.env.NO_OPEN) exec(`start "" "${url}"`);
});
server.listen(port, '127.0.0.1');
