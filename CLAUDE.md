# xia — 杭州摄影约拍网站「山夏」

> 遵循工作区协议 [PROTOCOL.md](../PROTOCOL.md)

## 项目身份
- **名称**：山夏 (Shanxia) — 杭州摄影约拍网站
- **目的**：摄影作品展示 + 约拍预约，模仿金正源饺子馆营销模式
- **技术栈**：React + TypeScript / Vite / GSAP / Cloudflare Workers
- **入口**：`npm run dev`

## 快速命令
```bash
cd E:\x-tool\xia
npm run dev               # 启动开发服务器
npm run build             # 生产构建
cd 山夏 && wrangler dev    # Cloudflare Workers 本地调试
```

## 项目规则
1. **前端框架** React 18 + TypeScript — 不要引入其他框架
2. **动画** 使用 GSAP + Lenis — 不要引入其他动画库
3. **部署** Cloudflare Workers (`山夏/wrangler.toml`) — 部署前确认 wrangler 登录状态
4. **数据库** `山夏/schema.sql` — schema 变更后同步更新 wrangler D1
5. **约拍 skill** `山夏/chat-widget.js` — 聊天组件，改动后需在预览环境验证
6. **内容文件** 在 `山夏/` 下 — 摄影师故事、作品照片等

## 关联文件
- [PROGRESS.md](./PROGRESS.md) — 进度追踪
- [GATES.md](./GATES.md) — 质量门禁
- `山夏/独立摄影师网站方案报告.md` — 方案报告
- `山夏/schema.sql` — 数据库结构
