#!/usr/bin/env node
// 用本机 Google Chrome 无头模式渲染商店宣传图（docs/store-assets/）。
// 弹窗部分直接加载真实的 popup.html + popup.css，只把 chrome.* 换成固定示例数据，界面改了重跑即可。
import { execFileSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outDir = path.join(root, "docs/store-assets");
const CHROME = process.env.CHROME_BIN || "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const SCALE = 2;

// 示例数据取自 2026-12-03 线上弹窗截图量级；店铺名为示意
const STUB = `
const products = [
  ["gpt_plus_topup", "Plus 月付直充", 82.97, 101], ["gpt_pro_5x", "Pro 5X", 489, 22], ["gpt_plus_month", "Plus 月卡成品号", 68, 57],
  ["gemini_pro", "Gemini Pro", 12.3, 44], ["antigravity", "反重力", 19.9, 18],
  ["muse_account", "Muse AI 成品号", 3, 43],
  ["claude_pro", "Claude Pro", 145, 37], ["claude_5x", "Claude Max 5x", 699, 9],
].map(([sku, name, min_price, merchants]) => ({ sku, name, min_price, merchants }));
const floors = [
  { shop_name: "星云 AI 发卡铺", price: 82.97, stock_status: "in_stock", stock_count: 36, fee: 1.97 },
  { shop_name: "极客订阅严选", price: 84.5, stock_status: "in_stock", stock_count: 12000 },
  { shop_name: "小鲸数字商城", price: 86, stock_status: "in", usdt_price: 83 },
];
window.chrome = {
  runtime: { lastError: null, sendMessage(msg, cb) { setTimeout(() => {
    if (msg.type === "GET_INDEX") cb({ ok: true, data: { generated_at: new Date(Date.now() - 21 * 60000).toISOString(), stats: { shops: 170 }, products } });
    else cb({ ok: true, data: { shop_floors: floors } });
  }, 30); } },
  storage: { local: { async get() { return {}; }, async set() {}, async remove() {} } },
};
if (location.hash === "#open") setTimeout(() => document.querySelector(".card-main")?.click(), 300);
`;

const markSvg = fs
  .readFileSync(path.join(root, "popup.html"), "utf8")
  .match(/<svg viewBox="0 0 64 64"[\s\S]*?<\/svg>/)[0]
  .replace(/ width="20" height="20"/, "");

const check = `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6 9 17l-5-5"/></svg>`;

const BASE_CSS = `
*{box-sizing:border-box}
html,body{margin:0}
body{
  --page:#eeede9;--surface:#f9f8f6;--surface2:#fdfcfb;--ink:#201f1d;--ink2:#55524d;--mute:#6b6862;
  --line:rgb(0 0 0/.075);--panel-line:rgb(0 0 0/.095);--line-mid:rgb(0 0 0/.16);--deal:#1a7040;--deal-soft:#e2f3e4;
  --pop:0 30px 70px -24px rgb(0 0 0/.28),0 4px 14px -4px rgb(0 0 0/.1);
  font-family:system-ui,-apple-system,"PingFang SC","Hiragino Sans GB","Microsoft YaHei",sans-serif;
  color:var(--ink);background:var(--page);-webkit-font-smoothing:antialiased;overflow:hidden;
}
.canvas{position:relative;display:flex;align-items:center;overflow:hidden;
  background:var(--page);
  background-image:linear-gradient(var(--line) .5px,transparent .5px),linear-gradient(90deg,var(--line) .5px,transparent .5px);
  background-size:40px 40px;background-position:-.5px -.5px}
.canvas::after{content:"";position:absolute;inset:0;pointer-events:none;
  background:radial-gradient(120% 90% at 30% 50%,var(--page) 35%,transparent 75%)}
.canvas>*{position:relative;z-index:1}
.brand{display:flex;align-items:center;gap:12px}
.tile{display:block;flex:none;overflow:hidden;background:var(--page);color:var(--ink);
  box-shadow:inset 0 0 0 1px rgb(0 0 0/.09)}
.tile svg{display:block;width:100%;height:100%}
.brand-name{font-weight:600;letter-spacing:.01em}
.chip{display:inline-flex;align-items:center;height:26px;padding:0 10px;border-radius:4px;
  background:rgb(0 0 0/.035);box-shadow:inset 0 0 0 .5px var(--line-mid);color:var(--ink2);font-size:13px;white-space:nowrap}
.kicker{display:inline-flex;align-items:center;gap:8px;font-size:15px;color:var(--ink2);letter-spacing:.02em}
.kicker i{width:7px;height:7px;border-radius:99px;background:var(--deal);box-shadow:0 0 0 3px var(--deal-soft)}
h1{margin:0;font-weight:600;letter-spacing:-.02em;line-height:1.18;text-wrap:balance}
h1 em{font-style:normal;color:var(--deal)}
.lead{margin:0;color:var(--ink2);line-height:1.7}
.checks{list-style:none;margin:0;padding:0;display:grid;gap:12px}
.checks li{display:flex;align-items:center;gap:10px;font-size:16px;color:var(--ink)}
.checks svg{flex:none;color:var(--ink);padding:3px;width:22px;height:22px;border-radius:4px;background:rgb(0 0 0/.06)}
/* 浏览器外壳：顶栏 + 工具栏图标 + 挂在图标下的弹窗 */
.browser{position:relative;border-radius:8px;background:var(--surface);box-shadow:var(--pop),0 0 0 .5px var(--line-mid);overflow:hidden}
.bar{display:flex;align-items:center;gap:10px;height:44px;padding:0 12px;border-bottom:.5px solid var(--line-mid);background:#e6e5e0}
.dots{display:flex;gap:6px}.dots i{width:10px;height:10px;border-radius:99px;background:rgb(0 0 0/.14)}
.url{flex:1;height:26px;border-radius:6px;background:var(--surface2);box-shadow:inset 0 0 0 .5px var(--line-mid);
  display:flex;align-items:center;padding:0 10px;color:var(--mute);font-size:12px}
.ext{width:28px;height:28px;border-radius:6px;display:grid;place-items:center;background:rgb(0 0 0/.08)}
.ext img{width:18px;height:18px;border-radius:4px}
.page-sk{padding:22px 24px;display:grid;gap:12px}
.page-sk i{display:block;height:10px;border-radius:2px;background:rgb(0 0 0/.06)}
.popup{position:absolute;top:50px;right:10px;border-radius:8px;overflow:hidden;box-shadow:var(--pop),0 0 0 .5px var(--line-mid);background:var(--page)}
.popup iframe{display:block;border:0;width:340px}
`;

function popupFrame({ open = false, height, browserW = 380, browserH, zoom = 1 }) {
  return `
  <div class="browser" style="width:${browserW}px;height:${browserH}px;zoom:${zoom};flex:none">
    <div class="bar"><div class="dots"><i></i><i></i><i></i></div><div class="url">shuita.xyz</div><div class="ext"><img src="popup/icons/icon-48.png" alt=""></div></div>
    <div class="page-sk">${[72, 54, 88, 40, 66, 80, 48].map((w) => `<i style="width:${w}%"></i>`).join("")}</div>
    <div class="popup"><iframe src="popup/popup.html${open ? "#open" : ""}" style="height:${height}px" scrolling="no"></iframe></div>
  </div>`;
}

function brandRow(size = 44, fs = 22) {
  return `<div class="brand"><span class="tile" style="width:${size}px;height:${size}px;border-radius:${Math.round(size * 0.22)}px">${markSvg}</span><span class="brand-name" style="font-size:${fs}px">水獭 AI 比价</span><span class="chip">shuita.xyz</span></div>`;
}

const checks = (items) => `<ul class="checks">${items.map((t) => `<li>${check}<span>${t}</span></li>`).join("")}</ul>`;

const ASSETS = [
  {
    file: "screenshot-1-popup.jpg",
    w: 1280,
    h: 800,
    scheme: "light",
    body: `
<div class="canvas" style="width:1280px;height:800px;padding:0 88px;gap:64px">
  <div style="flex:1;display:grid;gap:26px">
    ${brandRow()}
    <h1 style="font-size:54px">热门 AI 订阅<br><em>实付到手价</em>速览</h1>
    <p class="lead" style="font-size:18px;max-width:520px">聚合全网 150+ AI 卡网与商城报价。点开工具栏，ChatGPT、Gemini、Muse、Claude 的最低到手价和有货店数一目了然。</p>
    ${checks(["默认规格与 shuita.xyz 首页一致", "价格已含支付手续费，按到手价排序", "跟随系统浅色 / 深色"])}
  </div>
  ${popupFrame({ height: 323, browserH: 420, zoom: 1.4 })}
</div>`,
  },
  {
    file: "screenshot-2-expanded.jpg",
    w: 1280,
    h: 800,
    scheme: "dark",
    body: `
<div class="canvas" style="width:1280px;height:800px;padding:0 88px;gap:64px">
  <div style="flex:1;display:grid;gap:26px">
    <span class="kicker"><i></i>实付到手价 · 有货优先</span>
    <h1 style="font-size:54px">前 3 家低价店<br><em>一眼比清</em>再下单</h1>
    <p class="lead" style="font-size:18px;max-width:520px">点开品类卡片，直接看到手价最低的 3 家有货店铺，库存、手续费和 USDT 价一并标出。</p>
    ${checks(["后台预取明细，展开无需等待", "下拉切换 Plus / Pro / Team 等规格并记住选择", "一键打开主站看完整报价与价格走势"])}
  </div>
  ${popupFrame({ open: true, height: 540, browserH: 610, zoom: 1.2 })}
</div>`,
  },
  {
    file: "screenshot-3-privacy.jpg",
    w: 1280,
    h: 800,
    scheme: "light",
    body: `
<style>
.stats{display:grid;grid-template-columns:1fr 1fr;gap:14px;width:520px;padding:18px;border-radius:8px;background:var(--surface);box-shadow:var(--pop),0 0 0 .5px var(--line-mid)}
.stat{padding:22px 20px;border-radius:6px;background:var(--surface2);box-shadow:inset 0 0 0 .5px var(--panel-line)}
.stat b{display:block;font-size:34px;font-weight:600;letter-spacing:-.02em;font-variant-numeric:tabular-nums}
.stat strong{display:block;margin-top:8px;font-size:16px;font-weight:600}
.stat p{margin:6px 0 0;font-size:13px;line-height:1.6;color:var(--mute)}
.perm{grid-column:1/-1;display:flex;align-items:center;justify-content:space-between;gap:12px;padding:14px 16px;border-radius:6px;background:#201f1d;color:#f8f7f5;font-size:14px}
.perm code{font:500 13px ui-monospace,"SF Mono",Menlo,monospace;color:#cfcdc8}
</style>
<div class="canvas" style="width:1280px;height:800px;padding:0 88px;gap:72px">
  <div style="flex:1;display:grid;gap:26px">
    <span class="kicker"><i></i>透明 · 轻量 · 开源</span>
    <h1 style="font-size:54px">不碰你的网页<br>只做比价</h1>
    <p class="lead" style="font-size:18px;max-width:500px">只在你点开工具栏图标时工作，不在 ChatGPT、Claude 或任何网站上注入脚本、浮窗或广告。</p>
    ${checks(["不收集账号、浏览记录或对话内容", "价格缓存与常用规格只存在浏览器本地", "Manifest V3，不加载远程代码"])}
  </div>
  <div class="stats">
    <div class="stat"><b>0</b><strong>网页脚本</strong><p>不申请任何第三方网站权限</p></div>
    <div class="stat"><b>0</b><strong>个人数据上传</strong><p>无埋点、无登录、无追踪</p></div>
    <div class="stat"><b>10 分钟</b><strong>本地缓存</strong><p>打开即看，手动刷新 30 秒防抖</p></div>
    <div class="stat"><b>MIT</b><strong>代码开源</strong><p>Chrome / Edge / Firefox / Arc / Brave</p></div>
    <div class="perm"><span>全部权限</span><code>storage · https://shuita.xyz/*</code></div>
  </div>
</div>`,
  },
  {
    file: "promo-small-440x280.jpg",
    w: 440,
    h: 280,
    scheme: "light",
    body: `
<div class="canvas" style="width:440px;height:280px;padding:0 34px">
  <div style="display:grid;gap:22px">
    <div class="brand" style="gap:14px"><span class="tile" style="width:60px;height:60px;border-radius:13px">${markSvg}</span>
      <div style="display:grid;gap:4px"><span class="brand-name" style="font-size:26px">水獭 AI 比价</span><span style="font-size:14px;color:var(--mute)">shuita.xyz 官方扩展</span></div></div>
    <h1 style="font-size:24px">AI 订阅<em>到手价</em>实时比价</h1>
    <div style="display:flex;gap:8px">${["ChatGPT", "Gemini", "Muse", "Claude"].map((t) => `<span class="chip">${t}</span>`).join("")}</div>
  </div>
</div>`,
  },
  {
    file: "marquee-promo-1400x560.jpg",
    w: 1400,
    h: 560,
    scheme: "light",
    body: `
<div class="canvas" style="width:1400px;height:560px;padding:0 90px;gap:48px">
  <div style="flex:1;display:grid;gap:24px">
    ${brandRow(48, 24)}
    <h1 style="font-size:48px">AI 订阅<em>最低到手价</em>，一眼比清</h1>
    <p class="lead" style="font-size:18px;max-width:640px">聚合全网 150+ AI 卡网与商城报价，点开工具栏即可查看 ChatGPT、Gemini、Muse、Claude 的最低到手价和前 3 家有货店铺。</p>
    <div style="display:flex;gap:10px">${["前 3 家低价店速览", "价格含手续费", "不碰网页 · 开源"].map((t) => `<span class="chip" style="height:32px;font-size:14px">${t}</span>`).join("")}</div>
  </div>
  <div style="align-self:flex-start;margin-top:56px">${popupFrame({ height: 323, browserH: 520, zoom: 1.15 })}</div>
</div>`,
  },
];

function stagePopup(dir) {
  const popupDir = path.join(dir, "popup");
  fs.mkdirSync(popupDir);
  for (const name of ["src", "icons"]) fs.cpSync(path.join(root, name), path.join(popupDir, name), { recursive: true });
  fs.writeFileSync(path.join(popupDir, "stub.js"), STUB);
  const html = fs
    .readFileSync(path.join(root, "popup.html"), "utf8")
    .replace('<script type="module" src="src/popup.js"></script>', '<script src="stub.js"></script><script type="module" src="src/popup.js"></script>');
  fs.writeFileSync(path.join(popupDir, "popup.html"), html);
}

function main() {
  const only = process.argv.slice(2);
  const tmp = fs.mkdtempSync(path.join(os.tmpdir(), "shuita-store-"));
  try {
    stagePopup(tmp);
    for (const a of ASSETS) {
      if (only.length && !only.some((o) => a.file.includes(o))) continue;
      const htmlPath = path.join(tmp, a.file.replace(/\.jpg$/, ".html"));
      fs.writeFileSync(htmlPath, `<!doctype html><html lang="zh-CN"><head><meta charset="utf-8"><style>${BASE_CSS}</style></head><body>${a.body}</body></html>`);
      const png = htmlPath.replace(/\.html$/, ".png");
      execFileSync(CHROME, [
        "--headless=new",
        "--disable-gpu",
        "--hide-scrollbars",
        "--allow-file-access-from-files",
        `--force-device-scale-factor=${SCALE}`,
        `--blink-settings=preferredColorScheme=${a.scheme === "dark" ? 0 : 1}`,
        `--window-size=${a.w},${a.h}`,
        "--virtual-time-budget=4000",
        `--screenshot=${png}`,
        `file://${htmlPath}`,
      ], { stdio: "ignore", timeout: 60_000 });
      const out = path.join(outDir, a.file);
      execFileSync("sips", ["-z", String(a.h), String(a.w), png, "-s", "format", "jpeg", "-s", "formatOptions", "92", "--out", out], { stdio: "ignore" });
      console.log(`${path.relative(root, out)} (${a.w}×${a.h}, ${Math.round(fs.statSync(out).size / 1024)} KB)`);
    }
  } finally {
    fs.rmSync(tmp, { recursive: true, force: true });
  }
}

main();
