# 接口契约：仓库一览列表

## 接口信息

- 名称：查询仓库列表
- 方法：`GET`
- 路径：`/api/warehouses`
- 鉴权：是，必须携带 Bearer Token
- 内容类型：`application/json`

## 请求参数

示例：

```text
/api/warehouses?page=1&pageSize=20
```

## 请求字段定义

| 字段 | 类型 | 必填 | 说明 |
|---|---|---|---|
| `page` | number | 否 | 页码，默认 `1` |
| `pageSize` | number | 否 | 每页条数，默认 `20` |

## 请求头

| 字段 | 必填 | 说明 |
|---|---|---|
| `Authorization` | 是 | 格式：`Bearer <token>` |

## 成功响应

HTTP 状态码：`200 OK`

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
      },
      {
        "id": 2,
        "code": "WH002",
        "name": "苏州二号仓",
        "address": "苏州市工业园区示例路 8 号",
        "manager": "李四",
        "status": "ENABLED"
      }
    ]
  }
}
```

## 成功响应字段定义

| 字段 | 类型 | 说明 |
|---|---|---|
| `code` | string | 成功固定为 `0000` |
| `message` | string | 成功固定为 `success` |
| `data.total` | number | 总记录数 |
| `data.items` | array | 仓库列表 |
| `data.items[].id` | number | 仓库 ID |
| `data.items[].code` | string | 仓库编码 |
| `data.items[].name` | string | 仓库名称 |
| `data.items[].address` | string | 仓库地址 |
| `data.items[].manager` | string | 仓库负责人 |
| `data.items[].status` | string | 仓库状态 |

## 失败响应

### 未登录或登录失效

HTTP 状态码：`401 Unauthorized`

```json
{
  "code": "A401",
  "message": "未登录或登录已失效",
  "data": null
}
```

### 服务异常

HTTP 状态码：`500 Internal Server Error`

```json
{
  "code": "S500",
  "message": "系统异常，请稍后重试",
  "data": null
}
```

## 业务规则

- 仅已登录用户可访问
- 当前首版默认返回仓库基础信息列表
- 若没有数据，返回 `total = 0` 和 `items = []`
- 列表页必须兼容空列表，不允许以后端无数据作为异常处理

## 前端消费约定

- 仓库一览页调用本接口
- 页面展示字段固定为：`code`、`name`、`address`、`manager`、`status`
- 若返回 `A401`，由全局拦截器统一清理登录态并跳转 `/login`
- 若返回空列表，页面展示空状态，不展示错误提示

## 冻结约束

以下内容在当前 feature 开发过程中视为冻结：

- 路径：`/api/warehouses`
- 列表结果字段：`total`、`items`
- 列表项字段：`id`、`code`、`name`、`address`、`manager`、`status`
