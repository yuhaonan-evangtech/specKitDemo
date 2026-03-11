# 数据模型：仓库管理系统基础版

## 目标

定义首版所需的最小业务数据模型，作为前后端并行开发和 AI 生成代码的一致依据。当前范围仅包含用户认证和仓库一览，不引入多余实体。

## 实体一：User

### 含义

表示可以登录系统的账号。

### 数据库表

`user`

### 字段

| 字段名 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | bigint | 是 | 主键 |
| `username` | varchar(64) | 是 | 登录用户名，唯一 |
| `password_hash` | varchar(255) | 是 | 密码哈希值，不存明文 |
| `display_name` | varchar(64) | 是 | 页面展示名称 |
| `status` | varchar(16) | 是 | 账号状态，建议值：`ENABLED`、`DISABLED` |
| `created_at` | datetime | 是 | 创建时间 |
| `updated_at` | datetime | 是 | 更新时间 |

### 约束

- `username` 必须唯一
- `password_hash` 必须为安全哈希后的值
- `status = DISABLED` 的账号不得登录

### 后端建议映射

- Entity: `UserEntity`
- Repository: `UserRepository`
- 登录查询条件：`username`

### 前端涉及字段

- 登录后前端只需要消费：
  - `id`
  - `username`
  - `displayName`

## 实体二：Warehouse

### 含义

表示系统中的仓库主数据。

### 数据库表

`warehouse`

### 字段

| 字段名 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `id` | bigint | 是 | 主键 |
| `code` | varchar(32) | 是 | 仓库编码，唯一 |
| `name` | varchar(128) | 是 | 仓库名称 |
| `address` | varchar(255) | 是 | 仓库地址 |
| `manager` | varchar(64) | 是 | 负责人姓名 |
| `status` | varchar(16) | 是 | 仓库状态，建议值：`ENABLED`、`DISABLED` |
| `created_at` | datetime | 是 | 创建时间 |
| `updated_at` | datetime | 是 | 更新时间 |

### 约束

- `code` 必须唯一
- `status` 必须使用统一枚举值
- 首版仓库列表默认按 `id` 或 `created_at` 稳定排序

### 后端建议映射

- Entity: `WarehouseEntity`
- Repository: `WarehouseRepository`
- 查询返回 VO: `WarehouseListItemVO`

### 前端涉及字段

- `id`
- `code`
- `name`
- `address`
- `manager`
- `status`

## 实体三：AuthToken

### 含义

表示一次成功登录后的访问凭证。

### 说明

当前首版采用 JWT，不单独落表。该实体主要用于接口契约和前端状态管理。

### 字段

| 字段名 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `token` | string | 是 | JWT 字符串 |
| `expiresAt` | datetime/string | 否 | 过期时间，可选返回 |
| `user` | object | 是 | 当前登录用户基础信息 |

### 前端建议映射

- Store: `authStore`
- Local Storage Key: `auth_token`

## 关系说明

- `User` 与 `Warehouse` 在首版中没有直接外键关系
- `AuthToken` 逻辑上由 `User` 认证成功后生成

## 建议初始化数据

### 用户数据

| username | display_name | status | 说明 |
|---|---|---|---|
| `admin` | `管理员` | `ENABLED` | 默认测试账号 |
| `disabled_user` | `禁用用户` | `DISABLED` | 用于测试禁用登录 |

### 仓库数据

| code | name | address | manager | status |
|---|---|---|---|---|
| `WH001` | `上海一号仓` | `上海市浦东新区示例路 1 号` | `张三` | `ENABLED` |
| `WH002` | `苏州二号仓` | `苏州市工业园区示例路 8 号` | `李四` | `ENABLED` |

## 命名对齐要求

为降低 AI 生成代码的分歧，以下命名视为冻结约定：

- 后端表名：`user`、`warehouse`
- 后端实体：`UserEntity`、`WarehouseEntity`
- 前端类型：`UserProfile`、`WarehouseItem`
- 列表结果字段：`total`、`items`
- 登录响应字段：`token`、`user`
