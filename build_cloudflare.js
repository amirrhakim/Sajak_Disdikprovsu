/**
 * Build Script Statis SAJAK untuk Cloudflare Pages
 * Merakit index.html + modul include (css.html, logos.html, js_core.html,
 * js_operator.html, js_monitoring_admin.html) menjadi dist/index.html murni
 * tanpa tag scriptlet Google Apps Script (<?!= include('...'); ?>).
 *
 * Penggunaan: node build_cloudflare.js
 */
const fs = require('fs');
const path = require('path');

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

// Pastikan tidak ada scriptlet GAS tersisa
if (/<\?/.test(html) || /\?>/.test(html)) {
  console.error('❌ Masih ditemukan sisa tag scriptlet Google Apps Script di hasil build!');
  process.exit(1);
}

if (!fs.existsSync(distDir)) {
  fs.mkdirSync(distDir, { recursive: true });
}

const outPath = path.join(distDir, 'index.html');
fs.writeFileSync(outPath, html, 'utf8');

console.log('✅ Build Cloudflare Pages selesai!');
console.log('   Modul tergabung:', includedFiles.join(', '));
console.log('   Output         :', path.relative(rootDir, outPath), '(' + (Buffer.byteLength(html, 'utf8') / 1024).toFixed(1) + ' KB)');
