# 快速启动：仓库管理系统基础版

## 目标

让两名开发者在开始并行开发前，使用同一套本地启动和联调方式，减少环境差异造成的 AI 生成偏差和调试成本。

## 项目结构假设

```text
spec-kit-demo/
  backend/
  frontend/
  specs/002-warehouse-system/
```

## 环境要求

- JDK 17
- Node.js 20 或以上
- npm 10 或以上
- MySQL 8

## 数据库准备

1. 创建数据库：

```sql
CREATE DATABASE warehouse_system DEFAULT CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

2. 创建应用账号，或直接使用本地已有 MySQL 账号

3. 按 `data-model.md` 建立 `user`、`warehouse` 表和初始化数据

## 后端启动

1. 进入 `backend/`
2. 配置数据库连接，例如 `application.yml`
3. 启动 Spring Boot 应用

建议最小配置项：

```yaml
spring:
  datasource:
    url: jdbc:mysql://localhost:3306/warehouse_system?useUnicode=true&characterEncoding=utf8&serverTimezone=Asia/Shanghai
    username: root
    password: your_password
  jpa:
    hibernate:
      ddl-auto: none
    show-sql: true

server:
  port: 8080
```

后端启动成功后，服务地址为：

- `http://localhost:8080`

## 前端启动

1. 进入 `frontend/`
2. 安装依赖
3. 配置接口基础地址
4. 启动开发服务器

建议环境变量：

```env
VITE_API_BASE_URL=http://localhost:8080/api
```

前端启动成功后，访问地址通常为：

- `http://localhost:5173`

## 首版页面路由约定

- 登录页：`/login`
- 仓库一览页：`/warehouses`

## 接口约定

- 登录接口：`POST /api/auth/login`
- 仓库列表接口：`GET /api/warehouses?page=1&pageSize=20`

## 默认联调账号

建议准备以下测试数据：

- 用户名：`admin`
- 密码：`123456` 的哈希值对应密码
- 状态：`ENABLED`

另准备一个禁用账号：

- 用户名：`disabled_user`
- 状态：`DISABLED`

## 验证步骤

### 验证登录主链路

1. 打开 `/login`
2. 输入有效账号和密码
3. 提交后应跳转到 `/warehouses`
4. 浏览器本地应存在 token 或登录态信息

### 验证登录失败

1. 输入错误密码
2. 页面应提示用户名或密码错误
3. 不应跳转到仓库页

### 验证未登录访问受保护页

1. 直接访问 `/warehouses`
2. 应自动跳回 `/login`

### 验证仓库一览

1. 登录成功后进入 `/warehouses`
2. 页面应展示仓库编码、名称、地址、负责人、状态

### 验证空状态

1. 清空 `warehouse` 表数据
2. 再次进入仓库一览页
3. 页面应显示空状态提示

### 验证登录失效

1. 手动删除或篡改本地 token
2. 刷新仓库页或重新请求列表接口
3. 页面应清理登录态并跳回 `/login`

## 双人协作建议

### 开发者 A

- 先验证登录接口和登录页主链路
- 再实现路由守卫、未授权处理、退出登录

### 开发者 B

- 依赖共享好的 token 机制和 API client
- 在此基础上实现仓库列表页面和列表接口

## 完成标准

当以下条件全部满足时，可以进入正式编码协作：

- `contracts/` 已冻结
- `data-model.md` 已确认
- 前端和后端目录已初始化
- `ApiResponse<T>` 和 `PageResult<T>` 已实现
- 两名开发者都能按本文档在本地跑通基本链路
