# 项目说明

Saas 平台-招聘业务线-Crm 服务-App 产品

---

## 导航

[框架](#1) [目录](#2) [环境](#3) [启动](#4) [规范](#5) [注意](#6) [常见问题](#7) [文档](#8)

## 1. 框架{#1}

## Taro + React + React Native + Ant Design Mobile RN + Redux Toolkit + Webpack + TS + Sass

---

## 2. 目录{#2}

├── dist 编译结果目录
├── husky git 钩子配置（配置 git 提交检验规范）
├── .swc 临时目录，缓存 taro 相关数据，启动项目后生成
├── .vscode vscode 项目级配置，目前配置了导入项目时自动推荐安装项目必要 vscode 插件
|
├── config 项目编译配置目录
| ├── index.js 默认配置
| ├── dev.js 开发环境配置
| └── prod.js 生产环境配置
|
├── src 源码目录
| ├── services 项目接口配置，页面使用接口需在此提前定义
| ├── assets 静态资源 图片 图标
| ├── config 业务配置
| ├── components 公共组件（不区业务组件和 ui 组件）
| ├── constants 业务常量（包含公共枚举值和公共静态值）
| ├── router 路由配置
| ├── locales 多语言翻译文件
| ├── store redux
| ├── styles 公共样式、iconfont类
| ├── theme 主题变量（全局样式、ui库主题切换）
| ├── utils 工具（通用函数、常量等，不包含业务逻辑）
| | ├── hooks 工具hook函数
| | ├── http 请求工具函数
| | ├── auth token 权限工具
| | ├── const 工具常量
| | ├── date-util 日期工具函数
| | ├── sso 单点登录工具函数
| | ├── i18n 多语言工具函数
| | ├── system 客户端系统信息工具函数
| | ├── is 判断工具函数
| | ├── tools 常用工具函数
| | ├── storage 本地缓存工具函数
| | ├── upload 文件上传工具函数
| | └── validate 正则或校验工具
| ├── pages 页面文件目录
| | ├── user 页面所属业务领域（约定式路由一级路由）
| | | ├── role 页面所属业务模块（约定式路由二级路由）
| | | | ├── list 页面所属业务功能（约定式路由叶子级路由，最终路由结点）
| | | | | ├── index.ts 页面逻辑
| | | | | ├── index.module.scss 页面样式
| | | | | └── index.config.ts 页面配置
| |
| ├── app.ts 项目入口文件
| ├── app.scss 项目总通用样式
| └── app.config.ts 项目入口配置
|
├── project.config.json 微信小程序项目配置 project.config.json
├── project.tt.json 抖音小程序项目配置 project.tt.json
├── project.swan.json 百度小程序项目配置 project.swan.json
├── project.qq.json QQ 小程序项目配置 project.qq.json
|
├── types 全局公共类型
├── .editorconfig vscode 编辑器文本配置
├── .env.xxx 环境变量配置（接口请求域名等）
├── babel.config.js Babel 配置
├── tsconfig.json TypeScript 配置
├── .eslintrc.js ESLint 配置
├── .prettierrc.js prettier 配置
├── commitlint.config.js git 提交规范 配置
├── tsconfig.json ts 配置
└── package.json

---

## 3. 环境{#3}

### 环境变量

| 变量        | 解释              |
| ----------- | ----------------- |
| development | 开发环境-测试接口 |
| staging     | 测试环境-测试接口 |
| production  | 生产环境-生产接口 |

### 环境依赖

- **node: version 20.0.0+**
- **yarn: version 1.22.22+**
- **@tarojs/cli 4.1.3**

### vscode 插件依赖

- prettier
- eslint
- editorconfig

---

## 4. 启动{#4}

- 初始化项目

```base
yarn install
yarn upgradePeerdeps
```

- 真机开发调试

```base
yarn run dev:rn
壳app连接服务(调试菜单内设置)
```

- 模拟器开发调试

```base
yarn run android
新开启的终端内 输入i 开启ios调试 输入a 开启android调试
```

- 发版(正式版)

```base
以安卓为例
yarn run build:rn
cd android && ./gradlew assembleRelease
输出的apk安装包位于 android/app/build/outputs/apk/release/xxx.apk
```

详细操作请参考Taro官网文档 React Native 端开发流程[Taro官网](https://docs.taro.zone/docs/react-native)

---

## 规范{#5}

### 编码

- [阿里通用前端文档](https://github.com/alibaba/f2e-spec/blob/main/docs/coding/javascript.zh.md)

### 命名

- css 类名： 使用BEM标准 [参考文档](https://juejin.cn/post/7373946076761964581?searchId=20250712012113060EB0EB4C72A71242F1)
- 文件名和目录名：统一 **小写+连字符(-)**
  **注意**(pages 目录页面路由层级最大三层，按 **业务模块-具体业务-页面** 层级划分，页面内划分模块在页面目录同级新建 components 文件夹，跨页面公用组件直接提取到 src/components)
- 图片名：下划线分割，格式为 **页面名\_图片名@2x** @后是图片倍数
- 常量名：示例 PKS_EBICYCLE_FAULT_ENABLE
- 枚举名：大驼峰 示例 ColorVariable
- Ts类型名：大驼峰 示例 ApiResponse 主要使用type定义类型

### 配置和变量

- **全局环境变量**(.env) 配置通用编译时静态资
- **全局编译配置**(config/) 配置 taro 编译配置、本地代理等
- **全局运行时配置**(src/app.tsx) 配置 客户端运行时
- **全局样式**(src/app.scss) 配置全局通用样式
- **接口**(src/api) 配置接口，必须先定义再使用，不允许页面出现域名，域名集中管理在 _.env_，中间公共路径配置在 _src/utilshttp/constants_
- **全局长缓存**(src/utils/storage) 配置本地长缓存，必须先定义再使用，全局统一维护
- **全局工具/配置/业务常量**(src/constants) 配置通用常量（id、密钥、下拉选项、色值等），原则上页面内不允许出现硬编码（魔法字符串）

### 字体图标和图片

- 图片超过 50kb 必须使用网络图片
- 字体图标必须使用 iconfont 不允许使用图片

### Git

#### Git 工作流

- [阿里 AoneFlow](https://juejin.cn/post/6935696994455273503?searchId=202401221235045F8345FF428960D7DF34#heading-1)

#### commit 规范

- commit 格式

```base
  type(scope?): content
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

## 注意{#6}

- 接口生成工具使用pont [参考文档](https://github.com/alibaba/pont?tab=readme-ov-file)
- 开发React Native 注意事项 [参考文档](https://docs.taro.zone/docs/react-native-remind)

---

## 常见问题{#7}

- 0.73.1 ios 真机报错 [详情](https://github.com/facebook/react-native/issues/42112)

> 手动修改node_modules/react-native/scripts/react-native-xcode.sh

```bash
注释
if [[ ! "$SKIP_BUNDLING_METRO_IP" && "$CONFIGURATION" = *Debug* && ! "$PLATFORM_NAME" == *simulator ]]; then
  # for num in 0 1 2 3 4 5 6 7 8; do
  #   IP=$(ipconfig getifaddr en${num})
  #   if [ ! -z "$IP" ]; then
  #     break
  #   fi
  # done

添加
err_report() {
    echo "Error on line $1"
}
trap 'err_report $LINENO' ERR
```

---

## 文档{#8}

- [设计图](https://lanhuapp.com/web/#/item/project/detailDetach?pid=a5ac6dff-b0b5-47fd-a2a4-28dd2a970171&image_id=4116c6be-262a-4c7b-990b-133c4661f620&tid=80eb586d-58e6-4ec4-b552-4c2d127649f6&project_id=a5ac6dff-b0b5-47fd-a2a4-28dd2a970171&fromEditor=true&type=image)
- [iconfont](https://www.iconfont.cn/manage/index?spm=a313x.home_index.i3.23.1e113a818B3J5U&manage_type=myprojects&projectId=4381539)
