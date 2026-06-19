# 医路同行 MedCompanion

医路同行是一个面向就医陪诊场景的微信小程序项目，提供陪诊服务浏览、医院与陪诊员展示、患者信息管理、下单、订单流转、评价与投诉等功能。项目同时包含一个轻量级管理后台，用于维护订单、陪诊员、医院、服务、评价和投诉等业务数据。

## 功能概览

- 用户登录与注册：支持账号登录、微信登录相关流程，并在本地恢复当前登录状态。
- 首页服务入口：展示到院陪诊、全流程陪诊、代办问诊、代办取药、代取结果等服务。
- 陪诊员与医院：支持陪诊员列表、详情、收藏、服务医院展示。
- 患者档案：维护就诊人信息，用于下单时快速选择。
- 订单流程：创建订单、智能匹配或指定陪诊员、查看订单详情、支付成功页、订单状态流转。
- 售后评价：支持评价、投诉、退款/售后状态展示。
- 陪诊员入驻：提供陪诊员申请入口，并通过后台/云函数维护审核状态。
- 管理后台：维护订单、陪诊员、陪诊员申请、医院、服务、评价和投诉等云端业务数据。
  
## 小程序效果图

<table>
  <tr>
    <td align="center"><img src="1.png" width="220"><br>首页</td>
    <td align="center"><img src="2.png" width="220"><br>陪诊员</td>
    <td align="center"><img src="3.png" width="220"><br>订单页</td>
  </tr>
  <tr>
    <td align="center"><img src="4.png" width="220"><br>我的</td>
    <td align="center"><img src="5.png" width="220"><br>服务页</td>
    <td align="center"><img src="6.png" width="220"><br>订单详情</td>
  </tr>
</table>

## 技术栈

- 微信小程序原生开发
- 微信云开发 / CloudBase
- 云函数：`wx-server-sdk`、`@cloudbase/node-sdk`
- 本地管理后台：HTML、CSS、JavaScript

## 目录结构

```text
.
├── admin/                  # 本地管理后台静态页面
├── assets/                 # 小程序图片与 TabBar 资源
├── cloudfunctions/         # 微信云函数
├── components/             # 公共组件
├── config/                 # 云开发环境配置
├── custom-tab-bar/         # 自定义 TabBar 相关文件
├── pages/                  # 小程序页面
├── seed-data/              # 云数据库初始化数据
├── utils/                  # 业务、登录、订单、患者、收藏等工具模块
├── app.js                  # 小程序入口
├── app.json                # 页面、窗口和 TabBar 配置
├── app.wxss                # 全局样式
└── project.config.json     # 微信开发者工具项目配置
```

## 快速开始

1. 安装并打开微信开发者工具。
2. 选择“导入项目”，项目目录选择当前仓库根目录。
3. AppID 使用 `project.config.json` 中配置的 AppID，或替换为自己的小程序 AppID。
4. 在微信开发者工具中开启云开发能力。
5. 确认 `config/cloud.js` 中的 `envId` 为当前可用的云开发环境 ID。
6. 在“云开发”面板中上传并部署 `cloudfunctions/` 下的云函数。
7. 点击编译运行小程序。

当前云环境配置位于：

```js
// config/cloud.js
module.exports = {
  envId: 'your-cloud-env-id'
}
```

如果更换云环境，请同步修改小程序端 `config/cloud.js` 和后台端 `admin/js/app.js` 中的 `CLOUD_ENV_ID`。

## 云函数

项目包含以下云函数：

| 云函数 | 作用 |
| --- | --- |
| `login` | 获取当前微信用户的 `openid`、`appid`、`unionid` |
| `getphonenumber` | 解析微信手机号授权返回的数据 |
| `getOrderContactInfo` | 根据订单查询分配陪诊员的联系方式，并进行脱敏 |
| `manageBusinessRecords` | 后台和业务侧统一读写订单、陪诊员、医院、投诉、评价、服务等集合 |

首次部署时，在微信开发者工具中分别右键云函数目录，执行“上传并部署：云端安装依赖”。

## 云数据库集合

核心集合包括：

- `services`
- `hospitals`
- `companions`
- `companionApplications`
- `orders`
- `complaints`
- `reviews`
- `adminUsers`

`seed-data/` 目录提供了可导入的初始化数据，建议按照 [seed-data/README.md](seed-data/README.md) 中的顺序导入。项目在部分页面内置了 demo 数据兜底，云端集合不可用时仍可展示基础内容，但订单、投诉、评价等正式业务流程建议接入云数据库。

## 管理后台

后台静态页面位于 `admin/index.html`，核心逻辑位于 `admin/js/app.js`。

可直接在浏览器打开 `admin/index.html` 进行本地预览；如果需要通过本地服务访问，可根据当前机器环境调整 `start-admin-localhost.cmd` 中的 Node 路径和静态服务脚本路径。

后台通过 `manageBusinessRecords` 云函数访问云数据库，并使用 `adminUsers` 集合做管理员身份校验。

## 主要页面

| 页面路径 | 说明 |
| --- | --- |
| `pages/home/index` | 首页服务入口 |
| `pages/companion/index` | 陪诊员列表 |
| `pages/companion-detail/index` | 陪诊员详情 |
| `pages/hospitals/index` | 服务医院 |
| `pages/order/index` | 我的订单 |
| `pages/order-create/index` | 创建订单 |
| `pages/order-detail/index` | 订单详情 |
| `pages/patients/index` | 患者列表 |
| `pages/patient-form/index` | 患者信息表单 |
| `pages/review/index` | 评价 |
| `pages/complaint/index` | 投诉/售后 |
| `pages/my/index` | 我的 |
| `pages/settings/index` | 设置 |

完整页面注册见 `app.json`。

## 开发提示

- 业务数据加载和同步逻辑主要集中在 `utils/business-data.js`。
- 登录态和用户信息逻辑主要集中在 `utils/auth.js`。
- 订单状态、金额计算、陪诊员档期校验等流程可优先查看 `utils/business-data.js` 和 `utils/workflow.js`。
- 公共顶部导航组件位于 `components/navigation-bar/`。
- 新增页面后需要同步注册到 `app.json` 的 `pages` 数组。
- 修改 TabBar 页面或图标时，需要同步更新 `app.json` 的 `tabBar` 配置和 `assets/tabbar/` 资源。

## 注意事项

- 当前项目中部分历史文件存在中文编码异常或备份文件，正式维护时建议优先修改当前生效文件，避免直接基于 `.bak` 文件继续开发。
- `project.private.config.json` 通常包含本机开发者工具偏好配置，团队协作时请按实际情况决定是否纳入版本管理。
- 云函数依赖需要在云端安装，根目录没有统一的 `package.json`，小程序端无需执行 `npm install`。
