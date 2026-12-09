"use strict";

const word = (text, pinyin, speech = text) => ({ text, pinyin, speech });
const question = (prompt, options, answer, hint, visual = null, speech = prompt) => ({
  prompt, options, answer, hint, visual, speech,
});

function study(id, title, explanation, examples, questions, activity = null) {
  return {
    id, title, explanation, activity,
    examples: Array.isArray(examples) ? examples : [examples],
    questions: Array.isArray(questions) ? questions : [questions],
  };
}

const unit = (title, lessons) => ({ title, lessons });
const numbered = (first, lessons) => lessons.map((item, index) => ({ ...item, number: first + index }));
const subentries = (lessons) => lessons.map((item) => ({ ...item, child: true }));
