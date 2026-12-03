import { fetchIndex, fetchSkuDetail } from "./lib/api.js";

// 0.3.0 起移除官网升级页浮窗，清理旧版本留下的浮窗开关与 7 天静默记录
const LEGACY_KEYS = [
  "prefs:pillEnabled",
  "dismissed:gpt",
  "dismissed:claude",
  "dismissed:gemini",
  "dismissed:grok",
];

chrome.runtime.onInstalled.addListener(({ reason }) => {
  if (reason === "update") chrome.storage.local.remove(LEGACY_KEYS).catch(() => {});
});

chrome.runtime.onMessage.addListener((message, _sender, sendResponse) => {
  if (!message || typeof message.type !== "string") return false;

  if (message.type === "GET_INDEX") {
    fetchIndex({ force: Boolean(message.force) })
      .then((result) => sendResponse({ ok: true, ...result }))
      .catch((err) => sendResponse({ ok: false, error: err?.message || "加载失败" }));
    return true;
  }

  if (message.type === "GET_SKU") {
    fetchSkuDetail(message.sku, { force: Boolean(message.force) })
      .then((result) => sendResponse({ ok: true, ...result }))
      .catch((err) => sendResponse({ ok: false, error: err?.message || "加载失败" }));
    return true;
  }

  return false;
});
