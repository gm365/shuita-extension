# 水獭 AI 比价浏览器扩展（shuita-extension）

面向 Chrome / Edge / Firefox / Arc / Brave（Manifest V3）的轻量 AI 订阅价格查询插件，实时同步 [水獭 AI 比价（shuita.xyz）](https://shuita.xyz/) 的全网到手价。

<p>
  <img src="./docs/preview.webp" width="329" alt="水獭 AI 比价浏览器扩展预览" />
</p>

## 核心功能

- **与主站导航一致的四个品类**：默认展示 **GPT / Gemini / Muse / Claude** 当前最便宜的实付到手价与有货商家数，默认规格与下拉顺序同主站首页（按近 30 天浏览量）。
- **展开看前 3 家低价店**：后台自动预取当前展示的 4 个 SKU，点击卡片零等待展开前 3 名有货低价店铺与库存信息。
- **自定义常用规格**：每个品类支持在展开面板中切换并记住你常看的规格（如 `Plus 月付直充` / `Pro 5X` / `Gemini Pro` / `Claude Pro`）。
- **与主站同一套视觉**：单色水獭标志、纸灰/深灰中性底、发丝线分隔，绿色只用于最低价，跟随系统深浅色。
- **不打扰任何网页**：只在你点开工具栏图标时工作，不向 ChatGPT、Claude 等任何第三方网站注入脚本或浮窗。
- **一键直达主站**：点击跳转至 `https://shuita.xyz/sku/<sku>` 查看完整报价、价格走势与说明。

## 本地安装

零依赖、无需构建，直接加载即可：

1. 打开 `chrome://extensions/`（Edge 为 `edge://extensions/`）。
2. 开启右上角「开发者模式」。
3. 点击「加载已解压的扩展程序」，选择本仓库目录。

## 权限与隐私说明

本扩展不收集、不上传、不出售或向第三方共享任何个人身份信息、浏览历史、账号凭据或对话内容：

- **`storage`**：仅在浏览器本地保存价格缓存（10 分钟有效期）和你选择的常用规格；卸载扩展或清除浏览器扩展存储即可删除全部本地数据。
- **`https://shuita.xyz/*`**：由后台 Service Worker 发起只读请求，拉取公开价格行情切片（`/api/mcp/index.json` 与 `/api/mcp/sku/<sku>.json`），请求不包含用户标识或当前访问网址，并内置 10 分钟缓存与 30 秒手动刷新防抖。
- **无 `content_scripts`**：0.3.0 起移除官网升级页浮窗，扩展不在任何第三方网页运行；升级时会自动清掉旧版本留下的浮窗开关与静默记录。
- **隐私政策与联系**：完整站内声明见 [水獭隐私说明](https://shuita.xyz/privacy) 与 [扩展页面](https://shuita.xyz/extension#privacy)；如有隐私或合规问题，请联系 `copyright@shuita.xyz`。

## 本地测试与打包

```bash
npm test              # 运行单元测试
npm run package       # 生成 Chrome / Edge 上架 ZIP 包（输出至 dist/）
npm run package:firefox  # 生成 Firefox AMO 兼容 MV3 ZIP 包（输出至 dist/）
npm run package:all   # 同时打包 Chromium 与 Firefox 版本
```

## 相关入口

- [水獭浏览器扩展介绍](https://shuita.xyz/extension)
- [AI 比价 MCP Server](https://shuita.xyz/mcp)
- [API 中转站价格榜](https://shuita.xyz/relay)
- [AI 订阅月度价格报告](https://shuita.xyz/reports)
- [ChatGPT 比价专区](https://shuita.xyz/c/gpt) · [Claude 比价专区](https://shuita.xyz/c/claude) · [Gemini 比价专区](https://shuita.xyz/c/gemini)

## 开源协议

[MIT](./LICENSE)
