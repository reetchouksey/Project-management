import http from 'http';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { spawn } from 'child_process';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const distDir = path.resolve(__dirname, '../dist');
const screenshotsDir = path.resolve(__dirname, '../screenshots');

if (!fs.existsSync(screenshotsDir)) {
  fs.mkdirSync(screenshotsDir, { recursive: true });
}

const mimeTypes = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.css': 'text/css',
  '.svg': 'image/svg+xml',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.ico': 'image/x-icon',
};

const server = http.createServer((req, res) => {
  let reqPath = req.url.split('?')[0];
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(distDir, reqPath);

  if (fs.existsSync(filePath) && fs.statSync(filePath).isFile()) {
    const ext = path.extname(filePath);
    res.writeHead(200, { 'Content-Type': mimeTypes[ext] || 'application/octet-stream' });
    fs.createReadStream(filePath).pipe(res);
  } else {
    const indexPath = path.join(distDir, 'index.html');
    res.writeHead(200, { 'Content-Type': 'text/html' });
    fs.createReadStream(indexPath).pipe(res);
  }
});

const PORT = 5225;
server.listen(PORT, async () => {
  console.log(`Static server running at http://localhost:${PORT}`);

  const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
  const shots = [
    { filename: 'screenshot-2560px.png', width: 2560, height: 1440, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-1920px.png', width: 1920, height: 1080, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-1440px.png', width: 1440, height: 900, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-1024px.png', width: 1024, height: 768, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-768px.png', width: 768, height: 1024, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-390px.png', width: 390, height: 844, url: `http://localhost:${PORT}` },
    { filename: 'screenshot-planning.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=planning` },
    { filename: 'screenshot-governance.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=governance` },
    { filename: 'screenshot-lifecycle.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=lifecycle` },
    { filename: 'screenshot-platform.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=platform` },
    { filename: 'screenshot-roles.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=roles` },
    { filename: 'screenshot-faq.png', width: 1440, height: 900, url: `http://localhost:${PORT}?view=faq` },
  ];

  for (const shot of shots) {
    const outPath = path.join(screenshotsDir, shot.filename);
    console.log(`Capturing ${shot.filename} from ${shot.url}...`);

    await new Promise((resolve) => {
      const args = [
        '--headless=new',
        '--no-sandbox',
        '--disable-setuid-sandbox',
        '--disable-gpu',
        '--hide-scrollbars',
        `--window-size=${shot.width},${shot.height}`,
        `--screenshot=${outPath}`,
        shot.url,
      ];

      const proc = spawn(chromePath, args);
      proc.on('close', (code) => {
        console.log(`Saved screenshot to ${outPath} (code ${code})`);
        resolve();
      });
    });
  }

  server.close(() => {
    console.log('Finished capturing all screenshots.');
    process.exit(0);
  });
});
