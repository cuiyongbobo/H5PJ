"use strict";

// Cards list the focus letter, example word, spoken character, marked syllable, recording key and mouth cue.

const phonicsLessons = {
  "cn-aoe": {
    kind: "韵母",
    singleVowels: true,
    cards: [
      ["a", "阿姨", "阿", "ā", "a1", "嘴巴张大，声音从嘴里直接出来。"],
      ["o", "喔喔叫", "喔", "ō", "o1", "嘴唇拢成圆形，保持圆圆的口形。"],
      ["e", "白鹅", "鹅", "é", "e2", "嘴唇自然展开，舌头往后收一点。"],
    ],
  },
  "cn-iuu": {
    kind: "韵母",
    singleVowels: true,
    cards: [
      ["i", "衣服", "衣", "yī", "yi1", "像微笑一样，嘴角向两边拉。"],
      ["u", "乌鸦", "乌", "wū", "wu1", "嘴唇拢成一个小圆口。"],
      ["ü", "小鱼", "鱼", "yú", "yu2", "先做出读 i 的口形，再把嘴唇拢圆。"],
    ],
  },
  "cn-bpmf": {
    kind: "声母",
    cards: [
      ["b", "爸爸", "爸", "bà", "ba4", "双唇先合拢，轻轻打开，气流很弱。"],
      ["p", "爬山", "爬", "pá", "pa2", "双唇打开时送一口气，手心放在嘴前能感觉到。"],
      ["m", "妈妈", "妈", "mā", "ma1", "双唇合拢，感觉声音从鼻子里出来。"],
      ["f", "飞机", "飞", "fēi", "fei1", "上牙轻靠下唇，让气流擦过去。"],
    ],
    blend: ["b", "à", "bà", "ba4", "先轻读 b，再把第四声 à 连上。"],
  },
  "cn-dtnl": {
    kind: "声母",
    cards: [
      ["d", "大门", "大", "dà", "da4", "舌尖顶一下上牙龈再松开，气流很弱。"],
      ["t", "小兔", "兔", "tù", "tu4", "舌尖松开时送一口气，听“兔”的开头。"],
      ["n", "小鸟", "鸟", "niǎo", "niao3", "舌尖抵住上牙龈，让气流从鼻子出去。"],
      ["l", "梨子", "梨", "lí", "li2", "舌尖抵住上牙龈，气流从舌头两边出去。"],
    ],
    blend: ["l", "í", "lí", "li2", "先轻读 l，再把第二声 í 连上。"],
  },
  "cn-gkh": {
    kind: "声母",
    cards: [
      ["g", "哥哥", "哥", "gē", "ge1", "舌根挡住气流后轻轻松开，送出的气少。"],
      ["k", "开门", "开", "kāi", "kai1", "舌根松开时送一口气。和“哥”开头的音比一比。"],
      ["h", "喝水", "喝", "hē", "he1", "舌根靠后，气流从缝里擦过去。"],
    ],
    blend: ["h", "ē", "hē", "he1", "先读 h，再把第一声 ē 连上。"],
  },
  "cn-jqx": {
    kind: "声母",
    cards: [
      ["j", "小鸡", "鸡", "jī", "ji1", "听“鸡”的开头，舌面抬起，发音短而轻。"],
      ["q", "气球", "气", "qì", "qi4", "听“气”的开头，发音时送一口气。"],
      ["x", "西瓜", "西", "xī", "xi1", "听“西”的开头，气流从舌面和上腭之间擦过去。"],
    ],
    blend: ["q", "ǜ", "qù", "qu4", "q 和 ü 拼时去掉两点，声调保留。"],
  },
  "cn-zcs": {
    kind: "声母",
    cards: [
      ["z", "写字", "字", "zì", "zi4", "听“字”的开头，舌尖靠近上齿背，舌尖不翘。"],
      ["c", "词语", "词", "cí", "ci2", "听“词”的开头，舌尖不翘，发音时送一口气。"],
      ["s", "四个", "四", "sì", "si4", "听“四”的开头，舌尖不翘，让气流擦过去。"],
    ],
    blend: ["s", "ǎ", "sǎ", "sa3", "声母 s 是平舌音，连上第三声 ǎ。"],
  },
  "cn-zhchshr": {
    kind: "声母",
    cards: [
      ["zh", "白纸", "纸", "zhǐ", "zhi3", "听“纸”的开头，舌尖微微翘起来。"],
      ["ch", "尺子", "尺", "chǐ", "chi3", "舌尖微微翘起来，发音时送一口气。"],
      ["sh", "小手", "手", "shǒu", "shou3", "听“手”的开头，舌尖翘起，让气流擦过去。"],
      ["r", "日出", "日", "rì", "ri4", "听“日”的开头，舌尖向上，带一点声音。"],
    ],
    blend: ["sh", "ǒu", "shǒu", "shou3", "sh 的两个字母要当成一个声母。"],
  },
  "cn-yw": {
    kind: "开头的字母",
    cards: [
      ["y", "白云", "云", "yún", "yun2", "听“云”的读音，看看音节开头的 y。"],
      ["w", "五个", "五", "wǔ", "wu3", "听“五”的读音，看看音节开头的 w。"],
    ],
  },
  "cn-aieiui": {
    kind: "韵母",
    cards: [
      ["ai", "白云", "白", "bái", "bai2", "听“白”的韵母，嘴巴从 a 的口形滑向 i。"],
      ["ei", "起飞", "飞", "fēi", "fei1", "听“飞”的韵母，嘴巴从 e 的口形滑向 i。"],
      ["ui", "喝水", "水", "shuǐ", "shui3", "听“水”的韵母，嘴唇由圆口渐渐收紧。调号写在 i 上。"],
    ],
    blend: ["b", "ái", "bái", "bai2", "b 和带第二声的 ái 连起来，只读成一个音节。"],
  },
  "cn-aoouiu": {
    kind: "韵母",
    cards: [
      ["ao", "小猫", "猫", "māo", "mao1", "听“猫”的韵母，先张大嘴，再收拢嘴唇。"],
      ["ou", "小狗", "狗", "gǒu", "gou3", "听“狗”的韵母，从较大的圆口滑向小圆口。"],
      ["iu", "秋天", "秋", "qiū", "qiu1", "听“秋”的韵母，嘴唇渐渐收圆。iu 的调号写在 u 上。"],
    ],
    blend: ["m", "āo", "māo", "mao1", "m 轻而短，āo 连贯地读出来。"],
  },
  "cn-ieueer": {
    kind: "韵母",
    cards: [
      ["ie", "树叶", "叶", "yè", "ye4", "听“叶”的韵母，先读 i 的口形，再把嘴巴稍微打开。"],
      ["üe", "月亮", "月", "yuè", "yue4", "听“月”的韵母，先拢圆，再打开。写 yue 时省去 ü 的两点。"],
      ["er", "耳朵", "耳", "ěr", "er3", "听“耳”的韵母，声音发出来后，舌尖轻轻卷起。"],
    ],
  },
  "cn-front-nasal": {
    kind: "韵母",
    cards: [
      ["an", "大山", "山", "shān", "shan1", "听“山”的韵母，收尾时舌尖轻贴上牙龈。"],
      ["en", "开门", "门", "mén", "men2", "听“门”的韵母，最后收在 n。"],
      ["in", "森林", "林", "lín", "lin2", "听最后一个字“林”，先发 i 的音，再收在 n。"],
      ["un", "春天", "春", "chūn", "chun1", "听“春”的韵母，嘴唇先拢圆，最后收在 n。"],
      ["ün", "白云", "云", "yún", "yun2", "听“云”的韵母，先做出 ü 的口形，再收在 n。"],
    ],
  },
  "cn-back-nasal": {
    kind: "韵母",
    cards: [
      ["ang", "山羊", "羊", "yáng", "yang2", "听最后一个字“羊”，末尾是 ng，舌根抬起来。"],
      ["eng", "台灯", "灯", "dēng", "deng1", "听“灯”的韵母，收尾时舌根抬起来。"],
      ["ing", "星星", "星", "xīng", "xing1", "先发 i 的音，再抬起舌根收尾。"],
      ["ong", "钟表", "钟", "zhōng", "zhong1", "先拢圆嘴唇，再抬起舌根收尾。"],
    ],
  },
};

// The vowel cards use the level reading first. The marked forms are practiced separately.
const vowelTones = {
  a: ["a", ["ā", "á", "ǎ", "à"]],
  o: ["o", ["ō", "ó", "ǒ", "ò"]],
  e: ["e", ["ē", "é", "ě", "è"]],
  i: ["yi", ["ī", "í", "ǐ", "ì"]],
  u: ["wu", ["ū", "ú", "ǔ", "ù"]],
  ü: ["yu", ["ǖ", "ǘ", "ǚ", "ǜ"]],
};
const letterRecordings = {
  a: "a1", o: "o1", e: "e1", i: "yi1", u: "wu1", "ü": "yu1",
  b: "bo1", p: "po1", m: "mo1", f: "f.m4a",
  d: "de1", t: "te1", n: "ne1", l: "le1",
  g: "ge1", k: "ke1", h: "he1",
  j: "ji1", q: "qi1", x: "xi1",
  z: "zi1", c: "ci1", s: "si1",
  zh: "zhi1", ch: "chi1", sh: "shi1", r: "ri1",
  y: "yi1", w: "wu1",
  ai: "ai1", ei: "ei1", ui: "wei1",
  ao: "ao1", ou: "ou1", iu: "you1",
  ie: "ye1", "üe": "yue1", er: "er2",
  an: "an1", en: "en1", in: "yin1", un: "wen1", "ün": "yun1",
  ang: "ang1", eng: "eng1", ing: "ying1", ong: "weng1",
};
const toneCues = [
  ["一声", "平平走", "level"],
  ["二声", "往上扬", "rising"],
  ["三声", "先低后扬", "turning"],
  ["四声", "往下降", "falling"],
];
const phonicsPlaybackRate = 0.8;

function vowelToneSamples(symbol) {
  const [recordingPrefix, forms] = vowelTones[symbol];
  return forms.map((label, index) => {
    const [tone, cue, shape] = toneCues[index];
    return { label, tone, cue, shape, key: recordingPrefix + (index + 1) };
  });
}

function pinyinDisplay(label) {
  const tone = { "ā": "level", "á": "rising", "ǎ": "turning", "à": "falling" };
  return label.split(/([agāáǎà])/).map((part) => {
    if (part === "a") return "ɑ";
    if (part === "g") return "ɡ";
    if (tone[part]) {
      return `<span class="marked-a ${tone[part]}" aria-label="${part}" role="img">ɑ</span>`;
    }
    return html(part);
  }).join("");
}

function practiceModes(modes, active, type, label) {
  return `<div class="practice-modes" role="group" aria-label="${label}">
    ${modes.map(([name, title]) => `<button type="button" data-${type}-mode="${name}" aria-pressed="${name === active}">${title}</button>`).join("")}
  </div>`;
}

function phonicsMarkup(item, lessons, stage) {
  const { cards, blend, singleVowels } = phonicsLessons[item.id];
  const stageMark = stage ? `<span class="stage-badge" aria-hidden="true">${stage}</span>` : "";
  const modes = [["learn", singleVowels ? "认韵母" : "听一听"], ["quiz", "听音选"]];
  if (blend) modes.push(["blend", "拼一拼"]);
  if (singleVowels) modes.push(["tones", "练声调"]);
  const soundButtons = (attribute) => cards.map(([symbol], index) => `
    <button class="sound-card" type="button" data-${attribute}="${index}" aria-pressed="${index === 0}" aria-label="${symbol}">
      <strong lang="zh-Latn" aria-hidden="true">${pinyinDisplay(symbol)}</strong>
    </button>`).join("");
  return `
    <section class="panel phonics-panel" aria-labelledby="phonics-heading">
      <div class="panel-header">
        <h2 id="phonics-heading">${stageMark}拼一拼 · 练一练</h2>
        <label class="practice-select">换一课
          <select data-phonics-lesson>${lessons.filter((entry) => phonicsLessons[entry.id]).map((entry) =>
            `<option value="${entry.id}"${entry.id === item.id ? " selected" : ""}>${entry.number}　${entry.title}</option>`).join("")}
          </select>
        </label>
      </div>
      <p class="phonics-intro">这里是练习区：听一听、拼一拼、选一选，选错可以再试。</p>
      ${practiceModes(modes, "learn", "phonics", "拼音练习")}
      <div class="phonics-stage" data-phonics-view="learn">
        <div class="sound-grid" role="group" aria-label="选择要练的拼音">
          ${soundButtons("sound")}
        </div>
        <div class="sound-focus">
          <div class="sound-poster" data-sound-poster></div>
          <div class="sound-detail">
            <div data-sound-detail></div>
            <div class="phonics-tools">
              <button class="button primary" type="button" data-sound-play>${icon("listen")}${singleVowels ? "慢读韵母" : "慢读示范"}</button>
            </div>
          </div>
        </div>
      </div>
      <div class="phonics-stage" data-phonics-view="quiz" data-phonics-practice hidden></div>
      ${blend ? `
        <div class="phonics-stage" data-phonics-view="blend" hidden>
          <div class="blend-slots" aria-label="拼读结果"><span data-first-slot>声母</span><span aria-hidden="true">＋</span><span data-last-slot>韵母</span><span aria-hidden="true">＝</span><strong data-blend-result>？</strong></div>
          <p class="phonics-feedback" data-blend-feedback role="status">先点声母，再点韵母。</p>
          <div class="phonics-tools">${[1, 0].map((index) => `<button class="button secondary phonics-option" type="button" data-blend="${index}" aria-label="${blend[index]}">${pinyinDisplay(blend[index])}</button>`).join("")}</div>
          <div class="phonics-tools">
            <button class="button primary" type="button" data-blend-play hidden>${icon("listen")}听拼读</button>
            <button class="button ghost" type="button" data-blend-reset>重拼</button>
          </div>
        </div>` : ""}
      ${singleVowels ? `
        <div class="phonics-stage" data-phonics-view="tones" hidden>
          <div class="sound-grid" role="group" aria-label="选择要练声调的韵母">${soundButtons("tone-vowel")}</div>
          <p class="phonics-prompt">选一个韵母，再从一声到四声点着听。</p>
          <div class="tone-grid" data-tone-grid role="group" aria-label="对比同一个韵母的四声"></div>
          <button class="button primary" type="button" data-ear-tones>${icon("listen")}听音选声调</button>
        </div>` : ""}
    </section>`;
}

function mountPhonics(panel, item, onPickLesson) {
  const { cards, blend, kind, singleVowels } = phonicsLessons[item.id];
  const choices = panel.querySelector("[data-phonics-practice]");
  const soundPlay = panel.querySelector("[data-sound-play]");
  const toneGrid = panel.querySelector("[data-tone-grid]");
  const blendPlay = panel.querySelector("[data-blend-play]");
  const blendSlots = [panel.querySelector("[data-first-slot]"), panel.querySelector("[data-last-slot]")];
  const blendResult = panel.querySelector("[data-blend-result]");
  const blendFeedback = panel.querySelector("[data-blend-feedback]");
  const blendButtons = [...panel.querySelectorAll("[data-blend]")];
  let soundIndex = 0;
  let questions = [];
  let quizKind;
  let order = [];
  let questionIndex = 0;
  let solved = false;
  let blendStep = 0;
  let quizUsesTones = false;

  function setMode(mode, active = mode) {
    cancelSpeech();
    for (const button of panel.querySelectorAll("[data-phonics-mode]")) {
      button.setAttribute("aria-pressed", button.dataset.phonicsMode === active);
    }
    for (const view of panel.querySelectorAll("[data-phonics-view]")) view.hidden = view.dataset.phonicsView !== mode;
  }

  function selectSound(index) {
    soundIndex = index;
    const [symbol, word, char, syllable, , hint] = cards[index];
    for (const button of panel.querySelectorAll("[data-sound], [data-tone-vowel]")) {
      button.setAttribute("aria-pressed", Number(button.dataset.sound ?? button.dataset.toneVowel) === index);
    }
    panel.querySelector("[data-sound-poster]").innerHTML = `<strong lang="zh-Latn">${pinyinDisplay(symbol)}</strong>`;
    panel.querySelector("[data-sound-detail]").innerHTML = `
      ${singleVowels ? '<p><strong>先听韵母，平平地跟着读。</strong></p>' : ""}
      <p>${hint}</p>
      <div class="sound-example"><ruby>${char}<rt lang="zh-Latn">${pinyinDisplay(syllable)}</rt></ruby>
        ${word === char ? "" : `<span>「${word}」的「${char}」</span>`}
        <button class="button ghost" type="button" data-sound-example>听例字</button>
      </div>`;
    soundPlay.setAttribute("aria-label", singleVowels ? `慢读韵母 ${symbol}` : `慢读「${symbol}」`);
    if (!toneGrid) return;
    toneGrid.innerHTML = vowelToneSamples(symbol).map(({ label, tone, cue, shape, key }) => `
      <button type="button" class="tone-card" data-tone-audio="${key}" aria-label="${label} ${tone} ${cue}">
        <span class="tone-shape ${shape}" aria-hidden="true"></span>
        <strong lang="zh-Latn">${pinyinDisplay(label)}</strong>
        <span>${tone} · ${cue}</span>
      </button>`).join("");
  }

  function letterRecording(index) {
    const [symbol, , , , key] = cards[index];
    return letterRecordings[symbol] ?? key;
  }

  function playQuestion(button) {
    const target = questions[order[questionIndex]];
    playRecording(target.key, button, phonicsPlaybackRate);
  }

  function quizActions(finished = false) {
    return `<div class="phonics-tools">
      <button class="button primary" type="button" ${finished && quizUsesTones ? "data-ear-tones" : "data-ear-start"}>${icon("listen")}${finished ? "再练一轮" : "开始听音"}</button>
      ${finished && quizUsesTones ? '<button class="button secondary" type="button" data-ear-change-vowel>换个韵母</button>' : ""}
    </div>`;
  }

  function resetEar() {
    quizUsesTones = false;
    choices.innerHTML = `<p class="phonics-prompt">听一段录音，选出对应的${kind}。</p>${quizActions()}`;
  }

  function drawEar() {
    if (questionIndex === order.length) {
      choices.innerHTML = `<p class="phonics-prompt" role="status">这一轮 ${order.length} 题都答对啦！</p>${quizActions(true)}`;
      choices.querySelector("button").focus({ preventScroll: true });
      return;
    }
    solved = false;
    choices.innerHTML = `
      <div class="quiz-progress">
        <span>第 ${questionIndex + 1} / ${order.length} 题</span>
        <div class="step-dots" aria-hidden="true">${order.map((_, index) => `<span class="${index < questionIndex ? "on" : ""}"></span>`).join("")}</div>
      </div>
      <div class="ear-listen">
        <button class="button primary" type="button" data-ear-play>${icon("listen")}再听一次</button>
        <button class="button ghost" type="button" data-ear-hint>给个提示</button>
      </div>
      <div class="phonics-tools ear-options" role="group" aria-label="选择${quizKind}">
        ${questions.map(({ label }, index) => `<button type="button" class="option phonics-option" data-ear-answer="${index}" lang="zh-Latn" aria-label="${label}">${pinyinDisplay(label)}</button>`).join("")}
      </div>
      <p class="phonics-feedback" data-ear-feedback role="status">听一听，再点对应的${quizKind}。</p>
      <button class="button primary ear-next" type="button" data-ear-next hidden></button>`;
    const play = choices.querySelector("[data-ear-play]");
    play.focus({ preventScroll: true });
    playQuestion(play);
  }

  function startEar(useTones) {
    setMode("quiz", useTones ? "tones" : "quiz");
    quizUsesTones = useTones;
    quizKind = useTones ? "声调" : kind;
    questions = useTones
      ? vowelToneSamples(cards[soundIndex][0]).map(({ label, tone, cue, key }) => ({
        label, syllable: label, tone, key, hint: `留意声音怎么走：${cue}。`,
      }))
      : cards.map(([label, , , , , hint], index) => ({
        label, syllable: label, key: letterRecording(index), hint,
      }));
    order = questions.map((_, index) => index);
    for (let index = order.length - 1; index > 0; index -= 1) {
      const other = Math.floor(Math.random() * (index + 1));
      [order[index], order[other]] = [order[other], order[index]];
    }
    questionIndex = 0;
    drawEar();
  }

  function hintEar(retry) {
    const target = questions[order[questionIndex]];
    const feedback = choices.querySelector("[data-ear-feedback]");
    const hint = target.char ? `听到的是「${target.char}」。${target.hint}` : target.hint;
    feedback.textContent = retry ? "再听一遍，还有别的选项可以试。" : hint;
    feedback.dataset.tone = "hint";
  }

  function answerEar(button) {
    if (solved) return;
    const answer = Number(button.dataset.earAnswer);
    if (order[questionIndex] !== answer) {
      button.classList.add("is-incorrect");
      hintEar(true);
      return;
    }
    solved = true;
    button.classList.add("is-correct");
    const target = questions[answer];
    const feedback = choices.querySelector("[data-ear-feedback]");
    const result = target.char ? `「${target.char}」读` : "听到的是";
    feedback.innerHTML = `选对啦！${result} <span lang="zh-Latn">${pinyinDisplay(target.syllable)}</span>${target.tone ? `，${target.tone}` : ""}。`;
    feedback.dataset.tone = "success";
    const next = choices.querySelector("[data-ear-next]");
    next.textContent = questionIndex + 1 === order.length ? "完成听音" : "下一题";
    next.hidden = false;
    next.focus({ preventScroll: true });
    choices.querySelector("[data-ear-hint]").disabled = true;
    choices.querySelectorAll("[data-ear-answer]").forEach((option) => { option.disabled = true; });
  }

  function pickBlend(index, button) {
    if (index !== blendStep) {
      blendFeedback.textContent = "先点声母，它在音节开头。";
      blendFeedback.dataset.tone = "hint";
      return;
    }
    blendSlots[index].innerHTML = pinyinDisplay(blend[index]);
    button.disabled = true;
    blendStep += 1;
    blendFeedback.dataset.tone = "success";
    if (blendStep === 1) {
      blendFeedback.textContent = "声母选对了，再点韵母。";
      blendButtons.find((tile) => tile.dataset.blend === "1").focus({ preventScroll: true });
      return;
    }
    blendResult.innerHTML = pinyinDisplay(blend[2]);
    blendFeedback.textContent = blend[4];
    blendPlay.hidden = false;
    blendPlay.focus({ preventScroll: true });
    playRecording(blend[3], blendPlay, phonicsPlaybackRate);
  }

  function resetBlend() {
    cancelSpeech();
    blendStep = 0;
    blendSlots[0].textContent = "声母";
    blendSlots[1].textContent = "韵母";
    blendResult.textContent = "？";
    blendButtons.forEach((button) => { button.disabled = false; });
    blendFeedback.textContent = "先点声母，再点韵母。";
    delete blendFeedback.dataset.tone;
    blendPlay.hidden = true;
  }

  selectSound(0);
  resetEar();
  panel.querySelector("[data-phonics-lesson]").addEventListener("change", (event) => onPickLesson(event.target.value));
  panel.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (data.phonicsMode) {
      if (data.phonicsMode === "quiz" && quizUsesTones) resetEar();
      setMode(data.phonicsMode);
    }
    if ("earChangeVowel" in data) {
      setMode("tones");
      panel.querySelector('[data-tone-vowel][aria-pressed="true"]').focus({ preventScroll: true });
    }
    if ("toneVowel" in data) {
      cancelSpeech();
      selectSound(Number(data.toneVowel));
    }
    if ("sound" in data) {
      selectSound(Number(data.sound));
      playRecording(letterRecording(soundIndex), soundPlay, phonicsPlaybackRate);
    }
    if ("soundPlay" in data) playRecording(letterRecording(soundIndex), button, phonicsPlaybackRate);
    if ("soundExample" in data) playRecording(cards[soundIndex][4], button, phonicsPlaybackRate);
    if (data.toneAudio) playRecording(data.toneAudio, button, phonicsPlaybackRate);
    if ("earStart" in data || "earTones" in data) startEar("earTones" in data);
    if ("earPlay" in data) playQuestion(button);
    if ("earHint" in data && !solved) hintEar(false);
    if ("earAnswer" in data) answerEar(button);
    if ("earNext" in data) {
      cancelSpeech();
      questionIndex += 1;
      drawEar();
    }
    if ("blend" in data) pickBlend(Number(data.blend), button);
    if ("blendReset" in data) resetBlend();
    if ("blendPlay" in data) playRecording(blend[3], button, phonicsPlaybackRate);
  });
}
