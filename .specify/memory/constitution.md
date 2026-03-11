# Spec Kit Demo Constitution

## Core Principles

### I. Spec First
所有需求必须先形成规范，再进入实现。至少需要先完成 `spec.md`，再补齐 `plan.md`，最后拆分 `tasks.md`。任何 AI 代码生成都必须以当前 feature 目录中的规范文档为唯一约束来源，禁止仅凭自然语言聊天记录直接大规模生成代码。

### II. Contract First
前后端分离项目必须先定义接口契约与核心数据模型，再允许前后端并行实现。接口路径、请求字段、响应结构、错误码、鉴权方式必须在规范中明确，前端不得自行发明接口格式，后端不得随意变更已确认契约。

### III. Consistency Over Preference
多人协作时，个人编码习惯不得优先于项目统一规范。AI 生成代码必须遵守统一的目录结构、命名规则、分层规则、状态管理方式、异常处理方式和样式约定。若出现多种可行实现，优先选择与已有规范最一致的方案。

### IV. Independent Story Delivery
每个用户故事必须可以独立开发、独立测试、独立演示。任务拆分必须围绕用户故事进行，避免以“顺手一起做”为由把多个故事耦合到同一批任务中。双人并行开发时，必须先完成共享基础设施，再分别进入各自故事范围。

### V. Reviewable Output
规范必须可审查、可验证、可交接。每个 feature 至少应包含明确的验收场景、边界情况、功能需求、技术决策、任务边界。任何 AI 生成结果如果偏离规范，必须以规范为准进行修正，而不是反向修改规范迁就实现。

## Technology Standards

### Fixed Stack
- 前端必须使用 Vue 3、TypeScript、Vue Router、Pinia、Axios。
- 前端页面必须使用 Composition API 和 `<script setup lang="ts">`。
- 后端必须使用 Java 17、Spring Boot 3。
- 数据库必须使用 MySQL 8。
- 前后端交互必须使用 REST API 和 JSON。

### Frontend Standards
- 前端目录结构统一为 `frontend/src/views`、`frontend/src/components`、`frontend/src/api`、`frontend/src/stores`、`frontend/src/router`、`frontend/src/types`。
- 页面级组件放 `views`，可复用组件放 `components`，不得混放。
- 所有接口调用必须通过 `api` 层封装，页面组件不得直接书写裸 `axios` 调用。
- 登录态必须由 Pinia 统一管理。
- 受保护页面必须通过路由守卫统一拦截未登录访问。
- 页面必须至少体现加载、空数据、异常三种状态。

### Backend Standards
- 后端目录结构统一采用 `controller`、`service`、`service/impl`、`mapper` 或 `repository`、`entity`、`dto`、`vo`、`config`、`exception` 分层。
- Controller 只负责请求接收、参数校验和响应返回，不得包含核心业务逻辑。
- 所有接口必须返回统一响应体 `ApiResponse<T>`。
- 列表查询统一返回分页结构 `PageResult<T>`，即使首版页面暂不做复杂筛选，也要保持结构一致。
- 认证失败、参数错误、业务异常必须通过统一异常处理返回。
- 密码不得明文存储，必须使用安全哈希方案。

### Data Standards
- 表名、字段名统一使用小写下划线命名。
- 所有核心业务表必须包含主键、创建时间、更新时间；如有启停状态必须使用明确枚举值。
- 数据模型字段命名必须与接口文档保持一致映射，避免同义多名。
- 数据库变更必须通过迁移脚本或明确初始化脚本管理，不允许口头约定。

## Collaboration Workflow

### Shared Foundation Before Parallel Work
双人并行前必须先统一以下内容：
- `constitution.md`
- 当前 feature 的 `spec.md`
- `plan.md`
- 核心数据模型
- 核心接口契约
- 公共目录结构和命名规则

未完成以上基础约束前，不得分别让 AI 直接生成各自模块代码。

### Story Ownership
用户故事必须明确责任人边界。共享文件应尽量在基础阶段一次性定好，减少并行期间冲突。若必须修改共享契约，必须先更新规范，再同步双方实现任务。

### Required Verification
- 登录类故事至少验证成功登录、失败登录、未登录访问受保护页。
- 列表类故事至少验证正常返回、空列表、鉴权失败。
- 合并前必须检查前后端是否遵守已定义契约和统一返回结构。

## Governance
本宪法高于模板默认内容和个人习惯。所有新 feature 的 `spec.md`、`plan.md`、`tasks.md` 必须显式检查本宪法。若某项 feature 需要偏离本宪法，必须在 `plan.md` 的 Complexity Tracking 中说明原因与替代方案。

**Version**: 1.0.0 | **Ratified**: 2026-03-11 | **Last Amended**: 2026-03-11
