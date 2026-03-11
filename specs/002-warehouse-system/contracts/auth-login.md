# 接口契约：登录

## 接口信息

- 名称：用户登录
- 方法：`POST`
- 路径：`/api/auth/login`
- 鉴权：否
- 内容类型：`application/json`

## 请求体

```json
{
  "username": "admin",
  "password": "123456"
}
```

## 请求字段定义

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `username` | string | 是 | 用户登录名 |
| `password` | string | 是 | 用户明文输入密码，仅在请求中传输 |

## 成功响应

HTTP 状态码：`200 OK`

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

## 成功响应字段定义

| 字段 | 类型 | 说明 |
|---|---|---|
| `code` | string | 业务码，成功固定为 `0000` |
| `message` | string | 成功消息，固定为 `success` |
| `data.token` | string | JWT 访问凭证 |
| `data.user.id` | number | 用户 ID |
| `data.user.username` | string | 用户名 |
| `data.user.displayName` | string | 用户显示名 |

## 失败响应

### 用户名或密码错误

HTTP 状态码：`401 Unauthorized`

```json
{
  "code": "A001",
  "message": "用户名或密码错误",
  "data": null
}
```

### 账号已禁用

HTTP 状态码：`403 Forbidden`

```json
{
  "code": "A003",
  "message": "账号已禁用",
  "data": null
}
```

### 参数缺失

HTTP 状态码：`400 Bad Request`

```json
{
  "code": "A002",
  "message": "用户名和密码不能为空",
  "data": null
}
```

## 业务规则

- 用户名和密码都不能为空
- 用户存在且密码校验通过时才允许登录
- `status = DISABLED` 的用户禁止登录
- 登录成功后返回 token 和当前用户基础信息
- 后端必须记录登录成功和失败日志

## 前端消费约定

- 登录页调用本接口
- 成功后由 `authStore` 保存 `token` 和 `user`
- 成功后跳转 `/warehouses`
- 若返回 `A001`、`A002`、`A003`，页面展示后端返回消息

## 冻结约束

以下内容在当前 feature 开发过程中视为冻结：

- 路径：`/api/auth/login`
- 成功响应字段：`token`、`user`
- 用户展示字段：`id`、`username`、`displayName`
