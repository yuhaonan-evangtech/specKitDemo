# 实施计划：仓库管理系统基础版

**Branch**: `002-warehouse-system` | **Date**: 2026-03-11 | **Spec**: `/specs/002-warehouse-system/spec.md`  
**Input**: 来自 `/specs/002-warehouse-system/spec.md` 的功能规格说明

## 概述

本功能实现一个前后端分离的仓库管理系统基础版，包含登录页面和仓库一览页面。目标不仅是完成功能，还要通过统一的规范约束，让两名开发者分别借助 AI 并行生成代码时保持一致的目录结构、接口格式、命名方式和实现边界。

## 技术上下文

**Language/Version**: Java 17、TypeScript 5  
**Primary Dependencies**: Spring Boot 3、Spring Security、Spring Web、Spring Data JPA 或 MyBatis、Vue 3、Vue Router、Pinia、Axios  
**Storage**: MySQL 8  
**Testing**: JUnit 5、Spring Boot Test、Vitest  
**Target Platform**: Browser + Web Server  
**Project Type**: Web application（frontend + backend）  
**Performance Goals**: 登录接口 p95 小于 500ms；仓库列表接口 p95 小于 800ms；页面首屏可用响应在普通开发环境中小于 2 秒  
**Constraints**: 前后端分离；统一响应体；统一鉴权方式；两人并行开发需共享同一接口契约；首版范围只包含登录和仓库一览  
**Scale/Scope**: 2 个页面，1 套登录流程，1 个仓库列表接口，1 套基础用户与仓库数据模型

## 宪法检查

*Gate: 必须在 Phase 0 研究前通过，并在 Phase 1 设计后再次检查。*

- 已满足 `Spec First`：当前 feature 先有 `spec.md`，再编写 `plan.md`。
- 已满足 `Contract First`：计划中要求先定义登录和仓库列表接口契约，再进行前后端并行。
- 已满足 `Consistency Over Preference`：已固定前端、后端、数据库栈以及目录结构和统一响应规范。
- 已满足 `Independent Story Delivery`：登录和仓库一览按独立用户故事拆分。
- 已满足 `Reviewable Output`：本计划将补齐研究、数据模型、契约、快速启动和任务列表。

## 项目结构

### 文档结构（本功能）

```text
specs/002-warehouse-system/
  plan.md
  spec.md
  research.md
  data-model.md
  quickstart.md
  contracts/
    auth-login.md
    warehouses-list.md
  tasks.md
```

### 源码结构（仓库根目录）

```text
backend/
  src/main/java/com/example/warehouse/
    config/
    controller/
    dto/
    entity/
    exception/
    security/
    service/
    service/impl/
    vo/
    repository/ or mapper/
  src/main/resources/
    application.yml
    db/migration/ or sql/
  src/test/java/com/example/warehouse/

frontend/
  src/
    api/
    components/
    router/
    stores/
    types/
    views/
  tests/
```

**结构决策**: 采用标准前后端分离结构。前端与后端各自独立，便于两名开发者分别围绕登录故事和仓库一览故事并行推进，同时通过共享 `contracts/`、`data-model.md` 和统一的目录约束减少冲突。

## Phase 0：研究与技术决策

### 目标

确认不会影响双人并行协作的一次性技术选择，避免 AI 在不同会话里生成不同风格实现。

### 输出

- `research.md`

### 需要确认的决策

- 认证方案采用 JWT 还是基于 Session 的服务端会话
- 后端持久层采用 JPA 还是 MyBatis
- 前端 UI 组件是否引入第三方组件库，如 Element Plus
- 统一响应结构的字段命名
- 未授权错误码和前端拦截策略

### 建议结论

- 认证采用 JWT，便于前后端分离场景快速实现
- 后端优先选择 Spring Data JPA 以减少首版样板代码
- 前端可选 Element Plus，但即使使用，也必须保持页面结构和状态处理模式统一
- 统一响应结构定义为 `ApiResponse<T> = { code, message, data }`
- 列表结果统一定义为 `PageResult<T> = { total, items }`

## Phase 1：设计与契约固化

### 目标

把会影响前后端协作和 AI 生成结果一致性的内容先冻结。

### 输出

- `data-model.md`
- `contracts/auth-login.md`
- `contracts/warehouses-list.md`
- `quickstart.md`

### 数据模型设计

#### User

- id
- username
- passwordHash
- displayName
- status
- createdAt
- updatedAt

#### Warehouse

- id
- code
- name
- address
- manager
- status
- createdAt
- updatedAt

### 接口契约设计

#### POST `/api/auth/login`

请求体：

```json
{
  "username": "admin",
  "password": "123456"
}
```

成功响应：

```json
{
  "code": "0000",
  "message": "success",
  "data": {
    "token": "jwt-token",
    "user": {
      "id": 1,
      "username": "admin",
      "displayName": "管理员"
    }
  }
}
```

失败响应：

```json
{
  "code": "A001",
  "message": "用户名或密码错误",
  "data": null
}
```

#### GET `/api/warehouses?page=1&pageSize=20`

成功响应：

```json
{
  "code": "0000",
  "message": "success",
  "data": {
    "total": 2,
    "items": [
      {
        "id": 1,
        "code": "WH001",
        "name": "上海一号仓",
        "address": "上海市浦东新区示例路 1 号",
        "manager": "张三",
        "status": "ENABLED"
      }
    ]
  }
}
```

未授权响应：

```json
{
  "code": "A401",
  "message": "未登录或登录已失效",
  "data": null
}
```

## Phase 2：实现策略

### 共享基础优先

在任何故事开始前，先完成以下共享内容：

- 前端基础目录初始化
- 后端基础目录初始化
- 统一响应类与异常处理
- 登录态存储与 Axios 拦截器
- 安全配置和鉴权过滤器
- 数据库初始化脚本
- 路由结构和受保护页面守卫

### 双人并行边界

#### 开发者 A

聚焦用户故事 1 和用户故事 3 中与登录相关的部分：

- 登录页
- 登录 API 封装
- 登录态 Store
- 路由守卫
- 后端登录接口
- 鉴权失败统一处理
- 退出登录流程

#### 开发者 B

聚焦用户故事 2 的仓库一览部分：

- 仓库一览页
- 仓库列表 API 封装
- 仓库列表类型定义
- 后端仓库列表接口
- 仓库数据查询服务
- 空状态、异常状态、未授权处理接入

### 合并原则

- 不允许擅自修改共享契约以适配个人 AI 生成结果
- 共享文件的修改必须先更新规范再同步
- 若登录故事引入公共 `types`、`api-client`、`response` 结构，仓库故事必须复用而非重写

## Phase 3：验证策略

### 最低验证范围

- 登录成功
- 登录失败
- 未登录访问仓库页
- 已登录访问仓库列表
- 仓库列表为空
- 登录失效后二次访问仓库接口
- 主动退出登录

### 建议测试分层

- 后端：登录接口集成测试、仓库列表接口集成测试
- 前端：登录页提交流程测试、仓库列表渲染与空状态测试
- 联调：前后端按 `contracts/` 验证响应结构和错误码

## Complexity Tracking

当前无宪法例外项。
