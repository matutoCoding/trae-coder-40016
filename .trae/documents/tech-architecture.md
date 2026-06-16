## 1. 架构设计

```mermaid
graph TB
    subgraph "前端层"
        A["React SPA 应用"]
        A1["路由管理 - React Router"]
        A2["状态管理 - Zustand"]
        A3["图表库 - Recharts"]
        A4["UI组件 - 自定义组件库"]
    end
    subgraph "数据层"
        B["Mock数据服务"]
        B1["LocalStorage 持久化"]
        B2["内存数据存储"]
    end
    A --> A1
    A --> A2
    A --> A3
    A --> A4
    A1 --> B
    A2 --> B1
    B --> B2
```

## 2. 技术说明

- 前端框架：React@18 + TypeScript
- 样式方案：Tailwind CSS@3
- 构建工具：Vite
- 状态管理：Zustand（轻量级状态管理）
- 图表库：Recharts（基于React的图表库）
- 路由：React Router@6
- 图标：Lucide React
- 数据方案：Mock数据 + LocalStorage持久化
- 后端：无（纯前端应用，数据存储在浏览器本地）

## 3. 路由定义

| 路由 | 用途 |
|------|------|
| / | 首页仪表盘 |
| /receiving | 半成品接收 |
| /mold-preparation | 模具准备 |
| /press-vulcanization | 平板硫化 |
| /autoclave-vulcanization | 罐式硫化 |
| /demolding | 脱模修边 |
| /visual-inspection | 外观检验 |
| /physical-testing | 物性抽检 |
| /energy-stats | 能耗统计 |

## 4. 数据模型

### 4.1 数据模型定义

```mermaid
erDiagram
    "RubberBatch" {
        string id PK
        string batchNo
        string supplier
        string specification
        number weight
        string inspectionStatus
        string receiveDate
        string operator
    }
    "Mold" {
        string id PK
        string moldNo
        string specification
        number usageCount
        number maxUsage
        string status
        number preheatTemp
        number preheatDuration
    }
    "PressVulcanization" {
        string id PK
        string batchId FK
        string moldId FK
        number pressure
        number temperature
        number duration
        string startTime
        string endTime
        string operator
        string status
    }
    "AutoclaveVulcanization" {
        string id PK
        string batchId FK
        number steamPressure
        number temperature
        number duration
        string startTime
        string endTime
        string operator
        string status
    }
    "DemoldingRecord" {
        string id PK
        string vulcanizationId FK
        string demoldTime
        string operator
        string demoldQuality
        string trimMethod
        string trimStatus
    }
    "VisualInspection" {
        string id PK
        string demoldingId FK
        string bubbleCheck
        string shortFillCheck
        string dimensionResult
        string inspector
        string inspectTime
        string result
    }
    "PhysicalTest" {
        string id PK
        string inspectionId FK
        number hardness
        string agingCondition
        number agingDuration
        string agingResult
        number tensileStrength
        number elongation
        string tester
        string testDate
        string result
    }
    "EnergyConsumption" {
        string id PK
        string equipmentId
        number electricity
        number steam
        number output
        number unitConsumption
        string recordDate
    }
    "RubberBatch" ||--o{ "PressVulcanization" : "has"
    "RubberBatch" ||--o{ "AutoclaveVulcanization" : "has"
    "Mold" ||--o{ "PressVulcanization" : "used_in"
    "PressVulcanization" ||--o{ "DemoldingRecord" : "produces"
    "AutoclaveVulcanization" ||--o{ "DemoldingRecord" : "produces"
    "DemoldingRecord" ||--o{ "VisualInspection" : "inspected_by"
    "VisualInspection" ||--o{ "PhysicalTest" : "sampled_by"
```

## 5. 项目结构

```
src/
├── components/          # 通用组件
│   ├── layout/          # 布局组件(侧边栏、顶栏、主内容区)
│   ├── charts/          # 图表组件(温度曲线、压力仪表、能耗图)
│   ├── ui/              # 基础UI组件(按钮、卡片、标签、表格)
│   └── common/          # 通用业务组件(状态指示器、报警组件)
├── pages/               # 页面组件
│   ├── Dashboard/       # 首页仪表盘
│   ├── Receiving/       # 半成品接收
│   ├── MoldPreparation/ # 模具准备
│   ├── PressVulcanization/ # 平板硫化
│   ├── AutoclaveVulcanization/ # 罐式硫化
│   ├── Demolding/       # 脱模修边
│   ├── VisualInspection/ # 外观检验
│   ├── PhysicalTesting/ # 物性抽检
│   └── EnergyStats/     # 能耗统计
├── stores/              # Zustand状态管理
├── data/                # Mock数据
├── types/               # TypeScript类型定义
├── utils/               # 工具函数
├── App.tsx              # 应用入口
└── main.tsx             # 渲染入口
```
