const form = document.querySelector("#quizForm");
const resetButton = document.querySelector("#resetButton");
const subjectResults = document.querySelector("#subjectResults");
const subjectCards = document.querySelector("#subjectCards");
const resultTitle = document.querySelector("#resultTitle");
const resultLead = document.querySelector("#resultLead");
const courseResult = document.querySelector("#courseResult");
const timeResult = document.querySelector("#timeResult");
const warnings = document.querySelector("#warnings");

const labels = ["得意", "やや得意", "ふつう", "やや苦手", "苦手"];

const subjects = [
  {
    name: "簿記論",
    type: "会計",
    calc: 5,
    theory: 1,
    hours: 4,
    solo: 3,
    work: ["tax_assistant", "accounting", "student"],
    tags: ["計算中心", "最初の王道", "演習量が命"],
    memo: "計算の体力を作る科目。理論暗記が苦手でも入りやすい一方、手を動かす時間はしっかり必要です。"
  },
  {
    name: "財務諸表論",
    type: "会計",
    calc: 2,
    theory: 4,
    hours: 3,
    solo: 3,
    work: ["tax_assistant", "accounting", "student", "career_change"],
    tags: ["理論あり", "簿記論と相性", "会計の土台"],
    memo: "会計理論と言葉の整理が重要。簿記論と並行すると理解がつながりやすいです。"
  },
  {
    name: "消費税法",
    type: "税法",
    calc: 3,
    theory: 3,
    hours: 3,
    solo: 3,
    work: ["tax_assistant", "accounting", "home"],
    tags: ["実務直結", "バランス型", "初税法候補"],
    memo: "計算と理論のバランス型。経理や会計事務所経験がある人は日常業務と結びつけやすいです。"
  },
  {
    name: "法人税法",
    type: "税法",
    calc: 4,
    theory: 4,
    hours: 5,
    solo: 2,
    work: ["tax_assistant", "accounting"],
    tags: ["選択必須候補", "重め", "実務価値大"],
    memo: "ボリュームは重いですが、実務との相性は強め。時間が取れる人、仕事で法人を触る人向きです。"
  },
  {
    name: "所得税法",
    type: "税法",
    calc: 4,
    theory: 4,
    hours: 5,
    solo: 2,
    work: ["tax_assistant", "career_change"],
    tags: ["選択必須候補", "個人税務", "重め"],
    memo: "法人税法と並ぶ選択必須候補。個人確定申告や資産税方面に関心がある人は納得感が出やすいです。"
  },
  {
    name: "相続税法",
    type: "税法",
    calc: 4,
    theory: 4,
    hours: 5,
    solo: 2,
    work: ["tax_assistant"],
    tags: ["資産税", "計算重め", "専門性"],
    memo: "計算も理論も手ごたえがあります。資産税実務を狙うなら価値は高いですが、初手では慎重に。"
  },
  {
    name: "国税徴収法",
    type: "税法",
    calc: 1,
    theory: 5,
    hours: 2,
    solo: 3,
    work: ["home", "student", "career_change"],
    tags: ["理論特化", "計算少なめ", "暗記勝負"],
    memo: "計算が苦手な人には救い。ただし理論暗記が苦手だと、なかなかの地獄味があります。"
  },
  {
    name: "事業税",
    type: "税法",
    calc: 4,
    theory: 3,
    hours: 3,
    solo: 2,
    work: ["tax_assistant", "accounting"],
    tags: ["地方税", "計算注意", "法人実務"],
    memo: "計算に抵抗がある人にはきつめ。法人税や地方税に触れている人は意味づけしやすいです。"
  },
  {
    name: "固定資産税",
    type: "税法",
    calc: 4,
    theory: 3,
    hours: 3,
    solo: 3,
    work: ["home", "career_change", "tax_assistant"],
    tags: ["地方税", "計算あり", "範囲は絞りやすい"],
    memo: "範囲は比較的絞りやすい一方、計算が苦手だと負担感が出ます。短期狙いでも演習時間は必要です。"
  },
  {
    name: "住民税",
    type: "税法",
    calc: 3,
    theory: 3,
    hours: 3,
    solo: 3,
    work: ["career_change", "home", "tax_assistant"],
    tags: ["地方税", "個人課税", "堅実型"],
    memo: "所得税の考え方と近い部分があり、個人課税に興味がある人向き。情報量の少なさは要注意です。"
  },
  {
    name: "酒税法",
    type: "税法",
    calc: 2,
    theory: 3,
    hours: 2,
    solo: 3,
    work: ["student", "home", "career_change"],
    tags: ["ミニ税法", "独特", "消費税と二択"],
    memo: "ボリュームを抑えたい人の候補。ただし実務直結感は人を選び、消費税法との同時選択制限があります。"
  }
];

function getFormData() {
  const data = new FormData(form);
  return {
    role: data.get("role"),
    hours: data.get("hours"),
    pace: data.get("pace"),
    calcResistance: Number(data.get("calc")),
    theoryResistance: Number(data.get("theory")),
    selfControl: Number(data.get("self")),
    context: data.getAll("context")
  };
}

function scoreSubject(subject, answers) {
  const hourMap = { low: 2, mid: 3, high: 4, very_high: 5 };
  const available = hourMap[answers.hours];
  let score = 72;

  score -= Math.max(0, subject.calc - (6 - answers.calcResistance)) * 9;
  score -= Math.max(0, subject.theory - (6 - answers.theoryResistance)) * 9;
  score -= Math.max(0, subject.hours - available) * 11;
  score += subject.work.includes(answers.role) ? 9 : -2;
  score += answers.pace === "aggressive" && subject.hours >= 4 ? 5 : 0;
  score += answers.pace === "gentle" && subject.hours <= 3 ? 7 : 0;
  score += answers.context.includes("busy_season") && subject.hours >= 5 ? -8 : 0;
  score += answers.context.includes("budget") && subject.solo >= 3 ? 4 : 0;

  return Math.max(28, Math.min(98, Math.round(score)));
}

function courseAdvice(answers) {
  if (answers.selfControl <= 2 && answers.context.includes("school_near")) {
    return "通学がおすすめです。通信で自由度を上げるより、教室・答練日・講師への質問で外側からペースを固定した方が続きます。心が弱い自覚があるなら、ここは課金で仕組みを買うところです。";
  }

  if (answers.selfControl <= 2) {
    return "通信ならライブ配信型か、質問・提出期限が強い講座を選びたいです。完全オンデマンドは後回しにしやすいので、週1回の締切をカレンダーに入れてください。";
  }

  if (answers.context.includes("budget") && answers.selfControl >= 4) {
    return "独学寄りも不可能ではありません。ただし初年度は簿記論・財務諸表論までにとどめ、模試や答練だけは外部サービスを使う方が迷子になりにくいです。";
  }

  if (answers.context.includes("family") || answers.context.includes("commute")) {
    return "通信が合いやすいです。講義は移動・家事の耳時間へ、机では計算と答案作成に集中する分業にすると時間の密度が上がります。";
  }

  return "通学でも通信でも戦えます。迷う場合は、初年度だけ質問しやすい講座を選び、2年目以降に通信へ寄せるのが堅実です。";
}

function timeAdvice(answers) {
  const base = {
    low: "平日は15分を2回、休日に90分を1回。新しい論点より、理論音読と計算1題の維持を優先してください。",
    mid: "平日3日を45分、休日に2から3時間。インプット日と演習日を分けると、仕事後でも崩れにくいです。",
    high: "平日60から90分、休日に半日。週の前半で講義、後半で問題、日曜に理論チェックの型が合います。",
    very_high: "毎日2から3時間を確保できます。重めの税法も候補に入り、答練復習まで当日中に回す設計ができます。"
  }[answers.hours];

  if (answers.context.includes("busy_season")) {
    return `${base} 繁忙期は点数を伸ばす時期ではなく落とさない時期、と割り切ると折れにくいです。`;
  }

  if (answers.context.includes("family")) {
    return `${base} 家族予定がある日は、朝・昼・夜のどこか一枠だけ死守するミニマム運用にしましょう。`;
  }

  return base;
}

function profileTitle(top, answers) {
  if (answers.calcResistance >= 4 && answers.theoryResistance <= 2) return "計算を避けて理論で勝つ型";
  if (answers.theoryResistance >= 4 && answers.calcResistance <= 2) return "手を動かして突破する計算型";
  if (answers.hours === "low") return "生活に乗せる省エネ設計型";
  if (top.name === "法人税法" || top.name === "所得税法") return "実務価値も取りにいく本格派";
  return `${top.name}から着地する安定型`;
}

function updateSliderOutputs() {
  form.querySelectorAll(".slider-list label").forEach((label) => {
    const input = label.querySelector("input");
    const output = label.querySelector("output");
    output.textContent = labels[Number(input.value) - 1];
  });
}

function renderResults() {
  updateSliderOutputs();
  const answers = getFormData();
  const ranked = subjects
    .map((subject) => ({ ...subject, score: scoreSubject(subject, answers) }))
    .sort((a, b) => b.score - a.score);
  const top = ranked[0];

  resultTitle.textContent = profileTitle(top, answers);
  resultLead.textContent = `今の条件だと、最初は「${top.name}」が一番なじみやすいです。2番手は「${ranked[1].name}」、3番手は「${ranked[2].name}」。無理に人気科目へ寄せるより、生活に乗る科目から勝ち筋を作りましょう。`;

  subjectResults.innerHTML = ranked.slice(0, 4).map((subject) => `
    <article class="result-item">
      <strong><span>${subject.name}</span><span>${subject.score}点</span></strong>
      <div class="score-bar" aria-hidden="true"><span style="width:${subject.score}%"></span></div>
      <p>${subject.memo}</p>
      <div class="tag-list">${subject.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    </article>
  `).join("");

  courseResult.textContent = courseAdvice(answers);
  timeResult.textContent = timeAdvice(answers);
  warnings.innerHTML = '公式上、税理士試験は会計学2科目と税法3科目で構成され、税法では所得税法または法人税法のいずれか1科目が必須です。また、消費税法と酒税法、住民税と事業税は選択制限があります。最新の制度は<a href="https://www.nta.go.jp/taxes/zeirishi/zeirishishiken/gaiyo/gaiyou.htm" target="_blank" rel="noreferrer">国税庁の公式情報</a>で確認してください。';
}

function renderSubjectCards() {
  subjectCards.innerHTML = subjects.map((subject) => `
    <article class="subject-card">
      <header>
        <h3>${subject.name}</h3>
        <span class="difficulty">${subject.type}</span>
      </header>
      <p>${subject.memo}</p>
      <div class="tag-list">${subject.tags.map((tag) => `<span class="tag">${tag}</span>`).join("")}</div>
    </article>
  `).join("");
}

form.addEventListener("input", renderResults);
form.addEventListener("change", renderResults);

resetButton.addEventListener("click", () => {
  form.reset();
  renderResults();
});

renderSubjectCards();
renderResults();
