# 初音未来 · 互动试装间

**ETHER** 制作的非官方 3D 同人作品。五套衣装共用一副角色骨架。你可以自由搭配头发、服饰和手持物，调整颜色、表情和动作，也可以轻点角色，找一找藏在试装间里的两个彩蛋。

**[高清试玩](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html?quality=hd#dress)**　·　**[流畅试玩](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html?quality=lite#dress)**　·　[项目主页](https://etherbi676-beep.github.io/miku-interactive-wardrobe/)　·　[中文迭代回顾](https://etherbi676-beep.github.io/miku-interactive-wardrobe/journal.html)　·　[English journal](https://etherbi676-beep.github.io/miku-interactive-wardrobe/journal-en.html)　·　[建模总结](https://etherbi676-beep.github.io/miku-interactive-wardrobe/workflow.html)

[<img src="./hero0.webp" width="19%" alt="演出服">](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html#dress)
[<img src="./hero1.webp" width="19%" alt="朱绳红梅">](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html#shrine)
[<img src="./hero2.webp" width="19%" alt="稻荷铃祭">](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html#inari)
[<img src="./hero3.webp" width="19%" alt="蜜栗茶会">](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html#cafe)
[<img src="./hero4.webp" width="19%" alt="练习服">](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html#practice)

## 试玩

- 从主页挑选一套衣装进入。鼠标或手指拖动可旋转人物，滚轮缩放，右键平移。桌面端可用空格暂停，按 H 隐藏界面。
- 造型面板中可以单独切换头发、配饰、服装和手持物。改完颜色后，用相机按钮保存图片。
- 高清版保留第 20 版试装间的原始网格和贴图尺寸，首次加载约 300 MB。流畅版约 46 MB。电脑默认高清，手机和开启省流量模式的浏览器默认流畅。
- 可在主页或试装间的「设置 → 模型精度」里切换。切换会重新加载模型，保留当前搭配和染色。请使用开启硬件加速、支持 WebGL 2 和 DecompressionStream 的现代浏览器。手机内存紧张时，建议在电脑上体验。
- 两个彩蛋均保留。公开版持麦彩蛋使用为本项目制作的器乐片段，未收录原曲录音。

## 在本地运行

下载仓库并解压，或克隆后进入仓库目录。用 Python 3 启动一个仅在本机可访问的静态文件服务器。

```sh
git clone https://github.com/etherbi676-beep/miku-interactive-wardrobe.git
cd miku-interactive-wardrobe
python -m http.server 8080 --bind 127.0.0.1
```

访问 [本机主页](http://127.0.0.1:8080/)。请通过 HTTP 打开，直接双击 HTML 时浏览器可能拦截模块和资源请求。页面可直接运行，无需安装 Node.js、编译或填写密钥。

## 从哪段代码读起

| 文件 | 主要内容 |
| --- | --- |
| `index.html`、`home.js`、`home.css` | 中英文主页和五套造型预览 |
| `wardrobe.html`、`room.js` | 试装间界面、换装状态、发色、表情、动作编排与彩蛋 |
| `quality.js`、`quality.css` | 选择和记忆模型精度，切换时还原造型与染色 |
| `studio.js`、`cel.js`、`strandlight.js` | 场景、材质、发束光照 |
| `interaction.js`、`retarget.js`、`ritual.js` | 角色点触、动作映射、礼服动作 |
| `sleeve_*.js`、`hem_*.js`、`hair_bend.js` 等 | 袖口、下摆和头发在动作中的修正 |
| `loader.js`、`*.bin` | 读取随试装间使用的压缩运行数据，重建顶点、蒙皮权重和动画 |
| `vendor.js` | 已打包的第三方浏览器依赖，许可证见 [THIRD-PARTY.txt](./THIRD-PARTY.txt) |
| `journal.html`、`journal-en.html`、`journal.js` | 15 章、145 条制作记录，支持搜索、前后对照和逐条分享，配图按章加载 |
| `workflow.html` | 整体底模、分件、脸部建模、发束与布料的具体处理顺序 |

高清数据拆为 14 个文件，由加载器校验并按顺序还原各运行包。高清版按原始浮点数的位模式逐分量做差分编码，解码时保留第 20 版的顶点顺序和精度。流畅版和高清版共用动作数据，打开试装间只加载所选档位的模型。

运行包经 gzip 压缩。解压后的前四字节是小端清单长度，随后是 UTF-8 清单和分块数据。加载器按清单将三角形索引的差值、逐分量存储的属性与原始字节块还原为运行时缓冲区。流畅版对共用顶点采用相同的重排，保留交领和肩口的关键裁片，避免压缩后出现衣料错位。

## 使用范围与署名

**自有代码仅供免费非商业学习和修改，禁止用于商业用途。** 请保留 ETHER 署名和[完整许可](./LICENSE)。模型、贴图、动作、图像、文章和音频不属于代码授权范围。运行数据用于体验本项目，不提供独立素材授权。原始工程、参考图和参考视频未随仓库发布。

角色原作 Hatsune Miku © Crypton Future Media, Inc. 2007。本项目将原角色形象改编为可交互的三维角色，服装、动作和交互均为同人创作。[角色创作说明](https://piapro.net/intl/en_for_creators.html) · [原角色插画许可 CC BY-NC 3.0](https://creativecommons.org/licenses/by-nc/3.0/) · [第三方署名及许可](./THIRD-PARTY.txt)

## English

**[Full detail](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html?quality=hd#dress)** · **[Lightweight](https://etherbi676-beep.github.io/miku-interactive-wardrobe/wardrobe.html?quality=lite#dress)** · [English overview](https://etherbi676-beep.github.io/miku-interactive-wardrobe/?lang=en) · [Read the 20-build journal](https://etherbi676-beep.github.io/miku-interactive-wardrobe/journal-en.html)

A noncommercial fan project by **ETHER**. Pick a look and try different hairstyles, accessories, colors, expressions and gestures. The fitting room controls are in Chinese. Drag to orbit, scroll to zoom, right-drag to pan, press Space to pause or H to hide the interface. Full detail preserves the original meshes and texture resolutions of build 20 (about 300 MB on first load). The lightweight mode uses about 46 MB. Desktops default to full detail. Phones and browsers with data saving enabled default to lightweight. Switch on the homepage or in 设置 → 模型精度 to reload with your outfit and colors intact. Use a recent browser with WebGL 2, hardware acceleration and gzip streaming support.

To run locally, serve the repository with the Python command above and open the local URL. No build step is required. The public edition includes a project-specific instrumental excerpt in the microphone interaction. Original recordings, private production files and source references are excluded.

**Source available for free noncommercial study and modification only. Commercial use is prohibited.** Keep the ETHER attribution and [license](./LICENSE). The code license excludes the character, models, textures, animation data, images, writing and audio. Third-party rights and licenses remain in effect.

