// Class II English PA-3 Practice Studio
// Complete digitisation of Practice Worksheets 1, 2 & 3 (20 Marks each)

const WORKSHEETS = [
  {
    id: 1,
    title: "Practice Worksheet – 1",
    subtitle: "Periodic Assessment-3 Practice • Class II English • Max Marks: 20",
    picQuestions: [
      {
        num: 1,
        visual: "🐸 🐸",
        options: ["frog", "frogs"],
        answer: "frogs",
        explanation: "There are two frogs in the picture, so we use the plural word 'frogs'!"
      },
      {
        num: 2,
        visual: "⚽ ⚽ ⚽",
        options: ["ball", "balls"],
        answer: "balls",
        explanation: "There are three footballs, so the correct word is 'balls'!"
      },
      {
        num: 3,
        visual: "👕",
        options: ["shirt", "shirts"],
        answer: "shirt",
        explanation: "There is only one shirt, so we use the singular word 'shirt'!"
      }
    ],
    story: {
      title: "Kavi and the Football Match",
      text: "Kavi plays football with his friends every Saturday. Today, his team is playing against the Red team. At half-time, the score is 1-1. Kavi feels worried. Coach Sam gives a short pep talk. "Keep calm and play together," says Coach Sam. In the second half, Kavi dribbles the ball and passes it to Rohan. Rohan kicks the ball into the goal. Kavi's team wins the match 2-1. Everyone beams with joy."
    },
    storyQuestions: [
      {
        num: 4,
        prompt: "Who gives the pep talk to the team?",
        options: ["a. Kavi", "b. Coach Sam", "c. Rohan", "d. The Red team"],
        answer: "b. Coach Sam",
        explanation: "Coach Sam says, 'Keep calm and play together.'"
      },
      {
        num: 5,
        prompt: "What does Kavi do in the second half?",
        options: [
          "a. He goes home.",
          "b. He sits on the bench.",
          "c. He dribbles the ball and passes it.",
          "d. He throws the ball away."
        ],
        answer: "c. He dribbles the ball and passes it.",
        explanation: "In the second half, Kavi dribbles the ball and passes it to Rohan."
      },
      {
        num: 6,
        prompt: "Kavi's team loses the match. True or False?",
        options: ["a. True", "b. False"],
        answer: "b. False",
        explanation: "False! Kavi's team wins the match 2-1."
      }
    ],
    wordBank: ["opponents", "dribbling", "pep talk", "beamed"],
    fillBlanks: [
      {
        num: 7,
        prompt: "The players of the other team are called ____________________.",
        accepted: ["opponents"],
        displayAnswer: "opponents",
        explanation: "Opponents are the players on the opposing team."
      },
      {
        num: 8,
        prompt: "Moving the ball with small kicks is called ____________________.",
        accepted: ["dribbling"],
        displayAnswer: "dribbling",
        explanation: "Dribbling means moving the ball forward with small taps/kicks."
      },
      {
        num: 9,
        prompt: "Coach gave the team a ____________________ before the match.",
        accepted: ["pep talk", "peptalk"],
        displayAnswer: "pep talk",
        explanation: "A pep talk is a short encouraging speech before a game."
      },
      {
        num: 10,
        prompt: "Lindo ____________________ happily when his team won.",
        accepted: ["beamed"],
        displayAnswer: "beamed",
        explanation: "To beam means to smile very brightly and happily."
      }
    ],
    shortAnswers: [
      {
        num: 11,
        prompt: "What game does Yapo like to play?",
        marks: 2,
        keywords: ["football", "soccer", "play"],
        modelAnswer: "Yapo likes to play football."
      },
      {
        num: 12,
        prompt: "What sound does a frog make?",
        marks: 2,
        keywords: ["croak", "ribbit"],
        modelAnswer: "A frog makes a 'croak, croak' sound."
      },
      {
        num: 13,
        prompt: "Name two things you can do with a football.",
        marks: 2,
        keywords: ["kick", "pass", "dribble", "bounce", "roll", "throw"],
        modelAnswer: "We can kick, dribble, pass, or bounce a football. (Any two)"
      }
    ],
    scene: {
      cssClass: "",
      sky: "☁️ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ☁️ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ☀️",
      ground: "👦 &nbsp; 👧 &nbsp; ⚽ &nbsp; 👦 &nbsp; 👧",
      caption: "Children playing on a sunny green field"
    },
    sceneMcq: [
      {
        num: 14,
        prompt: "What are the children playing?",
        options: ["a. Cricket", "b. Football", "c. Tennis", "d. Hockey"],
        answer: "b. Football",
        explanation: "They are playing with footballs on the green grass."
      },
      {
        num: 15,
        prompt: "How many children can you see in the picture?",
        options: ["a. Two", "b. Three", "c. Four", "d. Five"],
        answer: "c. Four",
        explanation: "There are four children (two boys and two girls)."
      },
      {
        num: 16,
        prompt: "What is the weather like in the picture?",
        options: ["a. Rainy", "b. Snowy", "c. Sunny", "d. Windy"],
        answer: "c. Sunny",
        explanation: "The bright yellow sun shows it is a sunny day!"
      }
    ],
    sceneOpen: {
      num: 17,
      prompt: "Do you like playing football? Give one reason for your answer.",
      marks: 1,
      keywords: ["yes", "no", "fun", "exercise", "friends", "like", "healthy", "run"],
      modelAnswer: "Yes, I like playing football because it is fun and keeps me healthy and active. (Any clear personal reason)"
    }
  },
  {
    id: 2,
    title: "Practice Worksheet – 2",
    subtitle: "Periodic Assessment-3 Practice • Class II English • Max Marks: 20",
    picQuestions: [
      {
        num: 1,
        visual: "🐸",
        options: ["frog", "frogs"],
        answer: "frog",
        explanation: "There is only one frog, so we pick the singular word 'frog'!"
      },
      {
        num: 2,
        visual: "🐛 🐛 🐛",
        options: ["bug", "bugs"],
        answer: "bugs",
        explanation: "There are three bugs, so the plural word 'bugs' is correct!"
      },
      {
        num: 3,
        visual: "🏅 🏅",
        options: ["medal", "medals"],
        answer: "medals",
        explanation: "There are two medals, so we pick 'medals'!"
      }
    ],
    story: {
      title: "Fifi the Frog",
      text: "Fifi the frog lives in a bog near a big pond. It is a wet place with floating weeds. Every evening, Fifi sits on a weed and goes "croak, croak". Many bugs come to the weeds. Fifi catches the bugs and sups on them. Her friend Toto says, "You have a charming voice!" Fifi smiles happily."
    },
    storyQuestions: [
      {
        num: 4,
        prompt: "Where does Fifi live?",
        options: ["a. In a house", "b. In a bog near a pond", "c. In a tree", "d. In a school"],
        answer: "b. In a bog near a pond",
        explanation: "Fifi the frog lives in a bog near a big pond."
      },
      {
        num: 5,
        prompt: "What does Fifi sit on every evening?",
        options: ["a. A rock", "b. A boat", "c. A weed", "d. A bench"],
        answer: "c. A weed",
        explanation: "Every evening, Fifi sits on a floating weed and croaks."
      },
      {
        num: 6,
        prompt: "Toto says Fifi's voice is odd. True or False?",
        options: ["a. True", "b. False"],
        answer: "b. False",
        explanation: "False! Toto says, 'You have a charming voice!'"
      }
    ],
    wordBank: ["bog", "weed", "sup", "odd"],
    fillBlanks: [
      {
        num: 7,
        prompt: "A ____________________ is a wild plant.",
        accepted: ["weed"],
        displayAnswer: "weed",
        explanation: "A weed is a wild plant that grows on its own."
      },
      {
        num: 8,
        prompt: "A frog lives in a ____________________, an area of soft, wet ground.",
        accepted: ["bog"],
        displayAnswer: "bog",
        explanation: "A bog is a muddy, wet ground where frogs like to live."
      },
      {
        num: 9,
        prompt: "To ____________________ means to eat dinner.",
        accepted: ["sup"],
        displayAnswer: "sup",
        explanation: "'Sup' means to have supper or dinner."
      },
      {
        num: 10,
        prompt: "Something strange is ____________________.",
        accepted: ["odd"],
        displayAnswer: "odd",
        explanation: "'Odd' means unusual or strange."
      }
    ],
    shortAnswers: [
      {
        num: 11,
        prompt: "Why was Yapo sad after winning?",
        marks: 2,
        keywords: ["team", "alone", "friends", "pass", "together", "sad"],
        modelAnswer: "Yapo was sad because he did not play as a team / pass the ball to his friends."
      },
      {
        num: 12,
        prompt: "Where do frogs live?",
        marks: 2,
        keywords: ["water", "land", "pond", "bog", "wet"],
        modelAnswer: "Frogs live in wet places like bogs and ponds, both on land and in water."
      },
      {
        num: 13,
        prompt: "Who is Neeraj Chopra?",
        marks: 2,
        keywords: ["javelin", "athlete", "gold", "olympic", "india", "throw"],
        modelAnswer: "Neeraj Chopra is a famous Indian javelin thrower and Olympic gold medalist."
      }
    ],
    scene: {
      cssClass: "pond-scene",
      sky: "☁️ &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; 🦋 &nbsp; ☀️",
      ground: "🐛 &nbsp; 🐸 &nbsp; 🌿 &nbsp; 🐸 &nbsp; 🌿 &nbsp; 🐸",
      caption: "Three happy frogs in a sunny pond"
    },
    sceneMcq: [
      {
        num: 14,
        prompt: "Which animal can you see in the picture?",
        options: ["a. Fish", "b. Frog", "c. Duck", "d. Rabbit"],
        answer: "b. Frog",
        explanation: "There are green frogs sitting in the pond!"
      },
      {
        num: 15,
        prompt: "How many frogs can you see in the picture?",
        options: ["a. One", "b. Two", "c. Three", "d. Four"],
        answer: "c. Three",
        explanation: "Count them: one, two, three frogs!"
      },
      {
        num: 16,
        prompt: "What is the weather like in the picture?",
        options: ["a. Rainy", "b. Snowy", "c. Sunny", "d. Windy"],
        answer: "c. Sunny",
        explanation: "The bright sun is shining in the blue sky."
      }
    ],
    sceneOpen: {
      num: 17,
      prompt: "Do you like frogs? Give one reason for your answer.",
      marks: 1,
      keywords: ["yes", "no", "cute", "jump", "green", "bugs", "croak"],
      modelAnswer: "Yes, I like frogs because they are cute, can jump high, and eat harmful bugs. (Any clear reason)"
    }
  },
  {
    id: 3,
    title: "Practice Worksheet – 3",
    subtitle: "Periodic Assessment-3 Practice • Class II English • Max Marks: 20",
    picQuestions: [
      {
        num: 1,
        visual: "🏅 🏅 🏅",
        options: ["medal", "medals"],
        answer: "medals",
        explanation: "There are three medals, so the plural word 'medals' is right!"
      },
      {
        num: 2,
        visual: "🏆",
        options: ["trophy", "trophies"],
        answer: "trophy",
        explanation: "There is just one trophy, so we choose 'trophy'!"
      },
      {
        num: 3,
        visual: "⚽",
        options: ["ball", "balls"],
        answer: "ball",
        explanation: "There is one football, so 'ball' is correct!"
      }
    ],
    story: {
      title: "Asha, the Young Athlete",
      text: "Asha is a young athlete. She is the captain of her school team. On Sports Day, she wears her green jersey with the school logo. Before the race, her coach pats her on the back. Asha runs very fast and wins the race. She grabs the gold medal and smiles. Her team claps for her."
    },
    storyQuestions: [
      {
        num: 4,
        prompt: "What does Asha wear on Sports Day?",
        options: ["a. A blue cap", "b. A green jersey", "c. A red scarf", "d. A white coat"],
        answer: "b. A green jersey",
        explanation: "Asha wears her green jersey with the school logo."
      },
      {
        num: 5,
        prompt: "Who pats Asha on the back?",
        options: ["a. Her coach", "b. Her mother", "c. Her friend", "d. Her teacher"],
        answer: "a. Her coach",
        explanation: "Before the race, her coach pats her on the back."
      },
      {
        num: 6,
        prompt: "Asha loses the race. True or False?",
        options: ["a. True", "b. False"],
        answer: "b. False",
        explanation: "False! Asha runs very fast and wins the race."
      }
    ],
    wordBank: ["logo", "grab", "pat", "spin"],
    fillBlanks: [
      {
        num: 7,
        prompt: "A ____________________ is a small picture.",
        accepted: ["logo"],
        displayAnswer: "logo",
        explanation: "A logo is a small symbol or picture for a school or team."
      },
      {
        num: 8,
        prompt: "To ____________________ is to turn around quickly.",
        accepted: ["spin"],
        displayAnswer: "spin",
        explanation: "Spin means to turn around and around fast."
      },
      {
        num: 9,
        prompt: "To ____________________ means to tap gently with an open hand.",
        accepted: ["pat"],
        displayAnswer: "pat",
        explanation: "A gentle tap on the back or head is called a pat."
      },
      {
        num: 10,
        prompt: "To ____________________ means to take or hold something quickly.",
        accepted: ["grab"],
        displayAnswer: "grab",
        explanation: "To grab means to snatch or hold something quickly."
      }
    ],
    shortAnswers: [
      {
        num: 11,
        prompt: "What advice did Coach Tazi give?",
        marks: 2,
        keywords: ["team", "pass", "together", "calm", "share", "play"],
        modelAnswer: "Coach Tazi advised the players to stay calm, pass the ball, and play together as a team."
      },
      {
        num: 12,
        prompt: "What do frogs eat?",
        marks: 2,
        keywords: ["bug", "insect", "flies", "mosquito"],
        modelAnswer: "Frogs eat bugs, flies, and other small insects."
      },
      {
        num: 13,
        prompt: "What is the lesson of the story "The Team Player"?",
        marks: 2,
        keywords: ["team", "together", "share", "win", "help", "friends"],
        modelAnswer: "Working and playing together as a team brings true happiness and success."
      }
    ],
    scene: {
      cssClass: "track-scene",
      sky: "🚩 &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; ☀️",
      ground: "🏃 &nbsp; 🏃 &nbsp; 🏃 &nbsp;&nbsp; 🏆",
      caption: "Three children running a race towards a golden trophy"
    },
    sceneMcq: [
      {
        num: 14,
        prompt: "What are the children doing?",
        options: ["a. Swimming", "b. Dancing", "c. Running a race", "d. Sleeping"],
        answer: "c. Running a race",
        explanation: "They are running on a race track towards the trophy!"
      },
      {
        num: 15,
        prompt: "How many children are running?",
        options: ["a. One", "b. Two", "c. Three", "d. Four"],
        answer: "c. Three",
        explanation: "There are three runners on the track."
      },
      {
        num: 16,
        prompt: "What prize can you see in the picture?",
        options: ["a. A book", "b. A trophy", "c. A bag", "d. A kite"],
        answer: "b. A trophy",
        explanation: "A shining golden trophy is waiting at the finish line!"
      }
    ],
    sceneOpen: {
      num: 17,
      prompt: "Which sport do you like the most? Give one reason for your answer.",
      marks: 1,
      keywords: ["like", "because", "fun", "play", "friends", "healthy", "run", "sport"],
      modelAnswer: "I like badminton / football / swimming because it is fun and keeps me fit and happy. (Any clear personal answer)"
    }
  }
];

let activeWs = 0;
let parentKeyOn = false;
let isChecked = false;
const responses = [{}, {}, {}];
const selfMarks = [{}, {}, {}];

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

function playDing(good = true) {
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const notes = good ? [523.25, 659.25, 783.99] : [440, 523.25];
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
    .replace(/[^a-z0-9\s]/g, "")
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
  const resp = responses[activeWs];
  const marks = selfMarks[activeWs];

  const html = `
    <div class="paper-header">
      <div class="paper-badges">
        <span class="paper-badge">Class II</span>
        <span class="paper-badge">Subject: English</span>
        <span class="paper-badge">Max Marks: 20M</span>
      </div>
      <h2>${ws.title}</h2>
      <p class="paper-sub">${ws.subtitle}</p>
    </div>

    <!-- SECTION A -->
    <div class="sec-group">
      <div class="sec-banner">
        <span>SECTION – A (Objective Type)</span>
        <span>10 Marks</span>
      </div>

      <div class="sub-title">
        <span>I. Look at the picture. Tap the correct word.</span>
        <span class="marks-pill">3 × 1M = 3M</span>
      </div>
      ${ws.picQuestions.map(q => renderChoiceCard(q, resp, q.visual)).join("")}

      <div class="sub-title">
        <span>II. Read the story and tick the correct answer.</span>
        <span class="marks-pill">3 × 1M = 3M</span>
      </div>
      <div class="story-card">
        <h4>📖 ${ws.story.title}</h4>
        <p>${ws.story.text}</p>
      </div>
      ${ws.storyQuestions.map(q => renderChoiceCard(q, resp, null)).join("")}

      <div class="sub-title">
        <span>III. Fill in the blanks with the correct word from the box.</span>
        <span class="marks-pill">4 × 1M = 4M</span>
      </div>
      <div class="word-bank">
        <span class="wb-label">Word Box:</span>
        ${ws.wordBank.map(w => `<span class="wb-chip">${w}</span>`).join("")}
      </div>
      ${ws.fillBlanks.map(q => renderFillCard(q, resp)).join("")}
    </div>

    <!-- SECTION B -->
    <div class="sec-group">
      <div class="sec-banner">
        <span>SECTION – B (Short Answers)</span>
        <span>6 Marks</span>
      </div>
      <div class="sub-title">
        <span>IV. Answer the following questions.</span>
        <span class="marks-pill">3 × 2M = 6M</span>
      </div>
      ${ws.shortAnswers.map(q => renderOpenCard(q, resp, marks)).join("")}
    </div>

    <!-- SECTION C -->
    <div class="sec-group">
      <div class="sec-banner">
        <span>SECTION – C (Picture Based)</span>
        <span>4 Marks</span>
      </div>
      <div class="sub-title">
        <span>V. Look at the picture and answer the questions.</span>
        <span class="marks-pill">4 × 1M = 4M</span>
      </div>
      <div class="scene-box ${ws.scene.cssClass}">
        <div class="scene-sky">${ws.scene.sky}</div>
        <div class="scene-ground">${ws.scene.ground}</div>
        <span class="scene-caption">${ws.scene.caption}</span>
      </div>
      ${ws.sceneMcq.map(q => renderChoiceCard(q, resp, null)).join("")}
      ${renderOpenCard(ws.sceneOpen, resp, marks)}
    </div>
  `;

  worksheetSheet.innerHTML = html;
  bindInputs();
  refreshTotalStars();
}

function renderChoiceCard(q, resp, visualHtml) {
  const chosen = resp[q.num];
  let cls = "";
  let fb = "";

  if (isChecked) {
    if (chosen === q.answer) {
      cls = "correct";
      fb = `<div class="fb-line ok">✅ Awesome! ${q.explanation}</div>`;
    } else {
      cls = "incorrect";
      fb = `<div class="fb-line err">💡 Correct answer: <strong>${q.answer}</strong>. ${q.explanation}</div>`;
    }
  } else if (parentKeyOn) {
    fb = `<div class="model-box">🔑 <strong>Answer Key:</strong> ${q.answer}</div>`;
  }

  return `
    <div class="q-box ${cls}">
      ${visualHtml ? `<div class="pic-display">${visualHtml}</div>` : ""}
      <div class="q-prompt"><span class="q-badge">${q.num}</span> ${q.prompt || "Choose the correct word for the picture:"}</div>
      <div class="choices-row">
        ${q.options
          .map(
            opt =>
              `<button type="button" class="opt-btn ${chosen === opt ? "selected" : ""}" data-choice-q="${q.num}" data-val="${escapeHtml(opt)}">${opt}</button>`
          )
          .join("")}
      </div>
      ${fb}
    </div>
  `;
}

function renderFillCard(q, resp) {
  const val = resp[q.num] || "";
  const norm = cleanStr(val);
  const ok = q.accepted.some(acc => norm === cleanStr(acc));
  let cls = "";
  let fb = "";

  if (isChecked) {
    if (ok) {
      cls = "correct";
      fb = `<div class="fb-line ok">✅ Great spelling! ${q.explanation}</div>`;
    } else {
      cls = "incorrect";
      fb = `<div class="fb-line err">💡 Correct word: <strong>${q.displayAnswer}</strong>. ${q.explanation}</div>`;
    }
  } else if (parentKeyOn) {
    fb = `<div class="model-box">🔑 <strong>Answer Key:</strong> ${q.displayAnswer}</div>`;
  }

  return `
    <div class="q-box ${cls}">
      <div class="q-prompt"><span class="q-badge">${q.num}</span> ${q.prompt}</div>
      <input type="text" class="blank-input" data-fill-q="${q.num}" value="${escapeHtml(val)}" placeholder="Type word from the box..." />
      ${fb}
    </div>
  `;
}

function renderOpenCard(q, resp, marks) {
  const val = resp[q.num] || "";
  const curMark = marks[q.num];
  const maxM = q.marks;
  const showModel = isChecked || parentKeyOn;
  const markBtns = [];
  for (let m = maxM; m >= 0; m--) markBtns.push(m);

  return `
    <div class="q-box ${isChecked ? "review-mode" : ""}">
      <div class="q-prompt">
        <span class="q-badge">${q.num}</span> ${q.prompt}
        <span class="marks-pill">${maxM} ${maxM === 1 ? "Mark" : "Marks"}</span>
      </div>
      <textarea class="answer-textarea" rows="2" data-open-q="${q.num}" placeholder="Write your answer neatly here...">${escapeHtml(val)}</textarea>
      ${
        showModel
          ? `<div class="model-box">
              <strong>📘 Model Answer:</strong> ${q.modelAnswer}
              ${
                isChecked
                  ? `<div class="grade-bar">
                      <span><strong>Self / Parent Score:</strong></span>
                      ${markBtns
                        .map(
                          m =>
                            `<button type="button" class="grade-chip ${curMark === m ? "active" : ""}" data-mark-q="${q.num}" data-mark-val="${m}">${m} / ${maxM}</button>`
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
  document.querySelectorAll("[data-choice-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      responses[activeWs][Number(btn.dataset.choiceQ)] = btn.dataset.val;
      renderSheet();
    });
  });

  document.querySelectorAll("[data-fill-q]").forEach(inp => {
    inp.addEventListener("input", () => {
      responses[activeWs][Number(inp.dataset.fillQ)] = inp.value;
    });
  });

  document.querySelectorAll("[data-open-q]").forEach(area => {
    area.addEventListener("input", () => {
      responses[activeWs][Number(area.dataset.openQ)] = area.value;
    });
  });

  document.querySelectorAll("[data-mark-q]").forEach(btn => {
    btn.addEventListener("click", () => {
      selfMarks[activeWs][Number(btn.dataset.markQ)] = Number(btn.dataset.markVal);
      renderSheet();
      showScoreBanner();
    });
  });
}

function computeScore(wsIdx) {
  const ws = WORKSHEETS[wsIdx];
  const resp = responses[wsIdx];
  const marks = selfMarks[wsIdx];
  let total = 0;

  ws.picQuestions.forEach(q => { if (resp[q.num] === q.answer) total += 1; });
  ws.storyQuestions.forEach(q => { if (resp[q.num] === q.answer) total += 1; });
  ws.fillBlanks.forEach(q => {
    const norm = cleanStr(resp[q.num] || "");
    if (q.accepted.some(acc => norm === cleanStr(acc))) total += 1;
  });
  ws.sceneMcq.forEach(q => { if (resp[q.num] === q.answer) total += 1; });

  [...ws.shortAnswers, ws.sceneOpen].forEach(q => {
    if (typeof marks[q.num] === "number") {
      total += marks[q.num];
    } else if (isChecked && wsIdx === activeWs) {
      const norm = cleanStr(resp[q.num] || "");
      const hits = q.keywords.filter(kw => norm.includes(kw)).length;
      const est = hits >= 2 ? q.marks : hits === 1 ? Math.max(1, Math.floor(q.marks / 2)) : 0;
      marks[q.num] = est;
      total += est;
    }
  });

  return total;
}

function refreshTotalStars() {
  let sum = 0;
  WORKSHEETS.forEach((_, idx) => { sum += computeScore(idx); });
  totalStarsEl.textContent = sum;
}

function showScoreBanner() {
  const sc = computeScore(activeWs);
  const name = (document.getElementById("studentName").value || "Superstar").trim();
  const icon = sc >= 17 ? "🏆" : sc >= 12 ? "🌟" : "💪";
  scoreBanner.classList.remove("hidden");
  scoreBanner.innerHTML = `
    <h3>${icon} Wonderful Job, ${escapeHtml(name)}! Score: ${sc} / 20 Marks</h3>
    <p>You earned ${sc} Stars on ${WORKSHEETS[activeWs].title}! Review any highlighted hints above or confirm written marks with a parent.</p>
  `;
  refreshTotalStars();
}

// Switch worksheet tabs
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

// Reset active worksheet
resetBtn.addEventListener("click", () => {
  responses[activeWs] = {};
  selfMarks[activeWs] = {};
  isChecked = false;
  scoreBanner.classList.add("hidden");
  renderSheet();
});

// Print worksheet
printBtn.addEventListener("click", () => window.print());

// Initial render
renderSheet();
