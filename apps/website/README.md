# 前端 SSG 网站应用模板

一个现代化、生产就绪的 Astro 模板，集成了 Tailwind CSS、TypeScript、设计令牌、API 工具库和完整的开发工具链。

## ✨ 特性

- **🚀 Astro 5** - 现代静态站点生成器，基于组件的架构
- **🎨 Tailwind CSS 4** - 实用优先的 CSS 框架，支持自定义设计令牌
- **📏 Biome** - 快速的代码检查和格式化工具（替代 ESLint + Prettier）
- **📝 Commitlint** - 约定式提交信息验证
- **📦 Changesets** - 版本管理和变更日志生成
- **🔧 TypeScript** - 严格的类型检查，提升代码质量
- **🌐 API 工具库** - 类型安全的 HTTP 请求封装
- **🎯 设计令牌** - 集中化的设计系统配置

## 🚀 快速开始

```bash
# 安装依赖
pnpm install

# 启动开发服务器
pnpm dev

# 打开 http://localhost:4321
```

## 📁 项目结构

```
/
├── .changeset/          # Changesets 配置
├── public/              # 静态资源
├── src/
│   ├── components/      # 可复用的 Astro 组件
│   ├── layouts/         # 页面布局模板
│   ├── pages/           # 基于文件的路由
│   ├── styles/          # 全局 CSS 和 Tailwind 导入
│   ├── tokens/          # 设计令牌和主题配置
│   └── utils/           # 工具函数和 API 辅助工具
├── biome.json           # Biome 配置
├── commitlint.config.js # 提交信息检查规则
├── tailwind.config.js   # Tailwind CSS 配置
└── tsconfig.json        # TypeScript 配置
```

## 🛠️ 开发命令

| 命令              | 描述                               |
| ----------------- | ---------------------------------- |
| `pnpm dev`        | 在 `localhost:4321` 启动开发服务器 |
| `pnpm build`      | 构建生产环境站点到 `./dist/`       |
| `pnpm preview`    | 本地预览生产构建                   |
| `pnpm lint`       | 使用 Biome 检查代码                |
| `pnpm lint:fix`   | 自动修复代码检查问题               |
| `pnpm format`     | 检查代码格式                       |
| `pnpm format:fix` | 自动修复格式问题                   |
| `pnpm check`      | 运行代码检查和格式检查             |
| `pnpm check:fix`  | 修复代码检查和格式问题             |

## 📦 版本管理

本项目使用 [Changesets](https://github.com/changesets/changesets) 进行版本管理：

```bash
# 添加变更集（描述你的更改）
pnpm changeset

# 更新包版本和更新日志
pnpm changeset:version

# 发布包（如果需要）
pnpm changeset:publish
```

## 🎨 设计系统

### 设计令牌

项目在 `src/tokens/design-tokens.ts` 中包含了完整的设计令牌系统：

- **颜色**：主色、辅助色、成功色、警告色、错误色调色板
- **字体**：字体族、字号和字重
- **间距**：一致的间距比例
- **阴影**：层级系统
- **圆角**：圆角比例
- **动画**：持续时间和缓动配置

### Tailwind 配置

Tailwind 在 `tailwind.config.js` 中配置了自定义设计令牌：

- 扩展的调色板匹配设计令牌
- 自定义字体（Inter、JetBrains Mono）
- 额外的间距工具类
- 自定义动画（淡入、滑入、慢弹跳）

## 🌐 API 集成

模板在 `src/utils/api.ts` 中包含了类型安全的 API 工具库：

```typescript
import { api } from "../utils/api";

// GET 请求
const response = await api.get<User>("/api/users/1");

// POST 请求
const newUser = await api.post<User>("/api/users", {
  name: "张三",
  email: "zhangsan@example.com",
});

// 错误处理
try {
  const data = await api.get("/api/data");
} catch (error) {
  if (error instanceof ApiException) {
    console.error(`API 错误 ${error.status}: ${error.message}`);
  }
}
```

### 可用方法

- `api.get<T>(url, config?)` - GET 请求
- `api.post<T>(url, data?, config?)` - POST 请求
- `api.put<T>(url, data?, config?)` - PUT 请求
- `api.delete<T>(url, config?)` - DELETE 请求

## 📋 代码质量

### 代码检查和格式化

本项目使用 [Biome](https://biomejs.dev/) 进行代码检查和格式化：

- **更快**的性能，相比 ESLint + Prettier
- **零配置**，适用于大多数用例
- **内置** TypeScript 支持
- **一致**的格式化和检查规则

### 提交约定

提交信息必须遵循 [约定式提交](https://www.conventionalcommits.org/zh-hans/) 规范：

```
feat: 添加新的用户认证功能
fix: 修复导航栏错误
docs: 更新 API 文档
style: 使用 biome 格式化代码
refactor: 重构组件层次结构
test: 为工具函数添加单元测试
build: 更新依赖
ci: 配置 GitHub Actions
chore: 更新工具配置
```

## 🚢 部署

构建生产环境项目：

```bash
pnpm build
```

构建的站点将在 `dist/` 目录中，可以部署到任何静态托管服务。

### 推荐平台

- **Vercel** - 零配置部署，支持预览部署
- **Netlify** - 持续部署，支持表单处理
- **GitHub Pages** - 公共仓库免费托管
- **Cloudflare Pages** - 快速的全球 CDN 和边缘计算

## 🤝 贡献

1. **Fork** 仓库
2. **创建** 功能分支：`git checkout -b feature/amazing-feature`
3. **进行** 修改，遵循代码风格
4. **提交** 使用约定式提交：`git commit -m 'feat: 添加惊人功能'`
5. **推送** 到分支：`git push origin feature/amazing-feature`
6. **提交** Pull Request

## 📄 许可证

本项目采用 MIT 许可证 - 详见 [LICENSE](LICENSE) 文件。

## 📚 资源

- [Astro 文档](https://docs.astro.build)
- [Tailwind CSS 文档](https://tailwindcss.com/docs)
- [Biome 文档](https://biomejs.dev/guides/)
- [Changesets 文档](https://github.com/changesets/changesets)
- [约定式提交](https://www.conventionalcommits.org/zh-hans/)
