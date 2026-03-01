/* ═══════════════════════════════════════════════════
   DSAdhyay — features.js
   1. Progress Tracking
   2. Bookmarks + Notes
   3. Quiz Engine
═══════════════════════════════════════════════════ */

// ─────────────────────────────────────────────
// STORAGE HELPERS
// ─────────────────────────────────────────────
const Store = {
  get: (key, fallback = null) => {
    try { const v = localStorage.getItem('dsadhyay_' + key); return v ? JSON.parse(v) : fallback; }
    catch { return fallback; }
  },
  set: (key, val) => {
    try { localStorage.setItem('dsadhyay_' + key, JSON.stringify(val)); } catch {}
  }
};

// ─────────────────────────────────────────────
// TOAST
// ─────────────────────────────────────────────
function showToast(msg, type = '') {
  let toast = document.getElementById('dsa-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'dsa-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.className = 'toast ' + type;
  void toast.offsetWidth;
  toast.classList.add('show');
  clearTimeout(toast._t);
  toast._t = setTimeout(() => toast.classList.remove('show'), 2500);
}

// ─────────────────────────────────────────────
// 1. PROGRESS TRACKING
// ─────────────────────────────────────────────
const TOPIC_SLUGS = [
  'variables', 'conditionals', 'loops', 'functions', 'dry-running', 'time-complexity'
];

const Progress = {
  getAll: () => Store.get('progress', {}),

  isDone: (slug) => !!Store.get('progress', {})[slug],

  markDone: (slug) => {
    const all = Progress.getAll();
    all[slug] = true;
    Store.set('progress', all);
  },

  markUndone: (slug) => {
    const all = Progress.getAll();
    delete all[slug];
    Store.set('progress', all);
  },

  countDone: () => Object.keys(Progress.getAll()).length,

  percent: () => Math.round((Progress.countDone() / TOPIC_SLUGS.length) * 100)
};

function getCurrentSlug() {
  const path = window.location.pathname;
  for (const slug of TOPIC_SLUGS) {
    if (path.includes(slug)) return slug;
  }
  return null;
}

function initProgress() {
  const slug = getCurrentSlug();
  if (!slug) return;

  // Inject "Mark as done" button into topic header
  const header = document.querySelector('.topic-header');
  if (header) {
    const isDone = Progress.isDone(slug);
    const btn = document.createElement('button');
    btn.className = 'progress-done-btn' + (isDone ? ' done' : '');
    btn.id = 'progress-done-btn';
    btn.innerHTML = `<span class="btn-icon">${isDone ? '✓' : '○'}</span> ${isDone ? 'Completed!' : 'Mark as done'}`;
    btn.onclick = () => toggleTopicDone(slug, btn);
    header.appendChild(btn);
  }

  // Update sidebar dots
  updateSidebarDots();

  // Update sidebar progress bar
  updateSidebarProgress();
}

function toggleTopicDone(slug, btn) {
  const wasDone = Progress.isDone(slug);
  if (wasDone) {
    Progress.markUndone(slug);
    btn.className = 'progress-done-btn';
    btn.innerHTML = '<span class="btn-icon">○</span> Mark as done';
    showToast('Marked as not done');
  } else {
    Progress.markDone(slug);
    btn.className = 'progress-done-btn done';
    btn.innerHTML = '<span class="btn-icon">✓</span> Completed!';
    showToast('Topic completed! 🎉', 'success');
  }
  updateSidebarDots();
  updateSidebarProgress();
}

function updateSidebarDots() {
  const done = Progress.getAll();
  document.querySelectorAll('.sidebar-nav a[data-slug]').forEach(link => {
    const slug = link.dataset.slug;
    const dot = link.querySelector('.progress-dot');
    if (done[slug]) {
      link.classList.add('topic-done');
      if (dot) dot.style.background = 'var(--success)';
    } else {
      link.classList.remove('topic-done');
      if (dot) dot.style.background = 'var(--rule)';
    }
  });
}

function updateSidebarProgress() {
  const pct = Progress.percent();
  const fill = document.querySelector('.sidebar-progress-fill');
  const text = document.querySelector('.sidebar-progress-text span:last-child');
  const countText = document.querySelector('.sidebar-progress-text span:first-child');
  if (fill) fill.style.width = pct + '%';
  if (text) text.textContent = pct + '%';
  if (countText) countText.textContent = `${Progress.countDone()} of ${TOPIC_SLUGS.length} done`;
}

// ─────────────────────────────────────────────
// 2. BOOKMARKS + NOTES
// ─────────────────────────────────────────────
const Bookmarks = {
  getAll: () => Store.get('bookmarks', []),
  isBookmarked: (slug) => Bookmarks.getAll().includes(slug),
  add: (slug) => {
    const all = Bookmarks.getAll();
    if (!all.includes(slug)) { all.push(slug); Store.set('bookmarks', all); }
  },
  remove: (slug) => {
    Store.set('bookmarks', Bookmarks.getAll().filter(s => s !== slug));
  }
};

const Notes = {
  get: (slug) => Store.get('note_' + slug, ''),
  set: (slug, text) => Store.set('note_' + slug, text),
  hasNote: (slug) => !!Store.get('note_' + slug, '').trim()
};

const TOPIC_NAMES = {
  'variables':       'Variables & Data Types',
  'conditionals':    'Conditionals',
  'loops':           'Loops',
  'functions':       'Functions',
  'dry-running':     'Dry Running Code',
  'time-complexity': 'Time Complexity'
};

function initBookmarkNotes() {
  const slug = getCurrentSlug();
  if (!slug) return;

  const isBookmarked = Bookmarks.isBookmarked(slug);
  const hasNote = Notes.hasNote(slug);
  const noteText = Notes.get(slug);

  // Find a good insertion point — after breadcrumb, before topic header
  const breadcrumb = document.querySelector('.breadcrumb');
  if (!breadcrumb) return;

  // ── Bookmark bar ──
  const bar = document.createElement('div');
  bar.className = 'bookmark-bar';
  bar.innerHTML = `
    <div class="bookmark-bar-left">
      <button class="bookmark-btn${isBookmarked ? ' bookmarked' : ''}" id="bookmark-btn" onclick="toggleBookmark()">
        ${isBookmarked ? '★' : '☆'} ${isBookmarked ? 'Bookmarked' : 'Bookmark'}
      </button>
      <button class="note-btn${hasNote ? ' has-note' : ''}" id="note-btn" onclick="toggleNotes()">
        📝 ${hasNote ? 'View Notes' : 'Add Notes'}
      </button>
    </div>
    <span style="font-family:var(--mono);font-size:0.72rem;color:var(--muted)">
      ${hasNote ? 'Note saved ·' : ''} Phase 0 · Topic
    </span>
  `;
  breadcrumb.after(bar);

  // ── Notes panel ──
  const panel = document.createElement('div');
  panel.className = 'notes-panel' + (false ? ' open' : '');
  panel.id = 'notes-panel';
  panel.innerHTML = `
    <div class="notes-panel-header">
      <span class="notes-panel-title">// My Notes — ${TOPIC_NAMES[slug] || slug}</span>
      <button class="notes-close" onclick="toggleNotes()">×</button>
    </div>
    <textarea class="notes-textarea" id="notes-textarea" placeholder="Write your own notes, examples, or questions here. They're saved automatically to your browser.">${noteText}</textarea>
    <div class="notes-footer">
      <span class="notes-char-count" id="notes-char-count">${noteText.length} chars</span>
      <div style="display:flex;align-items:center;gap:0.75rem">
        <span class="notes-saved-indicator" id="notes-saved-indicator">✓ Saved</span>
        <button class="notes-save-btn" onclick="saveNote()">Save Note</button>
      </div>
    </div>
  `;
  bar.after(panel);

  // Auto-save on input
  const textarea = document.getElementById('notes-textarea');
  if (textarea) {
    textarea.addEventListener('input', () => {
      document.getElementById('notes-char-count').textContent = textarea.value.length + ' chars';
      clearTimeout(textarea._saveTimer);
      textarea._saveTimer = setTimeout(() => saveNote(true), 1200);
    });
  }

  // Update sidebar bookmarks widget
  updateBookmarksWidget();
}

function toggleBookmark() {
  const slug = getCurrentSlug();
  if (!slug) return;
  const btn = document.getElementById('bookmark-btn');
  if (Bookmarks.isBookmarked(slug)) {
    Bookmarks.remove(slug);
    btn.className = 'bookmark-btn';
    btn.innerHTML = '☆ Bookmark';
    showToast('Bookmark removed');
  } else {
    Bookmarks.add(slug);
    btn.className = 'bookmark-btn bookmarked';
    btn.innerHTML = '★ Bookmarked';
    showToast('Bookmarked! ★', 'success');
  }
  updateBookmarksWidget();
}

function toggleNotes() {
  const panel = document.getElementById('notes-panel');
  if (!panel) return;
  const isOpen = panel.classList.contains('open');
  if (isOpen) {
    panel.classList.remove('open');
  } else {
    panel.classList.add('open');
    document.getElementById('notes-textarea')?.focus();
  }
}

function saveNote(auto = false) {
  const slug = getCurrentSlug();
  const textarea = document.getElementById('notes-textarea');
  if (!slug || !textarea) return;
  Notes.set(slug, textarea.value);
  const indicator = document.getElementById('notes-saved-indicator');
  const noteBtn = document.getElementById('note-btn');
  if (indicator) {
    indicator.classList.add('show');
    setTimeout(() => indicator.classList.remove('show'), 1800);
  }
  if (noteBtn) {
    const hasNote = !!textarea.value.trim();
    noteBtn.className = 'note-btn' + (hasNote ? ' has-note' : '');
    noteBtn.textContent = '📝 ' + (hasNote ? 'View Notes' : 'Add Notes');
  }
  if (!auto) showToast('Note saved ✓', 'success');
}

function updateBookmarksWidget() {
  const widget = document.getElementById('bookmarks-widget-list');
  if (!widget) return;
  const all = Bookmarks.getAll();
  if (all.length === 0) {
    widget.innerHTML = '<div class="bookmark-empty">No bookmarks yet</div>';
  } else {
    widget.innerHTML = all.map(slug => `
      <div class="bookmark-item" onclick="window.location.href='${slug}.html'">
        <span class="bookmark-item-icon">★</span>
        <span>${TOPIC_NAMES[slug] || slug}</span>
      </div>
    `).join('');
  }
}

// ─────────────────────────────────────────────
// 3. QUIZ ENGINE
// ─────────────────────────────────────────────
const QUIZZES = {
  'variables': [
    {
      q: "What is a variable?",
      options: ["A fixed value that never changes", "A named storage location in memory that holds a value", "A type of loop", "A function that returns data"],
      answer: 1,
      explanation: "A variable is a named container in memory. You give it a label (the name) and store a value inside it. When you need the value, you use the label."
    },
    {
      q: "In Python, which of these correctly creates a variable storing the number 20?",
      options: ["int age = 20", "age = 20", "var age = 20", "age := 20 (Python 3.7 walrus)"],
      answer: 1,
      explanation: "Python uses simple assignment — just write `name = value`. No type keyword needed. Python figures out the type automatically (dynamic typing)."
    },
    {
      q: "What data type would you use to store True or False?",
      options: ["int", "string", "boolean", "float"],
      answer: 2,
      explanation: "Boolean holds exactly two values — True or False. It's used for flags, conditions, and decision-making. In Python it's `bool`, in C/C++/Java it's `boolean` or `bool`."
    },
    {
      q: "What happens in C/C++/Java if you don't declare the type of a variable?",
      options: ["It works fine, the language figures it out", "You get a syntax error — type must be declared", "The variable defaults to int", "The program crashes at runtime"],
      answer: 1,
      explanation: "C, C++, and Java are statically typed — you MUST declare the type. Python is dynamically typed — it figures out the type automatically from the value you assign."
    },
    {
      q: "Which variable name follows good naming conventions for DSA?",
      options: ["x", "a", "maxElement", "TEMP1234"],
      answer: 2,
      explanation: "`maxElement` is descriptive and uses camelCase. Good variable names tell you what the variable stores. Single letters like `x` are only okay for loop counters or math-heavy formulas."
    }
  ],

  'conditionals': [
    {
      q: "What does an `if` statement do?",
      options: ["Repeats code multiple times", "Runs a block of code only if a condition is true", "Defines a function", "Stores a value in memory"],
      answer: 1,
      explanation: "An `if` statement evaluates a condition. If the condition is True, it runs the code block inside. If False, it skips it entirely."
    },
    {
      q: "What is the output of: `if 5 > 3: print('yes')`?",
      options: ["nothing", "yes", "no", "error"],
      answer: 1,
      explanation: "5 > 3 is True, so the condition passes and 'yes' is printed. Simple as that!"
    },
    {
      q: "When does the `else` block run?",
      options: ["Always", "When the if condition is True", "When the if condition is False", "Only when there's an error"],
      answer: 2,
      explanation: "`else` is the fallback — it runs only when the `if` condition evaluates to False. Exactly one of `if` or `else` will run — never both."
    },
    {
      q: "What does `elif` stand for?",
      options: ["else if", "end loop if", "elif is not a real keyword", "execute loop if"],
      answer: 0,
      explanation: "`elif` is Python's shorthand for 'else if'. It lets you chain multiple conditions. In C/C++/Java you'd write `else if` as two separate words."
    },
    {
      q: "What is the output?\n```\nx = 10\nif x > 20:\n    print('A')\nelif x > 5:\n    print('B')\nelse:\n    print('C')\n```",
      options: ["A", "B", "C", "B and C"],
      answer: 1,
      explanation: "x=10 is not > 20, so `if` fails. Then x=10 IS > 5, so `elif` runs and prints 'B'. Once a condition matches, the rest are skipped."
    }
  ],

  'loops': [
    {
      q: "What does `range(5)` generate?",
      options: ["1, 2, 3, 4, 5", "0, 1, 2, 3, 4, 5", "0, 1, 2, 3, 4", "1, 2, 3, 4"],
      answer: 2,
      explanation: "`range(5)` starts at 0 and stops BEFORE 5 — giving 0, 1, 2, 3, 4. The stop value is always excluded. This is the most common off-by-one trap."
    },
    {
      q: "What does `break` do inside a loop?",
      options: ["Skips the current iteration and continues", "Exits the loop completely", "Pauses the loop temporarily", "Resets the loop to the beginning"],
      answer: 1,
      explanation: "`break` is an emergency exit — the moment it executes, the loop stops entirely. Think of it as finding what you were searching for and stopping the search."
    },
    {
      q: "What does `continue` do?",
      options: ["Exits the loop", "Skips the rest of the current iteration and moves to the next", "Continues to the next function", "Repeats the current iteration"],
      answer: 1,
      explanation: "`continue` skips the remaining code in the current iteration and jumps to the next one. The loop itself keeps running — only that one step is skipped."
    },
    {
      q: "If the outer loop runs 3 times and inner loop runs 4 times, how many total iterations happen?",
      options: ["3", "4", "7", "12"],
      answer: 3,
      explanation: "In nested loops, the inner loop completes fully for each outer iteration. So it's 3 × 4 = 12 total iterations. This is why nested loops give O(N²) complexity."
    },
    {
      q: "When should you prefer a `while` loop over a `for` loop?",
      options: ["Always — while loops are more powerful", "When you're iterating over a list", "When you don't know how many times to repeat in advance", "When you need an index"],
      answer: 2,
      explanation: "Use `while` when the number of repetitions depends on a condition that changes at runtime — like waiting for user input, or running until a value is found."
    }
  ],

  'functions': [
    {
      q: "What is the primary purpose of a function?",
      options: ["To make code run faster", "To store data permanently", "To group reusable logic under a name so you don't repeat yourself", "To print output to the screen"],
      answer: 2,
      explanation: "Functions follow the DRY principle — Don't Repeat Yourself. Write the logic once, name it, and call it wherever needed. This makes code cleaner, readable, and easier to debug."
    },
    {
      q: "What is the difference between a parameter and an argument?",
      options: ["They are the same thing", "Parameter is in the function definition; argument is the actual value passed when calling", "Argument is in the definition; parameter is the value passed", "Parameters are only in Python"],
      answer: 1,
      explanation: "Parameter = the placeholder variable in the function definition (`def greet(name)`). Argument = the actual value you pass when calling it (`greet('Priya')`). Same concept, different names for definition vs. call."
    },
    {
      q: "What does a function without a `return` statement return in Python?",
      options: ["0", "Empty string", "None", "Error"],
      answer: 2,
      explanation: "In Python, if a function has no `return` statement (or just `return` with nothing), it returns `None`. In C/C++/Java, a `void` function returns nothing."
    },
    {
      q: "What is a local variable?",
      options: ["A variable created at the top of the file", "A variable that only exists inside the function it was created in", "A variable shared between all functions", "A variable stored in permanent memory"],
      answer: 1,
      explanation: "Local variables exist only within the function's scope. Once the function finishes executing, the variable is gone. This prevents accidental interference between functions."
    },
    {
      q: "What happens when you call a function before defining it in Python?",
      options: ["Python looks ahead and finds it", "You get a NameError — function not defined", "The function runs with default values", "Python creates an empty function"],
      answer: 1,
      explanation: "In Python, you must define a function before calling it. If you call `greet()` before writing `def greet():`, you'll get a `NameError`. C/C++ use forward declarations to solve this."
    }
  ],

  'dry-running': [
    {
      q: "What is dry running code?",
      options: ["Running code without an internet connection", "Tracing code mentally step-by-step, tracking all variable values", "Skipping the testing phase", "Running code with dummy data in an IDE"],
      answer: 1,
      explanation: "Dry running is executing code in your head or on paper — tracking every variable, every condition, every output line by line. It's how you understand what code actually does without running it."
    },
    {
      q: "What does a trace table help you do?",
      options: ["Speed up your code", "Organize variable states at each step of execution", "Find syntax errors automatically", "Write cleaner code"],
      answer: 1,
      explanation: "A trace table has one column per variable and one row per step. You fill in the value of each variable after each line executes. It makes complex logic easy to follow."
    },
    {
      q: "Why is dry running important for DSA?",
      options: ["It makes your code run faster", "It lets you skip writing tests", "It helps you understand algorithms before coding and catch bugs without running", "It's only useful for beginners"],
      answer: 2,
      explanation: "Before implementing a DSA algorithm, dry running lets you verify your logic on paper. In interviews, you often trace through code out loud — this skill is tested directly."
    },
    {
      q: "What is the correct order of steps in a dry run?",
      options: ["Start → Run all code → Check output", "Read condition → Update variable → Execute body", "Initialize variables → Execute line by line → Track all changes", "Guess the output → Check with compiler"],
      answer: 2,
      explanation: "Proper dry running: (1) Set initial variable values. (2) Execute each line one at a time. (3) Update every variable that changes. (4) Track output when print/return is hit."
    },
    {
      q: "What value does `result` have after this runs?\n`result = 0; for i in range(4): result += i`",
      options: ["4", "6", "10", "0"],
      answer: 1,
      explanation: "Trace it: result=0. i=0: result=0. i=1: result=1. i=2: result=3. i=3: result=6. range(4) gives 0,1,2,3. Sum = 0+1+2+3 = 6."
    }
  ],

  'time-complexity': [
    {
      q: "What does Big O notation measure?",
      options: ["The exact time in seconds an algorithm takes", "How the algorithm's runtime grows relative to input size", "The number of lines of code", "How much memory an algorithm uses"],
      answer: 1,
      explanation: "Big O describes how runtime GROWS as input size grows — not the exact time (which depends on hardware). O(n) means if input doubles, time roughly doubles. O(n²) means time quadruples."
    },
    {
      q: "Which is the fastest time complexity?",
      options: ["O(n)", "O(log n)", "O(1)", "O(n log n)"],
      answer: 2,
      explanation: "O(1) is constant time — the operation takes the same time regardless of input size. Accessing an array by index is O(1). It doesn't matter if the array has 10 or 10 million elements."
    },
    {
      q: "A single for loop through n elements has what time complexity?",
      options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
      answer: 2,
      explanation: "One loop through n elements = O(n) linear time. As the list doubles, the work doubles. This is the most common complexity you'll see in basic algorithms."
    },
    {
      q: "Two nested loops, each running n times, give what complexity?",
      options: ["O(n)", "O(2n)", "O(n log n)", "O(n²)"],
      answer: 3,
      explanation: "Two nested loops of size n each = n × n = O(n²) quadratic time. If n=100, that's 10,000 operations. If n=1000, that's 1,000,000. This is why nested loops often need optimization."
    },
    {
      q: "Which complexity grows the slowest (scales best)?",
      options: ["O(n²)", "O(n)", "O(log n)", "O(n log n)"],
      answer: 2,
      explanation: "O(log n) grows very slowly. When n=1,000,000, log₂(n) ≈ 20. Binary search is O(log n) — it halves the search space each step. This is why it's so efficient on large data."
    }
  ]
};

const QuizState = {
  current: null,
  questions: [],
  qIndex: 0,
  answers: [],
  selectedOption: null,
  answered: false
};

function initQuiz() {
  const slug = getCurrentSlug();
  if (!slug || !QUIZZES[slug]) return;

  const questions = QUIZZES[slug];
  QuizState.current = slug;
  QuizState.questions = questions;
  QuizState.qIndex = 0;
  QuizState.answers = [];
  QuizState.selectedOption = null;
  QuizState.answered = false;

  // Find insertion point — after the last content-block, before topic-nav
  const topicNav = document.querySelector('.topic-nav');
  if (!topicNav) return;

  const quizEl = document.createElement('div');
  quizEl.className = 'quiz-section';
  quizEl.id = 'quiz-section';
  quizEl.innerHTML = buildQuizHTML(questions, slug);
  topicNav.before(quizEl);

  renderQuestion(0);
}

function buildQuizHTML(questions, slug) {
  const prevScore = Store.get('quiz_score_' + slug, null);
  const scoreBadge = prevScore !== null
    ? `<span class="quiz-score-badge${prevScore === questions.length ? ' perfect' : ''}" id="quiz-score-badge">Best: ${prevScore}/${questions.length}</span>`
    : `<span class="quiz-score-badge" id="quiz-score-badge">Not attempted</span>`;

  return `
    <div class="quiz-header">
      <div class="quiz-header-left">
        <div class="quiz-label">// Self-Test</div>
        <div class="quiz-title">Quiz — ${TOPIC_NAMES[slug] || slug}</div>
      </div>
      ${scoreBadge}
    </div>
    <div class="quiz-body" id="quiz-body">
      <div class="quiz-progress-bar-wrap">
        <div class="quiz-progress-bar-fill" id="quiz-progress-fill" style="width:0%"></div>
      </div>
      ${questions.map((q, i) => buildQuestionHTML(q, i, questions.length)).join('')}
      <div class="quiz-results" id="quiz-results">
        <!-- dynamically filled by showQuizResults() -->
      </div>
    </div>
  `;
}

function buildQuestionHTML(q, i, total) {
  const keys = ['A', 'B', 'C', 'D'];
  const optionsHTML = q.options.map((opt, j) => `
    <div class="quiz-option" id="opt-${i}-${j}" onclick="selectOption(${i}, ${j})">
      <span class="quiz-option-key">${keys[j]}</span>
      <span>${opt}</span>
    </div>
  `).join('');

  return `
    <div class="quiz-question-block${i === 0 ? ' active' : ''}" id="question-${i}">
      <div class="quiz-q-header">
        <div class="quiz-q-num">${i + 1}</div>
        <div class="quiz-q-text">${q.q.replace(/\n```\n([\s\S]*?)\n```/, '<br><code style="font-family:var(--mono);font-size:0.82em;display:block;background:#1e1c1a;color:#c9c5c0;padding:0.75rem 1rem;border-radius:8px;margin-top:0.5rem;white-space:pre">$1</code>')}</div>
      </div>
      <div class="quiz-options" id="options-${i}">
        ${optionsHTML}
      </div>
      <div class="quiz-feedback" id="feedback-${i}"></div>
      <div class="quiz-controls">
        <span class="quiz-progress-text">Question ${i + 1} of ${total}</span>
        <div style="display:flex;gap:0.5rem">
          <button class="quiz-submit-btn" id="submit-${i}" onclick="submitAnswer(${i})" disabled>Check Answer</button>
          <button class="quiz-next-btn" id="next-${i}" onclick="nextQuestion(${i})">${i === total - 1 ? 'See Results →' : 'Next →'}</button>
        </div>
      </div>
    </div>
  `;
}

function renderQuestion(index) {
  document.querySelectorAll('.quiz-question-block').forEach((el, i) => {
    el.classList.toggle('active', i === index);
  });
  const pct = (index / QuizState.questions.length) * 100;
  const fill = document.getElementById('quiz-progress-fill');
  if (fill) fill.style.width = pct + '%';
}

function selectOption(qIndex, optIndex) {
  if (QuizState.answered && QuizState.qIndex === qIndex) return;
  QuizState.selectedOption = optIndex;

  document.querySelectorAll(`#options-${qIndex} .quiz-option`).forEach((el, i) => {
    el.classList.toggle('selected', i === optIndex);
  });

  const submitBtn = document.getElementById(`submit-${qIndex}`);
  if (submitBtn) submitBtn.disabled = false;
}

function submitAnswer(qIndex) {
  if (QuizState.selectedOption === null) return;
  QuizState.answered = true;

  const q = QuizState.questions[qIndex];
  const chosen = QuizState.selectedOption;
  const correct = q.answer;
  const isCorrect = chosen === correct;

  QuizState.answers.push({ chosen, correct, isCorrect });

  // Style options
  document.querySelectorAll(`#options-${qIndex} .quiz-option`).forEach((el, i) => {
    el.classList.add('locked');
    if (i === correct) el.classList.add('correct');
    else if (i === chosen && !isCorrect) el.classList.add('incorrect');
  });

  // Show feedback
  const fb = document.getElementById(`feedback-${qIndex}`);
  if (fb) {
    fb.className = `quiz-feedback show ${isCorrect ? 'correct-fb' : 'incorrect-fb'}`;
    fb.innerHTML = `${isCorrect ? '✓ Correct!' : '✗ Not quite.'} — ${q.explanation}`;
  }

  // Hide submit, show next
  const submitBtn = document.getElementById(`submit-${qIndex}`);
  const nextBtn = document.getElementById(`next-${qIndex}`);
  if (submitBtn) submitBtn.style.display = 'none';
  if (nextBtn) nextBtn.style.display = 'inline-block';
}

function nextQuestion(currentIndex) {
  const nextIndex = currentIndex + 1;
  QuizState.qIndex = nextIndex;
  QuizState.selectedOption = null;
  QuizState.answered = false;

  if (nextIndex >= QuizState.questions.length) {
    showQuizResults();
  } else {
    renderQuestion(nextIndex);
  }
}

function showQuizResults() {
  const total    = QuizState.questions.length;
  const correct  = QuizState.answers.filter(a => a.isCorrect).length;
  const wrong    = total - correct;
  const pct      = Math.round((correct / total) * 100);
  const slug     = QuizState.current;
  const keys     = ['A','B','C','D'];

  // ── grade + messaging ──
  let grade, gradeColor, gradeBg, headline, tagline;
  if (pct === 100) {
    grade = 'A+'; gradeColor = '#1a7f4b'; gradeBg = '#eaf5ef';
    headline = 'Perfect Score!';
    tagline  = 'Outstanding — you got every question right. You truly understand this topic.';
  } else if (pct >= 80) {
    grade = 'A'; gradeColor = '#1a7f4b'; gradeBg = '#eaf5ef';
    headline = 'Excellent!';
    tagline  = 'You have a strong grasp of this topic. Review the missed questions below.';
  } else if (pct >= 60) {
    grade = 'B'; gradeColor = '#b45309'; gradeBg = '#fef3cd';
    headline = 'Good Effort!';
    tagline  = 'You understand the basics. The breakdown below shows exactly where to improve.';
  } else if (pct >= 40) {
    grade = 'C'; gradeColor = '#c0392b'; gradeBg = '#fdf0ef';
    headline = 'Needs Practice';
    tagline  = 'Re-read the topic sections linked below, then retry. You\'ll get there.';
  } else {
    grade = 'D'; gradeColor = '#c0392b'; gradeBg = '#fdf0ef';
    headline = 'Keep Going!';
    tagline  = 'Go back through the full topic first, then come back to this quiz.';
  }

  // ── question-by-question report rows ──
  const reportRows = QuizState.questions.map((q, i) => {
    const ans = QuizState.answers[i];
    if (!ans) return '';
    const isCorrect  = ans.isCorrect;
    const chosenText = q.options[ans.chosen] || '—';
    const correctText= q.options[ans.correct];

    return `
      <div class="rc-row ${isCorrect ? 'rc-correct' : 'rc-wrong'}">
        <div class="rc-row-top">
          <span class="rc-badge ${isCorrect ? 'rc-badge-correct' : 'rc-badge-wrong'}">
            ${isCorrect ? '✓' : '✗'} Q${i+1}
          </span>
          <span class="rc-q-text">${q.q.replace(/\n```[\s\S]*?```/, ' [see code above]')}</span>
        </div>
        ${!isCorrect ? `
        <div class="rc-answers">
          <div class="rc-answer rc-your-answer">
            <span class="rc-answer-label">Your answer</span>
            <span class="rc-answer-key wrong-key">${keys[ans.chosen]}</span>
            <span class="rc-answer-text">${chosenText}</span>
          </div>
          <div class="rc-answer rc-right-answer">
            <span class="rc-answer-label">Correct answer</span>
            <span class="rc-answer-key right-key">${keys[ans.correct]}</span>
            <span class="rc-answer-text">${correctText}</span>
          </div>
        </div>
        ` : ''}
        <div class="rc-explanation">
          <span class="rc-exp-label">${isCorrect ? '💡 Why correct:' : '📖 Explanation:'}</span>
          ${q.explanation}
        </div>
      </div>
    `;
  }).join('');

  // ── build score arc SVG ──
  const radius  = 42;
  const circ    = 2 * Math.PI * radius;
  const offset  = circ - (pct / 100) * circ;

  const reportCard = `
    <div class="report-card">

      <!-- HEADER BAND -->
      <div class="rc-header" style="background:${gradeBg};border-bottom:2px solid ${gradeColor}22">
        <div class="rc-header-left">
          <div class="rc-topic-label">${TOPIC_NAMES[slug] || slug} · Self-Test Report</div>
          <div class="rc-headline" style="color:${gradeColor}">${headline}</div>
          <div class="rc-tagline">${tagline}</div>
          <div class="rc-meta-row">
            <span class="rc-meta-chip" style="background:${gradeColor}18;color:${gradeColor}">${correct} of ${total} correct</span>
            <span class="rc-meta-chip" style="background:#1a1512;color:#fff">${pct}% score</span>
            ${wrong > 0 ? `<span class="rc-meta-chip" style="background:#fdf0ef;color:#c0392b">${wrong} to review</span>` : ''}
          </div>
        </div>
        <div class="rc-grade-wrap">
          <svg class="rc-arc" width="110" height="110" viewBox="0 0 110 110">
            <circle cx="55" cy="55" r="${radius}" fill="none" stroke="#dedad3" stroke-width="8"/>
            <circle cx="55" cy="55" r="${radius}" fill="none"
              stroke="${gradeColor}" stroke-width="8"
              stroke-dasharray="${circ}" stroke-dashoffset="${offset}"
              stroke-linecap="round"
              transform="rotate(-90 55 55)"
              style="transition:stroke-dashoffset 1.2s cubic-bezier(.4,0,.2,1)"/>
            <text x="55" y="50" text-anchor="middle" font-family="'Source Serif 4',serif" font-size="22" font-weight="700" fill="${gradeColor}">${grade}</text>
            <text x="55" y="66" text-anchor="middle" font-family="'IBM Plex Mono',monospace" font-size="10" fill="#8a8077">${pct}%</text>
          </svg>
          <div class="rc-grade-label">Grade</div>
        </div>
      </div>

      <!-- SCORE STRIP -->
      <div class="rc-score-strip">
        <div class="rc-score-item">
          <div class="rc-score-num" style="color:#1a7f4b">${correct}</div>
          <div class="rc-score-lbl">Correct</div>
        </div>
        <div class="rc-score-divider"></div>
        <div class="rc-score-item">
          <div class="rc-score-num" style="color:#c0392b">${wrong}</div>
          <div class="rc-score-lbl">Incorrect</div>
        </div>
        <div class="rc-score-divider"></div>
        <div class="rc-score-item">
          <div class="rc-score-num" style="color:#1a56db">${total}</div>
          <div class="rc-score-lbl">Total</div>
        </div>
        <div class="rc-score-divider"></div>
        <div class="rc-score-item">
          <div class="rc-score-num" style="color:#8a8077">${pct}%</div>
          <div class="rc-score-lbl">Score</div>
        </div>
      </div>

      <!-- Q-BY-Q BREAKDOWN -->
      <div class="rc-breakdown-header">
        <span class="rc-breakdown-title">// Question-by-Question Breakdown</span>
        <span class="rc-breakdown-sub">${wrong === 0 ? 'All correct — great work!' : `${wrong} question${wrong>1?'s':''} need review`}</span>
      </div>
      <div class="rc-rows">
        ${reportRows}
      </div>

      <!-- ACTIONS -->
      <div class="rc-actions">
        <button class="quiz-retry-btn" onclick="retryQuiz()">↺ Try Again</button>
        ${pct === 100 ? `<button class="quiz-done-btn" onclick="markDoneFromQuiz()">✓ Mark Topic Done</button>` : `<button class="quiz-done-btn" onclick="quizDone()">Close</button>`}
      </div>
    </div>
  `;

  // ── inject & reveal ──
  document.querySelectorAll('.quiz-question-block').forEach(el => el.classList.remove('active'));
  const fill = document.getElementById('quiz-progress-fill');
  if (fill) fill.style.width = '100%';
  const results = document.getElementById('quiz-results');
  if (results) { results.innerHTML = reportCard; results.classList.add('show'); }

  // Animate arc after render
  setTimeout(() => {
    const arc = results?.querySelector('.rc-arc circle:last-child');
    if (arc) arc.style.strokeDashoffset = offset;
  }, 80);

  // Save best score
  const prev = Store.get('quiz_score_' + slug, -1);
  if (correct > prev) {
    Store.set('quiz_score_' + slug, correct);
    const badge = document.getElementById('quiz-score-badge');
    if (badge) {
      badge.textContent = `Best: ${correct}/${total}`;
      badge.className = 'quiz-score-badge' + (correct === total ? ' perfect' : '');
    }
  }

  // Scroll to report card
  results?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

function markDoneFromQuiz() {
  const slug = getCurrentSlug();
  const btn  = document.getElementById('progress-done-btn');
  if (slug && !Progress.isDone(slug)) {
    Progress.markDone(slug);
    if (btn) { btn.className = 'progress-done-btn done'; btn.innerHTML = '<span class="btn-icon">✓</span> Completed!'; }
    updateSidebarDots(); updateSidebarProgress();
  }
  showToast('Topic marked as done! 🎉', 'success');
  quizDone();
}

function retryQuiz() {
  const slug = QuizState.current;
  QuizState.qIndex = 0;
  QuizState.answers = [];
  QuizState.selectedOption = null;
  QuizState.answered = false;

  // Reset all question blocks
  document.querySelectorAll('.quiz-question-block').forEach(el => el.classList.remove('active'));
  document.querySelectorAll('.quiz-option').forEach(el => {
    el.className = 'quiz-option';
  });
  document.querySelectorAll('.quiz-feedback').forEach(el => el.className = 'quiz-feedback');
  document.querySelectorAll('[id^="submit-"]').forEach(btn => { btn.disabled = true; btn.style.display = ''; });
  document.querySelectorAll('[id^="next-"]').forEach(btn => { btn.style.display = 'none'; });
  document.getElementById('quiz-results')?.classList.remove('show');
  document.getElementById('quiz-progress-fill').style.width = '0%';

  renderQuestion(0);
}

function quizDone() {
  document.getElementById('quiz-section')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ─────────────────────────────────────────────
// INDEX PAGE — Progress Dashboard
// ─────────────────────────────────────────────
function initIndexProgress() {
  // Update topic rows with real progress
  document.querySelectorAll('.topic-row[data-slug]').forEach(row => {
    const slug = row.dataset.slug;
    const isDone = Progress.isDone(slug);
    const miniBar = row.querySelector('.topic-mini-fill');
    const ctaEl = row.querySelector('.topic-cta');

    if (isDone) {
      if (miniBar) { miniBar.style.width = '100%'; miniBar.classList.add('done'); }
      if (ctaEl) ctaEl.textContent = 'Done ✓';
    }
  });

  // Update stats bar
  const done = Progress.countDone();
  const pct = Progress.percent();
  const statEl = document.getElementById('overall-progress-stat');
  if (statEl) statEl.textContent = pct + '%';

  // If there's a hero card progress, update it
  document.querySelectorAll('.progress-item[data-slug]').forEach(item => {
    const slug = item.dataset.slug;
    const isDone = Progress.isDone(slug);
    const fill = item.querySelector('.progress-bar-fill');
    const count = item.querySelector('.progress-count');
    if (isDone) {
      if (fill) { fill.style.width = '100%'; fill.classList.add('done'); }
    }
  });
}

// ─────────────────────────────────────────────
// INIT — called on page load
// ─────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  const isIndex = !getCurrentSlug();

  if (isIndex) {
    initIndexProgress();
  } else {
    initProgress();
    initBookmarkNotes();
    initQuiz();
  }
});