# 任务拆分：仓库管理系统基础版

**Input**: `/specs/002-warehouse-system/` 下的设计文档  
**Prerequisites**: `spec.md`、`plan.md`；建议补齐 `research.md`、`data-model.md`、`contracts/`、`quickstart.md` 后再进入完整开发  
**Tests**: 本任务清单包含建议测试任务  
**Organization**: 按用户故事分组，并明确双人并行边界

## 格式：`[ID] [P?] [Owner] [Story] Description`

- **[P]**: 可并行执行
- **[Owner]**: `Shared`、`Dev-A`、`Dev-B`
- **[Story]**: `US1`、`US2`、`US3`

## Phase 1：Setup（共享初始化）

**目标**: 建立统一目录、统一依赖、统一基础规范，作为两人并行开发的共同起点。

- [ ] T001 [Shared] [Setup] 创建 `frontend/` 与 `backend/` 基础项目结构，并与 `plan.md` 保持一致
- [ ] T002 [P] [Shared] [Setup] 初始化前端依赖：Vue 3、TypeScript、Vue Router、Pinia、Axios
- [ ] T003 [P] [Shared] [Setup] 初始化后端依赖：Spring Boot 3、Security、Web、JPA 或 MyBatis、MySQL Driver
- [ ] T004 [Shared] [Setup] 建立前端目录 `src/api`、`src/stores`、`src/router`、`src/views`、`src/types`
- [ ] T005 [Shared] [Setup] 建立后端目录 `controller`、`service`、`entity`、`dto`、`vo`、`config`、`exception`
- [ ] T006 [Shared] [Setup] 编写项目 README 或 `quickstart.md` 的本地启动说明草稿

---

## Phase 2：Foundational（共享基础设施，阻塞所有用户故事）

**目标**: 在两人开始各自故事前，先冻结共享契约和基础设施。

- [ ] T007 [Shared] [Foundation] 完成 `/specs/002-warehouse-system/data-model.md`
- [ ] T008 [Shared] [Foundation] 完成 `/specs/002-warehouse-system/contracts/auth-login.md`
- [ ] T009 [Shared] [Foundation] 完成 `/specs/002-warehouse-system/contracts/warehouses-list.md`
- [ ] T010 [P] [Shared] [Foundation] 在 `backend` 中实现统一响应体 `ApiResponse<T>`
- [ ] T011 [P] [Shared] [Foundation] 在 `backend` 中实现统一分页结构 `PageResult<T>`
- [ ] T012 [P] [Shared] [Foundation] 在 `backend` 中实现统一异常处理与未授权响应
- [ ] T013 [P] [Shared] [Foundation] 在 `backend` 中建立 `user` 与 `warehouse` 的初始化表结构和脚本
- [ ] T014 [P] [Shared] [Foundation] 在 `frontend/src/api` 中实现统一请求客户端和拦截器
- [ ] T015 [P] [Shared] [Foundation] 在 `frontend/src/router` 中实现受保护路由守卫
- [ ] T016 [Shared] [Foundation] 在 `frontend/src/types` 中定义通用响应类型和仓库、用户类型

**Checkpoint**: 到此为止，接口格式、目录结构、基础类型、异常规则已统一，两名开发者可开始并行。

---

## Phase 3：用户故事 1 - 用户登录系统（Priority: P1）

**目标**: 用户可通过登录页进入系统。

**独立测试**: 使用有效账号登录成功跳转 `/warehouses`；无效账号登录失败并显示提示。

### 测试任务

- [ ] T017 [P] [Dev-A] [US1] 为后端登录接口编写集成测试
- [ ] T018 [P] [Dev-A] [US1] 为前端登录页提交流程编写测试

### 实现任务

- [ ] T019 [P] [Dev-A] [US1] 在 `backend` 中实现登录请求 DTO、响应 VO 和认证服务
- [ ] T020 [Dev-A] [US1] 在 `backend` 中实现 `POST /api/auth/login`
- [ ] T021 [P] [Dev-A] [US1] 在 `frontend/src/api` 中实现登录接口封装
- [ ] T022 [P] [Dev-A] [US1] 在 `frontend/src/stores` 中实现登录态 Store
- [ ] T023 [Dev-A] [US1] 在 `frontend/src/views` 中实现登录页面
- [ ] T024 [Dev-A] [US1] 实现登录成功后的跳转和失败提示

**Checkpoint**: 登录故事可单独演示，未实现仓库功能时也至少能完成登录并进入受保护入口页。

---

## Phase 4：用户故事 2 - 查看仓库一览（Priority: P2）

**目标**: 已登录用户可查看仓库列表。

**独立测试**: 登录后进入仓库页，能看到列表；无数据时显示空状态；未授权时回到登录页。

### 测试任务

- [ ] T025 [P] [Dev-B] [US2] 为后端仓库列表接口编写集成测试
- [ ] T026 [P] [Dev-B] [US2] 为前端仓库一览页渲染与空状态编写测试

### 实现任务

- [ ] T027 [P] [Dev-B] [US2] 在 `backend` 中实现仓库实体、查询服务和列表返回 VO
- [ ] T028 [Dev-B] [US2] 在 `backend` 中实现 `GET /api/warehouses`
- [ ] T029 [P] [Dev-B] [US2] 在 `frontend/src/api` 中实现仓库列表接口封装
- [ ] T030 [P] [Dev-B] [US2] 在 `frontend/src/types` 中补充仓库列表相关类型定义
- [ ] T031 [Dev-B] [US2] 在 `frontend/src/views` 中实现仓库一览页面
- [ ] T032 [Dev-B] [US2] 实现仓库列表页的加载态、空状态、异常态

**Checkpoint**: 仓库一览故事可在共享登录基础上独立演示和验证。

---

## Phase 5：用户故事 3 - 维护登录态边界（Priority: P3）

**目标**: 登录失效和主动退出流程保持一致。

**独立测试**: 用户主动退出后返回登录页；token 失效后访问受保护接口被统一拦截。

### 测试任务

- [ ] T033 [P] [Dev-A] [US3] 为未授权响应和退出登录流程补充测试

### 实现任务

- [ ] T034 [P] [Dev-A] [US3] 在 `backend` 中统一未授权错误码和错误消息
- [ ] T035 [P] [Dev-A] [US3] 在 `frontend/src/api` 中实现 401/未授权统一拦截
- [ ] T036 [Dev-A] [US3] 在 `frontend/src/stores` 中实现退出登录动作
- [ ] T037 [Dev-A] [US3] 在页面或布局中接入退出登录入口

**Checkpoint**: 登录边界行为完整，系统具备可演示的首版闭环。

---

## Phase 6：Polish（联调与收尾）

**目标**: 收敛双人并行开发带来的细节差异，确保最终风格和行为一致。

- [ ] T038 [Shared] [Polish] 对照 `constitution.md` 检查前后端目录、命名、返回结构是否一致
- [ ] T039 [Shared] [Polish] 联调登录接口和仓库列表接口，逐项核对 `contracts/`
- [ ] T040 [P] [Shared] [Polish] 清理重复类型定义和重复 API 封装
- [ ] T041 [Shared] [Polish] 更新 `quickstart.md`，写明本地启动、测试账号、验证步骤
- [ ] T042 [Shared] [Polish] 进行一次走查，确认两名开发者借助 AI 生成的代码未偏离统一规范

---

## 依赖与执行顺序

### 阶段依赖

- Phase 1 无依赖，可立即开始
- Phase 2 依赖 Phase 1 完成，并阻塞所有用户故事
- Phase 3 与 Phase 4 都依赖 Phase 2 完成
- Phase 5 依赖 Phase 3 的登录主链路完成
- Phase 6 依赖所有目标故事完成

### 双人协作建议

1. 两人共同完成 Phase 1 和 Phase 2
2. Phase 2 完成后：
   Dev-A 负责 US1 与 US3
   Dev-B 负责 US2
3. 每次共享契约调整必须先改规范，再改代码
4. 每完成一个 Checkpoint 就联调一次，避免最后集中修冲突

## 说明

- 这份任务单的核心目标不是平均分配工作量，而是尽量减少共享文件冲突
- 如果项目后续扩展筛选、分页、仓库详情等能力，应新增用户故事而不是把任务直接追加到现有故事中
- 若 AI 生成代码与规范冲突，以本任务清单和相关规范文档为准
