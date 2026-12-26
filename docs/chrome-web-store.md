# Chrome Web Store 上架详情页、审核文案与隐私政策

本文档用于填写 Chrome Web Store 开发者后台的 **Store Listing（商店详情）** 与 **Privacy Practices（隐私权设置）**，并附带可直接部署至主站的隐私政策草稿。

---

## 0. 商店详情页（Store Listing）

### 扩展名称（Manifest `name`）
> `水獭 AI 比价 - AI 订阅卡网商城实时比价`

### 简短描述（Manifest `description`，≤ 132 字符）
> `聚合全网 AI 订阅卡网与商城报价，实时查看 ChatGPT、Gemini、Claude、Muse 等含手续费最低到手价与有货低价店铺。`

### 详细描述（Overview，可直接粘贴到开发者后台）

```text
「水獭 AI 比价」是 shuita.xyz 的官方浏览器扩展，专为高频使用 AI 工具的用户打造。无需在十几个 AI 订阅卡网和商城之间反复切换比价，点开浏览器图标，即可实时查看全网有货低价店铺与含手续费的真实到手价。

核心功能

• 热门 AI 订阅实时比价
聚合全网 150+ 主流 AI 发卡网与订阅商城报价，默认速览 ChatGPT、Gemini、Muse、Claude 四个热门品类的当前最低实付到手价与有货商家数，数据与 shuita.xyz 主站实时同步。

• 展开直看前 3 家有货低价店铺
后台自动预取当前展示规格的报价明细。点击任意品类卡片，零等待展开前 3 名有货低价卡网店铺，清晰标注实时库存、支付手续费折算后的到手价以及 USDT 报价参考，点击即可前往主站核对完整商城报价与历史价格走势。

• 自定义常用订阅规格
支持在展开面板中自由切换并记住你常看的订阅类型——涵盖 ChatGPT Plus 月付直充 / Team、ChatGPT Pro 5X / 20X、Claude Pro / Max、Gemini Pro / Ultra、反重力、Muse AI 成品号等热门规格，下次打开直接显示你关注的型号。

• 不打扰任何网页
只在你点开水獭图标时工作，不向 ChatGPT、Claude 或其他任何网站注入脚本、浮窗或广告。

使用方式

1. 安装后，点击浏览器右上角「拼图」图标，将「水獭 AI 比价」固定到工具栏。
2. 随时点击水獭图标查看实时最低价，展开卡片对比前 3 家低价卡网店铺。
3. 在卡片内切换你常用的订阅规格，扩展会自动记住偏好。

隐私与透明承诺

• 零个人数据收集：不在任何网页运行脚本，不读取聊天记录、表单输入、账号凭据或浏览历史。
• 仅本地存储：价格缓存（1 小时有效期）与常用规格偏好仅保存在你的浏览器本地。
• 开源可审计：所有逻辑均打包在本地，不加载任何远程代码。

完整 AI 订阅卡网商城比价与价格走势：https://shuita.xyz
隐私政策：https://shuita.xyz/privacy
```

### 视觉资产上传清单（`docs/store-assets/`）

全部由 `npm run assets` 用本机 Google Chrome 无头渲染（`scripts/render-store-assets.mjs`），弹窗加载真实 `popup.html` 配示例数据；界面或文案改动后重跑即可。

| 栏位 | 文件 | 尺寸 | 说明 |
| :--- | :--- | :--- | :--- |
| 截图 1（首图） | `screenshot-1-popup.jpg` | 1280×800 | GPT / Gemini / Muse / Claude 实时低价速览（弹出面板总览） |
| 截图 2 | `screenshot-2-expanded.jpg` | 1280×800 | 展开直看前 3 家有货低价卡网店铺 + 规格切换 |
| 截图 3 | `screenshot-3-privacy.jpg` | 1280×800 | 不碰网页 · 零追踪 · 最小权限 · 开源 |
| 小宣传图块 | `promo-small-440x280.jpg` | 440×280 | 商店推荐与分类卡片展示 |
| 跑马灯宣传图 | `marquee-promo-1400x560.jpg` | 1400×560 | 商店首页精选横幅（申请 Featured 徽章必备） |

---

## 1. 单一用途说明（Single Purpose Description）

**English (Recommended for Review):**
> Provides real-time price comparison for popular AI subscription plans (ChatGPT, Gemini, Muse, Claude) synced from shuita.xyz, shown only in the toolbar popup.

**中文参考：**
> 在工具栏弹窗中为热门 AI 订阅（ChatGPT、Gemini、Muse、Claude）提供来自 shuita.xyz 的实时比价参考。

---

## 2. 权限合理性说明（Permission Justifications）

### `storage`
> Used exclusively to store local price cache (1-hour TTL) and user-selected preferred SKUs in `chrome.storage.local`. No personal data is stored or synced.

### `host_permissions` (`https://shuita.xyz/*`)
> Used solely by the background service worker to fetch public JSON price summaries (`/api/ext/index.json` and `/api/ext/sku/<sku>.json`) from shuita.xyz.

### Remote Code（是否使用远程代码）
- 选择：**No, I am not using Remote code**
- 说明：扩展仅从 `https://shuita.xyz/api/ext/*.json` 拉取纯 JSON 价格摘要数据，所有执行逻辑均打包在本地扩展包内。

---

## 3. 数据使用声明（Data Usage）

在 Chrome Web Store 后台勾选 **不收集** 以下任何用户数据（全部留空/不勾选）：
- Personally identifiable information
- Health information
- Financial and payment information
- Authentication information
- Personal communications
- Location
- Web history
- User activity
- Website content

并在底部的 **Developer Disclosures（开发者声明）** 全部勾选确认（不向第三方出售或传输数据、不用于与单一用途无关的广告或信用评估）。

---

## 4. 隐私政策草稿（可发布至 `https://shuita.xyz/privacy`）

### 中文版

**水獭 AI 比价浏览器扩展隐私政策**

最后更新日期：2026 年 12 月

「水獭 AI 比价」浏览器扩展（以下简称「本扩展」）尊重并保护用户隐私。本扩展遵循最小权限原则，仅提供 AI 订阅服务的公开价格查询与参考功能。

1. **我们收集哪些信息**
   本扩展**不收集、不存储、不上传**任何个人身份信息（PII）、账号凭据、浏览历史、网页表单内容或 AI 对话内容。

2. **本地存储（`chrome.storage.local`）**
   本扩展仅在您的浏览器本地保存以下非个人数据：
   - 公开价格行情缓存（1 小时有效期）；
   - 您主动选择的常用套餐规格（SKU）。
   上述数据仅保存在您的本地设备中，不会上传至任何服务器。

3. **网络请求**
   本扩展的后台服务（Service Worker）仅向 `https://shuita.xyz` 发起只读请求，用于获取公开的套餐价格 JSON 数据，请求中不包含任何用户标识或当前浏览页面信息。

4. **网页脚本**
   本扩展不在任何网页中注入或运行脚本，仅在您点击工具栏图标时于扩展自身的弹窗中展示价格。

5. **联系我们**
   如对本隐私政策有任何疑问，请通过 `https://shuita.xyz` 页面底部的联系方式与我们取得联系。

---

### English Version

**Privacy Policy for Shuita AI Price Comparison Extension**

Last Updated: December 2026

The "水獭 AI 比价" (Shuita AI Price Comparison) browser extension ("the Extension") respects your privacy and is designed with data minimization in mind.

1. **Information We Do Not Collect**
   The Extension does **not** collect, store, or transmit any personally identifiable information (PII), authentication credentials, browsing history, form inputs, or AI chat conversations.

2. **Local Storage**
   The Extension uses `chrome.storage.local` solely on your device to store:
   - Cached public pricing JSON data (1-hour TTL);
   - Your selected preferred SKU plans.
   This data never leaves your browser.

3. **Network Requests**
   The background service worker only sends read-only `GET` requests to `https://shuita.xyz` to retrieve public pricing summaries (`/api/ext/index.json` and `/api/ext/sku/*.json`). No user identifiers or visited URLs are transmitted.

4. **No Content Scripts**
   The Extension does not inject or run any script on web pages. Prices are shown only inside the Extension's own toolbar popup.

5. **Contact**
   If you have questions about this privacy policy, please contact us via the support link listed on `https://shuita.xyz`.
