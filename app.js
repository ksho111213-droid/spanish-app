// スペイン語トレーニング アプリ本体
// 進捗は localStorage に保存されるため、ブラウザ/アプリを閉じても消えません。

const STORAGE_KEY = "esApp.progress.v2";
const MASTER_STREAK = 2; // 連続正解でこの回数に達したら「習得済み」扱い

const appEl = document.getElementById("app");
const resetBtn = document.getElementById("resetBtn");

/** progress[itemId] = { streak: number, status: 'new'|'learning'|'mastered', seen: number, correct: number } */
let progress = loadProgress();

let session = null; // 出題セッション状態

function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (e) {
    console.warn("進捗の読み込みに失敗しました", e);
    return {};
  }
}

function saveProgress() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
  } catch (e) {
    console.warn("進捗の保存に失敗しました", e);
  }
}

function getRecord(itemId) {
  if (!progress[itemId]) {
    progress[itemId] = { streak: 0, status: "new", seen: 0, correct: 0 };
  }
  return progress[itemId];
}

function allItems() {
  return CHAPTERS.flatMap((ch) => ch.items.map((it) => ({ ...it, chapterId: ch.id })));
}

function chapterStats(chapter) {
  let mastered = 0;
  chapter.items.forEach((it) => {
    const rec = progress[it.id];
    if (rec && rec.status === "mastered") mastered++;
  });
  return { mastered, total: chapter.items.length };
}

function overallStats() {
  const items = allItems();
  let mastered = 0;
  let learning = 0;
  items.forEach((it) => {
    const rec = progress[it.id];
    if (rec && rec.status === "mastered") mastered++;
    else if (rec && rec.status === "learning") learning++;
  });
  return { mastered, learning, total: items.length };
}

function reviewQueueItems() {
  return allItems().filter((it) => {
    const rec = progress[it.id];
    return rec && rec.status === "learning";
  });
}

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/* ---------------- Rendering ---------------- */

function render() {
  if (session) {
    renderQuiz();
  } else {
    renderHome();
  }
}

function renderHome() {
  const stats = overallStats();
  const pct = stats.total ? Math.round((stats.mastered / stats.total) * 100) : 0;
  const reviewCount = reviewQueueItems().length;

  let html = `
    <div class="overall-card">
      <h2>全体の進捗</h2>
      <div class="overall-numbers">
        <span class="big">${stats.mastered} / ${stats.total}</span>
        <span>${pct}% 習得</span>
      </div>
      <div class="progress-bar"><div style="width:${pct}%"></div></div>
    </div>
  `;

  if (reviewCount > 0) {
    html += `
      <div class="review-banner">
        <p>苦手な問題が <span class="count">${reviewCount}問</span> あります</p>
        <button class="btn btn-primary" id="reviewBtn" style="flex:none;">復習する</button>
      </div>
    `;
  }

  CHAPTERS.forEach((ch) => {
    const { mastered, total } = chapterStats(ch);
    const cpct = total ? Math.round((mastered / total) * 100) : 0;
    html += `
      <div class="chapter-card" data-chapter="${ch.id}">
        <div class="chapter-card-top">
          <h3>${ch.title}</h3>
          <span class="pct">${mastered}/${total}</span>
        </div>
        <p class="topics">${ch.topics}${ch.page ? ` <span style="opacity:0.7;">（教科書 ${ch.page}）</span>` : ""}</p>
        <div class="progress-bar"><div style="width:${cpct}%"></div></div>
      </div>
    `;
  });

  appEl.innerHTML = html;

  appEl.querySelectorAll(".chapter-card").forEach((el) => {
    el.addEventListener("click", () => {
      const id = Number(el.dataset.chapter);
      startChapter(id);
    });
  });

  const reviewBtn = document.getElementById("reviewBtn");
  if (reviewBtn) reviewBtn.addEventListener("click", startReview);
}

function startChapter(chapterId) {
  const chapter = CHAPTERS.find((c) => c.id === chapterId);
  session = {
    label: chapter.title,
    queue: shuffle(chapter.items),
    index: 0,
    showAnswer: false,
    showHint: false,
    correctCount: 0,
    wrongCount: 0
  };
  render();
}

function startReview() {
  const items = shuffle(reviewQueueItems());
  if (items.length === 0) return;
  session = {
    label: "苦手問題の復習",
    queue: items,
    index: 0,
    showAnswer: false,
    showHint: false,
    correctCount: 0,
    wrongCount: 0
  };
  render();
}

function renderQuiz() {
  const total = session.queue.length;

  if (session.index >= total) {
    appEl.innerHTML = `
      <div class="done-card">
        <h2>おつかれさまでした！</h2>
        <p>${session.label}</p>
        <div class="done-stats">
          <div><div class="num ok">${session.correctCount}</div><div>できた</div></div>
          <div><div class="num ng">${session.wrongCount}</div><div>もう一歩</div></div>
        </div>
        <button class="btn btn-primary" id="backHomeBtn">ホームに戻る</button>
      </div>
    `;
    document.getElementById("backHomeBtn").addEventListener("click", () => {
      session = null;
      render();
    });
    return;
  }

  const item = session.queue[session.index];
  const rec = getRecord(item.id);

  let hintHtml = "";
  if (session.showHint && item.hints.length > 0) {
    hintHtml = `
      <div class="hint-box">
        ヒント（単語）
        <ul>
          ${item.hints.map((h) => `<li>${h.jp} → ${h.es}</li>`).join("")}
        </ul>
      </div>
    `;
  }

  let answerHtml = "";
  let gradeButtons = "";
  if (session.showAnswer) {
    answerHtml = `
      <div class="answer-block">
        <p class="es-text">${item.es}</p>
      </div>
    `;
    gradeButtons = `
      <div class="btn-row" style="margin-top:16px;">
        <button class="btn btn-success" id="gradeOk">○ できた</button>
        <button class="btn btn-danger" id="gradeNg">✗ もう一度</button>
      </div>
    `;
  }

  const masteredBadge = rec.status === "mastered" ? `<span class="badge mastered">習得済み</span>` : rec.status === "learning" ? `<span class="badge">復習中</span>` : "";

  appEl.innerHTML = `
    <div class="quiz-topbar">
      <button class="back-btn" id="backBtn">← ホーム</button>
      <span class="quiz-progress-text">${session.index + 1} / ${total} — ${session.label}</span>
    </div>
    <div class="card">
      <p class="jp-text">${item.jp} ${masteredBadge}</p>
      ${hintHtml}
      ${answerHtml}
    </div>
    ${
      !session.showAnswer
        ? `<div class="btn-row">
            <button class="btn btn-secondary" id="hintBtn" ${item.hints.length === 0 ? "disabled" : ""}>ヒントを見る</button>
            <button class="btn btn-primary" id="showAnswerBtn">答えを見る</button>
          </div>`
        : gradeButtons
    }
  `;

  document.getElementById("backBtn").addEventListener("click", () => {
    session = null;
    render();
  });

  if (!session.showAnswer) {
    const hintBtn = document.getElementById("hintBtn");
    if (hintBtn) {
      hintBtn.addEventListener("click", () => {
        session.showHint = true;
        render();
      });
    }
    document.getElementById("showAnswerBtn").addEventListener("click", () => {
      session.showAnswer = true;
      render();
    });
  } else {
    document.getElementById("gradeOk").addEventListener("click", () => gradeAnswer(item, true));
    document.getElementById("gradeNg").addEventListener("click", () => gradeAnswer(item, false));
  }
}

function gradeAnswer(item, correct) {
  const rec = getRecord(item.id);
  rec.seen += 1;
  if (correct) {
    rec.correct += 1;
    rec.streak += 1;
    if (rec.streak >= MASTER_STREAK) {
      rec.status = "mastered";
    } else {
      rec.status = "learning";
    }
    session.correctCount += 1;
  } else {
    rec.streak = 0;
    rec.status = "learning";
    session.wrongCount += 1;
  }
  saveProgress();

  session.index += 1;
  session.showAnswer = false;
  session.showHint = false;
  render();
}

resetBtn.addEventListener("click", () => {
  if (confirm("学習の進捗をすべてリセットします。よろしいですか？")) {
    progress = {};
    saveProgress();
    session = null;
    render();
  }
});

render();
