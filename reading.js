"use strict";

// In the 2024 revised PEP book PDF, the file page number is the printed page number plus five.
const upperChinesePdf = "https://media.keben.app/0aa8ffea0bc677ada4556601a54b208b786bc430a745455493158454703b685b.pdf";
const upperChinesePdfOffset = 5;

const upperChineseReading = {
  "cn-identity": { page: 2, guide: "先看看图里有哪些人，再读下一页的三句话。", task: "找一找哪一句把不同民族比作一家人，再用自己的话说说它的意思。" },
  "cn-country": { page: 4, guide: "先读图下的名称，再读句子。第 5 页接着读长江和黄河。", task: "指着两页的图介绍你认出的景物，用一句话说说你最想去看哪一处。" },
  "cn-school": { page: 6, guide: "读《上学歌》时，找出小鸟问了什么，小朋友是怎样回答的。", task: "和家人分角色读一遍，再说说早上怎样准备，才能上学不迟到。" },
  "cn-love-chinese": { page: 7, guide: "按图的顺序认读四种语文活动，看看图里的小朋友在做什么。", task: "和家人轮流讲一个小故事。听完以后，说一件你记住的事。" },
  "cn-sky-earth": { page: 8, guide: "指着课本上的两行字，先读天、地、人，再读你、我、他。", task: "和家人交换角色，各说一句带「我」的话，看看「我」指的人有没有变。" },
  "cn-five-elements": { page: 9, guide: "读民间歌谣时，用手指数一数前两行各有几个字。", task: "在后两行找出方向词，再指一指教室里什么在上面、什么在下面。" },
  "cn-body": { page: 11, guide: "边指身体部位边认字，翻到第 12 页找出儿歌里的站和坐。", task: "请家人随便点一个字，你指一指相应的身体部位；遇到站、坐就做动作。" },
  "cn-sun-moon": { page: 13, guide: "先把图和字配起来，再看第 14 页的古文字和今天的字有什么相似。", task: "在图中找一找像流水的字和像田地的字，分别用它们说一个词。" },
  "cn-upper-garden-1": { page: 15, guide: "先读数字谜语，再到第 16 页看两种笔顺规则和古诗《咏鹅》。", task: "读古诗时找一找写颜色的字，说说鹅在水里做了什么。" },
  "cn-upper-reading-bar": { page: 19, guide: "看看图里的孩子在什么地方读书、和谁一起读书。", task: "挑一本喜欢的图画书，先看封面，再给家人讲一页里的事情。" },
  "cn-aoe": { page: 20, guide: "先看图里的口形，跟读三个单韵母；翻到第 21 页，逐行对照同一个韵母的四声。", task: "选一个韵母，指着声调符号读一遍。家人读一个音，你找出对应的那一格。" },
  "cn-iuu": { page: 22, guide: "看图读三个单韵母，把嘴角展开和嘴唇拢圆的动作试一遍。", task: "翻到第 23 页，观察给 i 加调号之后，字母上面原来的点在哪里。" },
  "cn-bpmf": { page: 24, guide: "先看声母和韵母合成一个音节的图，再读第 25 页爸爸、妈妈两个词。", task: "指着同一个韵母，依次换声母来拼。留意哪些开头能在手心感觉到送气。" },
  "cn-dtnl": { page: 26, guide: "先跟读声母和拼读表，再到第 27 页读词语和儿歌《小白兔》。", task: "在儿歌里找出写耳朵、尾巴和嘴巴的地方，读一句，就用手比一比。" },
  "cn-upper-garden-2": { page: 28, guide: "认一认拼音本上的三项信息，再到第 29 页读谜语诗《画》。", task: "找一找诗里写了哪几样景物，想想为什么走近也听不见水声。" },
  "cn-gkh": { page: 32, guide: "看西瓜旁边的拼读图，按声母、介母、韵母的顺序拼读，再读第 33 页《说话》。", task: "找出儿歌里两种动物的叫声，和家人轮流模仿。" },
  "cn-jqx": { page: 34, guide: "先读拼读表，再翻到第 35 页读活动词语和儿歌《在一起》。", task: "找出儿歌里的两只小鸡，说说它们在草地上做了哪些事。" },
  "cn-zcs": { page: 36, guide: "先看声母和整体认读音节在写法上的区别，再到第 37 页读《过桥》。", task: "找一找儿歌把什么符号比成桥，然后试着算对一道加法题。" },
  "cn-zhchshr": { page: 38, guide: "跟着课本读翘舌音。第 39 页有一则绕口令，可以用手指按顺序指着读。", task: "把十四和四十分开慢读，请家人听一听你读的是哪一个数。" },
  "cn-yw": { page: 40, guide: "先看两个声母和三个整体认读音节，再翻到第 41 页读图中的词。", task: "指一指整体认读音节，找出哪一个含有省去两点的 ü。" },
  "cn-upper-garden-3": { page: 42, guide: "用手指沿着课程表的一列往下找，再翻到第 44 页和家人一起读《谁会飞》。", task: "一人问，一人答，边读边做出飞、跑、游的动作。" },
  "cn-aieiui": { page: 45, guide: "先读三个复韵母，再到第 46 页读蔬菜、水果的词和《洗手歌》。", task: "顺着儿歌说出搓手、冲手和擦手的先后，一边说一边做动作。" },
  "cn-aoouiu": { page: 47, guide: "先对照三组复韵母，再到第 48 页读小桥旁的景物词和配图儿歌。", task: "想象有小朋友来你的学校参观。学着儿歌里的小朋友，说一句自己的欢迎语。" },
  "cn-ieueer": { page: 49, guide: "先分清三个韵母，再读第 50 页《月儿弯弯》。", task: "找一找儿歌里有哪些弯弯的事物，再观察你身边有没有弯弯的东西。" },
  "cn-front-nasal": { page: 51, guide: "指着韵母最后的字母读，再读第 52 页的景物词和第 53 页的儿歌《家》。", task: "在儿歌里找出小鸟和鱼儿各自的家，再给另一种小动物说一句类似的话。" },
  "cn-back-nasal": { page: 54, guide: "先读带后鼻韵母的音节，再翻到第 55 页读运动词语和《两只羊》。", task: "说说两只羊为什么掉进河里，想出一个能让它们都过桥的办法。" },
  "cn-upper-garden-4": { page: 56, guide: "看看课本怎样把表示一天、一个月和一年的词分组，再翻到第 58 页读《悯农》。", task: "读诗时，想象农人在太阳下的样子，说说为什么盘中的饭菜值得珍惜。" },
  "cn-autumn": { page: 60, guide: "按课本的三段往下读。第一段看树叶，第二段看天空和大雁，最后一句读出惊喜。", task: "用手摆一摆大雁变换的两种队形，再从课文里找一句能说明秋天到了的话。" },
  "cn-jiangnan": { page: 62, guide: "先读前三行，想象一片莲叶；再读后四行，用手指比一比鱼游的方向。", task: "和家人接读后四行，每人读一个方向。试着说说「何田田」写的是怎样的莲叶。" },
  "cn-snow": { page: 64, guide: "一边读一边把小鸡、小狗、小鸭、小马和它们留下的图案配对。", task: "选一个最像脚印的图案，说说你是从哪里看出来的。读到最后再找青蛙没来的原因。" },
  "cn-four-seasons": { page: 66, guide: "从春天读到第 67 页的冬天，边读边找每个季节是谁在说话。", task: "用手比出荷叶的形状，再学一学谷穗鞠躬和雪人挺肚子的样子。" },
  "cn-upper-garden-5": { page: 68, guide: "从成对的词读起，再读第 71 页《拔萝卜》并接着读第 72 页。", task: "轮流扮演来帮忙的角色，按出场顺序排队。读到课本留下的问题，试着续讲结尾。" },
  "cn-rhyme": { page: 73, guide: "按每行的「对」字分开读，找一找前后是哪些景物。", task: "先从课文选一组配对，再自己找两样相配的景物，说给家人听。" },
  "cn-bright": { page: 74, guide: "先读上半部分的组字句，一边读一边在课本里找到组成字的部分。", task: "用手指圈出「众」里的三个人，再读后半部分，说说它怎样讲大家一起做事。" },
  "cn-schoolbag": { page: 76, guide: "先指着配图认六种学习用品，再读儿歌，找出陪小朋友上学的物品。", task: "从自己的书包里找一件课文里的物品，读出名字，说说你什么时候会用它。" },
  "cn-flag": { page: 78, guide: "先认读国旗插图旁的词语，再翻到第 79 页读升旗时发生了什么。", task: "顺着课文找出国歌响起后国旗的变化，再说说升旗时小朋友做了什么。" },
  "cn-upper-garden-6": { page: 80, guide: "先把职业和地点配起来，再读第 82 页《古朗月行》的节选。", task: "找出诗里把月亮想象成的两样东西，再说说你觉得月亮像什么。" },
  "cn-moon-boat": { page: 84, guide: "先读月儿和船的形状，再读坐在船里看到的景物。", task: "画一轮弯月，在两头各点一下，再回到课本说说为什么它像小船。" },
  "cn-shadow": { page: 86, guide: "按课文的两节读，边读边指前、后、左、右。", task: "在光下动一动，看看影子怎么跟着你，再说明课文为什么把影子比作小黑狗。" },
  "cn-two-treasures": { page: 88, guide: "第一节找两件宝各是什么，翻到第 89 页读它们一起用可以做什么。", task: "挑一件你会做的事，先说大脑负责想什么，再说双手负责做什么。" },
  "cn-upper-garden-7": { page: 90, guide: "先认家庭成员的称呼，再读第 93–94 页《猴子捞月亮》。", task: "说说猴子为什么以为月亮掉进了井里，再找出课文中发现真相的猴子。" },
  "cn-tails": { page: 95, guide: "读完第 95–96 页的两轮问答，问的人读出好奇，答的人把动物和尾巴的样子说清楚。", task: "和家人分角色读，读完交换角色。试着用手比出松鼠和公鸡尾巴的样子。" },
  "cn-crow": { page: 97, guide: "先找瓶子里的两个难处，再到第 98 页读乌鸦怎样用石子解决问题。", task: "按先发现什么、再做什么、最后怎样的顺序，用自己的话讲一遍。" },
  "cn-rain-drops": { page: 99, guide: "和家人各读一个雨点儿的台词，找出它们去的两个地方。", task: "读完最后一段，用两句话分别说说这两个地方下雨后有什么变化。" },
  "cn-upper-garden-8": { page: 101, guide: "先找能拆成上下两部分的字，再读第 104 页《春节童谣》。", task: "从童谣里挑一件你熟悉的过年活动，按什么时候做、和谁一起做说一说。" },
  "cn-upper-reading-list": { page: 105, guide: "按课号找到刚学完的一课，先挡住拼音试读，再移开手核对。" },
  "cn-upper-writing-list": { page: 108, guide: "找到本课的会写字，用手指在空中写一遍，再翻回课文核对笔顺。" },
  "cn-stroke-table": { page: 109, guide: "从左到右看笔形、名称和例字，再在例字上找出对应的笔画。" },
  "cn-upper-radical-list": { page: 110, guide: "先看偏旁的形状和名称，再读同一行的例字，指出偏旁在字的哪个位置。" },
};

// The next entry marks the end of the current section. Page 111 is the afterword.
const upperChinesePageStarts = [...Object.values(upperChineseReading).map(({ page }) => page), 111];

const readingNarrations = new Set([
  "cn-autumn", "cn-jiangnan", "cn-snow", "cn-four-seasons",
  "cn-moon-boat", "cn-shadow", "cn-two-treasures",
  "cn-tails", "cn-crow", "cn-rain-drops",
]);

// Public-domain poems transcribed against this edition, including the textbook's excerpt boundaries.
const upperClassics = {
  "cn-jiangnan": {
    title: "江南", titlePinyin: "jiāng nán", page: 62,
    lines: ["江南可采莲，", "莲叶何田田。", "鱼戏莲叶间。", "鱼戏莲叶东，", "鱼戏莲叶西，", "鱼戏莲叶南，", "鱼戏莲叶北。"],
  },
  "cn-upper-garden-1": {
    title: "咏鹅", page: 16,
    lines: ["鹅，鹅，鹅，", "曲项向天歌。", "白毛浮绿水，", "红掌拨清波。"],
  },
  "cn-upper-garden-4": {
    title: "悯农（其二）", page: 58,
    lines: ["锄禾日当午，", "汗滴禾下土。", "谁知盘中餐，", "粒粒皆辛苦。"],
  },
  "cn-upper-garden-6": {
    title: "古朗月行（节选）", page: 82,
    lines: ["小时不识月，", "呼作白玉盘。", "又疑瑶台镜，", "飞在青云端。"],
  },
  "cn-upper-garden-8": {
    title: "风", page: 102,
    lines: ["解落三秋叶，", "能开二月花。", "过江千尺浪，", "入竹万竿斜。"],
  },
};
