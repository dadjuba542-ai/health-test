const questions = [
  "上下楼梯、爬个坡的时候，会觉得膝盖发软、发酸，不太使得上劲",
  "坐久了或站久了，刚起身那一下，关节会有点僵，不太好活动",
  "蹲下、起身、转身的时候，关节会发出“咔咔”的声音",
  "碰上阴雨天或者天气一转凉，关节就容易发酸、发沉，不太舒服",
  "走得久一点，或者活动多一点，关节就容易发酸、发胀、觉得累",
  "膝盖、脚踝或者胯部，平时会有点隐隐不舒服",
  "活动完以后，关节缓得比较慢，酸胀感不容易过去",
  "总觉得腿脚没以前有劲，走快一点、走远一点心里会发怵",
  "会感觉膝盖或者胯部没以前那么灵活，动作放不开",
  "有时候会觉得关节像“有点干”，动起来没那么顺",
];

const options = [
  { label: "没有这种情况", score: 10 },
  { label: "偶尔会这样", score: 7 },
  { label: "这阵子挺常见", score: 3 },
  { label: "基本就是这样", score: 0 },
];

const resultBands = [
  {
    min: 95,
    max: 100,
    age: "你的关节活力接近50-54岁状态",
    summary: "当前状态轻松，日常活动表现不错。",
    advice: [
      "继续保持散步、拉伸这类轻活动",
      "坐久站久了，记得每隔一会儿起身走两步",
      "上下楼、提重物时保持从容一点",
    ],
    reminderTitle: "轻松提醒",
    reminderParagraphs: [
      "整体状态不错，重点是保持现在的节奏，不用刻意加量。",
      "如果偶尔觉得一点点累，调整一下活动安排就好。",
    ],
  },
  {
    min: 90,
    max: 94,
    age: "你的关节活力接近55-59岁状态",
    summary: "整体状态不错，偶尔有一点小负担。",
    advice: [
      "日常活动可以继续，别一次久坐太久",
      "散步和拉伸可以作为固定习惯",
      "如果某些动作开始费力，就慢一点再做",
    ],
    reminderTitle: "轻度提醒",
    reminderParagraphs: [
      "状态还可以，主要是把小信号放在心上，不要让它越积越多。",
      "最近如果有一点酸胀，稍微休息一下通常就会好一些。",
    ],
  },
  {
    min: 85,
    max: 89,
    age: "你的关节活力接近60-64岁状态",
    summary: "关节开始出现轻微信号，平时多留意节奏。",
    advice: [
      "活动可以继续，但更适合分段进行",
      "久坐或久站后，记得给自己一点缓冲时间",
      "走路、上下楼时不要着急赶速度",
    ],
    reminderTitle: "留意提醒",
    reminderParagraphs: [
      "已经开始出现轻微信号了，平时别把节奏拉得太满。",
      "如果有些动作开始容易累，先把强度放低一点。",
    ],
  },
  {
    min: 75,
    max: 84,
    age: "你的关节活力接近65-69岁状态",
    summary: "活动量一大时，更容易感觉累或发酸。",
    advice: [
      "把活动拆成几段做，会比一口气撑到底更舒服",
      "走远路、爬坡、上下楼时尽量慢一点",
      "今天累了就早点停，不必勉强自己",
    ],
    reminderTitle: "关注提醒",
    reminderParagraphs: [
      "现在更容易出现累、酸、发沉这些感觉，说明身体在提醒你减一减速。",
      "这时候最要紧的是别逞强，给关节留一点恢复时间。",
    ],
  },
  {
    min: 65,
    max: 74,
    age: "你的关节活力接近70-74岁状态",
    summary: "近期关节负担感已经比较明显，适合慢一点、稳一点。",
    advice: [
      "连续走太久、站太久的安排，尽量打个折",
      "做动作时以稳为主，别突然用力",
      "如果今天已经觉得酸，就早点歇一歇",
    ],
    reminderTitle: "重点留意",
    reminderParagraphs: [
      "关节负担感已经比较明显，日常节奏适合放慢一点。",
      "如果这种不舒服经常出现，别一直拖着，早点和家人商量一下。",
    ],
  },
  {
    min: 55,
    max: 64,
    age: "你的关节活力接近75-79岁状态",
    summary: "灵活度和耐受度有些下降，平时更要注意劳逸搭配。",
    advice: [
      "更适合短一点、轻一点、分多次的活动",
      "上下楼、蹲起、提重物时尽量减量",
      "白天活动后，晚上给自己留足休息时间",
    ],
    reminderTitle: "较强提醒",
    reminderParagraphs: [
      "现在的关节已经比较容易受累，别把自己安排得太满。",
      "如果最近总是反复发酸发僵，建议尽快和家人一起留意。",
    ],
  },
  {
    min: 45,
    max: 54,
    age: "你的关节活力接近80-84岁状态",
    summary: "现在更容易累、酸、僵，日常活动建议分段进行。",
    advice: [
      "把每天的活动拆小一点，别一口气做太多",
      "走路、上下楼、蹲起这些动作都放慢节奏",
      "如果有不舒服，先歇一下再继续",
    ],
    reminderTitle: "明显提醒",
    reminderParagraphs: [
      "现在更容易累、酸、僵，说明关节已经在向你发信号了。",
      "如果近期一直这样，别总靠硬扛，早点让家人知道更稳妥。",
    ],
  },
  {
    min: 35,
    max: 44,
    age: "你的关节活力接近85-89岁状态",
    summary: "当前状态偏弱，活动时更适合放慢节奏。",
    advice: [
      "活动量先降下来，不舒服时先停一停",
      "上下楼、走远路、蹲起这些动作尽量少一点",
      "安排更轻松的日常节奏，别赶着做",
    ],
    reminderTitle: "重点提醒",
    reminderParagraphs: [
      "当前状态偏弱，日常活动最好更谨慎一点，别硬撑。",
      "如果这种情况已经持续一段时间，建议尽快和家人认真商量一下。",
    ],
  },
  {
    min: 0,
    max: 34,
    age: "你的关节活力接近90岁以上状态",
    summary: "最近的关节负担感比较重，日常更需要留意轻松活动。",
    advice: [
      "把今天的活动先放轻一点，别一次做太多",
      "上下楼、走路、蹲起时尽量慢慢来",
      "如果活动后明显不舒服，先停下来休息",
    ],
    reminderTitle: "强提醒",
    reminderParagraphs: [
      "最近的关节负担感比较重，说明已经不是小信号了，日常要更认真对待。",
      "如果已经影响到走路、上下楼、蹲起这些事，尽快和家人商量，必要时找专业人士看看更稳妥。",
    ],
  },
];

const state = {
  currentQuestion: 0,
  answers: Array(questions.length).fill(null),
};

const startScreen = document.querySelector("#startScreen");
const quizScreen = document.querySelector("#quizScreen");
const resultScreen = document.querySelector("#resultScreen");
const startButton = document.querySelector("#startButton");
const backToStartButton = document.querySelector("#backToStartButton");
const progressText = document.querySelector("#progressText");
const progressFill = document.querySelector("#progressFill");
const questionTitle = document.querySelector("#questionTitle");
const optionList = document.querySelector("#optionList");
const prevButton = document.querySelector("#prevButton");
const nextButton = document.querySelector("#nextButton");
const scoreValue = document.querySelector("#scoreValue");
const ageStatus = document.querySelector("#ageStatus");
const summaryText = document.querySelector("#summaryText");
const adviceList = document.querySelector("#adviceList");
const reminderTitle = document.querySelector("#reminderTitle");
const reminderBody = document.querySelector("#reminderBody");
const restartButton = document.querySelector("#restartButton");
const familyButton = document.querySelector("#familyButton");
const topShareButton = document.querySelector("#topShareButton");
const resultShareButton = document.querySelector("#resultShareButton");
const shareFeedback = document.querySelector("#shareFeedback");

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach((item) => {
    item.classList.toggle("is-active", item === screen);
  });
}

function renderQuestion() {
  const questionNumber = state.currentQuestion + 1;
  const selectedScore = state.answers[state.currentQuestion];
  progressText.textContent = `第 ${questionNumber} 题 / 共 ${questions.length} 题`;
  progressFill.style.width = `${(questionNumber / questions.length) * 100}%`;
  questionTitle.textContent = questions[state.currentQuestion];
  prevButton.disabled = state.currentQuestion === 0;
  nextButton.disabled = selectedScore === null;
  nextButton.textContent = state.currentQuestion === questions.length - 1 ? "查看结果" : "下一题";

  optionList.innerHTML = "";
  options.forEach((option) => {
    const button = document.createElement("button");
    button.className = "option-button";
    button.type = "button";
    button.textContent = option.label;
    button.classList.toggle("is-selected", selectedScore === option.score);
    button.addEventListener("click", () => {
      state.answers[state.currentQuestion] = option.score;
      renderQuestion();
    });
    optionList.append(button);
  });
}

function getScore() {
  return state.answers.reduce((sum, score) => sum + (score ?? 0), 0);
}

function getResultBand(score) {
  return resultBands.find((band) => score >= band.min && score <= band.max) ?? resultBands.at(-1);
}

function getResultColor(score) {
  if (score >= 85) {
    return { solid: "#07566a", soft: "rgba(7, 86, 106, 0.08)" };
  }
  if (score >= 65) {
    return { solid: "#0d7f68", soft: "rgba(13, 127, 104, 0.1)" };
  }
  if (score >= 55) {
    return { solid: "#b56500", soft: "rgba(181, 101, 0, 0.12)" };
  }
  if (score >= 45) {
    return { solid: "#c04412", soft: "rgba(192, 68, 18, 0.13)" };
  }
  if (score >= 35) {
    return { solid: "#a51616", soft: "rgba(165, 22, 22, 0.14)" };
  }
  return { solid: "#7f0000", soft: "rgba(127, 0, 0, 0.16)" };
}

function renderResult() {
  const score = getScore();
  const band = getResultBand(score);
  const resultColor = getResultColor(score);
  scoreValue.textContent = `${score}分`;
  ageStatus.textContent = band.age;
  summaryText.textContent = band.summary;
  adviceList.innerHTML = band.advice.map((item) => `<li>${item}</li>`).join("");
  reminderTitle.textContent = band.reminderTitle;
  reminderBody.innerHTML = band.reminderParagraphs.map((item) => `<p>${item}</p>`).join("");
  resultScreen.style.setProperty("--result-color", resultColor.solid);
  resultScreen.style.setProperty("--result-soft-color", resultColor.soft);
}

function getShareText() {
  const score = state.answers.some((answer) => answer !== null) ? getScore() : null;
  if (score === null) {
    return "我发现一个关节活力自测小游戏，10个日常小问题，1分钟看看现在的关节状态。";
  }

  const band = getResultBand(score);
  return `我刚做了关节活力自测，得了${score}分，${band.age}。你也来测测看。`;
}

async function shareTest() {
  const shareData = {
    title: "关节活力自测",
    text: getShareText(),
    url: window.location.href,
  };

  try {
    if (navigator.share) {
      await navigator.share(shareData);
      showShareFeedback("已打开分享面板");
      return;
    }

    await navigator.clipboard.writeText(`${shareData.text}\n${shareData.url}`);
    showShareFeedback("分享文案已复制");
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    showShareFeedback("当前浏览器不支持自动分享");
  }
}

function showShareFeedback(message) {
  shareFeedback.textContent = message;
  window.clearTimeout(showShareFeedback.timer);
  showShareFeedback.timer = window.setTimeout(() => {
    shareFeedback.textContent = "";
  }, 2200);
}

function resetTest() {
  state.currentQuestion = 0;
  state.answers = Array(questions.length).fill(null);
  renderQuestion();
}

startButton.addEventListener("click", () => {
  resetTest();
  showScreen(quizScreen);
});

backToStartButton.addEventListener("click", () => {
  showScreen(startScreen);
});

prevButton.addEventListener("click", () => {
  if (state.currentQuestion > 0) {
    state.currentQuestion -= 1;
    renderQuestion();
  }
});

nextButton.addEventListener("click", () => {
  if (state.answers[state.currentQuestion] === null) {
    return;
  }

  if (state.currentQuestion === questions.length - 1) {
    renderResult();
    showScreen(resultScreen);
    return;
  }

  state.currentQuestion += 1;
  renderQuestion();
});

restartButton.addEventListener("click", () => {
  resetTest();
  showScreen(quizScreen);
});

familyButton.addEventListener("click", () => {
  resetTest();
  showScreen(quizScreen);
});

topShareButton.addEventListener("click", shareTest);
resultShareButton.addEventListener("click", shareTest);

renderQuestion();
