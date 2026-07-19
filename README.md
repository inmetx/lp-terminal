# LP TERMINAL

> DeFi 流动性池管理终端 — 终端美学 × 专业 LP 工具

![theme](https://img.shields.io/badge/theme-mono%20%7C%20phosphor%20%7C%20amber%20%7C%20ice%20%7C%20violet-brightgreen)
![chain](https://img.shields.io/badge/chain-Robinhood%20%7C%20Ethereum%20%7C%20Base%20%7C%20Arbitrum%20%7C%20OP-blue)
![license](https://img.shields.io/badge/license-MIT-green)

---

## 项目概述

LP Terminal 是一个面向专业做市商和 DeFi 用户的**流动性池管理终端**，运行于 Robinhood Chain 生态。采用终端/命令行风格的深色主题界面，提供高信息密度的 LP 管理体验。

### 核心功能

| 模块 | 功能 |
|------|------|
| **池子** | 流动性池列表、TVL/APR/交易量、协议筛选（UP33 / UNI V3 / UNI V2）、搜索 |
| **仓位** | LP 仓位管理、价格范围可视化（Range Bar）、in/out-of-range 状态 |
| **兑换** | 多路由聚合 Swap、代币选择、滑点控制、路径可视化 |
| **跨链** | 跨链桥转账、多阶段进度追踪 |

### 特性

- 🖥️ **终端美学**：等宽字体、CRT 扫描线、闪烁光标、5 种主题
- ⚡ **实时数据**：链上 RPC 直读 + 后端聚合 API + DexScreener 价格
- 👛 **多钱包**：MetaMask / WalletConnect / Rainbow / Safe
- 🌐 **多链**：Robinhood Chain（主）、Ethereum、Base、Arbitrum、OP Mainnet
- 📱 **响应式**：桌面 + 移动端自适应
- 🌍 **国际化**：中文 / English

---

## 技术栈

| 层级 | 技术 |
|------|------|
| 前端框架 | React 18.3.1 |
| 构建工具 | Vite |
| 区块链交互 | viem |
| 钱包连接 | RainbowKit (wagmi) |
| 样式 | vanilla-extract (sprinkles) + 自定义 CSS |
| 本地存储 | idb-keyval (IndexedDB) |
| 数据源 | Goldsky Subgraph / DexScreener API / 自建 RPC |

---

## 快速开始

### 环境要求

- Node.js >= 16

### 本地运行

```bash
# 克隆仓库
git clone https://github.com/inmetx/lp-terminal.git
cd lp-terminal

# 启动本地服务器（默认端口 3000）
node server.js

# 或指定端口
node server.js 8080
```

打开浏览器访问 `http://localhost:3000`

### 工作原理

```
浏览器 → localhost:3000
           ├── 静态文件（HTML/JS/CSS）→ 本地直接提供
           ├── /api/*  → 代理到 https://lp-terminal.xyz
           └── /rpc    → 代理到 https://lp-terminal.xyz
```

> ⚠️ 需要联网：池子数据和链上交互通过代理访问原站 API。

---

## 项目结构

```
lp-terminal/
├── index.html                    # 入口页面
├── server.js                     # 本地代理服务器（零依赖）
├── .gitignore
└── assets/
    ├── index-DzjRcs2g.js         # 主入口（应用核心 + viem + RainbowKit）
    ├── vendor-react-DIH3di2s.js  # React 18 + ReactDOM
    ├── index-zxxYQcU_.css        # 全局样式（终端主题）
    ├── core-uj6UwTqp.js          # Web3Modal Core UI
    ├── index.es-CPEkVvDh.js      # Web3Modal / AppKit SDK
    ├── index-S-unor8l.js         # ERC-4337 智能账户
    ├── events-DQ172AOg.js        # EventEmitter polyfill
    ├── index-nibyPLVP.js         # idb-keyval (IndexedDB)
    ├── zh_CN-4XK5YJPR-Bt6Yz5Ek.js  # 中文语言包
    ├── assets-Q6ZU7ZJ5-P8HioiAD.js  # 静态资源
    └── *Wallet-*.js              # 钱包图标（懒加载）
```

---

## 主题系统

通过页脚切换或 URL 参数 `?theme=phosphor`：

| 主题 | 风格 | 主色 |
|------|------|------|
| `mono` | 纯黑白终端 | `#ffffff` |
| `phosphor` | 磷光绿 CRT | `#52ff2e` |
| `amber` | 琥珀色 CRT | `#ffb000` |
| `ice` | 冰蓝色 | `#4dc9ff` |
| `violet` | 紫罗兰 | `#b18cff` |

主题持久化于 `localStorage`（key: `up33.theme.v1`）。

---

## 外部依赖

| 服务 | 用途 |
|------|------|
| `lp-terminal.xyz/api/pools` | 池子数据聚合 |
| `lp-terminal.xyz/rpc` | Robinhood Chain RPC |
| `api.dexscreener.com` | 代币价格 |
| `api.goldsky.com` | 链上子图 (GraphQL) |
| `robinhoodchain.blockscout.com` | 区块浏览器 |

---

## 说明

本仓库为 LP Terminal 的**前端构建产物**（Vite production build），非源代码。用于学习参考、本地部署和功能分析。

原站：https://lp-terminal.xyz/

---

## License

MIT
