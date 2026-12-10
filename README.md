# 小小学习岛

为深圳小学一年级设计的语文、数学 H5 学习网页，支持 iPad 横屏和竖屏。孩子可以按教材单元找到正在学的课，先听讲解，再做配套练习。部分课程还可以用手写字或点物品数数。每课首次完成后获得一颗星星。

- 语文采用统编人教修订版的一年级上册目录。课次按识字、阅读、拼音编号显示，并收录入学篇、语文园地、快乐读书吧和附表。
- 数学采用北师大修订版的一年级上册目录，包括编号单元、综合实践、数学好玩和复习。
- 各课的讲解、示例和网页练习根据本课内容编写。家长可用下列参考目录核对手中课本的版本和印次。
- 语文课页从公开教材 PDF 读取并显示本课原页，正文、注音和插图按原版呈现，随后提供导读和练习。《江南》等古诗支持整首慢读。教材原页需要联网。
- 「学一学」里的例子只用来跟读，不是练习题选项：可点朗读的例子标「听读音」，纯文本例子用引用条呈现；题目改成需要迁移应用的问法，避免孩子照抄上面的例子卡。拼音课的例子区单独列出本课字母（不带调号），拼读分解写在「拼一拼」行，不放在汉字的注音位置。
- 进度保存在当前浏览器，无需账号。课文讲解和一般题目的朗读使用设备提供的普通话语音。

## 拼音和笔顺练习

- 首页「学拼音」从 `a o e` 开始。上册 14 课的韵母、例字、声调、拼读和听辨录音统一以 0.8 倍速播放。练声母时，听示例字的开头。
- 语文课末的「写一写」按上册书末字表分列会认字和会写字，保留各课标注的拼音。点一个字即可看笔顺、跟着写或独立写。《古诗二首》的两个子页显示各诗中出现的生字。
- 拼音练习和已收录的生字字音使用项目自带的普通话录音。[录音来源与授权](assets/pinyin/README.md)
- 讲解和题目里出现的拼音字母、带调韵母不能直接交给中文语音合成：字母会被念成英文字母名，`ǐ`、`ǜ` 一类符号会被整段跳过。这些句子另有一份按教材呼读音写成的中文朗读稿，放在 `assets/speech-map.js` 的 `speechReadings`，屏幕上的教材文字不变。声母按教材读呼读音，例如 r 读第一声的 `rī`，不是「日」的第四声；算式中的加、减、等号也改读汉字。
- 听辨和笔顺交互参考了 Pinyin Trainer 与 Hanzi Writer。[Pinyin Trainer](https://www.trainchinese.com/v2/viewApps.php?tcLanguage=en) · [Hanzi Writer](https://hanziwriter.org/docs.html)
- 笔形和笔顺来自 Hanzi Writer Data 2.0.1，源数据由 Make Me a Hanzi 从文鼎字形整理。项目将所用汉字的中心线换算到网页田字格坐标。[数据来源](https://github.com/chanind/hanzi-writer-data) · [文鼎公众授权](assets/ARPHICPL.TXT)

- 网页用 PDFium 在页面内绘制公开教材原页。[PDFium 版本与授权](assets/pdfium/README.md)

## 本地预览

在项目目录启动本地服务，以便浏览器加载 PDFium 并保存学习进度。

```sh
python3 -m http.server 8765 --bind 127.0.0.1
```

在本机浏览器访问 [本地预览](http://127.0.0.1:8765/)。

## 发布到 GitHub Pages

1. 把本目录中的文件上传到 GitHub 仓库的 `main` 分支根目录。保留 `assets/` 目录结构。
2. 打开仓库的 **Settings → Pages**。在 **Build and deployment** 中选择 **Deploy from a branch**，选择 `main` 和 `/ (root)`，然后保存。
3. 发布完成后，在 iPad 的 Safari 打开 Pages 面板显示的网址。也可以通过 Safari 的分享菜单将网页添加到主屏幕。

项目使用静态 HTML、CSS、JavaScript 和本地图片、音频，无需安装依赖或运行构建命令。[GitHub Pages 发布源文档](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## 修改课程

`chinese.js` 和 `math.js` 分别保存语文和数学上册的单元、课次、讲解、例子和题目。`reading.js` 保存语文课的原书页码、导读和可慢读的古诗。`lessons.js` 定义两门课共用的数据结构。每课的 `id` 关联课程链接和进度，单纯修改讲解或题目时可以保留原有 `id`。第一版专题获得的星星显示在「我的进度」的旧版记录中。

## 教材参考

- [深圳市教育局公开选用目录（2021 年秋至 2024 年春）](https://www.sz.gov.cn/szzt2010/wgkzl/jcgk/jcygk/zdzcjc/content/post_8905786.html)
- [统编人教版语文一年级上册修订版目录](https://www.renjiaoshe.com/jiaocai/2390.html)
- 生字按上册 PDF 第 110–113 页提取，包含识字表里的多音字读法。[上册原书预览](https://keben.app/book/0025)
- [北师大版数学一年级上册修订版原书预览](https://keben.app/book/0061)

<details>
<summary>首页插画</summary>

[阅读小兔](assets/reading-rabbit.webp)使用内置 ImageGen 生成。提示词如下。

> Use case: illustration-story. Create a transparent-background cutout hero illustration for an iPad learning website for Chinese first graders. Center a big charming cream-white rabbit with peach pink inner ears and cheeks and a purple overall bandana, sitting and reading an open golden yellow book. At right of rabbit a stack of two violet and mint books and a large upright yellow pencil with coral eraser. Surrounding small isolated violet and gold four-point sparkles, with a few dotted trails and two simple muted lavender leaves. Delightful softly shaded 3D clay / soft vinyl storybook character with clean silhouettes and premium child-friendly app style. Use a slightly wide composition, fully visible and tightly framed, isolated with alpha all around and behind the characters. The maximum visual height is the rabbit ears. Palette warm egg cream, bright saturated purple/lilac, peach, and yellow, suited to being composited over a light lilac (#eee7ff) banner. No floor, no large background shapes, no text, no letters, no logos, no watermark.

</details>
