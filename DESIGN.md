# DESIGN.md - Claude 复古旅行画册手账设计系统 (Claude Editorial Journal)

## 1. 视觉理念与品牌映射 (Vision & Brand DNA)
- **品牌参考**：`K01 Claude (Anthropic) Design System` + 经典《国家地理》人文旅行手账
- **设计哲学**：知性温润、文学质感、大地暖调。将原本冰冷的数据与攻略，重塑为一本装订精美的复古私享旅行特辑。
- **选用风格配方**：
  - `K01` **Claude 官方调色哲学**：羊皮纸暖白 `#faf9f5` / `#f4f1ea` 底色，赤陶砖红 `#c96442` 作为核心强调色，炭褐黑 `#1f1e1d` 替代生硬纯黑。
  - `H09` **Vogue & Editorial 先锋文艺排版**：标题采用经典雅致的衬线字体（Serif），副标与细节搭配极度克制的大写字间距标签。
  - `B01` **Warm Glassmorphism 暖意磨砂**：导航栏与浮动岛采用温润微米色毛玻璃 `rgba(250, 249, 245, 0.88)` 搭配 `backdrop-filter: blur(20px)`。
  - **手工印章与拍立得画框质感**：图片带有微白边与内阴影装裱感，如同贴在手账里的旅行实拍照片。

## 2. 核心设计令牌 (Design Tokens)

```css
:root {
  /* 背景与空间底色 */
  --bg-parchment: #faf9f5;
  --bg-parchment-warm: #f4f1ea;
  --bg-card: #ffffff;
  --bg-card-subtle: #f7f5ef;
  --bg-glass-nav: rgba(250, 249, 245, 0.9);

  /* Claude & 大地人文色盘 */
  --claude-terracotta: #c96442;
  --claude-terracotta-hover: #b85433;
  --claude-terracotta-light: rgba(201, 100, 66, 0.1);
  --claude-clay: #d97706;
  --claude-moss: #2d5a43;
  --claude-moss-light: rgba(45, 90, 67, 0.1);
  --claude-navy: #1e3a5f;
  --claude-navy-light: rgba(30, 58, 95, 0.08);

  /* 文字排版 */
  --text-main: #1f1e1d;
  --text-body: #44403c;
  --text-muted: #78716c;
  --font-serif: "Georgia", "Noto Serif SC", "Source Han Serif SC", "Songti SC", serif;
  --font-sans: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei", sans-serif;

  /* 边框与纸质轻微阴影 */
  --border-paper: rgba(180, 160, 140, 0.25);
  --border-subtle: rgba(180, 160, 140, 0.15);
  --shadow-journal: 0 4px 20px -2px rgba(80, 60, 40, 0.06), 0 1px 3px rgba(80, 60, 40, 0.04);
  --shadow-hover: 0 12px 30px -4px rgba(80, 60, 40, 0.1), 0 2px 6px rgba(80, 60, 40, 0.06);

  /* 尺寸与圆角 */
  --radius-sm: 8px;
  --radius-md: 14px;
  --radius-lg: 20px;
  --radius-pill: 9999px;
  --ease-journal: cubic-bezier(0.2, 0.8, 0.2, 1);
}
```
