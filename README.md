# 归零之后 · After Zero

> 如果世界能够重来，你还会遇见我吗？

一款中文 2D 横版动作叙事游戏。二十年前，仰放弃了登上火星移民船的机会。二十年后，他带着一具仿生躯体回到地球，只想知道乔穗是否还活着。

**v0.1.0 试玩原型** · 动态绘本演出 · 12 段可操作遭遇 · 唯一结局 · 离线运行

## 下载与操作

从仓库的 **Releases** 选择对应的游戏附件，而不是自动生成的 Source code。

| 平台 | 对应附件 | 使用方式 |
| --- | --- | --- |
| 电脑 | `AfterZero-Desktop-v0.1.0.zip` | 解压到固定位置，用新版 Chrome 或 Edge 打开 `归零之后.html` |
| Android | `AfterZero-Android-v0.1.0.apk` | Android 8.0 及以上，使用新版系统 WebView，安装后横屏游玩 |

电脑：A/D 移动，空格跳跃，J 连击，K 闪避，U 重剑，I 空冲，O 回溯，Esc 暂停，F 全屏。安卓：轻触推进对白，使用屏幕虚拟按钮战斗。存档保存在本机。含闪光、枪击、死亡与丧亲内容。详见 [试玩说明](试玩说明.txt)。

## 源码与构建

- `opening.txt`：HTML 头和剧情时间轴。`art.js`：人物、环境和分镜。`combat.js`：战斗。`runtime.js`：菜单、存档与合成声音。
- `mobile071/`：安卓 WebView 容器、图标、触控适配与构建辅助代码。签名材料不属于源码，不能提交。
- 电脑端需要 Node.js 20。仓库根目录运行 `node build.cjs` 生成单文件游戏并执行模拟通关；`node checks/audio.cjs` 测试播放时序与存档。无需安装 npm 依赖。
- 安卓端先构建电脑端，再进入 `mobile071` 运行 `node mobile.cjs` 生成移动端页面并测试触控。Windows x64 上使用 JDK 17 和 Node.js 20，在该目录运行 `node deps.cjs` 获取构建依赖，然后运行 `build.cmd`。构建使用你自己的测试签名，无法覆盖安装其他签名的版本。不要发布私钥或密码。

测试范围为逻辑模拟和 APK 签名检查，不等同于真机兼容性测试。

<div align="center">

### 如果世界能够重来，你还会遇见我吗？

[![Play Online](https://img.shields.io/badge/▶_在线试玩-After_Zero-00BFFF?style=for-the-badge)](https://pass-net.github.io/After_zero/)

[![Download](https://img.shields.io/badge/下载游戏-Releases-2EA44F?style=for-the-badge)](https://github.com/pass-net/After_zero/releases/latest)

</div>
