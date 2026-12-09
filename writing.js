"use strict";

const strokeNames = {
  "一": ["横"],
  "二": ["横", "横"],
  "三": ["横", "横", "横"],
  "四": ["竖", "横折", "撇", "竖弯", "横"],
  "上": ["竖", "横", "横"],
  "十": ["横", "竖"],
  "人": ["撇", "捺"],
  "八": ["撇", "捺"],
  "大": ["横", "撇", "捺"],
  "天": ["横", "横", "撇", "捺"],
  "口": ["竖", "横折", "横"],
  "日": ["竖", "横折", "横", "横"],
  "目": ["竖", "横折", "横", "横", "横"],
  "田": ["竖", "横折", "横", "竖", "横"],
  "山": ["竖", "竖折", "竖"],
  "中": ["竖", "横折", "横", "竖"],
  "小": ["竖钩", "撇", "点"],
  "木": ["横", "竖", "撇", "捺"],
  "禾": ["撇", "横", "竖", "撇", "捺"],
  "火": ["点", "撇", "撇", "捺"],
  "水": ["竖钩", "横撇", "撇", "捺"],
  "手": ["撇", "横", "横", "弯钩"],
  "月": ["撇", "横折钩", "横", "横"],
  "刀": ["横折钩", "撇"],
  "力": ["横折钩", "撇"],
};

const writingSounds = {
  "一": "yi1", "二": "er4", "三": "san1", "四": "si4", "上": "shang4", "十": "shi2",
  "人": "ren2", "八": "ba1", "大": "da4", "天": "tian1", "口": "kou3", "日": "ri4",
  "目": "mu4", "田": "tian2", "山": "shan1", "中": "zhong1", "小": "xiao3", "木": "mu4",
  "禾": "he2", "火": "huo3", "水": "shui3", "手": "shou3", "月": "yue4", "刀": "dao1", "力": "li4",
};

const writingModes = [["demo", "看笔顺"], ["guided", "跟着写"], ["solo", "自己写"]];

const distance = (first, second) => Math.hypot(first[0] - second[0], first[1] - second[1]);

function pathLength(points) {
  return points.slice(1).reduce((length, point, index) => length + distance(points[index], point), 0);
}

function resamplePath(points, segments = 12) {
  const length = pathLength(points);
  let previousLength = 0;
  let index = 1;
  let stepLength = distance(points[0], points[1]);
  const samples = [points[0]];
  for (let current = 1; current < segments; current += 1) {
    const target = length * current / segments;
    while (index < points.length - 1 && previousLength + stepLength < target) {
      previousLength += stepLength;
      index += 1;
      stepLength = distance(points[index - 1], points[index]);
    }
    const fraction = (target - previousLength) / stepLength;
    samples.push(points[index - 1].map((value, axis) => value + fraction * (points[index][axis] - value)));
  }
  return [...samples, points.at(-1)];
}

function matchesStroke(ink, guide) {
  const length = pathLength(guide);
  const inkLength = pathLength(ink);
  if (ink.length < 2 || inkLength < length * 0.5 || inkLength > length * 1.8) return false;
  const endpointTolerance = Math.min(12, Math.max(5, length * 0.28));
  if (distance(ink[0], guide[0]) > endpointTolerance || distance(ink.at(-1), guide.at(-1)) > endpointTolerance) {
    return false;
  }
  const sample = resamplePath(ink);
  const target = resamplePath(guide);
  const errors = sample.map((point, index) => distance(point, target[index]));
  return errors.every((error) => error < 17) && errors.reduce((total, error) => total + error, 0) / errors.length < 8.5;
}

function characterAudioKey(character, pinyin) {
  const normalized = pinyin.normalize("NFD");
  const marks = ["\u0304", "\u0301", "\u030c", "\u0300"];
  const tone = marks.findIndex((mark) => normalized.includes(mark)) + 1;
  const key = normalized.replace(/[\u0300-\u036f]/g, "") + tone;
  return writingSounds[character] === key ? key : null;
}

function writingMarkup(character, pinyin) {
  const [, strokes] = lessonStrokeData[character];
  const names = strokeNames[character];
  const audio = characterAudioKey(character, pinyin);
  return `
    <section class="panel writing-panel" aria-labelledby="writing-heading">
      <div class="panel-header">
        <h3 id="writing-heading" tabindex="-1">写一写 <ruby>${character}<rt lang="zh-Latn">${pinyinDisplay(pinyin)}</rt></ruby></h3>
        ${audio ? `<button type="button" class="button secondary" data-write-audio="${audio}">${icon("listen")}听字音</button>` : ""}
      </div>
      ${practiceModes(writingModes, "demo", "write", "笔顺练习")}
      <div class="writing-layout">
        <div class="trace-grid">
          <canvas width="400" height="400" aria-label="${character}字田字格">可以点按旁边的笔画查看顺序。</canvas>
        </div>
        <div class="writing-controls">
          <div class="writing-progress">
            <span data-write-count>共 ${strokes.length} 笔</span>
            <progress aria-label="已完成的笔画" max="${strokes.length}" value="0" hidden></progress>
          </div>
          <div class="writing-steps" role="group" aria-label="逐笔查看">
            ${strokes.map((_, index) => {
              const name = names?.[index] ?? "";
              return `<button type="button" data-write-stroke="${index}" aria-label="第 ${index + 1} 笔${name ? " " + name : ""}"><span class="stroke-number">${index + 1}</span>${name ? `<span class="stroke-name">${name}</span>` : ""}</button>`;
            }).join("")}
          </div>
          <p class="writing-feedback" role="status" data-write-feedback></p>
          <div class="writing-tools">
            <button class="button primary" type="button" data-write-demo>${icon("play")}播放整字</button>
            <button class="button secondary" type="button" data-write-hint hidden>看这一笔</button>
            <button class="button ghost" type="button" data-write-clear hidden>重写</button>
            <button class="button primary" type="button" data-write-advance hidden></button>
          </div>
        </div>
      </div>
    </section>`;
}

function mountWriting(panel, character) {
  const [outlines, strokes] = lessonStrokeData[character];
  const names = strokeNames[character];
  const canvas = panel.querySelector("canvas");
  const context = canvas.getContext("2d");
  const feedback = panel.querySelector("[data-write-feedback]");
  const stepButtons = [...panel.querySelectorAll("[data-write-stroke]")];
  const demo = panel.querySelector("[data-write-demo]");
  const hint = panel.querySelector("[data-write-hint]");
  const clear = panel.querySelector("[data-write-clear]");
  const advance = panel.querySelector("[data-write-advance]");
  const counter = panel.querySelector("[data-write-count]");
  const progress = panel.querySelector("progress");
  if (!context) {
    feedback.textContent = "这个浏览器暂时不能显示田字格。可以查看旁边的笔画名称。";
    return;
  }
  const shapes = outlines.map((path) => new Path2D(path));
  context.setTransform(4, 0, 0, 4, 0, 0);
  context.lineCap = "round";
  context.lineJoin = "round";
  let mode = "demo";
  let completed = [];
  let soloStrokes = [];
  let pointer = null;
  let ink = [];
  let animation = 0;
  let preview = null;

  function line(points, color, width) {
    if (points.length < 2) return;
    context.strokeStyle = color;
    context.lineWidth = width;
    context.beginPath();
    context.moveTo(...points[0]);
    for (const point of points.slice(1)) context.lineTo(...point);
    context.stroke();
  }

  function dot(point, color, radius) {
    context.beginPath();
    context.arc(...point, radius, 0, 2 * Math.PI);
    context.fillStyle = color;
    context.fill();
  }

  function paint() {
    context.clearRect(0, 0, 100, 100);
    if (mode !== "solo" || preview) {
      context.save();
      context.translate(0, 900 * 100 / 1024);
      context.scale(100 / 1024, -100 / 1024);
      context.fillStyle = "#eccec0";
      for (const shape of shapes) context.fill(shape);
      context.restore();
    }
    const next = strokes[completed.length];
    if (mode === "guided" && next && !preview) {
      context.setLineDash([2.2, 2]);
      line(next, "#a05d3f", 1.5);
      context.setLineDash([]);
      dot(next[0], "#a34926", 2.4);
    }
    if (mode === "solo") {
      for (const entry of soloStrokes) {
        line(entry.points, entry.ok ? "#6940c9" : "#c85a32", 3.4);
      }
    } else {
      for (const path of completed) line(path, "#6940c9", 3.4);
    }
    line(ink, "#442787", 3.4);
    if (preview) {
      for (const path of preview) line(path, "#8752d3", 4);
      const tip = preview.at(-1)?.at(-1);
      if (tip && animation) dot(tip, "#a34926", 2.8);
    }
  }

  function markSteps(active) {
    const doneCount = mode === "solo" ? soloStrokes.length : completed.length;
    for (const [index, button] of stepButtons.entries()) {
      const soloEntry = mode === "solo" ? soloStrokes[index] : null;
      button.classList.toggle("step-complete", index < doneCount && (!soloEntry || soloEntry.ok));
      button.classList.toggle("step-warn", Boolean(soloEntry && !soloEntry.ok));
      if (index === active) button.setAttribute("aria-current", "step");
      else button.removeAttribute("aria-current");
    }
  }

  function message(text, tone = "") {
    feedback.textContent = text;
    feedback.dataset.tone = tone;
  }

  function strokeLabel(index) {
    const name = names?.[index];
    return `第 ${index + 1} 笔${name ? " · " + name : ""}`;
  }

  function nextInstruction(customFeedback = null) {
    const isDemo = mode === "demo";
    const doneCount = mode === "solo" ? soloStrokes.length : completed.length;
    const next = strokes[doneCount];
    markSteps(isDemo ? -1 : doneCount);
    counter.textContent = isDemo ? `共 ${strokes.length} 笔` : `已写 ${Math.min(doneCount, strokes.length)} / ${strokes.length} 笔`;
    progress.hidden = isDemo;
    progress.value = Math.min(doneCount, strokes.length);
    demo.hidden = !isDemo;
    hint.hidden = isDemo || !next;
    clear.hidden = isDemo;
    advance.hidden = isDemo || !!next || mode === "solo";
    advance.textContent = "试试自己写";

    if (customFeedback) {
      message(customFeedback.text, customFeedback.tone);
      return;
    }
    if (isDemo) message("点「播放整字」，跟着圆点看落笔方向。");
    else if (!next) {
      if (mode === "solo") {
        const wrongSteps = soloStrokes
          .map((entry, index) => (entry.ok ? null : index + 1))
          .filter((stepNumber) => stepNumber !== null && stepNumber <= strokes.length);
        if (wrongSteps.length) {
          const summary = `写完啦！第 ${wrongSteps.join("、")} 笔笔顺不对，可点「看笔顺」对照后再「重写」。`;
          message(summary, "hint");
          speak("写完啦，有笔画笔顺不对，可以点看笔顺对照后再重写。", 0.65);
          return;
        }
      }
      message(`写完啦！「${character}」的 ${strokes.length} 笔都按顺序通过了。`, "success");
    } else if (mode === "guided") message(`${strokeLabel(doneCount)}。从圆点出发，写完抬手。`);
    else message(`轮到第 ${doneCount + 1} 笔。自由写写看，系统会帮你检查笔顺。`);
  }

  function stopPreview() {
    cancelAnimationFrame(animation);
    animation = 0;
    preview = null;
  }

  function restart(selected = mode) {
    stopPreview();
    mode = selected;
    panel.dataset.writeMode = mode;
    completed = [];
    soloStrokes = [];
    ink = [];
    pointer = null;
    for (const button of panel.querySelectorAll("button[data-write-mode]")) {
      button.setAttribute("aria-pressed", button.dataset.writeMode === mode);
    }
    nextInstruction();
    paint();
  }

  function demonstrate(start, end, strokeDuration = 600) {
    stopPreview();
    pointer = null;
    ink = [];
    preview = [];
    markSteps(start);
    message(`看${strokeLabel(start)}。`);
    let step = start;
    let startedAt = null;
    const duration = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : strokeDuration;
    const hold = duration > 600 ? 450 : 260;
    const segments = duration > 600 ? 36 : 24;
    const paths = strokes.slice(start, end).map((points) => resamplePath(points, segments));

    function frame(time) {
      if (!panel.isConnected) return;
      if (startedAt === null) {
        startedAt = time;
        if (step !== start) {
          markSteps(step);
          message(`看${strokeLabel(step)}。`);
        }
      }
      const elapsed = time - startedAt;
      const path = paths[step - start];
      const visible = duration ? Math.max(1, Math.ceil(elapsed / duration * path.length)) : path.length;
      preview[step - start] = path.slice(0, visible);
      paint();

      if (elapsed >= duration + hold) {
        step += 1;
        startedAt = null;
      }
      if (step < end) {
        animation = requestAnimationFrame(frame);
        return;
      }
      animation = 0;
      if (mode === "demo") {
        if (end - start === strokes.length) {
          advance.textContent = "开始跟着写";
          advance.hidden = false;
          message("看完啦，轮到你写。");
        }
      } else {
        preview = null;
        nextInstruction();
      }
      paint();
    }

    animation = requestAnimationFrame(frame);
  }

  function addPoint(event) {
    const rect = canvas.getBoundingClientRect();
    const point = [(event.clientX - rect.left) * 100 / rect.width, (event.clientY - rect.top) * 100 / rect.height];
    if (!ink.length || distance(ink.at(-1), point) > 0.3) ink.push(point);
  }

  canvas.addEventListener("pointerdown", (event) => {
    if (mode === "demo" || pointer !== null || event.button !== 0 || preview || (mode !== "solo" && completed.length === strokes.length)) return;
    pointer = event.pointerId;
    canvas.setPointerCapture(pointer);
    addPoint(event);
  });

  canvas.addEventListener("pointermove", (event) => {
    if (pointer !== event.pointerId) return;
    addPoint(event);
    paint();
  });

  canvas.addEventListener("pointerup", (event) => {
    if (pointer !== event.pointerId) return;
    addPoint(event);
    pointer = null;
    if (mode === "solo") {
      const step = soloStrokes.length;
      const guide = strokes[step];
      if (!guide) {
        const extraText = `「${character}」共 ${strokes.length} 笔，多写了笔画。可点「重写」再试。`;
        soloStrokes.push({ points: ink, ok: false });
        nextInstruction({ text: extraText, tone: "hint" });
        speak("多写了笔画，可以点重写再试。", 0.65);
      } else if (matchesStroke(ink, guide)) {
        soloStrokes.push({ points: ink, ok: true });
        nextInstruction();
      } else {
        soloStrokes.push({ points: ink, ok: false });
        const expectedName = names?.[step] ? `「${names[step]}」` : "";
        let text;
        let spokenText;
        if (strokes.slice(step + 1).some((path) => matchesStroke(ink, path))) {
          text = `笔顺不对：这一笔写早了，第 ${step + 1} 笔应先写${expectedName || "指定笔画"}。可继续写或点「重写」。`;
          spokenText = "笔顺不对，这一笔写早了，请按顺序写。";
        } else if (matchesStroke([...ink].reverse(), guide)) {
          text = `笔顺不对：第 ${step + 1} 笔${expectedName}方向写反了。可继续写或点「重写」。`;
          spokenText = "笔顺不对，这一笔方向写反了，换一头落笔再试。";
        } else {
          text = `笔顺不对：这一笔与第 ${step + 1} 笔${expectedName}不太一致。可继续写或点「重写」。`;
          spokenText = "笔顺不对，这一笔不太一样，可以点看这一笔。";
        }
        if (soloStrokes.length < strokes.length) {
          nextInstruction({ text, tone: "hint" });
          speak(spokenText, 0.65);
        } else {
          nextInstruction();
        }
      }
      ink = [];
      paint();
      return;
    }
    const step = completed.length;
    const guide = strokes[step];
    if (matchesStroke(ink, guide)) {
      completed.push(ink);
      nextInstruction();
    } else if (matchesStroke([...ink].reverse(), guide)) {
      message(`第 ${step + 1} 笔的方向反了。换一头落笔，再试一次。`, "hint");
    } else if (strokes.slice(step + 1).some((path) => matchesStroke(ink, path))) {
      message(`这一笔写早了。先完成第 ${step + 1} 笔，点「看这一笔」找起点。`, "hint");
    } else {
      const tip = "从圆点出发，沿着虚线写。";
      message(`再试第 ${step + 1} 笔。${tip}`, "hint");
    }
    ink = [];
    paint();
  });

  canvas.addEventListener("lostpointercapture", (event) => {
    if (pointer !== event.pointerId) return;
    pointer = null;
    ink = [];
    paint();
  });

  panel.addEventListener("click", (event) => {
    const button = event.target.closest("button");
    if (!button) return;
    const data = button.dataset;
    if (data.writeMode && data.writeMode !== mode) {
      restart(data.writeMode);
      if (mode === "demo") demonstrate(0, strokes.length);
    }
    if (data.writeAudio) playRecording(data.writeAudio, button);
    if ("writeDemo" in data) demonstrate(0, strokes.length);
    if ("writeHint" in data) {
      const step = mode === "solo" ? soloStrokes.length : completed.length;
      if (step < strokes.length) demonstrate(step, step + 1);
    }
    if ("writeClear" in data) restart();
    if ("writeAdvance" in data) {
      restart(mode === "demo" ? "guided" : "solo");
      panel.querySelector(`button[data-write-mode="${mode}"]`).focus({ preventScroll: true });
    }
    if ("writeStroke" in data) {
      const index = Number(data.writeStroke);
      demonstrate(index, index + 1, mode === "solo" ? 1400 : 600);
    }
  });

  restart();
}
