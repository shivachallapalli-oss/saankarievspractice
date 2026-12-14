// Computer Science Interactive Practice Studio
// Digitises both enclosed Class II Computer Science Worksheets (Lessons 5 & 6: MS Word 2021 & Draw with Paint)

const WORKSHEETS = [
  {
    id: 1,
    title: "Computer Science Worksheet – 1",
    subtitle: "Lesson 5: MS Word 2021 and Lesson 6: Draw with Paint",
    subject: "Computer Science",
    maxMarks: 20,
    sections: [
      {
        code: "Section A",
        title: "Hard Words",
        marks: 4,
        instruction: "Write one neat line about each computer word.",
        type: "open",
        items: [
          {
            id: "w1_a1",
            num: 1,
            prompt: "Document",
            marks: 1,
            keywords: ["file", "work", "type", "text", "page", "word"],
            modelAnswer: "A document is a file created in MS Word where we type text, letters, or stories."
          },
          {
            id: "w1_a2",
            num: 2,
            prompt: "Toolbar",
            marks: 1,
            keywords: ["icon", "button", "command", "quick", "save", "undo"],
            modelAnswer: "A toolbar is a bar with small icons/buttons for quick commands like Save, Undo, and Redo."
          },
          {
            id: "w1_a3",
            num: 3,
            prompt: "Ribbon",
            marks: 1,
            keywords: ["top", "tab", "group", "command", "tool"],
            modelAnswer: "The Ribbon is the wide band at the top of the window that holds tabs and command groups."
          },
          {
            id: "w1_a4",
            num: 4,
            prompt: "Shortcut",
            marks: 1,
            keywords: ["key", "keyboard", "fast", "quick", "ctrl"],
            modelAnswer: "A shortcut is a combination of keyboard keys (such as Ctrl + S) used to perform a task quickly."
          }
        ]
      },
      {
        code: "Section B",
        title: "Fill in the Blanks",
        marks: 5,
        instruction: "Type the missing word in each blank (use the Helpful Word Bank if needed!).",
        wordBank: ["software", "cursor", "Ctrl + S", "MS Paint", "Shift"],
        type: "fill",
        items: [
          {
            id: "w1_b1",
            num: 1,
            prompt: "MS Word is the most widely used word-processing ______________________.",
            accepted: ["software", "program", "application"],
            displayAnswer: "software",
            explanation: "MS Word is a word-processing software."
          },
          {
            id: "w1_b2",
            num: 2,
            prompt: "The blinking vertical line in the document area is called the ______________________.",
            accepted: ["cursor", "insertion point"],
            displayAnswer: "cursor",
            explanation: "The blinking vertical line shows where your typed text will appear—it is called the cursor."
          },
          {
            id: "w1_b3",
            num: 3,
            prompt: "The keyboard shortcut to save a document is ______________________.",
            accepted: ["ctrl + s", "ctrl+s", "ctrls", "control + s", "control+s"],
            displayAnswer: "Ctrl + S",
            explanation: "Pressing Ctrl + S saves your document right away."
          },
          {
            id: "w1_b4",
            num: 4,
            prompt: "______________________ is a program used to draw and colour pictures.",
            accepted: ["ms paint", "paint", "microsoft paint"],
            displayAnswer: "MS Paint (Paint)",
            explanation: "MS Paint is a drawing and colouring program in Windows."
          },
          {
            id: "w1_b5",
            num: 5,
            prompt: "Hold the ______________________ key with the oval tool to draw a perfect circle.",
            accepted: ["shift", "shift key"],
            displayAnswer: "Shift",
            explanation: "Holding the Shift key while dragging the Oval tool draws a perfect circle."
          }
        ]
      },
      {
        code: "Section C",
        title: "Multiple Choice Questions",
        marks: 4,
        instruction: "Click the correct answer.",
        type: "mcq",
        items: [
          {
            id: "w1_c1",
            num: 1,
            prompt: "Which software is used for typing letters, poems and stories?",
            options: ["a) MS Paint", "b) MS Word", "c) Calculator"],
            answer: "b) MS Word",
            explanation: "MS Word is designed for typing and formatting text documents like letters, poems, and stories."
          },
          {
            id: "w1_c2",
            num: 2,
            prompt: "Which bar is located at the very bottom of the window?",
            options: ["a) Title bar", "b) Status bar", "c) Ribbon"],
            answer: "b) Status bar",
            explanation: "The Status bar sits at the bottom of the window and shows page count, word count, and zoom."
          },
          {
            id: "w1_c3",
            num: 3,
            prompt: "Who made the first Windows Paint?",
            options: ["a) Bill Gates", "b) Dan McCabe"],
            answer: "b) Dan McCabe",
            explanation: "Dan McCabe created the first version of Windows Paint (Paintbrush)."
          },
          {
            id: "w1_c4",
            num: 4,
            prompt: "Which tool copies a colour from a picture?",
            options: ["a) Brushes", "b) Colour picker"],
            answer: "b) Colour picker",
            explanation: "The Colour picker (eyedropper) copies any colour from your drawing."
          }
        ]
      },
      {
        code: "Section D",
        title: "Question and Answer",
        marks: 7,
        instruction: "Write clear answers in complete sentences.",
        type: "open",
        items: [
          {
            id: "w1_d1",
            num: 1,
            prompt: "What is a word processor?",
            marks: 2,
            keywords: ["software", "program", "type", "edit", "text", "document"],
            modelAnswer: "A word processor is a computer software used to type, edit, format, and save text documents like letters and stories. (2M)"
          },
          {
            id: "w1_d2",
            num: 2,
            prompt: "How do you save your work in MS Word? Write the steps.",
            marks: 3,
            steps: 3,
            keywords: ["file", "save", "name", "type", "click"],
            modelAnswer: "i) Click on the File tab (or Save icon).  ii) Choose a location and type a file name.  iii) Click on the Save button. (3M)"
          },
          {
            id: "w1_d3",
            num: 3,
            prompt: "What is Paint?",
            marks: 1,
            keywords: ["program", "software", "draw", "colour", "color", "picture"],
            modelAnswer: "Paint (MS Paint) is a simple graphics program used to draw, colour, and edit pictures on a computer. (1M)"
          },
          {
            id: "w1_d4",
            num: 4,
            prompt: "What is the use of the Crop tool?",
            marks: 1,
            keywords: ["cut", "keep", "selected", "remove", "unwanted", "part"],
            modelAnswer: "The Crop tool keeps only the selected part of a picture and removes the unwanted outer area. (1M)"
          }
        ]
      }
    ]
  },
  {
    id: 2,
    title: "Computer Science Worksheet – 2",
    subtitle: "Lesson 5: MS Word 2021 and Lesson 6: Draw with Paint",
    subject: "Computer Science",
    maxMarks: 20,
    sections: [
      {
        code: "Section A",
        title: "Write the Meaning",
        marks: 4,
        instruction: "Write the meaning of each word in one clear line.",
        type: "open",
        items: [
          {
            id: "w2_a1",
            num: 1,
            prompt: "Cursor",
            marks: 1,
            keywords: ["blinking", "line", "type", "text", "position"],
            modelAnswer: "The blinking vertical line in the document area that shows where typed text will appear."
          },
          {
            id: "w2_a2",
            num: 2,
            prompt: "Launch",
            marks: 1,
            keywords: ["open", "start", "run", "program"],
            modelAnswer: "To start or open a computer program or application."
          },
          {
            id: "w2_a3",
            num: 3,
            prompt: "Length",
            marks: 1,
            keywords: ["long", "size", "measure", "end"],
            modelAnswer: "How long an object or line is from one end to the other."
          },
          {
            id: "w2_a4",
            num: 4,
            prompt: "Width",
            marks: 1,
            keywords: ["wide", "broad", "side", "thickness"],
            modelAnswer: "How wide or broad an object or shape is from side to side."
          }
        ]
      },
      {
        code: "Section B",
        title: "True or False",
        marks: 5,
        instruction: "Tap T for True or F for False.",
        type: "tf",
        items: [
          {
            id: "w2_b1",
            num: 1,
            prompt: "The Quick Access Toolbar has commands like Save, Undo and Redo.",
            answer: "T (True)",
            explanation: "True! Save, Undo, and Redo sit on the Quick Access Toolbar at the top-left."
          },
          {
            id: "w2_b2",
            num: 2,
            prompt: "The title bar shows the name of the currently open document.",
            answer: "T (True)",
            explanation: "True! The Title bar at the top displays the document's file name."
          },
          {
            id: "w2_b3",
            num: 3,
            prompt: "Hold the Alt key with the oval tool to draw a perfect circle.",
            answer: "F (False)",
            explanation: "False — you hold the Shift key (not Alt) with the Oval tool to draw a perfect circle."
          },
          {
            id: "w2_b4",
            num: 4,
            prompt: "The curve tool is used to draw curved lines like a leaf.",
            answer: "T (True)",
            explanation: "True! The Curve tool lets you bend lines smoothly to draw shapes like leaves or waves."
          },
          {
            id: "w2_b5",
            num: 5,
            prompt: "The status bar shows the name of the program at the top.",
            answer: "F (False)",
            explanation: "False — the Title bar is at the top; the Status bar is at the bottom."
          }
        ]
      },
      {
        code: "Section C",
        title: "Multiple Choice Questions",
        marks: 4,
        instruction: "Click the correct answer.",
        type: "mcq",
        items: [
          {
            id: "w2_c1",
            num: 1,
            prompt: "What is the default name of a Word document before saving?",
            options: ["a) Word1", "b) File1", "c) Document1"],
            answer: "c) Document1",
            explanation: "MS Word names a new unsaved file 'Document1' by default."
          },
          {
            id: "w2_c2",
            num: 2,
            prompt: "Which option is used to zoom in or zoom out of the document?",
            options: ["a) Zoom Slider", "b) Title Bar", "c) Scroll Bar"],
            answer: "a) Zoom Slider",
            explanation: "The Zoom Slider on the bottom-right zooms in (+) or zooms out (-)."
          },
          {
            id: "w2_c3",
            num: 3,
            prompt: "Where do we draw in the Paint window?",
            options: ["a) Drawing area", "b) Title Bar"],
            answer: "a) Drawing area",
            explanation: "The large white canvas in the middle of Paint is the Drawing area."
          },
          {
            id: "w2_c4",
            num: 4,
            prompt: "Which tool fills colours inside a shape?",
            options: ["a) Eraser", "b) Fill with colour"],
            answer: "b) Fill with colour",
            explanation: "The Fill with colour (paint bucket) tool fills a closed shape with colour."
          }
        ]
      },
      {
        code: "Section D",
        title: "Question and Answer",
        marks: 7,
        instruction: "Answer the following questions neatly.",
        type: "open",
        items: [
          {
            id: "w2_d1",
            num: 1,
            prompt: "What can you do using MS Word?",
            marks: 2,
            keywords: ["type", "letter", "poem", "story", "edit", "save", "print"],
            modelAnswer: "Using MS Word, we can type letters, poems, and stories, edit and format text, add pictures, and save or print our work. (2M)"
          },
          {
            id: "w2_d2",
            num: 2,
            prompt: "Name any four parts of a Word window.",
            marks: 2,
            keywords: ["title", "ribbon", "cursor", "status", "scroll", "quick", "document"],
            modelAnswer: "Title bar, Ribbon, Quick Access Toolbar, Document area, Cursor, Scroll bars, and Status bar (any four = 2M)."
          },
          {
            id: "w2_d3",
            num: 3,
            prompt: "Name any three tools in Paint.",
            marks: 1,
            keywords: ["pencil", "eraser", "brush", "fill", "text", "picker", "magnifier", "oval"],
            modelAnswer: "Pencil tool, Eraser tool, Fill with colour tool, Brushes, Text tool, and Colour picker (any three = 1M)."
          },
          {
            id: "w2_d4",
            num: 4,
            prompt: "What is the use of the Eraser tool?",
            marks: 1,
            keywords: ["erase", "rub", "remove", "mistake", "part", "drawing"],
            modelAnswer: "The Eraser tool is used to rub out or remove mistakes and unwanted parts of a drawing. (1M)"
          },
          {
            id: "w2_d5",
            num: 5,
            prompt: "Which key do you hold with the oval tool, and what does it draw?",
            marks: 1,
            keywords: ["shift", "circle"],
            modelAnswer: "We hold the Shift key with the Oval tool, and it draws a perfect circle. (1M)"
          }
        ]
      }
    ]
  }
];

// State
let activeWs = 0;
let parentKeyOn = false;
let isChecked = false;
const answers = [{}, {}];
const manualMarks = [{}, {}];

// DOM Elements
const worksheetSheet = document.getElementById("worksheetSheet");
const totalStarsEl = document.getElementById("totalStars");
const parentKeyBtn = document.getElementById("parentKeyBtn");
const parentKeyState = document.getElementById("parentKeyState");
const checkBtn = document.getElementById("checkBtn");
const resetBtn = document.getElementById("resetBtn");
const printBtn = document.getElementById("printBtn");
const scoreBanner = document.getElementById("scoreBanner");
const dateInput = document.getElementById("practiceDate");

if (dateInput) {
  dateInput.value = new Date().toISOString().split("T")[0];
}

function playDing(success = true) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = success ? [523.25, 659.25, 783.99] : [440, 523.25];
    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.09);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + i * 0.09);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.09 + 0.24);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + i * 0.09);
      osc.stop(ctx.currentTime + i * 0.09 + 0.24);
    });
  } catch (_) {}
}

function cleanStr(s) {
  return String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9+\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function renderSheet() {
  const ws = WORKSHEETS[activeWs];
  const resp = answers[activeWs];
  const marks = manualMarks[activeWs];

  let html = `
    <div class="paper-header">
      <div class="paper-badges">
        <span class="paper-badge">Class II</span>
        <span class="paper-badge">${ws.subject}</span>
        <span class="paper-badge">Max Marks: ${ws.maxMarks}</span>
      </div>
      <h2>${ws.title}</h2>
      <p class="paper-sub">${ws.subtitle}</p>
    </div>
  `;

  ws.sections.forEach(sec => {
    html += `
      <div class="sec-group">
        <div class="sec-banner">
          <span>${sec.code}: ${sec.title}</span>
          <span>${sec.marks} Marks</span>
        </div>
        <p class="sec-note">${sec.instruction}</p>
        ${
          sec.wordBank
            ? `<div class="word-bank-hint">💡 Helpful Word Bank: ${sec.wordBank
                .map(w => `<strong>${w}</strong>`)
                .join(" &bull; ")}</div>`
            : ""
        }
        ${sec.items.map(item => renderQuestion(sec, item, resp, marks)).join("")}
      </div>
    `;
  });

  worksheetSheet.innerHTML = html;
  bindInputs();
  refreshTotalStars();
}

function renderQuestion(sec, item, resp, marks) {
  if (sec.type === "mcq" || sec.type === "tf") {
    const options = sec.type === "tf" ? ["T (True)", "F (False)"] : item.options;
    const chosen = resp[item.id];
    let stateClass = "";
    let fbHtml = "";

    if (isChecked) {
      if (chosen === item.answer) {
        stateClass = "correct";
        fbHtml = `<div class="fb-line ok">✅ Great job! ${item.explanation}</div>`;
      } else {
        stateClass = "incorrect";
        fbHtml = `<div class="fb-line err">💡 Correct answer: <strong>${item.answer}</strong>. ${item.explanation}</div>`;
      }
    } else if (parentKeyOn) {
      fbHtml = `<div class="model-box">🔑 <strong>Answer Key:</strong> ${item.answer}</div>`;
    }

    return `
      <div class="q-box ${stateClass}">
        <div class="q-prompt"><span class="q-badge">${item.num}</span> ${item.prompt}</div>
        <div class="choices-row">
          ${options
            .map(
              opt =>
                `<button type="button" class="opt-btn ${chosen === opt ? "selected" : ""}" data-choice-id="${item.id}" data-val="${escapeHtml(opt)}">${opt}</button>`
            )
            .join("")}
        </div>
        ${fbHtml}
      </div>
    `;
  }

  if (sec.type === "fill") {
    const val = resp[item.id] || "";
    const norm = cleanStr(val);
    const matched = item.accepted.some(acc => norm === cleanStr(acc));
    let stateClass = "";
    let fbHtml = "";

    if (isChecked) {
      if (matched) {
        stateClass = "correct";
        fbHtml = `<div class="fb-line ok">✅ Spot on! ${item.explanation}</div>`;
      } else {
        stateClass = "incorrect";
        fbHtml = `<div class="fb-line err">💡 Expected answer: <strong>${item.displayAnswer}</strong>. ${item.explanation}</div>`;
      }
    } else if (parentKeyOn) {
      fbHtml = `<div class="model-box">🔑 <strong>Answer Key:</strong> ${item.displayAnswer}</div>`;
    }

    return `
      <div class="q-box ${stateClass}">
        <div class="q-prompt"><span class="q-badge">${item.num}</span> ${item.prompt}</div>
        <input type="text" class="blank-input" data-fill-id="${item.id}" value="${escapeHtml(val)}" placeholder="Type missing word..." />
        ${fbHtml}
      </div>
    `;
  }

  // Open-ended questions (Hard Words, Write the Meaning, Question & Answer)
  const showModel = isChecked || parentKeyOn;
  const boxClass = isChecked ? "review-mode" : "";
  const curMark = marks[item.id];
  const maxM = item.marks || 1;
  const markOptions = [];
  for (let m = maxM; m >= 0; m--) markOptions.push(m);

  let inputHtml = "";
  if (item.steps) {
    const stepVals = Array.isArray(resp[item.id]) ? resp[item.id] : ["", "", ""];
    const romans = ["i)", "ii)", "iii)"];
    inputHtml = `
      <div class="steps-stack">
        ${romans
          .map(
            (r, idx) => `
          <div class="step-row">
            <span class="step-roman">${r}</span>
            <input type="text" class="step-input" data-step-id="${item.id}" data-step-idx="${idx}" value="${escapeHtml(stepVals[idx] || "")}" placeholder="Write step ${idx + 1}..." />
          </div>
        `
          )
          .join("")}
      </div>
    `;
  } else {
    const val = resp[item.id] || "";
    inputHtml = `<textarea class="answer-textarea" rows="2" data-open-id="${item.id}" placeholder="Write your answer neatly here...">${escapeHtml(val)}</textarea>`;
  }

  return `
    <div class="q-box ${boxClass}">
      <div class="q-prompt">
        <span class="q-badge">${item.num}</span> ${item.prompt}
        <span class="marks-pill">${maxM} ${maxM === 1 ? "Mark" : "Marks"}</span>
      </div>
      ${inputHtml}
      ${
        showModel
          ? `<div class="model-box">
              <strong>📘 Model Answer:</strong> ${item.modelAnswer}
              ${
                isChecked
                  ? `<div class="grade-bar">
                      <span><strong>Self / Parent Score:</strong></span>
                      ${markOptions
                        .map(
                          m =>
                            `<button type="button" class="grade-chip ${curMark === m ? "active" : ""}" data-mark-id="${item.id}" data-mark-val="${m}">${m} / ${maxM}</button>`
                        )
                        .join("")}
                    </div>`
                  : ""
              }
            </div>`
          : ""
      }
    </div>
  `;
}

function bindInputs() {
  document.querySelectorAll("[data-choice-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      answers[activeWs][btn.dataset.choiceId] = btn.dataset.val;
      renderSheet();
    });
  });

  document.querySelectorAll("[data-fill-id]").forEach(inp => {
    inp.addEventListener("input", () => {
      answers[activeWs][inp.dataset.fillId] = inp.value;
    });
  });

  document.querySelectorAll("[data-open-id]").forEach(area => {
    area.addEventListener("input", () => {
      answers[activeWs][area.dataset.openId] = area.value;
    });
  });

  document.querySelectorAll("[data-step-id]").forEach(inp => {
    inp.addEventListener("input", () => {
      const id = inp.dataset.stepId;
      const idx = Number(inp.dataset.stepIdx);
      if (!Array.isArray(answers[activeWs][id])) {
        answers[activeWs][id] = ["", "", ""];
      }
      answers[activeWs][id][idx] = inp.value;
    });
  });

  document.querySelectorAll("[data-mark-id]").forEach(btn => {
    btn.addEventListener("click", () => {
      manualMarks[activeWs][btn.dataset.markId] = Number(btn.dataset.markVal);
      renderSheet();
      showScoreBanner();
    });
  });
}

function computeScore(wsIdx) {
  const ws = WORKSHEETS[wsIdx];
  const resp = answers[wsIdx];
  const marks = manualMarks[wsIdx];
  let total = 0;

  ws.sections.forEach(sec => {
    sec.items.forEach(item => {
      if (sec.type === "mcq" || sec.type === "tf") {
        if (resp[item.id] === item.answer) total += 1;
      } else if (sec.type === "fill") {
        const norm = cleanStr(resp[item.id] || "");
        if (item.accepted.some(acc => norm === cleanStr(acc))) total += 1;
      } else if (sec.type === "open") {
        if (typeof marks[item.id] === "number") {
          total += marks[item.id];
        } else if (isChecked) {
          const rawText = Array.isArray(resp[item.id]) ? resp[item.id].join(" ") : (resp[item.id] || "");
          const norm = cleanStr(rawText);
          const hits = item.keywords.filter(kw => norm.includes(kw)).length;
          const est = hits >= 2 ? item.marks : hits === 1 ? Math.max(1, Math.floor(item.marks / 2)) : 0;
          marks[item.id] = est;
          total += est;
        }
      }
    });
  });

  return total;
}

function refreshTotalStars() {
  let sum = 0;
  WORKSHEETS.forEach((_, idx) => {
    sum += computeScore(idx);
  });
  totalStarsEl.textContent = sum;
}

function showScoreBanner() {
  const sc = computeScore(activeWs);
  const student = (document.getElementById("studentName").value || "Champion").trim();
  const icon = sc >= 17 ? "🏆" : sc >= 12 ? "🌟" : "💪";
  scoreBanner.classList.remove("hidden");
  scoreBanner.innerHTML = `
    <h3>${icon} Well Done, ${escapeHtml(student)}! Score: ${sc} / 20 Marks</h3>
    <p>You earned ${sc} Stars on ${WORKSHEETS[activeWs].title}! Review the green/red hints above or confirm written marks with a parent.</p>
  `;
  refreshTotalStars();
}

// Tab switching
document.querySelectorAll(".ws-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".ws-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    activeWs = Number(tab.dataset.ws);
    isChecked = false;
    scoreBanner.classList.add("hidden");
    renderSheet();
  });
});

// Parent Answer Key toggle
parentKeyBtn.addEventListener("click", () => {
  parentKeyOn = !parentKeyOn;
  parentKeyState.textContent = parentKeyOn ? "ON" : "OFF";
  parentKeyBtn.classList.toggle("active", parentKeyOn);
  renderSheet();
});

// Check answers
checkBtn.addEventListener("click", () => {
  isChecked = true;
  renderSheet();
  showScoreBanner();
  playDing(computeScore(activeWs) >= 12);
  scoreBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Reset worksheet
resetBtn.addEventListener("click", () => {
  answers[activeWs] = {};
  manualMarks[activeWs] = {};
  isChecked = false;
  scoreBanner.classList.add("hidden");
  renderSheet();
});

// Print worksheet
printBtn.addEventListener("click", () => {
  window.print();
});

// Initial render
renderSheet();
