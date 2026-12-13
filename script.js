// Class II EVS Interactive Practice Studio
// Complete digitisation of Practice Worksheets 1, 2 & 3 with instant feedback & Parent Answer Key

const WORKSHEETS = [
  {
    id: 1,
    title: "PRACTICE WORKSHEET – 1",
    chapters: "Chapters 11, 12 & 13: Food • Types of Houses • Types of Clothes",
    subject: "Environmental Studies",
    className: "Class II",
    maxMarks: 20,
    instructions: "Read each question carefully. Click the right buttons or type your answers neatly!",
    sectionA: {
      fillBlanks: [
        {
          num: 1,
          prompt: "Fruits and vegetables are __________ foods.",
          options: ["protective", "energy-giving"],
          answer: "protective",
          explanation: "Fruits and vegetables protect us from falling sick!"
        },
        {
          num: 2,
          prompt: "A house made of bricks, cement and steel is called a __________ house.",
          options: ["pucca", "kutcha"],
          answer: "pucca",
          explanation: "Pucca houses are strong houses made of bricks, cement, and steel."
        },
        {
          num: 3,
          prompt: "We wear __________ clothes in winter to stay warm.",
          options: ["woollen", "cotton"],
          answer: "woollen",
          explanation: "Woollen clothes trap body heat and keep us warm in winter."
        },
        {
          num: 4,
          prompt: "Houses built on poles in rainy places are called __________ houses.",
          options: ["stilt", "igloo"],
          answer: "stilt",
          explanation: "Stilt houses stand on wooden or bamboo poles above rainwater."
        }
      ],
      mcq: [
        {
          num: 5,
          prompt: "Which of the following is a body-building food?",
          options: ["a) Dal", "b) Sugar", "c) Bread"],
          answer: "a) Dal",
          explanation: "Dal (pulses) helps our muscles and bones grow strong."
        },
        {
          num: 6,
          prompt: "Which house is made of snow blocks?",
          options: ["a) Tent", "b) Igloo", "c) Houseboat"],
          answer: "b) Igloo",
          explanation: "An igloo is a dome-shaped house built with blocks of snow."
        },
        {
          num: 7,
          prompt: "Wool comes from the fleece of a __________.",
          options: ["a) cow", "b) sheep", "c) cotton plant"],
          answer: "b) sheep",
          explanation: "We get wool from the thick hair (fleece) of sheep."
        }
      ],
      trueFalse: [
        {
          num: 8,
          prompt: "We should eat our meals at fixed times.",
          answer: "True",
          explanation: "Eating meals on time keeps our digestion healthy."
        },
        {
          num: 9,
          prompt: "Houseboats are seen in Kerala and Kashmir.",
          answer: "True",
          explanation: "Tourists and locals enjoy floating houseboats in Kerala and Kashmir."
        },
        {
          num: 10,
          prompt: "Raincoats are made of cotton.",
          answer: "False",
          explanation: "False — raincoats are made of waterproof material like plastic or rubber."
        }
      ]
    },
    sectionB: [
      {
        num: 11,
        prompt: "What are the three main food groups?",
        marks: 2,
        keywords: ["energy", "body", "protective"],
        modelAnswer: "Energy-giving foods, body-building foods, and protective foods. (2M for all three; 1M for two)"
      },
      {
        num: 12,
        prompt: "Why do we need a house?",
        marks: 2,
        keywords: ["rain", "heat", "cold", "protect", "animal", "insect"],
        modelAnswer: "To protect us from rain, heat, cold, insects, and wild animals. (Any 3 points for 2M)"
      },
      {
        num: 13,
        prompt: "Name any two natural fibres.",
        marks: 2,
        keywords: ["cotton", "wool", "silk", "jute"],
        modelAnswer: "Cotton and wool (also accept silk or jute). (1M each)"
      }
    ],
    sectionC: {
      type: "match",
      heading: "V. Match the following (choose the matching description):",
      choices: [
        { value: "a", label: "a) Worn in winter" },
        { value: "b", label: "b) A house on wheels" },
        { value: "c", label: "c) Energy-giving foods" },
        { value: "d", label: "d) Protective foods" }
      ],
      items: [
        { num: 14, left: "Rice and bread", answer: "c", explanation: "Rice and bread give us energy to work and play." },
        { num: 15, left: "Fruits and vegetables", answer: "d", explanation: "Fruits and vegetables are protective foods." },
        { num: 16, left: "Woollen clothes", answer: "a", explanation: "Woollen clothes are worn in winter." },
        { num: 17, left: "Caravan", answer: "b", explanation: "A caravan is a house on wheels." }
      ]
    }
  },
  {
    id: 2,
    title: "PRACTICE WORKSHEET – 2",
    chapters: "Chapters 14, 15 & 16: Air • Water • Means of Transport",
    subject: "Environmental Studies",
    className: "Class II",
    maxMarks: 20,
    instructions: "Read each question carefully. Click the right buttons or type your answers neatly!",
    sectionA: {
      fillBlanks: [
        {
          num: 1,
          prompt: "We take in __________ to breathe.",
          options: ["oxygen", "smoke"],
          answer: "oxygen",
          explanation: "Living beings need clean oxygen in the air to breathe."
        },
        {
          num: 2,
          prompt: "We dig __________ to get groundwater.",
          options: ["wells", "roads"],
          answer: "wells",
          explanation: "Wells and tube-wells help us reach water stored underground."
        },
        {
          num: 3,
          prompt: "Vehicles that run on land are called __________ transport.",
          options: ["land", "water"],
          answer: "land",
          explanation: "Cars, buses, and trains move on land."
        },
        {
          num: 4,
          prompt: "Trains that carry only goods are called __________ trains.",
          options: ["freight", "passenger"],
          answer: "freight",
          explanation: "Freight (or goods) trains carry cargo from place to place."
        }
      ],
      mcq: [
        {
          num: 5,
          prompt: "Which of these is a source of water?",
          options: ["a) River", "b) Stone", "c) Chalk"],
          answer: "a) River",
          explanation: "A river is a natural surface water source."
        },
        {
          num: 6,
          prompt: "Which of these makes the air dirty?",
          options: ["a) Trees", "b) Smoke from vehicles", "c) Fresh breeze"],
          answer: "b) Smoke from vehicles",
          explanation: "Smoke from cars, buses, and factories causes air pollution."
        },
        {
          num: 7,
          prompt: "We board an aeroplane at the __________.",
          options: ["a) railway station", "b) seaport", "c) airport"],
          answer: "c) airport",
          explanation: "Aeroplanes take off and land at an airport."
        }
      ],
      trueFalse: [
        {
          num: 8,
          prompt: "Air takes up space and has weight.",
          answer: "True",
          explanation: "True! An inflated balloon proves air takes up space and has weight."
        },
        {
          num: 9,
          prompt: "We should leave the tap running while brushing our teeth.",
          answer: "False",
          explanation: "False — we must close the tap while brushing to save water."
        },
        {
          num: 10,
          prompt: "Ships move on land.",
          answer: "False",
          explanation: "False — ships sail on water."
        }
      ]
    },
    sectionB: [
      {
        num: 11,
        prompt: "What is wind?",
        marks: 2,
        keywords: ["moving", "air"],
        modelAnswer: "Moving air is called wind. (2M)"
      },
      {
        num: 12,
        prompt: "What is potable water?",
        marks: 2,
        keywords: ["clean", "safe", "drink"],
        modelAnswer: "Water that is clean and safe for drinking is called potable water. (2M)"
      },
      {
        num: 13,
        prompt: "Name one example each of land, air and water transport.",
        marks: 2,
        keywords: ["bus", "car", "train", "aeroplane", "helicopter", "ship", "boat"],
        modelAnswer: "Land: bus / car / train; Air: aeroplane / helicopter; Water: ship / boat."
      }
    ],
    sectionC: {
      type: "odd",
      heading: "V. Pick the odd one out:",
      items: [
        {
          num: 14,
          options: ["River", "Lake", "Tap", "Pond"],
          answer: "Tap",
          explanation: "River, Lake, and Pond are natural water bodies; a Tap is a man-made fixture."
        },
        {
          num: 15,
          options: ["Train", "Bus", "Boat", "Bicycle"],
          answer: "Boat",
          explanation: "Train, Bus, and Bicycle move on land; a Boat moves on water."
        },
        {
          num: 16,
          options: ["Smoke", "Dust", "Fresh air", "Fumes"],
          answer: "Fresh air",
          explanation: "Smoke, Dust, and Fumes pollute the air; Fresh air is clean!"
        },
        {
          num: 17,
          options: ["Airport", "Seaport", "Railway station", "School"],
          answer: "School",
          explanation: "Airport, Seaport, and Railway station are transport hubs; School is where we learn."
        }
      ]
    }
  },
  {
    id: 3,
    title: "PRACTICE WORKSHEET – 3",
    chapters: "Chapters 11–16: Food • Houses • Clothes • Air • Water • Means of Transport (Mixed Revision)",
    subject: "Environmental Studies",
    className: "Class II",
    maxMarks: 20,
    instructions: "Mixed Revision Challenge! Read each question carefully and do your best.",
    sectionA: {
      fillBlanks: [
        {
          num: 1,
          prompt: "Cars, buses and bicycles have __________.",
          options: ["wheels", "wings"],
          answer: "wheels",
          explanation: "Land vehicles roll smoothly on wheels."
        },
        {
          num: 2,
          prompt: "Air that is not clean is called __________ air.",
          options: ["polluted", "fresh"],
          answer: "polluted",
          explanation: "Air mixed with smoke, dust, and germs is called polluted air."
        },
        {
          num: 3,
          prompt: "Houses on mountains have __________ roofs.",
          options: ["sloping", "flat"],
          answer: "sloping",
          explanation: "Sloping roofs let rain and snow slide off easily."
        },
        {
          num: 4,
          prompt: "Boiling water kills __________ present in it.",
          options: ["germs", "stones"],
          answer: "germs",
          explanation: "Boiling kills harmful germs and makes water safe to drink."
        }
      ],
      mcq: [
        {
          num: 5,
          prompt: "Which of the following is a protective food?",
          options: ["a) Carrot", "b) Butter", "c) Rice"],
          answer: "a) Carrot",
          explanation: "Carrot is a vegetable rich in vitamins that protects our body."
        },
        {
          num: 6,
          prompt: "Which house floats on water?",
          options: ["a) Igloo", "b) Houseboat", "c) Tent"],
          answer: "b) Houseboat",
          explanation: "A houseboat is a wooden house built on a boat that floats on water."
        },
        {
          num: 7,
          prompt: "Which gas do we breathe in to stay alive?",
          options: ["a) Smoke", "b) Oxygen", "c) Dust"],
          answer: "b) Oxygen",
          explanation: "Oxygen is essential for all humans and animals to breathe."
        }
      ],
      trueFalse: [
        {
          num: 8,
          prompt: "Silk and wool are natural fibres.",
          answer: "True",
          explanation: "True! Silk comes from silkworms and wool comes from sheep."
        },
        {
          num: 9,
          prompt: "Contaminated water is good for health.",
          answer: "False",
          explanation: "False — dirty or contaminated water can make us sick."
        },
        {
          num: 10,
          prompt: "Trains arrive at and leave from seaports.",
          answer: "False",
          explanation: "False — trains use railway stations; ships use seaports."
        }
      ]
    },
    sectionB: [
      {
        num: 11,
        prompt: "What is air pollution?",
        marks: 2,
        keywords: ["harmful", "smoke", "dust", "dirty", "fumes"],
        modelAnswer: "The addition of harmful things like smoke, dust, and fumes to the air is called air pollution. (2M)"
      },
      {
        num: 12,
        prompt: "Why should we not waste water?",
        marks: 2,
        keywords: ["precious", "limited", "drink", "save", "life"],
        modelAnswer: "Water is precious and limited; wasting it leaves less clean water for drinking and daily use. (2M)"
      },
      {
        num: 13,
        prompt: "What is a wheel? Name any two vehicles that have wheels.",
        marks: 2,
        keywords: ["move", "round", "car", "bus", "bicycle", "train"],
        modelAnswer: "A wheel is a round object used to make a vehicle move (1M). Any two: car, bus, bicycle, train (1M)."
      }
    ],
    sectionC: {
      type: "riddle",
      heading: "V. Who am I? Read the clue and write the answer:",
      items: [
        {
          num: 14,
          clue: "I carry only goods by rail. I am a __________ train.",
          accepted: ["goods", "freight"],
          displayAnswer: "goods / freight",
          explanation: "Both 'goods' and 'freight' are correct!"
        },
        {
          num: 15,
          clue: "We board a ship at this place. It is called a __________.",
          accepted: ["seaport", "port", "harbour", "harbor"],
          displayAnswer: "seaport",
          explanation: "Ships dock at a seaport."
        },
        {
          num: 16,
          clue: "I am a special set of clothes worn for school or work. I am a __________.",
          accepted: ["uniform"],
          displayAnswer: "uniform",
          explanation: "Students wear a school uniform."
        },
        {
          num: 17,
          clue: "I am rainwater that goes into the ground. I am called __________.",
          accepted: ["groundwater", "ground water", "underground water"],
          displayAnswer: "groundwater",
          explanation: "Rainwater that seeps into the soil becomes groundwater."
        }
      ]
    }
  }
];

// Application State
let currentWsIndex = 0;
let parentMode = false;
let checkedState = false;
const responses = [{}, {}, {}]; // Stores answers per worksheet index
const selfGrades = [{}, {}, {}]; // Stores parent/kid self-grade marks (0, 1, or 2) for Section B

// DOM References
const worksheetContainer = document.getElementById("worksheetContainer");
const totalStarsEl = document.getElementById("totalStars");
const parentToggleBtn = document.getElementById("parentToggleBtn");
const parentModeLabel = document.getElementById("parentModeLabel");
const checkAnswersBtn = document.getElementById("checkAnswersBtn");
const resetSheetBtn = document.getElementById("resetSheetBtn");
const printSheetBtn = document.getElementById("printSheetBtn");
const resultBanner = document.getElementById("resultBanner");
const practiceDateInput = document.getElementById("practiceDate");

// Set today's date by default
if (practiceDateInput) {
  practiceDateInput.value = new Date().toISOString().split("T")[0];
}

// Gentle Web Audio chime on check
function playCheerSound(high = true) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = high ? [523.25, 659.25, 783.99] : [440, 523.25];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + idx * 0.1);
      gain.gain.setValueAtTime(0.12, ctx.currentTime + idx * 0.1);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.1 + 0.25);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.1);
      osc.stop(ctx.currentTime + idx * 0.1 + 0.25);
    });
  } catch (_) {}
}

function normalizeText(str) {
  return (str || "").toLowerCase().replace(/[^a-z0-9\s]/g, "").trim();
}

function renderWorksheet() {
  const ws = WORKSHEETS[currentWsIndex];
  const wsResp = responses[currentWsIndex];
  const wsGrades = selfGrades[currentWsIndex];

  let html = `
    <div class="sheet-header">
      <div class="sheet-meta-pills">
        <span class="meta-pill">${ws.className}</span>
        <span class="meta-pill">${ws.subject}</span>
        <span class="meta-pill">Max Marks: ${ws.maxMarks}</span>
      </div>
      <h2>${ws.title}</h2>
      <p class="sheet-instructions">${ws.chapters} &mdash; ${ws.instructions}</p>
    </div>

    <!-- SECTION A -->
    <div class="section-block">
      <div class="section-banner">
        <span>SECTION – A (Objective Type)</span>
        <span>10 Marks</span>
      </div>

      <div class="sub-heading">
        <span>I. Fill in the Blanks:</span>
        <span class="marks-badge">4 × 1 = 4M</span>
      </div>
      ${ws.sectionA.fillBlanks.map(q => renderChoiceQuestion(q, wsResp)).join("")}

      <div class="sub-heading">
        <span>II. Multiple Choice Questions:</span>
        <span class="marks-badge">3 × 1 = 3M</span>
      </div>
      ${ws.sectionA.mcq.map(q => renderChoiceQuestion(q, wsResp)).join("")}

      <div class="sub-heading">
        <span>III. True or False:</span>
        <span class="marks-badge">3 × 1 = 3M</span>
      </div>
      ${ws.sectionA.trueFalse.map(q => renderChoiceQuestion({ ...q, options: ["True", "False"] }, wsResp)).join("")}
    </div>

    <!-- SECTION B -->
    <div class="section-block">
      <div class="section-banner">
        <span>SECTION – B (Short Answer Questions)</span>
        <span>6 Marks</span>
      </div>
      <div class="sub-heading">
        <span>IV. Short Answer Questions:</span>
        <span class="marks-badge">3 × 2 = 6M</span>
      </div>
      ${ws.sectionB.map(q => renderShortAnswerQuestion(q, wsResp, wsGrades)).join("")}
    </div>

    <!-- SECTION C -->
    <div class="section-block">
      <div class="section-banner">
        <span>SECTION – C (Think &amp; Answer)</span>
        <span>4 Marks</span>
      </div>
      <div class="sub-heading">
        <span>${ws.sectionC.heading}</span>
        <span class="marks-badge">4 × 1 = 4M</span>
      </div>
      ${renderSectionC(ws.sectionC, wsResp)}
    </div>
  `;

  worksheetContainer.innerHTML = html;
  attachDynamicListeners();
  updateTotalStars();
}

function renderChoiceQuestion(q, wsResp) {
  const userAns = wsResp[q.num];
  let statusClass = "";
  let feedbackHtml = "";

  if (checkedState) {
    if (userAns === q.answer) {
      statusClass = "correct";
      feedbackHtml = `<div class="feedback-msg ok">✅ Awesome! ${q.explanation}</div>`;
    } else {
      statusClass = "incorrect";
      feedbackHtml = `<div class="feedback-msg err">💡 Correct answer: <strong>${q.answer}</strong>. ${q.explanation}</div>`;
    }
  } else if (parentMode) {
    feedbackHtml = `<div class="model-answer-box">🔑 <strong>Answer Key:</strong> ${q.answer}</div>`;
  }

  return `
    <div class="q-card ${statusClass}">
      <div class="q-text"><span class="q-num">${q.num}</span> ${q.prompt}</div>
      <div class="option-group">
        ${q.options
          .map(opt => {
            const selected = userAns === opt ? "selected" : "";
            return `<button type="button" class="choice-btn ${selected}" data-q="${q.num}" data-val="${escapeHtml(opt)}">${opt}</button>`;
          })
          .join("")}
      </div>
      ${feedbackHtml}
    </div>
  `;
}

function renderShortAnswerQuestion(q, wsResp, wsGrades) {
  const userVal = wsResp[q.num] || "";
  const currentMark = wsGrades[q.num];
  const showModel = checkedState || parentMode;
  const cardClass = checkedState ? "self-check" : "";

  // Auto-suggest marks based on keyword match when checked
  let suggestedNote = "";
  if (checkedState) {
    const norm = normalizeText(userVal);
    const hits = q.keywords.filter(kw => norm.includes(kw)).length;
    suggestedNote =
      userVal.trim().length === 0
        ? "✍️ Try writing your answer in the box above, then compare with the model answer!"
        : hits >= 2
        ? "🌟 Great keywords spotted! Compare with the model answer and pick your marks below:"
        : "👍 Good effort! Compare your sentence with the model answer below:";
  }

  return `
    <div class="q-card ${cardClass}">
      <div class="q-text"><span class="q-num">${q.num}</span> ${q.prompt} <small>(${q.marks} Marks)</small></div>
      <textarea class="short-answer-input" rows="2" data-text-q="${q.num}" placeholder="Type your answer neatly here...">${escapeHtml(userVal)}</textarea>
      ${
        showModel
          ? `<div class="model-answer-box">
              <strong>📘 Model Answer:</strong> ${q.modelAnswer}
              ${
                checkedState
                  ? `<div style="margin-top:0.35rem;font-weight:700;">${suggestedNote}</div>
                     <div class="self-grade-row">
                       <span>Self / Parent Score:</span>
                       ${[2, 1, 0]
                         .map(
                           m =>
                             `<button type="button" class="self-grade-btn ${currentMark === m ? "active" : ""}" data-grade-q="${q.num}" data-mark="${m}">${m} / 2 Marks</button>`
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

function renderSectionC(secC, wsResp) {
  if (secC.type === "match") {
    return secC.items
      .map(item => {
        const userAns = wsResp[item.num] || "";
        let statusClass = "";
        let feedbackHtml = "";
        if (checkedState) {
          if (userAns === item.answer) {
            statusClass = "correct";
            feedbackHtml = `<div class="feedback-msg ok">✅ Spot on! ${item.explanation}</div>`;
          } else {
            statusClass = "incorrect";
            const rightObj = secC.choices.find(c => c.value === item.answer);
            feedbackHtml = `<div class="feedback-msg err">💡 Correct match: <strong>${rightObj.label}</strong></div>`;
          }
        } else if (parentMode) {
          const rightObj = secC.choices.find(c => c.value === item.answer);
          feedbackHtml = `<div class="model-answer-box">🔑 <strong>Answer Key:</strong> ${rightObj.label}</div>`;
        }

        return `
          <div class="q-card ${statusClass}">
            <div class="match-grid">
              <div class="match-left"><span class="q-num">${item.num}</span> ${item.left}</div>
              <select class="match-select" data-match-q="${item.num}">
                <option value="">-- Choose matching letter --</option>
                ${secC.choices
                  .map(
                    ch =>
                      `<option value="${ch.value}" ${userAns === ch.value ? "selected" : ""}>${ch.label}</option>`
                  )
                  .join("")}
              </select>
            </div>
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");
  }

  if (secC.type === "odd") {
    return secC.items
      .map(item =>
        renderChoiceQuestion(
          {
            num: item.num,
            prompt: "Tap the odd one out:",
            options: item.options,
            answer: item.answer,
            explanation: item.explanation
          },
          wsResp
        )
      )
      .join("");
  }

  if (secC.type === "riddle") {
    return secC.items
      .map(item => {
        const userAns = wsResp[item.num] || "";
        const normUser = normalizeText(userAns);
        const isRight = item.accepted.some(acc => normUser === acc || normUser.includes(acc));
        let statusClass = "";
        let feedbackHtml = "";

        if (checkedState) {
          if (isRight) {
            statusClass = "correct";
            feedbackHtml = `<div class="feedback-msg ok">✅ Correct! ${item.explanation}</div>`;
          } else {
            statusClass = "incorrect";
            feedbackHtml = `<div class="feedback-msg err">💡 Answer: <strong>${item.displayAnswer}</strong>. ${item.explanation}</div>`;
          }
        } else if (parentMode) {
          feedbackHtml = `<div class="model-answer-box">🔑 <strong>Answer Key:</strong> ${item.displayAnswer}</div>`;
        }

        return `
          <div class="q-card ${statusClass}">
            <div class="q-text"><span class="q-num">${item.num}</span> ${item.clue}</div>
            <input type="text" class="inline-text-input" data-riddle-q="${item.num}" value="${escapeHtml(userAns)}" placeholder="Type your answer..." />
            ${feedbackHtml}
          </div>
        `;
      })
      .join("");
  }
  return "";
}

function attachDynamicListeners() {
  // Choice buttons (Fill in blanks, MCQ, True/False, Odd one out)
  document.querySelectorAll(".choice-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const qNum = Number(btn.dataset.q);
      responses[currentWsIndex][qNum] = btn.dataset.val;
      renderWorksheet();
    });
  });

  // Short answer textareas
  document.querySelectorAll("[data-text-q]").forEach(area => {
    area.addEventListener("input", () => {
      const qNum = Number(area.dataset.textQ);
      responses[currentWsIndex][qNum] = area.value;
    });
  });

  // Self-grade buttons for Section B
  document.querySelectorAll("[data-grade-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      const qNum = Number(btn.dataset.gradeQ);
      const mark = Number(btn.dataset.mark);
      selfGrades[currentWsIndex][qNum] = mark;
      renderWorksheet();
      showScoreSummary();
    });
  });

  // Match dropdowns
  document.querySelectorAll("[data-match-q]").forEach(sel => {
    sel.addEventListener("change", () => {
      const qNum = Number(sel.dataset.matchQ);
      responses[currentWsIndex][qNum] = sel.value;
      renderWorksheet();
    });
  });

  // Riddle inputs
  document.querySelectorAll("[data-riddle-q]").forEach(inp => {
    inp.addEventListener("input", () => {
      const qNum = Number(inp.dataset.riddleQ);
      responses[currentWsIndex][qNum] = inp.value;
    });
  });
}

function calculateWorksheetScore(wsIdx) {
  const ws = WORKSHEETS[wsIdx];
  const wsResp = responses[wsIdx];
  const wsGrades = selfGrades[wsIdx];
  let autoScore = 0;

  // Section A (10 marks)
  ws.sectionA.fillBlanks.forEach(q => {
    if (wsResp[q.num] === q.answer) autoScore += 1;
  });
  ws.sectionA.mcq.forEach(q => {
    if (wsResp[q.num] === q.answer) autoScore += 1;
  });
  ws.sectionA.trueFalse.forEach(q => {
    if (wsResp[q.num] === q.answer) autoScore += 1;
  });

  // Section B (up to 6 marks via self/parent check, auto-initialize if user typed good keywords)
  let secBScore = 0;
  ws.sectionB.forEach(q => {
    if (typeof wsGrades[q.num] === "number") {
      secBScore += wsGrades[q.num];
    } else if (checkedState) {
      const norm = normalizeText(wsResp[q.num] || "");
      const hits = q.keywords.filter(kw => norm.includes(kw)).length;
      const autoEst = hits >= 2 ? 2 : hits === 1 ? 1 : 0;
      wsGrades[q.num] = autoEst;
      secBScore += autoEst;
    }
  });

  // Section C (4 marks)
  if (ws.sectionC.type === "match" || ws.sectionC.type === "odd") {
    ws.sectionC.items.forEach(item => {
      if (wsResp[item.num] === item.answer) autoScore += 1;
    });
  } else if (ws.sectionC.type === "riddle") {
    ws.sectionC.items.forEach(item => {
      const normUser = normalizeText(wsResp[item.num] || "");
      if (item.accepted.some(acc => normUser === acc || normUser.includes(acc))) {
        autoScore += 1;
      }
    });
  }

  return autoScore + secBScore;
}

function updateTotalStars() {
  let total = 0;
  WORKSHEETS.forEach((_, idx) => {
    total += calculateWorksheetScore(idx);
  });
  totalStarsEl.textContent = total;
}

function showScoreSummary() {
  const score = calculateWorksheetScore(currentWsIndex);
  const name = (document.getElementById("studentName").value || "Superstar").trim();
  const emoji = score >= 17 ? "🏆" : score >= 12 ? "🌟" : "💪";
  resultBanner.classList.remove("hidden");
  resultBanner.innerHTML = `
    <h3>${emoji} Great Job, ${escapeHtml(name)}! Score: ${score} / 20 Marks</h3>
    <p>You earned ${score} Stars on ${WORKSHEETS[currentWsIndex].title}! Review any highlighted hints above or adjust Section B marks with a parent.</p>
  `;
  updateTotalStars();
}

function escapeHtml(str) {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

// Worksheet Tabs
document.querySelectorAll(".ws-tab").forEach(tab => {
  tab.addEventListener("click", () => {
    document.querySelectorAll(".ws-tab").forEach(t => t.classList.remove("active"));
    tab.classList.add("active");
    currentWsIndex = Number(tab.dataset.ws);
    checkedState = false;
    resultBanner.classList.add("hidden");
    renderWorksheet();
  });
});

// Parent / Teacher Answer Key Toggle
parentToggleBtn.addEventListener("click", () => {
  parentMode = !parentMode;
  parentModeLabel.textContent = parentMode ? "ON" : "OFF";
  parentToggleBtn.classList.toggle("active", parentMode);
  renderWorksheet();
});

// Check Answers
checkAnswersBtn.addEventListener("click", () => {
  checkedState = true;
  renderWorksheet();
  showScoreSummary();
  const score = calculateWorksheetScore(currentWsIndex);
  playCheerSound(score >= 12);
  resultBanner.scrollIntoView({ behavior: "smooth", block: "nearest" });
});

// Reset Active Worksheet
resetSheetBtn.addEventListener("click", () => {
  responses[currentWsIndex] = {};
  selfGrades[currentWsIndex] = {};
  checkedState = false;
  resultBanner.classList.add("hidden");
  renderWorksheet();
});

// Print Worksheet
printSheetBtn.addEventListener("click", () => {
  window.print();
});

// Initial Render
renderWorksheet();
