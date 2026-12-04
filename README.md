# keel-demo-app

一个刻意做小的 Todo 应用，用来验证 [Keel](https://github.com/jionpz/keel) 的
端到端研发闭环：真实 Issue → 自动分析 / 设计 / 开发 / QA / Review → 真实 PR → 真实 CI。

## 前置条件

- **Node.js >= 24**（`package.json` 的 `engines.node` 即 `>=24`，CI 使用 Node 24）
- **npm**（随 Node 一起安装）

除此之外**不需要任何环境准备**：

- 无第三方依赖，`npm install` 不是必需步骤（没有 `dependencies` / `devDependencies`，也没有 lockfile）
- **不需要 Postgres**，也不需要任何数据库
- **不需要执行数据库迁移**（仓库中没有 `db:migrate` 之类的脚本）
- **不需要启动任何外部服务**；`npm test` 直接在本地跑完

本仓库的可用命令只有 `package.json` 的 `scripts` 中列出的 `start` 与 `test`，
文档与其他工具链中的流程（例如 `pnpm`、`run check`、`db:migrate`）在此不适用。

## 运行

```bash
npm start        # node server.mjs，http://127.0.0.1:3000
npm test         # node --test，零依赖，可直接运行
```

端口可用 `PORT` 覆盖。

## 结构

```
public/          页面（HTML / CSS / 前端 JS）
src/todos.js     纯函数模型（前端与测试共用）
test/            node:test
server.mjs       零依赖静态服务器
```

## 验证

CI（`.github/workflows/ci.yml`）在 Node 24 上只执行一条命令：

```bash
npm test
```

本地复现同样的检查，直接运行 `npm test` 即可，无需启动服务。
