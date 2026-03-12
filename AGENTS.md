# AGENTS.md - 项目工作区规范

> 本文件是 AI 编码助手的"机器可读"指南，与 README.md（人类可读）互补。

---

## 1. 前置要求

### 1.1 强制规则

- **任何 AI 修改开始前，必须先读取 AGENTS.md**
- 本规则适用于所有 AI 工具：Codex, Cursor, Claude Code, opencode 等

### 1.2 Codex 发现机制

- 全局配置：`~/.codex/AGENTS.md`
- 项目根目录：`AGENTS.md`
- 嵌套覆盖：`AGENTS.override.md`（优先级更高）
- 合并顺序：全局 → 项目根 → 当前目录（后者覆盖前者）

---

## 2. 项目信息

### 2.1 技术栈

- **框架**：Next.js 14+ (App Router)
- **语言**：TypeScript
- **样式**：CSS Modules / Tailwind CSS
- **部署**：Vercel
- **包管理器**：pnpm

### 2.2 关键命令

```bash
# 开发
pnpm dev          # 启动开发服务器
pnpm build        # 生产构建
pnpm start        # 启动生产服务器

# 代码质量
pnpm lint         # ESLint 检查
pnpm typecheck    # TypeScript 类型检查

# 测试
pnpm test         # 运行测试
pnpm test:watch   # 监听模式

# 部署
pnpm vercel       # Vercel 部署
```

---

## 3. 六核心区域（必须覆盖）

### 3.1 Commands（命令）

- 所有命令必须包含完整 flags
- 示例：`pnpm test --coverage` 而非 `pnpm test`

### 3.2 Testing（测试）

- 测试框架：Jest + React Testing Library
- 测试文件位置：`__tests__/` 或 `*.test.tsx`
- 覆盖率要求：关键业务逻辑必须覆盖

### 3.3 Project Structure（项目结构）

```
/
├── src/
│   ├── app/           # Next.js App Router 页面
│   ├── components/    # React 组件
│   ├── lib/           # 工具函数
│   ├── hooks/         # 自定义 Hooks
│   └── styles/        # 全局样式
├── public/            # 静态资源
├── docs/              # 文档
│   ├── specs/         # 规格文档
│   ├── changelogs/    # 变更日志
│   └── designs/       # 设计文档
├── logs/              # 日志
│   └── conversations/ # 对话日志
└── tests/             # 测试配置
```

### 3.4 Code Style（代码风格）

- 使用真实代码示例，胜过冗长描述
- TypeScript 严格模式
- 组件使用函数式组件 + Hooks
- 命名：camelCase（变量/函数），PascalCase（组件），SCREAMING_SNAKE_CASE（常量）

### 3.5 Git Workflow（Git 工作流）

- **分支命名**：`feature/*`, `bugfix/*`, `hotfix/*`
- **提交规范**：Conventional Commits
  - `feat:` 新功能
  - `fix:` 修复
  - `docs:` 文档
  - `refactor:` 重构
  - `test:` 测试
- **PR 要求**：必须通过 lint + test + typecheck

### 3.6 Boundaries（三边界系统）

#### ✅ Always do（自动执行）

- 任何修改前先读取 AGENTS.md
- 完成后运行 `pnpm lint` 和 `pnpm typecheck`
- 为新代码添加测试
- 更新相关文档

#### ⚠️ Ask first（需确认）

- 添加新的生产依赖
- 修改数据库 schema
- 修改 CI/CD 配置
- 删除文件（而非归档）

#### 🚫 Never do（绝对禁止）

- 提交 secrets/API keys 到版本控制
- 修改 node_modules/
- 提交失败测试
- 移除文档而不归档

---

## 4. SPEC 工作流

### 4.1 规格驱动开发

采用四阶段流程：

1. **Specify**：定义用户需求和成功标准
2. **Plan**：制定技术方案
3. **Tasks**：拆分为可执行任务
4. **Implement**：实现并验证

### 4.2 SPEC 模板

```markdown
# {功能名称} 规格文档

## 概述

- **目标**：解决什么问题
- **用户**：谁会使用

## 功能列表

1. 功能点 1
2. 功能点 2

## 技术方案

- 技术选型
- 数据结构

## 验收标准

- [ ] 标准 1
- [ ] 标准 2

## 风险与边界

- 已知限制
- 替代方案
```

### 4.3 评审流程

- 重大改动前必须有 SPEC
- 使用 Plan Mode 进行规划
- 人类审核通过后才进入实现阶段

---

## 5. 文件新增及归档规则

### 5.1 文档位置映射

| 文档类型 | 位置 | 更新时机 |
|---------|------|---------|
| AGENTS.md | 根目录 | 项目规则变更时 |
| README.md | 根目录 | 重大功能发布时 |
| 规格文档 | docs/specs/{feature}-spec.md | SPEC 评审后 |
| 变更日志 | docs/changelogs/v{version}.md | 版本发布时 |
| 设计文档 | docs/designs/{component}-design.md | UI/UX 决策时 |

### 5.2 新文件创建规范

- 创建前说明目的和位置
- 遵循项目目录结构
- 包含必要的文档注释

### 5.3 归档策略

- 不再使用的文件移动到 `docs/archive/`
- 归档时创建 changelog 条目
- 标记归档版本号

### 5.4 同步规则

- **所有文件变更必须更新对应文档**
- 文档变更也需要记录在 changelog

---

## 6. 日志记录规则

### 6.1 四级日志

| 级别 | 场景 |
|------|------|
| error | 系统错误、异常、失败 |
| warn | 潜在问题、警告 |
| info | 重要操作、里程碑 |
| debug | 详细调试信息 |

### 6.2 对话日志系统（核心功能）

#### 存储位置

- 目录：`logs/conversations/`
- 格式：`conversation-{YYYY-MM-DD}-{timestamp}.json`

#### 日志内容（完整信息）

```json
{
  "id": "uuid",
  "timestamp": "ISO8601",
  "user": {
    "message": "用户消息",
    "files_mentioned": ["file1.ts"]
  },
  "ai": {
    "response": "AI 响应",
    "actions": [
      {"type": "read", "file": "src/App.tsx"},
      {"type": "edit", "file": "src/App.tsx", "change": "添加新功能"}
    ],
    "files_modified": ["src/App.tsx"]
  },
  "metadata": {
    "duration_ms": 5000,
    "tokens_used": 12000
  }
}
```

#### 渐进披露模式

- **默认显示**：最新 3 轮对话概要
- **用户可展开**：查看完整历史
- **时间线展示**：按时间顺序组织
- **过滤选项**：按日期/功能/文件筛选

#### 文件存储优势

- 可版本控制
- 便于回顾和审计
- 支持跨设备同步

### 6.3 记录场景指南

| 场景 | 记录内容 |
|------|---------|
| 功能实现 | 需求、方案、代码变更 |
| Bug 修复 | 问题描述、根因、解决方案 |
| 配置变更 | 变更原因、影响范围 |
| AI 交互 | 用户消息、AI 响应、操作记录 |

---

## 7. Skills 使用规则

### 7.1 必用技能

| 技能 | 触发条件 |
|------|---------|
| brainstorming | 创建新功能、组件、功能前 |
| test-driven-development | 实现任何功能或修复 bug 前 |
| systematic-debugging | 遇到 bug、测试失败、异常行为时 |
| verification-before-completion | 声称工作完成、修复通过、测试通过前 |

### 7.2 可选技能

| 技能 | 触发条件 |
|------|---------|
| ui-ux-pro-max | 设计 UI/UX、创建组件时 |
| subagent-driven-development | 多个独立任务可并行处理时 |
| writing-skills | 创建或编辑 skills 时 |
| using-git-worktrees | 特性开发需要隔离时 |

### 7.3 技能调用规范

- 使用 Skill tool 加载技能
- 遵循技能定义的流程
- 在合适的时机切换技能

---

## 8. 开发工作流

### 8.1 分支策略

```
main (保护分支)
├── develop
│   ├── feature/*
│   ├── bugfix/*
│   └── hotfix/*
```

### 8.2 提交流程

1. 从最新 develop 创建分支
2. 实现功能，添加测试
3. 运行完整检查：`pnpm lint && pnpm typecheck && pnpm test`
4. 提交并推送
5. 创建 PR，请求审核

### 8.3 部署流程

- **开发环境**：自动部署到 Vercel Preview
- **生产环境**：合并到 main 后自动部署

---

## 9. 验证清单

每次 AI 修改完成后，必须确认：

- [ ] 已读取 AGENTS.md
- [ ] 符合三边界系统
- [ ] 运行 `pnpm lint` 通过
- [ ] 运行 `pnpm typecheck` 通过
- [ ] 运行 `pnpm test` 通过
- [ ] 相关文档已更新
- [ ] 对话日志已记录

---

> 本文档遵循 AGENTS.md 标准（agents.md），兼容 Codex、Cursor、Claude Code、opencode 等 AI 编码助手。
