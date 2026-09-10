# Yongli Li Academic Website

李永立教授个人学术主页第一版，使用 Next.js、TypeScript、Tailwind CSS 构建。内容与 UI 分离：论文、项目、新闻、研究方向和个人信息均位于 `src/data/`。

## 启动与构建

```powershell
cd D:\个人简历\site
pnpm install
pnpm dev
```

打开 `http://localhost:3000`；根路径会跳转到中文首页。生产构建与本地预览：

```powershell
pnpm lint
pnpm test
pnpm build
pnpm start
```

## 内容更新

- **头像**：将经老师授权的正式照片保存为 `public/images/profile/yongli-li.jpg`，再把 `src/app/[locale]/page.tsx` 中的占位区域替换为 `next/image`。请同步更新图片 `alt`；不要使用 AI 生成人像。
- **论文**：在 `src/data/publications.ts` 新增条目。先在 `../docs/资料核验.md` 记录学校、出版社、DOI 或 ORCID 的依据；无法确认的 DOI、PDF、分区、引用量字段留空。
- **新闻**：在 `src/data/news.ts` 添加日期、双语标题/摘要、来源和原始 URL。无可靠来源不发布。
- **研究方向**：在 `src/data/research.ts` 修改研究地图；每个主题须保留问题、方法、代表论文和相关项目。
- **联系方式与学术身份**：在 `src/data/profile.ts` 修改。只公开经学校或出版商确认的邮箱和身份链接。
- **项目和学生培养**：分别编辑 `src/data/projects.ts` 与 `src/data/teaching.ts`，不得补充未经核验的项目经费、学生姓名或竞赛信息。
- **简历**：将新 PDF 覆盖为 `public/cv/yongli-li-cv-2025.pdf`；文件名不变则首页下载链接无需改动。

## 双语与部署

- 路由为 `/zh` 和 `/en`，两套页面共享同一组件与数据结构；新增内容应同时补齐 `zh` 和 `en`。
- 当前站点配置为静态导出（`output: "export"`），`pnpm build` 会生成 `out/`；不需要数据库、登录、Node 服务器或 Serverless API。
- 第一阶段可使用 GitHub 免费仓库与 Vercel Hobby / Free。只导入 GitHub 仓库并使用 `pnpm build`，不要开通 Pro、试用付费功能、数据库、Analytics、Speed Insights、Flags 或任何 Marketplace 服务。
- Vercel 分配的 `*.vercel.app` 地址确定后，须将 `https://yonglili.example.com` 替换为该正式地址，位置：`src/app/layout.tsx`、`src/app/robots.ts`、`src/app/sitemap.ts`，再触发一次免费构建。
- `.gitignore` 已排除 `node_modules`、`.next`、`out`、`.env*`、`.vercel`、IDE 缓存与本机代理配置。

## 质量与资料边界

资料来源与冲突处理见 `../docs/资料核验.md`。首版使用非人物占位视觉；照片、Google Scholar/ResearchGate 链接、书目/专利明细和学生奖项需经老师确认后再发布。
