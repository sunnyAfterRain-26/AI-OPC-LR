# AI OPC LR

面向中文用户的 AI 实战学习与 Code RISE 说明平台。

当前版本重点帮助用户看懂 Code RISE 的价值、CR 额度、动态倍率、使用周期、额度转让、安全边界和入团方式。页面不对上游服务做绝对稳定、永不中断或永不封禁的承诺，所有规则和联系方式以页面及最新通知为准。

## 在线访问

- <https://aiopclr.lbsx.onlie/>

## 当前页面内容

当前版本包含一个主要内容模块：**Code RISE**。

| 课程 | 主要内容 |
|------|----------|
| Code RISE 的优势 | 价格定位、正价资源、动态倍率、独立服务器和适用人群 |
| 额度与倍率 | 1 元对应 10 个 CR 额度、倍率变化和扣费示例 |
| Code RISE 规则 | 周期、月末清空、团内转让、隐私与禁止行为 |
| 如何入团 | 联系方式、备注格式、入团前确认事项和进群后的操作 |

## 页面能力

- 首页展示平台定位、内容模块和学习入口
- 模块页展示课程概览、学习目标、适用人群和注意事项
- 课程详情页支持章节阅读、目录导航和移动端目录
- 支持站内内容搜索，桌面端可使用 `Ctrl/Cmd + K` 快速打开
- 支持深色/浅色主题切换，并保存本地主题偏好
- 支持响应式布局，适配桌面端和移动端
- 支持静态部署，不依赖运行时数据库、后台管理系统或 API 服务

## 技术栈

- **框架**：React 19 + TypeScript
- **构建工具**：Vite 6
- **路由**：React Router 7
- **样式**：Tailwind CSS 4
- **动画**：Motion
- **图标**：Lucide React
- **内容渲染**：React Markdown + remark-gfm（用于 Markdown 渲染能力）

## 本地运行

前置条件：Node.js 20 或更高版本。

```bash
git clone https://github.com/sunnyAfterRain-26/AI-OPC-LR.git
cd AI-OPC-LR
npm install
npm run dev
```

开发服务器默认地址：<http://localhost:3000/>

其他命令：

```bash
npm run build      # 生产构建，输出到 dist/
npm run preview    # 本地预览生产构建产物
npm run lint       # TypeScript 类型检查
npm run clean      # 清理 dist/
```

> `vite.config.ts` 中保留了开发端口配置 `3001`，但 `package.json` 的 `dev` 脚本显式使用 `--port=3000`，因此通过 `npm run dev` 启动时以 3000 端口为准。
>
> 当前 `build` 和 `clean` 脚本包含 Unix 风格的 `find`、`rm -rf` 命令。在 Windows PowerShell 中，建议直接运行 `npx vite build` 完成构建；如果需要同时生成 gzip 文件或执行清理脚本，请使用 Git Bash/WSL，或者使用下面的 PowerShell 命令替代：
>
> ```powershell
> Remove-Item -Recurse -Force dist -ErrorAction SilentlyContinue
> npx vite build
> ```

## 项目结构

```text
AI-OPC-LR/
├── public/                         # 公共静态资源
├── src/
│   ├── components/                 # 导航、页脚、搜索、主题和课程组件
│   ├── constants/                  # 页面常量和视觉配置
│   ├── content/                    # 模块、课程、封面和增强内容
│   │   ├── moduleCatalog.ts        # 首页模块卡片和导航注册
│   │   ├── modules/aiGroup.ts      # Code RISE 模块与课程正文
│   │   ├── moduleEnhancements/     # 模块增强区和来源信息
│   │   └── lessonCovers.ts         # 课程封面生成配置
│   ├── hooks/                      # 页面复用 Hook
│   ├── pages/                      # 首页、模块页、课程页和辅助页面
│   ├── types/                      # 内容和页面类型定义
│   ├── App.tsx                     # 路由、主题、布局和全局交互
│   └── index.css                   # 全局样式和视觉令牌
├── index.html                      # HTML 入口和 SEO 元信息
├── package.json                    # 依赖与运行脚本
├── vite.config.ts                  # Vite 配置和路径别名
└── dist/                           # 生产构建输出，不应提交到 Git
```

## 内容维护

当前版本的课程内容主要由 TypeScript 内容配置维护，不是运行时从后台或数据库读取。

### 修改已有课程

优先修改：

- `src/content/modules/aiGroup.ts`：课程标题、摘要、要点和正文
- `src/content/moduleEnhancements/aiGroup.ts`：模块增强区、来源和核验信息
- `src/content/moduleCatalog.ts`：首页模块卡片、导航名称和模块分组
- `src/content/lessonCovers.ts`：课程封面和封面文案

修改后执行：

```bash
npm run lint
npm run build
```

### 新增模块或课程

1. 在 `src/types/course.ts` 中补充必要的类型定义。
2. 在 `src/content/modules/` 中创建模块内容配置。
3. 在 `src/content/moduleCatalog.ts` 注册模块卡片和导航信息。
4. 在 `src/content/modules/index.ts` 补充模块元数据和模块导出。
5. 如需增强区内容，在 `src/content/moduleEnhancements/` 中补充配置。
6. 执行类型检查和生产构建，确认路由、搜索和课程详情页正常。

## 生产部署

这是一个静态前端项目，生产部署只需要发布 `dist/` 目录即可。可以使用 Nginx、Caddy、对象存储静态网站或其他静态托管服务。

项目使用 `HashRouter`，适合部署到不支持 SPA 404 回退的静态托管平台。模块和课程页面通过 `#/` 片段直接访问，例如 `/#/module/ai-group`；服务器始终只需返回根路径的 `index.html`。如果改回 `BrowserRouter`，服务器必须将未命中的前端路由回退到 `index.html`，Nginx 示例：

```nginx
server {
    listen 80;
    server_name example.com;

    root /var/www/ai-opc-lr/dist;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }
}
```

如果通过 HTTPS 对外提供服务，还需要在反向代理层配置证书、HTTP 到 HTTPS 跳转和必要的安全响应头。

## 隐私与运营提示

- 页面内容中不要提交真实 API Key、管理密钥、OAuth code/state、SSH 私钥或服务器凭证。
- 公开展示的案例应使用脱敏后的姓名、邮箱、订单和额度信息。
- 价格、倍率、名额、联系方式和上游服务状态具有时效性，发布前应重新核对。
- 页面内容不应对上游平台的稳定性、账号状态或额度作绝对保证。

## 参与贡献

欢迎提交文字修正、课程补充、交互改进和问题反馈。建议先在本地运行并完成 `npm run lint` 与 `npm run build`，再提交修改。

## 社区与联系

- 公众号：**AI交付研习社**
- 入团咨询微信：**sunnyAfterRain26**

添加微信时请备注来源和预计认购额度；不要提交密码、验证码、API Key 或其他敏感信息。

## License

MIT
