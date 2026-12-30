<div align="center">

# 应龙 · 唤雨

**一片逆鳞，换来人间的第一场雨。**

应龙系列 · 第一篇 ｜ 东方神话 × 实时 3D × 交互叙事

[**✦ 入云听雨**](https://asteroid-1.github.io/yinglong-rain/)　·　[续篇《一鳞一愿》](https://asteroid-1.github.io/yinglong-wish/)

[![应龙·唤雨，点击进入故事](readme-media/hero.webp)](https://asteroid-1.github.io/yinglong-rain/)

*The Raincaller — an interactive journey from a drought-stricken valley to the first rain of spring.*

[作品简介](#作品简介) · [画面预览](#画面预览) · [作品特色](#作品特色) · [本机体验](#本机体验) · [隐私与权利](#隐私与权利)

</div>

## 作品简介

渡口已经很久没有船了。人们走过干涸的河床，在河底踩出一条路。

云海深处，应龙听见了脚步声，摘下颈间的一片逆鳞。

《应龙·唤雨》取材于应龙行雨的传说，是一部约一分钟、共十一幕的交互短篇。沿着逆鳞下落的轨迹穿过星河与云层，看它凝成水滴，落入久旱的渡口，唤回山河与春天。

> 后来，人们把那场雨，叫作春天。

## 画面预览

以下均为作品实际渲染画面，点击上方入口可亲自体验完整旅程。

| 久旱 · 干涸渡口 | 赠鳞 · 云海之上 |
| :---: | :---: |
| ![干涸河床与山谷](readme-media/drought.webp) | ![应龙赠鳞](readme-media/scale.webp) |
| 雨季迟迟未到 | 一片逆鳞，承载归来的雨 |
| **初雨 · 凝成水滴** | **春水 · 山谷复苏** |
| ![龙鳞化成水滴](readme-media/drop.webp) | ![雨后河流重新经过村庄](readme-media/spring.webp) |
| 从云端落入人间 | 河底的那条路，又成了河 |

## 作品特色

- **十一幕交互叙事**：滚动鼠标、滑动屏幕或使用方向键推进故事，可停下来欣赏、回看，也可开启连续播放。
- **实时 3D 应龙**：模型及骨骼动画在 Blender 中制作，浏览器实时绘制振翅、转身与逆鳞近景。
- **五色幻化**：在云上点击「幻化应龙」，于月白、鎏金、青玉、朱砂、靛蓝之间切换。
- **逆鳞凝雨**：沿着鳞片的下落、凝露和化水过程，欣赏鳞面的珠母光泽与水滴中的山河倒影。
- **可互动的山河**：指尖划过湖心可激起涟漪；点击「唤一场雨」，河水重回渡口。入夜后还能轻触河湾、唤起流萤。
- **沉浸音画**：可以开启或关闭配乐、雨声与水滴声。支持手机与桌面浏览，首屏优先加载，后续素材按幕加载。

### 精选片段

[✦ 云端赠鳞](https://asteroid-1.github.io/yinglong-rain/#scale)　·　[✦ 湖心听雨](https://asteroid-1.github.io/yinglong-rain/#rain)　·　[✦ 春水归来](https://asteroid-1.github.io/yinglong-rain/#spring)

## 本机体验

直接打开[在线作品](https://asteroid-1.github.io/yinglong-rain/)即可开始，无需账号或安装应用。

本仓库包含已经构建好的静态网页，如需在本机浏览，可使用 Python 3 启动本地静态服务器：

```bash
python -m http.server 8170 --bind 127.0.0.1 --directory docs
```

打开 <http://127.0.0.1:8170/> 即可体验。无需启动后端服务或配置数据库。

<details>
<summary>仓库结构</summary>

```text
.
├── docs/          # GitHub Pages 网站及运行时素材
├── readme-media/  # 作品展示画面
├── README.md
└── NOTICE.md      # 权利与第三方许可说明
```

作品通过 HTML、CSS、JavaScript、Canvas 与 WebGL 运行；应龙模型、镜头和骨骼数据由前端加载并实时计算。

</details>

## 隐私与权利

### 隐私

《应龙·唤雨》是一部纯前端交互作品，无需注册、填写资料或提交心愿。场景、声效及交互在访客浏览器中运行；公开站点托管于 GitHub Pages，平台的数据处理遵循其隐私规则。

### 权利与第三方许可

© 2026 Asteroid-1. All rights reserved.

本仓库用于作品展示，**未授予开源许可**。欢迎体验并分享作品链接；未经授权请勿提取素材、修改、再发布或商业使用受保护内容。第三方组件分别遵循各自许可，包括 meshoptimizer（MIT）及网页字体（SIL OFL 1.1）。完整范围请参阅 [NOTICE.md](NOTICE.md)。

---

<div align="center">

那场雨过后，湖上浮起了五片龙鳞。

[**继续下一篇《一鳞一愿》 ↗**](https://asteroid-1.github.io/yinglong-wish/)　·　[项目仓库](https://github.com/Asteroid-1/yinglong-wish)

</div>
