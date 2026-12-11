"use strict";

const iconPaths = {
  book: '<path d="M12 6.5c-2.8-2.3-5.8-3-9-2v14c3.2-1 6.2-.3 9 2 2.8-2.3 5.8-3 9-2v-14c-3.2-1-6.2-.3-9 2v14"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  chart: '<path d="M4 4v15a1 1 0 0 0 1 1h15M8 15v-3m5 3V8m5 7V5"/>',
  "star-fill": '<path fill="currentColor" stroke="none" d="M11.1 2.8a1 1 0 0 1 1.8 0l2.5 5.1 5.7.8a1 1 0 0 1 .55 1.7l-4.1 4 1 5.7a1 1 0 0 1-1.45 1.05L12 18.5l-5.1 2.65a1 1 0 0 1-1.45-1.05l1-5.7-4.1-4a1 1 0 0 1 .55-1.7l5.7-.8z"/>',
  calculator: '<rect x="5" y="3" width="14" height="18" rx="3"/><path d="M8.5 7h7m-7 5h1m5 0h1m-7 4h1m5 0h1"/>',
  play: '<path fill="currentColor" stroke="none" d="M7 4.5a1 1 0 0 1 1.55-.83l12 7.5a1 1 0 0 1 0 1.66l-12 7.5A1 1 0 0 1 7 19.5z"/>',
  "play-circle": '<circle cx="12" cy="12" r="9"/><path fill="currentColor" stroke="none" d="m10 8 6 4-6 4z"/>',
  pin: '<path d="M19 10c0 5-7 10-7 10s-7-5-7-10a7 7 0 0 1 14 0Z"/><circle cx="12" cy="10" r="2.3"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  listen: '<path d="M3 9v6h4l5 4V5L7 9zm12 .4a4 4 0 0 1 0 5.2m2.7-7.7a7.5 7.5 0 0 1 0 10.2"/>',
  pencil: '<path d="m4 16 11-11a2.8 2.8 0 0 1 4 4L8 20l-5 1zm9-9 4 4"/>',
  chevron: '<path d="m6 9 6 6 6-6"/>',
  "arrow-left": '<path d="m12 5-7 7 7 7M5 12h14"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.85" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${iconPaths[name]}</svg>`;
}

function html(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  }[character]));
}

const main = document.querySelector("#main");
const starCount = document.querySelector("#star-count");
const speechStatus = document.querySelector("#speech-status");
const storeKey = "learning-island-v2";
const oldStoreKey = "learning-island-v1";
const terms = { upper: "上册" };
const courses = { chinese: chineseCourse, math: mathCourse };
const allLessons = new Map();
const catalog = [];
const formerLessonLinks = new Map(Object.entries({
  hanzi: "cn-sun-moon", strokes: "cn-stroke-table", tones: "cn-aoe", pinyin: "cn-bpmf",
  finals: "cn-aieiui", nasals: "cn-front-nasal", phrases: "cn-autumn", story: "cn-crow",
  radicals: "cn-upper-radical-list", counting: "mt-village",
  compare: "mt-compare", "within-five": "mt-upper-review-2", sort: "mt-sort",
  "within-ten": "mt-upper-review-4", solids: "mt-solid-shapes",
}));

for (const [subject, course] of Object.entries(courses)) {
  for (const [term, label] of Object.entries(terms)) {
    const group = { subject, term, label, course, units: [], lessons: [] };
    group.units = course[term].map((section) => ({
      title: section.title,
      lessons: section.lessons.map((item) => ({ ...item, group, unitTitle: section.title })),
    }));
    group.lessons = group.units.flatMap((section) => section.lessons);
    catalog.push(group);
    for (const item of group.lessons) allLessons.set(item.id, item);
  }
}

function readProgress() {
  try {
    const saved = JSON.parse(localStorage.getItem(storeKey));
    if (saved && Array.isArray(saved.done)) {
      return {
        done: [...new Set(saved.done.filter((id) => allLessons.has(id)))],
        last: allLessons.has(saved.last) ? saved.last : null,
      };
    }
  } catch {
    // Browsers may disable storage in restricted sessions.
  }
  return { done: [], last: null };
}

function countPreviousStars() {
  try {
    const saved = JSON.parse(localStorage.getItem(oldStoreKey));
    if (Array.isArray(saved?.done)) {
      return new Set(saved.done.filter((id) => formerLessonLinks.has(id))).size;
    }
  } catch {
    // The previous progress is optional and may be unavailable.
  }
  return 0;
}

let progress = readProgress();
let quiz = null;
let route = readRoute();
let speaking = null;
let recording = null;
let toastTimer;

function saveProgress() {
  try {
    localStorage.setItem(storeKey, JSON.stringify(progress));
  } catch {
    announce("这个浏览器暂时无法保存进度，今天仍然可以继续学习。");
  }
  drawStarCount();
}

function drawStarCount() {
  starCount.textContent = progress.done.length;
  starCount.closest("button").setAttribute("aria-label", `已得 ${progress.done.length} 颗星星，查看我的进度`);
}

function announce(message) {
  clearTimeout(toastTimer);
  speechStatus.textContent = message;
  toastTimer = setTimeout(() => { speechStatus.textContent = ""; }, 4500);
}

function homePath(group) {
  return `/${group.subject}/${group.term}`;
}

function readRoute() {
  const [section, argument] = window.location.hash.slice(1).split("/").filter(Boolean);
  if (section === "lesson") {
    const item = allLessons.get(argument) ?? allLessons.get(formerLessonLinks.get(argument));
    if (item) return { page: "lesson", item };
  }
  if (section === "progress" || section === "about") return { page: section };
  const group = catalog.find((item) => item.subject === section && item.term === argument) ?? catalog[0];
  return { page: "home", group };
}

function go(path, focusSelector = "") {
  if (window.location.hash !== `#${path}`) history.pushState(null, "", `#${path}`);
  changePage(focusSelector);
}

function changePage(focusSelector = "") {
  cancelSpeech();
  route = readRoute();
  quiz = null;
  if (route.page === "lesson") {
    progress.last = route.item.id;
    saveProgress();
  }
  render();
  if (focusSelector) {
    main.querySelector(focusSelector)?.focus({ preventScroll: true });
    return;
  }
  focusPage();
}

function focusPage() {
  window.scrollTo(0, 0);
  main.querySelector("[data-view-heading]")?.focus({ preventScroll: true });
}

function render() {
  for (const button of document.querySelectorAll(".site-nav button")) {
    if (button.dataset.action === route.page) button.setAttribute("aria-current", "page");
    else button.removeAttribute("aria-current");
  }
  drawStarCount();
  if (route.page === "home") drawHome(route.group);
  if (route.page === "lesson") drawLesson(route.item);
  if (route.page === "progress") drawProgress();
  if (route.page === "about") drawAbout();
}

function subjectCard(entry, selected) {
  const art = entry.subject === "chinese"
    ? '<span class="tile">语</span><span class="tile">文</span>'
    : '<span class="tile">3</span><span class="tile">+</span>';
  return `<button class="subject-card ${entry.subject}" type="button"
      data-action="subject" data-value="${entry.subject}" aria-pressed="${selected}" aria-controls="course-list">
      <span class="subject-icon">${icon(entry.course.icon)}</span>
      <span class="subject-copy">
        <span class="subject-title"><strong>${entry.course.name}</strong><span class="edition">${entry.course.edition}</span></span>
        <span class="subject-description">${entry.course.description}</span>
      </span>
      <span class="subject-art" aria-hidden="true">${art}</span>
      ${selected ? `<span class="selected-mark">${icon("check")}</span>` : ""}
    </button>`;
}

function courseRows(items, showUnit = false) {
  return `<ul class="lesson-grid">${items.map((item) => {
    const complete = progress.done.includes(item.id);
    const label = item.number ? `${item.number}　${item.title}` : item.title;
    return `<li${item.child ? ' class="lesson-child"' : ""}><button type="button" class="lesson-row ${item.group.subject}" data-action="lesson" data-value="${item.id}">
      <span class="lesson-icon">${icon(item.group.course.icon)}</span>
      <span class="lesson-summary"><strong>${label}</strong>${showUnit ? `<small>${item.group.course.name} · ${item.group.label} · ${item.unitTitle}</small>` : ""}</span>
      <span class="lesson-open ${complete ? "is-complete" : ""}">
        ${complete ? `${icon("check")}<span class="open-label" aria-hidden="true">已完成</span><span class="sr-only">已完成，可复习</span>` : icon("play-circle")}
      </span>
    </button></li>`;
  }).join("")}</ul>`;
}

function drawHome(group) {
  const unfinished = group.lessons.find((item) => !progress.done.includes(item.id));
  const last = group.lessons.find((item) => item.id === progress.last && !progress.done.includes(item.id));
  const entry = last ?? unfinished ?? group.lessons[0];
  const activeUnit = group.lessons.find((item) => item.id === progress.last)?.unitTitle ?? entry.unitTitle;
  const label = last ? "继续学习" : unfinished ? "开始学习" : "再来复习";

  main.innerHTML = `
    <section class="hero" aria-labelledby="home-heading">
      <div class="hero-copy">
        <span class="hero-tag">${icon("pin")} 深圳 · 小学一年级</span>
        <h1 id="home-heading" data-view-heading tabindex="-1">今天学点什么？</h1>
        <p><span>听一听，读一读，</span><wbr><span>动手练一练。</span></p>
        <button type="button" class="button primary" data-action="lesson" data-value="${entry.id}">${icon("play")}${label}</button>
      </div>
      <div class="hero-art"><img src="./assets/reading-rabbit.webp" alt="" width="850" height="567"></div>
    </section>
    <section class="practice-links" aria-label="语文专项练习">
      <button class="practice-link phonics-link" type="button" data-action="lesson" data-value="cn-aoe">
        <span class="practice-link-icon" aria-hidden="true">a</span>
        <span><strong>学拼音</strong><small>从 a o e 开始，听音认字母</small></span>
        ${icon("play-circle")}
      </button>
    </section>
    <section class="catalog" aria-labelledby="catalog-heading">
      <div class="section-heading">
        <h2 id="catalog-heading">选一门课</h2>
      </div>
      <div class="subject-grid" role="group" aria-label="选择科目">
        ${catalog.filter((item) => item.term === group.term).map((item) => subjectCard(item, item === group)).join("")}
      </div>
      <section class="course-list" id="course-list" aria-labelledby="course-heading">
        <div class="course-heading">
          <h2 id="course-heading" tabindex="-1">${group.course.name} · ${group.label}</h2>
          <span>教材目录</span>
        </div>
        <div class="unit-list">
          ${group.units.map((section) => `<details class="unit-panel"${activeUnit === section.title ? " open" : ""}>
            <summary class="unit-heading">
              <span>${section.title}</span>
              <span class="unit-chevron">${icon("chevron")}</span>
            </summary>
            ${courseRows(section.lessons)}
          </details>`).join("")}
        </div>
      </section>
    </section>`;
}

function speakButton(message, label = "听一听", extraClass = "button secondary") {
  return `<button type="button" class="${extraClass}" data-action="speak" data-speech="${html(message)}">${icon("listen")}${label}</button>`;
}

function courseBackButton() {
  return `<button class="button course-back" type="button" data-action="course-home" aria-label="返回课程">${icon("arrow-left")}</button>`;
}

function lessonHeader(item) {
  return `${courseBackButton()}
    <div class="page-heading ${item.group.subject}">
      <div class="course-kicker">${item.group.course.name} · ${item.group.label} · ${item.unitTitle}</div>
      <h1 tabindex="-1" data-view-heading>${item.number ? `${item.number}　` : ""}${item.title}</h1>
    </div>`;
}

function annotatedText(text, pinyin) {
  if (!pinyin) return html(text);
  const syllables = pinyin.split(" ");
  let index = 0;
  return html(text).replace(/\p{Script=Han}/gu, (character) =>
    `<ruby>${character}<rt lang="zh-Latn">${pinyinDisplay(syllables[index++])}</rt></ruby>`);
}

function textbookHeading(item, hasPhonics) {
  const title = hasPhonics ? pinyinDisplay(item.title) : annotatedText(item.title, upperClassics[item.id]?.titlePinyin);
  return `<header class="textbook-heading">
    <p class="textbook-unit">${html(item.unitTitle)}</p>
    <h1 id="textbook-title" tabindex="-1" data-view-heading>
      ${item.number ? `<span class="textbook-number">${item.number}</span>` : ""}
      <span${hasPhonics ? ' lang="zh-Latn"' : ""}>${title}</span>
    </h1>
  </header>`;
}

function stageBadge(number) {
  return `<span class="stage-badge" aria-hidden="true">${number}</span>`;
}

function drawActivity(activity, stage) {
  return `<section class="panel activity-panel" aria-labelledby="count-title">
    <div class="panel-header"><h2 id="count-title">${stageBadge(stage)}点星星，数一数</h2></div>
    <p>每颗星星只点一次，看看最后数到几。</p>
    <div class="counter-game">
      ${Array.from({ length: activity.amount }, (_, index) => `<button type="button" class="count-star" data-action="count" aria-label="星星 ${index + 1}" aria-pressed="false">★</button>`).join("")}
    </div>
    <p id="count-status" role="status">已数到 0 颗</p>
  </section>`;
}

function lessonVocabularyMarkup(groups) {
  const labels = ["会认", "会写"];
  return `<section class="panel vocabulary-panel" aria-labelledby="vocabulary-heading">
    <div class="panel-header"><h2 id="vocabulary-heading">写一写</h2></div>
    <p class="phonics-prompt">点一个字，看笔顺、跟着写。</p>
    ${groups.map((entries, group) => entries.length ? `
      <h3 id="vocabulary-group-${group}">${labels[group]}</h3>
      <div class="vocabulary-grid" role="group" aria-labelledby="vocabulary-group-${group}">
        ${entries.map(([character, pinyin], index) => `<button class="character-button" type="button"
          data-lesson-character="${group}:${index}" aria-pressed="false" aria-controls="vocabulary-writing">
          <ruby>${character}<rt lang="zh-Latn">${pinyinDisplay(pinyin)}</rt></ruby>
        </button>`).join("")}
      </div>` : "").join("")}
    <div id="vocabulary-writing" hidden></div>
  </section>`;
}

function mountLessonVocabulary(panel, groups) {
  const target = panel.querySelector("#vocabulary-writing");
  panel.addEventListener("click", (event) => {
    const selected = event.target.closest("[data-lesson-character]");
    if (!selected) return;
    if (selected.getAttribute("aria-pressed") !== "true") {
      cancelSpeech();
      const [group, index] = selected.dataset.lessonCharacter.split(":").map(Number);
      const [character, pinyin] = groups[group][index];
      for (const button of panel.querySelectorAll("[data-lesson-character]")) {
        button.setAttribute("aria-pressed", button === selected);
      }
      target.innerHTML = writingMarkup(character, pinyin);
      target.hidden = false;
      mountWriting(target.firstElementChild, character);
    }
    const heading = target.querySelector("#writing-heading");
    heading.focus({ preventScroll: true });
    heading.scrollIntoView({ block: "nearest" });
  });
}

function readingMarkup(item, entry) {
  const classic = upperClassics[item.id];
  const narration = readingNarrations.has(item.id);
  const nextPage = upperChinesePageStarts[upperChinesePageStarts.indexOf(entry.page) + 1];
  const pages = Array.from({ length: nextPage - entry.page }, (_, index) => entry.page + index);
  return `<section class="panel reading-panel" aria-labelledby="reading-heading">
    <div class="panel-header">
      <h2 id="reading-heading">读课文</h2>
      ${classic && !narration ? speakButton(classic.lines.join(""), `听《${html(classic.title)}》`, "textbook-link") : ""}
    </div>
    ${narration ? `<div class="reading-audio">
      <span>朗读课文</span>
      <audio data-reading-audio controls preload="none" controlslist="nodownload noplaybackrate"
        aria-label="朗读《${html(item.title)}》" src="./assets/reading/${item.id}.mp3">
        你的浏览器暂时无法播放课文朗读。
      </audio>
    </div>` : ""}
    <div class="textbook-pages">${pages.map((page) => `
      <div class="textbook-page">
        <img src="./assets/textbook/p${String(page).padStart(3, "0")}.jpg" alt="${html(item.title)}，课本第 ${page} 页" loading="lazy">
      </div>`).join("")}</div>
    <div class="reading-guide">
      <p><strong>跟着读</strong> ${html(entry.guide)}</p>
      ${entry.task ? `<p><strong>读完试一试</strong> ${html(entry.task)}</p>` : ""}
    </div>
  </section>`;
}

function exampleMarkup(example) {
  if (typeof example === "string") return `<p class="example note">${html(example)}</p>`;
  return `<button type="button" class="example" data-action="speak" data-speech="${html(example.speech)}" aria-label="听${html(example.text)}的读音">
      <span class="example-word"><ruby>${html(example.text)}<rt>${pinyinDisplay(example.pinyin)}</rt></ruby></span>
      ${example.note ? `<span class="example-note">${html(example.note)}</span>` : ""}
      ${example.spell ? `<span class="example-spell">拼一拼：${pinyinDisplay(example.spell)}，拼成 ${pinyinDisplay(example.pinyin)}</span>` : ""}
      <span class="example-listen">${icon("listen")}听读音</span>
    </button>`;
}

function drawTextbookLesson(item, reading) {
  const hasPhonics = Object.hasOwn(phonicsLessons, item.id);
  const vocabulary = lessonCharacters[item.id];
  main.innerHTML = `<div class="page-view chinese textbook-view">
    ${courseBackButton()}
    <article class="textbook-sheet${hasPhonics ? " textbook-phonics" : ""}" aria-labelledby="textbook-title">
      ${textbookHeading(item, hasPhonics)}
      ${readingMarkup(item, reading)}
      ${hasPhonics ? phonicsMarkup(item, item.group.lessons) : ""}
      ${vocabulary ? lessonVocabularyMarkup(vocabulary) : ""}
      <footer class="textbook-footer">
        <span>课本第 ${reading.page} 页</span>
        <button class="button secondary" type="button" data-action="quiz">${icon("pencil")}做练习</button>
      </footer>
    </article>
  </div>`;
  const narration = main.querySelector("[data-reading-audio]");
  if (narration) {
    narration.addEventListener("play", () => {
      if (recording?.audio === narration) return;
      cancelSpeech();
      recording = { audio: narration };
    });
    narration.addEventListener("ended", () => {
      if (recording?.audio === narration) recording = null;
    });
    narration.addEventListener("error", () => announce("课文朗读暂时无法播放，请刷新页面后再试。"));
  }
  if (hasPhonics) mountPhonics(main.querySelector(".phonics-panel"), item, (id) => go(`/lesson/${id}`));
  if (vocabulary) mountLessonVocabulary(main.querySelector(".vocabulary-panel"), vocabulary);
}

function drawLesson(item) {
  const reading = upperChineseReading[item.id];
  if (reading) {
    drawTextbookLesson(item, reading);
    return;
  }
  const stages = ["学一学", ...(item.activity ? ["数一数"] : []), "做练习"];
  const canListen = item.examples.some((example) => typeof example !== "string");
  const examplesLead = canListen ? "看例子 · 点一下听读音，不用选答案" : "看例子 · 自己读一读，不用选答案";
  main.innerHTML = `<div class="page-view ${item.group.subject}">
    ${lessonHeader(item)}
    <nav class="lesson-path" aria-label="这一课的学习顺序">
      <p class="lesson-path-label">这一课这样学 · 从上往下</p>
      <ol>${stages.map((label, index) => `<li>${stageBadge(index + 1)}${html(label)}</li>`).join("")}</ol>
    </nav>
    <section class="panel" aria-labelledby="lesson-explanation">
      <div class="panel-header"><h2 id="lesson-explanation">${stageBadge(1)}学一学</h2>${speakButton(item.explanation)}</div>
      <div class="lesson-explain">
        <p class="section-label">要记住的话</p>
        <p class="explanation">${html(item.explanation)}</p>
      </div>
      <div class="examples">
        <p class="examples-lead">${examplesLead}</p>
        <div class="example-list">${item.examples.map((example) => exampleMarkup(example)).join("")}</div>
      </div>
    </section>
    ${item.activity ? drawActivity(item.activity, 2) : ""}
    <div class="cta-bar"><button class="button primary" type="button" data-action="quiz">${stageBadge(stages.length)}${icon("pencil")}做练习</button></div>
  </div>`;
}

function drawQuiz() {
  const { item } = route;
  const count = item.questions.length;
  const current = item.questions[quiz.index];
  const visual = current.visual ? `<div class="quiz-visual" role="group" aria-label="数一数图案">${Array.from(
    { length: current.visual[1] }, () => `<span role="img" aria-label="${current.visual[0] === "★" ? "星星" : "积木"}">${current.visual[0]}</span>`,
  ).join("")}</div>` : "";
  main.innerHTML = `<div class="page-view ${item.group.subject}">
    <button class="button ghost" type="button" data-action="review">${upperChineseReading[item.id] ? "返回课文" : "返回讲解"}</button>
    <section class="panel quiz-panel" aria-labelledby="question-heading">
      <div class="quiz-progress">
        <span>${item.title} · 第 ${quiz.index + 1} / ${count} 题</span>
        <div class="step-dots" aria-hidden="true">${item.questions.map((_, index) => `<span${index <= quiz.index ? ' class="on"' : ""}></span>`).join("")}</div>
      </div>
      <h2 id="question-heading" tabindex="-1" data-view-heading>${html(current.prompt)}</h2>
      ${visual}
      <div class="options" role="group" aria-labelledby="question-heading">
        ${current.options.map((option, index) => `<button class="option" type="button" data-action="answer" data-value="${index}">${html(option)}</button>`).join("")}
      </div>
      <p id="quiz-feedback" class="quiz-feedback" role="status"></p>
      <div class="quiz-tools">
        ${speakButton(current.speech, "听题目")}
        <button type="button" class="button primary" data-action="next" aria-disabled="true">${quiz.index + 1 === count ? "完成练习" : "下一题"}</button>
      </div>
    </section>
  </div>`;
  focusPage();
}

function answer(index, button) {
  if (quiz.correct) return;
  const current = route.item.questions[quiz.index];
  const feedback = main.querySelector("#quiz-feedback");
  if (index !== current.answer) {
    button.classList.add("is-incorrect");
    feedback.dataset.tone = "hint";
    feedback.textContent = `再想一想。${current.hint}`;
    return;
  }
  quiz.correct = true;
  button.classList.add("is-correct");
  feedback.dataset.tone = "success";
  feedback.textContent = "答对啦！";
  const nextButton = main.querySelector('[data-action="next"]');
  nextButton.removeAttribute("aria-disabled");
  nextButton.focus({ preventScroll: true });
  for (const option of main.querySelectorAll(".option")) option.disabled = true;
}

function advanceQuiz() {
  if (!quiz.correct) return;
  cancelSpeech();
  const { item } = route;
  if (quiz.index + 1 < item.questions.length) {
    quiz.index += 1;
    quiz.correct = false;
    drawQuiz();
    return;
  }
  const earned = !progress.done.includes(item.id);
  if (earned) progress.done.push(item.id);
  saveProgress();
  quiz = null;
  const index = item.group.lessons.findIndex((entry) => entry.id === item.id);
  const next = item.group.lessons[index + 1];
  main.innerHTML = `<div class="page-view">
    <section class="panel result-panel">
      <span class="result-star">${icon("star-fill")}</span>
      <h1 tabindex="-1" data-view-heading>${earned ? "收获一颗星星！" : "复习完成！"}</h1>
      <p>“${item.title}”的 ${item.questions.length} 道题都答对啦！</p>
      <div class="cta-bar">
        ${courseBackButton()}
        ${next ? `<button type="button" class="button primary" data-action="lesson" data-value="${next.id}">学下一课</button>` : '<button type="button" class="button primary" data-action="progress">看看我的星星</button>'}
      </div>
    </section>
  </div>`;
  focusPage();
}

function drawProgress() {
  const completedLessons = [...progress.done].reverse().map((id) => allLessons.get(id));
  const previousStars = countPreviousStars();
  main.innerHTML = `<div class="page-view">
    <div class="page-heading"><h1 tabindex="-1" data-view-heading>我的进度</h1><p>学完一课并答对练习，就能收获一颗星星。</p></div>
    <section class="panel progress-summary" aria-label="星星总数">
      <span class="result-star">${icon("star-fill")}</span>
      <div><strong>${progress.done.length} 颗星星</strong><p>已完成 ${progress.done.length} / ${allLessons.size} 个学习条目</p>
        ${previousStars ? `<p>上一版学习记录：${previousStars} 颗星星</p>` : ""}
      </div>
    </section>
    <div class="progress-grid">${catalog.map((group) => {
      const completed = group.lessons.filter((item) => progress.done.includes(item.id)).length;
      const title = `${group.course.name} · ${group.label}`;
      return `<section class="panel progress-card ${group.subject}">
        <h2>${title}</h2><p>已完成 ${completed} / ${group.lessons.length}</p>
        <progress value="${completed}" max="${group.lessons.length}" aria-label="${title}学习进度"></progress>
        <button type="button" class="button secondary" data-action="group" data-value="${homePath(group)}" aria-label="查看${title}课程">查看课程</button>
      </section>`;
    }).join("")}</div>
    ${completedLessons.length ? `<section class="progress-history"><div class="course-heading"><h2>学过的课</h2></div>${courseRows(completedLessons, true)}</section>` : ""}
  </div>`;
}

function drawAbout() {
  main.innerHTML = `<div class="page-view">
    <div class="page-heading"><h1 tabindex="-1" data-view-heading>家长说明</h1></div>
    <section class="panel about-content">
      <h2>这套内容怎么用</h2>
      <p>网页按统编人教版语文和北师大版数学一年级上册的修订版目录编排。语文课的「读课文」直接显示对应教材原页，再往下可做练习。学校实际使用的印次请以孩子手上的课本为准。</p>
      <p>星星和学习记录保存在当前浏览器中。换设备、换浏览器或清除网页数据后，需要重新积累。朗读使用设备的普通话语音，在 iPad 上可用 Safari 打开。</p>
      <h2>教材参考</h2>
      <ul>
        <li><a href="https://www.sz.gov.cn/szzt2010/wgkzl/jcgk/jcygk/zdzcjc/content/post_8905786.html" target="_blank" rel="noopener">深圳市教育局公开选用目录（2021 秋至 2024 春）</a></li>
        <li><a href="https://www.renjiaoshe.com/jiaocai/2390.html" target="_blank" rel="noopener">统编语文一年级上册修订版目录</a></li>
        <li><a href="https://keben.app/book/0061" target="_blank" rel="noopener">北师大版数学一年级上册修订版原书预览</a></li>
      </ul>
    </section>
  </div>`;
}

function cancelSpeech() {
  if (recording) {
    const { audio, button } = recording;
    recording = null;
    audio.pause();
    if (button) delete button.dataset.playing;
  }
  if (speaking) {
    speaking = null;
    window.speechSynthesis.cancel();
  }
}

function playRecording(key, button, rate = 1) {
  cancelSpeech();
  const file = key.includes(".") ? key : `${key}.mp3`;
  const audio = new Audio(`./assets/pinyin/${file}?v=20261211`);
  recording = { audio, button };
  audio.defaultPlaybackRate = rate;
  audio.playbackRate = rate;
  audio.preservesPitch = true;
  button.dataset.playing = "";

  function finish() {
    if (recording?.audio !== audio) return false;
    recording = null;
    delete button.dataset.playing;
    return true;
  }

  audio.addEventListener("ended", finish, { once: true });
  audio.play().catch(() => {
    if (finish()) announce("录音暂时播不出来，请再点一次。");
  });
}

function speak(message, rate = 0.8, button = null) {
  const reading = typeof speechReadings !== "undefined" ? (speechReadings[message] ?? message) : message;
  const mapped = typeof speechAudioMap !== "undefined" ? (speechAudioMap[reading] ?? speechAudioMap[message]) : null;
  if (mapped) {
    cancelSpeech();
    const audio = new Audio(`./assets/speech/${mapped}`);
    recording = { audio, button };
    if (button) button.dataset.playing = "";

    function finish() {
      if (recording?.audio !== audio) return false;
      recording = null;
      if (button) delete button.dataset.playing;
      return true;
    }

    audio.addEventListener("ended", finish, { once: true });
    audio.play().catch(() => {
      if (finish()) announce("音频暂时播不出来，请再点一次。");
    });
    return;
  }
  if (!window.speechSynthesis || !window.SpeechSynthesisUtterance) {
    announce("这个浏览器暂时无法朗读，可以先看屏幕上的文字。");
    return;
  }
  cancelSpeech();
  const chineseVoice = speechSynthesis.getVoices().find((voice) => /^zh[-_]CN$/i.test(voice.lang) && voice.localService);
  const utterance = new SpeechSynthesisUtterance(reading.replace(/[＋+]/g, "加").replace(/－/g, "减").replace(/[＝=]/g, "等于"));
  utterance.lang = "zh-CN";
  utterance.rate = rate;
  if (chineseVoice) utterance.voice = chineseVoice;
  speaking = utterance;
  utterance.onend = () => { if (speaking === utterance) speaking = null; };
  utterance.onerror = () => {
    if (speaking === utterance) {
      speaking = null;
      announce("暂时无法朗读，可以看看设备的普通话语音设置。");
    }
  };
  speechSynthesis.speak(utterance);
}

function countStar(button) {
  if (button.getAttribute("aria-pressed") === "true") return;
  button.setAttribute("aria-pressed", "true");
  const counted = main.querySelectorAll('.count-star[aria-pressed="true"]').length;
  button.textContent = counted;
  main.querySelector("#count-status").textContent = `已数到 ${counted} 颗${counted === route.item.activity.amount ? "，全数完啦！" : ""}`;
}

const actions = {
  home: () => go(homePath(route.group ?? route.item?.group ?? catalog[0])),
  progress: () => go("/progress"),
  about: () => go("/about"),
  group: (value) => go(value),
  subject: (value) => go(`/${value}/${route.group.term}`, `[data-action="subject"][data-value="${value}"]`),
  lesson: (value) => go(`/lesson/${value}`),
  "course-home": () => {
    const item = route.item;
    const selector = `#course-list [data-value="${item.id}"]`;
    go(homePath(item.group), selector);
    main.querySelector(selector)?.scrollIntoView({ block: "center" });
  },
  quiz: () => {
    cancelSpeech();
    quiz = { index: 0, correct: false };
    drawQuiz();
  },
  review: () => changePage(),
  answer: (value, button) => answer(Number(value), button),
  next: advanceQuiz,
  speak: (_, button) => speak(button.dataset.speech, 0.8, button),
  count: (_, button) => countStar(button),
};

for (const element of document.querySelectorAll("[data-icon]")) element.innerHTML = icon(element.dataset.icon);
document.querySelector(".skip-link").addEventListener("click", (event) => {
  event.preventDefault();
  main.focus();
});
document.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (button) actions[button.dataset.action]?.(button.dataset.value, button);
});
window.addEventListener("popstate", () => changePage());
window.addEventListener("storage", (event) => {
  if (event.key !== storeKey && event.key !== oldStoreKey && event.key !== null) return;
  progress = readProgress();
  if (route.page === "home" || route.page === "progress") render();
  else drawStarCount();
});
if (route.page === "lesson") {
  progress.last = route.item.id;
  saveProgress();
}
render();
