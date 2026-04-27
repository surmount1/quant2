# 前端架构与任务拆解

## 目标

以参考截图为视觉基准，先完成量化产品前端高保真原型，数据全部可通过 mock 驱动，后续再平滑切换到真实 API。

## 框架选择

### 为什么选 React + Vite + TypeScript

- 页面是典型的数据密集型工作台，组件复用和状态拆分比纯静态站更重要。
- 后续要接入后端 API、鉴权和实时数据流，React 生态更适合逐步扩展。
- Vite 启动和热更新足够快，适合前端样式密集迭代。
- TypeScript 可以把页面模型、provider 和未来接口契约统一起来，减少联调返工。

## 当前目录职责

- src/pages：对应五张参考图的页面容器
- src/components：壳层、卡片、图表、表格等通用 UI
- src/mocks：当前演示数据源
- src/services：服务入口、API client、provider 抽象
- src/services/providers：mock provider 和 API provider
- src/types：页面模型与数据结构
- src/styles：基础样式和产品主题样式

## 页面映射

- 首页：组合驾驶舱、权益曲线、策略配置、因子热力、提醒与日程
- 市场概览：指数走势、市场宽度、行业热区、异动榜、消息流、资金摘要
- 市场日历：月度事件视图、重点事件、财报雷达、政策窗口
- 行情中心：自选雷达、行情表格、分时走势、盘口深度
- 资金流向：行业流入、北向曲线、机构参与结构、个股榜、时序脉冲

## 数据架构

当前采用 provider 模式，页面层只依赖 quantService 暴露的方法，不感知数据来自 mock 还是 API。

### 当前 provider

- mockQuantProvider：用于本地演示和视觉还原
- apiQuantProvider：预留真实后端请求路径

### 切换方式

- VITE_DATA_PROVIDER=mock：走本地 mock
- VITE_DATA_PROVIDER=api：走后端接口

## 后续 API 联调建议

### 第一阶段

- 确认五个页面对应的接口契约和字段命名
- 用真实接口替换 apiQuantProvider 中的占位路径
- 增加请求错误态、空态和权限态

### 第二阶段

- 为行情中心与资金流向增加轮询或 websocket 推送
- 引入认证和用户态
- 增加筛选器、时间粒度切换和可配置 watchlist

### 第三阶段

- 接入埋点与性能监控
- 做图表大包进一步按场景拆分
- 根据真实业务引入缓存和服务端聚合接口

## 任务拆解

### 已完成

- 参考图识别和页面信息架构拆分
- React + Vite + TypeScript 项目初始化
- 全局主题、导航壳层、响应式栅格系统
- 五个页面的 mock 数据驱动实现
- 图表、表格、指标卡等通用组件
- mock/api 双 provider 服务结构
- 生产构建验证

### 下一步最自然的工作

- 接后端接口定义并替换 api provider 占位路径
- 增加错误态和骨架屏细化
- 补用户筛选条件、时间范围切换和更多二级页面