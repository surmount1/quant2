# Quant Surface Frontend

基于参考截图复刻的量化产品前端原型，当前已完成首页与市场域四个页面的高保真桌面版布局，并补齐响应式收缩、mock 数据层和后续 API 接入边界。

## 技术栈

- React 19 + TypeScript 6
- Vite 8
- React Router 7
- ECharts 6
- Axios
- Day.js

## 快速启动

```bash
npm install
cp .env.example .env
npm run dev
```

生产构建：

```bash
npm run build
```

## 页面路由

- /
- /market/overview
- /market/calendar
- /market/quotes
- /market/capital-flow

## 数据接入

默认使用 mock provider：

```env
VITE_DATA_PROVIDER=mock
```

切换到后端 API 时：

```env
VITE_DATA_PROVIDER=api
VITE_API_BASE_URL=http://localhost:8080/api
```

API provider 已预留以下接口路径：

- /dashboard/home
- /market/overview
- /market/calendar
- /market/quotes
- /market/capital-flow

更完整的架构说明、任务拆解和联调路线见 [docs/frontend-architecture.md](docs/frontend-architecture.md)。