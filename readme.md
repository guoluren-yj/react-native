# 项目说明

电动车租赁系统门店端

---

## 目录

[环境](#1) [启动](#2) [规范](#3) [文档](#4)

## 1. 环境及域名、通用配置{#1}

| 环境 | 站点域名 |
| ---- | -------- |
| dev  | <无>     |
| sit  | <无>     |
| uat  | <无>     |
| prod | <无>     |

## 环境安装

- **node: version 16.20.2+**
- **yarn: version 1.22.22+**
- **@tarojs/cli 3.6.8**

## 技术栈

react + redux + saga + redux-logger + ts + taroify + dayjs + prettier + eslint

## 项目初始化必要配置

- **.env**环境文件内的变量
- 全局搜索**项目中文名**更改为项目中文名，配置各环境接口域名
- 全局搜索**project-name**更改为项目工程名
- 小程序需要配置对应**project.config**文件
- 全局编译配置根目录**config**文件夹下，修改**index date 字段**
- 字体文件加载配置在**app.tsx**
- styles 文件夹下**theme.scss variable.scss**配置好全局主题色和全局颜色变量

---

## 启动服务{#2}

- 开发调试

```base
yarn run dev:alipay
```

- 发版(正式版)

```base
yarn run build:alipay
```

---

## 基本规范{#3}

### 编码规约

- [阿里通用前端文档](https://github.com/alibaba/f2e-spec/blob/main/docs/coding/javascript.zh.md)

### 命名规范

- css 类名统一 **小写+连字符(-)** ,除非必要不允许使用标签选择器（小程序自定义组件不支持标签选择器）
- 文件名统一 **小写+连字符(-)**
- pages 目录页面路由层级不超过三层，按**业务模块-具体业务-页面**层级划分，页面内划分模块在页面目录同级新建 components 文件夹
- 图片命名规范 下划线分割 图片使用 **页面名\_图片名@2x** @后是图片倍数

### 配置和变量规范

- **全局环境变量**(.env) 配置通用编译时静态资
- **全局编译配置**(config/) 配置 taro 编译配置、本地代理等
- **全局运行时配置**(src/app.tsx) 配置 客户端运行时
- **全局样式**(src/app.scss) 配置全局通用样式
- **接口**(src/api) 配置接口，必须先定义再使用，不允许页面出现域名，域名集中管理在 _.env_，中间公共路径配置在 _src/utilshttp/constants_
- **全局长缓存**(src/utils/storage) 配置本地长缓存，必须先定义再使用，全局统一维护
- **全局工具/配置/业务常量**(src/constants) 配置通用常量（id、密钥、下拉选项、色值等），原则上页面内不允许出现硬编码（魔法字符串）

### 字体图标和图片规范

- 图片超过 50kb 必须使用网络图片
- 字体图标必须使用 iconfont

### Git 规范

#### Git 工作流

- [阿里 AoneFlow](https://juejin.cn/post/6935696994455273503?searchId=202401221235045F8345FF428960D7DF34#heading-1)

#### commit 规范

- commit 格式

```base
  <type>(<scope>): <subject>
```

- commit 例子

```base
  feat(blog): add comment section
```

- 提交分类(type)

> **build** 变更项目构建或外部依赖（例如 webpack、gulp、npm 等）
> **chore** 构建过程或辅助工具的变动
> **ci** 更改持续集成软件的配置文件和 package 中的 **scripts** 命令，例如 scopes: Travis, Circle 等
> **docs** 文档变更
> **feat** 新功能
> **fix** 修补 bug
> **perf** 改善性能
> **refactor** 重构（即不是新增功能，也不是修改 bug 的代码变动）
> **revert** 代码回退
> **style** 格式（不影响代码运行的变动）
> **test** 增加测试

- 绕过 commit 校验

```base
git commit --no-verify
```

---

## 注意

- 根目录下的 36b680c934762f08276712709164915d.html 文件，为支付宝小程序跳转到 h5-合同签署完成页面的域名配置所需的文件，勿删。
- pages/appxxxxx 开头的目录路径不能随意改动

## 文档{#4}

- [设计图](https://lanhuapp.com/web/#/item/project/stage?pid=f04f8d49-0e27-4095-8905-16071a49e166&image_id=006b158d-d232-4cc3-98f2-f4729238b64c&tid=80eb586d-58e6-4ec4-b552-4c2d127649f6)
- [iconfont](https://www.iconfont.cn/manage/index?spm=a313x.home_index.i3.23.1e113a818B3J5U&manage_type=myprojects&projectId=4381539)
