/**
 * Build Script Statis SAJAK untuk Cloudflare Workers / Pages (+ Aset PWA Sprint 14)
 * Merakit index.html + modul include (css.html, logos.html, js_core.html,
 * js_operator.html, js_monitoring_admin.html) menjadi dist/index.html murni
 * tanpa tag scriptlet Google Apps Script (<?!= include('...'); ?>), sekaligus
 * menghasilkan aset PWA lengkap (manifest.webmanifest, sw.js, icon.svg, PNG 180/192/512).
 *
 * Penggunaan: node build_cloudflare.js
 */
const fs = require('fs');
const path = require('path');
const zlib = require('zlib');

const rootDir = __dirname;
const distDir = path.join(rootDir, 'dist');
const templatePath = path.join(rootDir, 'index.html');

if (!fs.existsSync(templatePath)) {
  console.error('❌ index.html tidak ditemukan di:', rootDir);
  process.exit(1);
}

let html = fs.readFileSync(templatePath, 'utf8');

const includePattern = /<\?!=\s*include\(\s*['"]([a-zA-Z0-9_-]+)['"]\s*\)\s*;?\s*\?>/g;
const includedFiles = [];

html = html.replace(includePattern, function (_match, moduleName) {
  const modPath = path.join(rootDir, moduleName + '.html');
  if (!fs.existsSync(modPath)) {
    console.error('❌ Modul include tidak ditemukan:', modPath);
    process.exit(1);
  }
  includedFiles.push(moduleName + '.html');
  return fs.readFileSync(modPath, 'utf8');
});

// Sisipkan tautan PWA hanya untuk build Cloudflare (tidak mengganggu HtmlService GAS)
const pwaHeadLinks = [
  '<link rel="manifest" href="/manifest.webmanifest">',
  '  <link rel="icon" type="image/svg+xml" href="/icon.svg">',
  '  <link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png">'
].join('\n');

if (html.indexOf('<!-- SAJAK_PWA_HEAD_PLACEHOLDER -->') !== -1) {
  html = html.replace('<!-- SAJAK_PWA_HEAD_PLACEHOLDER -->', pwaHeadLinks);
} else {
  html = html.replace('</head>', '  ' + pwaHeadLinks + '\n</head>');
}

// Pastikan tidak ada scriptlet GAS tersisa
if (/<\?/.test(html) || /\?>/.test(html)) {
  console.error('❌ Masih ditemukan sisa tag scriptlet Google Apps Script di hasil build!');
  process.exit(1);
}

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

/* ===================== GENERATOR PNG MURNI NODE.JS (TANPA DEPENDENSI) ===================== */
const crcTable = (function () {
  const t = new Uint32Array(256);
  for (let n = 0; n < 256; n++) {
    let c = n;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xedb88320 ^ (c >>> 1)) : (c >>> 1);
    }
    t[n] = c >>> 0;
  }
  return t;
})();

function crc32(buf) {
  let c = 0xffffffff;
  for (let i = 0; i < buf.length; i++) {
    c = crcTable[(c ^ buf[i]) & 0xff] ^ (c >>> 8);
  }
  return (c ^ 0xffffffff) >>> 0;
}

function pngChunk(type, data) {
  const typeBuf = Buffer.from(type, 'ascii');
  const lenBuf = Buffer.alloc(4);
  lenBuf.writeUInt32BE(data.length, 0);
  const body = Buffer.concat([typeBuf, data]);
  const crcBuf = Buffer.alloc(4);
  crcBuf.writeUInt32BE(crc32(body), 0);
  return Buffer.concat([lenBuf, body, crcBuf]);
}

/**
 * Menghasilkan ikon PWA PNG resmi SAJAK (lencana zamrud gradien + bingkai emas + pilar lembaga)
 * yang memenuhi syarat ketat installability Chrome/Edge/Android/iOS (any + maskable).
 */
function generateSajakPngIcon(size) {
  const raw = Buffer.alloc(size * (1 + size * 4));
  const cx = size * 0.5;
  const cy = size * 0.5;
  const cornerR = size * 0.22;

  function inRect(x, y, rx, ry, rw, rh) {
    return x >= rx && x <= rx + rw && y >= ry && y <= ry + rh;
  }

  for (let y = 0; y < size; y++) {
    const rowOff = y * (1 + size * 4);
    raw[rowOff] = 0; // PNG filter type: None
    for (let x = 0; x < size; x++) {
      const px = rowOff + 1 + x * 4;
      const t = (x + y) / (2 * size);

      // Gradien zamrud resmi Dinas Pendidikan (#065f46 -> #047857 -> #064e3b)
      let r = Math.round(6 + 4 * Math.sin(t * Math.PI));
      let g = Math.round(95 + 25 * (1 - t));
      let b = Math.round(70 + 18 * (1 - t));
      const a = 255;

      // Bingkai aksen emas di dalam safe-zone maskable
      const dx = Math.abs(x - cx);
      const dy = Math.abs(y - cy);
      const innerHalf = size * 0.40;
      const borderW = Math.max(2, size * 0.022);
      const maxD = Math.max(dx, dy);
      if (maxD >= innerHalf - borderW && maxD <= innerHalf) {
        const cornerDist = Math.hypot(Math.max(0, dx - (innerHalf - cornerR * 0.6)), Math.max(0, dy - (innerHalf - cornerR * 0.6)));
        if (cornerDist <= cornerR * 0.6 + borderW) {
          r = 251; g = 191; b = 36; // Amber/Gold #fbbf24
        }
      }

      // Siluet Gedung / Lembaga & Ledger Pajak Putih Bersih di Tengah (Safe Zone 60%)
      const nx = x / size;
      const ny = y / size;
      const inRoof = (ny >= 0.24 && ny <= 0.36) && (Math.abs(nx - 0.5) <= ((ny - 0.22) * 1.95));
      const inBeam = inRect(nx, ny, 0.25, 0.36, 0.50, 0.045);
      const inCol1 = inRect(nx, ny, 0.29, 0.415, 0.075, 0.24);
      const inCol2 = inRect(nx, ny, 0.4625, 0.415, 0.075, 0.24);
      const inCol3 = inRect(nx, ny, 0.635, 0.415, 0.075, 0.24);
      const inBase1 = inRect(nx, ny, 0.25, 0.665, 0.50, 0.045);
      const inBase2 = inRect(nx, ny, 0.22, 0.72, 0.56, 0.045);

      if (inRoof || inBeam || inCol1 || inCol2 || inCol3 || inBase1 || inBase2) {
        r = 248; g = 250; b = 252; // Slate-50 putih cerah
      }
      // Titik aksen emas di tengah atap (simbol integritas pajak)
      if (Math.hypot(nx - 0.5, ny - 0.315) <= 0.026) {
        r = 251; g = 191; b = 36;
      }

      raw[px] = r;
      raw[px + 1] = g;
      raw[px + 2] = b;
      raw[px + 3] = a;
    }
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(size, 0);
  ihdr.writeUInt32BE(size, 4);
  ihdr[8] = 8; // bit depth
  ihdr[9] = 6; // color type RGBA
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  const compressed = zlib.deflateSync(raw, { level: 9 });
  const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);
  return Buffer.concat([
    signature,
    pngChunk('IHDR', ihdr),
    pngChunk('IDAT', compressed),
    pngChunk('IEND', Buffer.alloc(0))
  ]);
}

const iconSvg = [
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">',
  '  <defs>',
  '    <linearGradient id="bg" x1="0%" y1="0%" x2="100%" y2="100%">',
  '      <stop offset="0%" stop-color="#059669"/>',
  '      <stop offset="55%" stop-color="#065f46"/>',
  '      <stop offset="100%" stop-color="#064e3b"/>',
  '    </linearGradient>',
  '  </defs>',
  '  <rect width="512" height="512" rx="112" fill="url(#bg)"/>',
  '  <rect x="44" y="44" width="424" height="424" rx="84" fill="none" stroke="#fbbf24" stroke-width="10" opacity="0.88"/>',
  '  <polygon points="256,118 394,186 118,186" fill="#f8fafc"/>',
  '  <circle cx="256" cy="160" r="14" fill="#fbbf24"/>',
  '  <rect x="128" y="190" width="256" height="22" rx="6" fill="#f8fafc"/>',
  '  <rect x="148" y="222" width="38" height="118" rx="6" fill="#f8fafc"/>',
  '  <rect x="237" y="222" width="38" height="118" rx="6" fill="#f8fafc"/>',
  '  <rect x="326" y="222" width="38" height="118" rx="6" fill="#f8fafc"/>',
  '  <rect x="128" y="348" width="256" height="22" rx="6" fill="#f8fafc"/>',
  '  <rect x="112" y="376" width="288" height="24" rx="8" fill="#fbbf24"/>',
  '</svg>'
].join('\n');

const manifestObj = {
  id: '/',
  name: 'SAJAK — Sistem Rekapitulasi Pajak Disdik Provsu',
  short_name: 'SAJAK',
  description: 'Portal Rekapitulasi & Pengawasan Pajak Satuan Pendidikan dan Unit Kerja Dinas Pendidikan Provinsi Sumatera Utara.',
  start_url: '/',
  scope: '/',
  display: 'standalone',
  orientation: 'any',
  background_color: '#064e3b',
  theme_color: '#065f46',
  lang: 'id',
  categories: ['finance', 'government', 'productivity'],
  icons: [
    { src: '/icon-192.png', sizes: '192x192', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon-512.png', sizes: '512x512', type: 'image/png', purpose: 'any maskable' },
    { src: '/icon.svg', sizes: 'any', type: 'image/svg+xml', purpose: 'any' }
  ]
};

const swCode = [
  '/* SAJAK Service Worker (Sprint 14) — Aman: TIDAK PERNAH men-cache endpoint /api maupun data sesi */',
  "const CACHE_NAME = 'sajak-pwa-shell-v14';",
  "const SHELL_ASSETS = ['/', '/manifest.webmanifest', '/icon.svg', '/icon-192.png', '/icon-512.png'];",
  '',
  "self.addEventListener('install', function (event) {",
  '  event.waitUntil(',
  '    caches.open(CACHE_NAME).then(function (cache) {',
  '      return cache.addAll(SHELL_ASSETS).catch(function () {});',
  '    }).then(function () {',
  '      return self.skipWaiting();',
  '    })',
  '  );',
  '});',
  '',
  "self.addEventListener('activate', function (event) {",
  '  event.waitUntil(',
  '    caches.keys().then(function (keys) {',
  '      return Promise.all(',
  '        keys.filter(function (k) { return k !== CACHE_NAME; }).map(function (k) { return caches.delete(k); })',
  '      );',
  '    }).then(function () {',
  '      return self.clients.claim();',
  '    })',
  '  );',
  '});',
  '',
  "self.addEventListener('fetch', function (event) {",
  '  const req = event.request;',
  "  if (req.method !== 'GET') return;",
  '  const url = new URL(req.url);',
  "  if (url.origin !== self.location.origin) return;",
  "  if (url.pathname.startsWith('/api')) return;",
  '',
  "  if (req.mode === 'navigate') {",
  '    event.respondWith(',
  '      fetch(req).then(function (resp) {',
  '        if (resp && resp.ok) {',
  '          const copy = resp.clone();',
  "          caches.open(CACHE_NAME).then(function (c) { c.put('/', copy); }).catch(function () {});",
  '        }',
  '        return resp;',
  '      }).catch(function () {',
  "        return caches.match('/') || caches.match(req);",
  '      })',
  '    );',
  '    return;',
  '  }',
  '',
  '  if (/\\.(?:png|svg|webmanifest)$/i.test(url.pathname)) {',
  '    event.respondWith(',
  '      caches.match(req).then(function (cached) {',
  '        return cached || fetch(req).then(function (resp) {',
  '          if (resp && resp.ok) {',
  '            const copy = resp.clone();',
  '            caches.open(CACHE_NAME).then(function (c) { c.put(req, copy); }).catch(function () {});',
  '          }',
  '          return resp;',
  '        });',
  '      })',
  '    );',
  '  }',
  '});',
  ''
].join('\n');

const outPath = path.join(distDir, 'index.html');
fs.writeFileSync(outPath, html, 'utf8');
fs.writeFileSync(path.join(distDir, 'manifest.webmanifest'), JSON.stringify(manifestObj, null, 2), 'utf8');
fs.writeFileSync(path.join(distDir, 'icon.svg'), iconSvg, 'utf8');
fs.writeFileSync(path.join(distDir, 'icon-192.png'), generateSajakPngIcon(192));
fs.writeFileSync(path.join(distDir, 'icon-512.png'), generateSajakPngIcon(512));
fs.writeFileSync(path.join(distDir, 'apple-touch-icon.png'), generateSajakPngIcon(180));
fs.writeFileSync(path.join(distDir, 'sw.js'), swCode, 'utf8');

console.log('✅ Build Cloudflare Workers + Aset PWA selesai!');
console.log('   Modul tergabung:', includedFiles.join(', '));
console.log('   Output utama   :', path.relative(rootDir, outPath), '(' + (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1) + ' KB)');
console.log('   Aset PWA       : dist/manifest.webmanifest, dist/sw.js, dist/icon.svg, dist/icon-192.png, dist/icon-512.png, dist/apple-touch-icon.png');
