import { readFile, stat } from 'node:fs/promises';
import { resolve } from 'node:path';
import assert from 'node:assert/strict';
const root = resolve(import.meta.dirname, '../dist');
const html = await readFile(resolve(root, 'index.html'), 'utf8');
let checks = 0;
const check = (value, message) => { assert.ok(value, message); checks++; };
check(html.includes('<html lang="zh-CN">'), 'Chinese language declared');
check((html.match(/<h1(?:\s|>)/g) || []).length === 1, 'One primary heading');
check(html.includes('href="https://youtmd.com/"'), 'Canonical URL');
check(!/OffWorkCountdown|妮挺萌嗒|办工具王/.test(html), 'Current brand and source repository');
check(!/<script[^>]+src="https?:/.test(html) && !/<link[^>]+rel="stylesheet"[^>]+href="https?:/.test(html), 'No external script, font or stylesheet');
check(!html.includes('releases/latest/download'), 'No fabricated download');
check(!/尚未发布|查看发布状态|dev 测试|处于 dev/.test(html), 'Superseded development-only marketing removed');
check(html.includes('https://youtmd.com/downloads/youtmd-tool-1.1.6-windows-x64.zip'), 'Versioned lightweight package link');
check(html.includes('https://youtmd.com/downloads/youtmd-tool-1.1.6-windows-x64-ocr.zip'), 'Versioned OCR package link');
check(html.includes('https://youtmd.com/downloads/SHA256SUMS.txt'), 'Public checksum file link');
const release = JSON.parse(await readFile(resolve(root, 'release.json'), 'utf8'));
check(release.product === 'Youtmd' && release.version === '1.1.6', 'Published product and version');
check(!html.includes('1.1.1') && !JSON.stringify(release).includes('1.1.1'), 'Unpublished 1.1.1 is absent from public entries');
check(html.includes('分别由本机授权') && html.includes('均默认关闭') && html.includes('不删除来源、不覆盖同名文件'), 'Control and file paste permissions remain explicit');
check(release.source.branch === 'dev' && /^[a-f0-9]{40}$/.test(release.source.commit), 'Auditable software source commit on dev');
check(release.packages.length === 2 && release.defaultDownload === release.packages[0].url, 'Exactly two packages and lightweight default');
check(release.components?.length === 1, 'Native OCR models component published separately');
for (const component of release.components || []) {
  check(component.url === `https://youtmd.com/downloads/${component.filename}` && component.filename === 'ocr-int8-models-1.1.6.zip', 'Installer model URL fixed to verified component');
  check(Number.isSafeInteger(component.bytes) && component.bytes > 0 && /^[a-f0-9]{64}$/.test(component.sha256), 'Actual component bytes and SHA-256 required');
}
for (const pkg of release.packages) {
  check(Number.isSafeInteger(pkg.bytes) && pkg.bytes > 1000000, `Real package byte size: ${pkg.variant}`);
  check(/^[a-f0-9]{64}$/.test(pkg.sha256), `Valid package SHA-256: ${pkg.variant}`);
  check(pkg.url === `https://youtmd.com/downloads/${pkg.filename}` && html.includes(pkg.url), `Manifest and page URL agree: ${pkg.variant}`);
  check(html.includes(`<code>${pkg.sha256}</code>`) && html.includes(`${pkg.bytes.toLocaleString('en-US')} 字节`), `Visible exact checksum and byte size: ${pkg.variant}`);
}
const ids = [...html.matchAll(/\bid="([^"]+)"/g)].map((match) => match[1]);
check(new Set(ids).size === ids.length, 'Unique element IDs');
for (const match of html.matchAll(/\b(?:href|src)="(\.[^"]+)"/g)) {
  check((await stat(resolve(root, match[1]))).isFile(), `Local asset exists: ${match[1]}`);
}
for (const match of html.matchAll(/\bhref="#([^"]+)"/g)) check(ids.includes(match[1]), `Internal anchor: ${match[1]}`);
for (const match of html.matchAll(/<img\b[^>]*>/g)) check(/\balt="[^"]*"/.test(match[0]), 'Image alternative text');
for (const match of html.matchAll(/<a\b[^>]*target="_blank"[^>]*>/g)) check(/rel="noopener noreferrer"/.test(match[0]), 'External tab isolation');
check((html.match(/role="tab"/g) || []).length === 6, 'Six real interface tabs');
check((html.match(/role="tabpanel"/g) || []).length === 6, 'Six corresponding panels');
const luminance = (hex) => {
  const channels = hex.match(/../g).map(value => parseInt(value, 16) / 255).map(value => value <= .04045 ? value / 12.92 : ((value + .055) / 1.055) ** 2.4);
  return channels[0] * .2126 + channels[1] * .7152 + channels[2] * .0722;
};
for (const [text, background] of [['242d43','ffffff'],['ffffff','3264e9'],['606b82','ffffff'],['5c50a5','f5f2ff'],['606b82','f4f6fd']]) {
  const values = [luminance(text), luminance(background)].sort((a,b) => b-a);
  check((values[0] + .05) / (values[1] + .05) >= 4.5, `Normal text contrast ${text}/${background}`);
}
console.log(`PASS ${checks} static integrity checks`);

const downloadSupport = html.match(/<div class="download-support">([\s\S]*?)<\/div>/)?.[1] || '';
check(downloadSupport.includes('完整解压') && !/修复|透明度|失焦|Canvas|花屏|已知问题/.test(downloadSupport), 'Download copy stays focused on installation');
check(html.includes('截图说重点，<span>录屏讲明白。') && html.includes('常用的桌面工具，一个就够'), 'Hero communicates concrete user value');
check(!/Lazarus|Free Pascal|WebView2|Electron|INT8|FP32|UPX|Canvas|FFmpeg|ORT|240 FPS/.test(html), 'Homepage omits engineering and test reports');
check(html.includes('当前录制画面，不采集声音') && html.includes('Media Feature Pack'), 'Usage requirements remain available');
