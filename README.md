# 玄玑阁 - 轻量玄学娱乐工具

一个集黄历、占卜、星座、MBTI于一体的轻量娱乐网站。

## 功能模块

- 📅 **黄历查询** - 每日宜忌、吉时、幸运方位
- ⭐ **星座运势** - 12星座每日/每周/每月运势
- 🎴 **塔罗占卜** - 单牌/三牌阵/凯尔特十字
- 🧠 **MBTI测试** - 16型人格测试

## 本地运行

```bash
# 后端
cd xuanjige/backend
npm install
npm start

# 前端
cd xuanjige/frontend
npm install
npm start
```

## 部署到 Vercel

### 方式一：GitHub + Vercel（推荐）

1. 将项目上传到 GitHub
2. 访问 [vercel.com](https://vercel.com)
3. 点击 "Import Project"
4. 选择 GitHub 仓库
5. 点击 Deploy

### 方式二：Vercel CLI

```bash
npm i -g vercel
cd xuanjige
vercel --prod
```

## 环境变量

在 Vercel 项目设置中添加：

```
COZE_API_KEY=你的Token
COZE_BOT_ID=你的BotID
```

## 技术栈

- 前端：React 18
- 后端：Express + SQLite
- AI：Coze API
