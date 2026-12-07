const MAX_LIVES = 5;

function createInitialState() {
  return {
    phase: "ready",
    levelIndex: 0,
    questionIndex: 0,
    score: 0,
    lives: MAX_LIVES,
    elapsed: 0,
    history: [],
    lastResult: null,
    streak: 0,
    recoveryUsed: false,
  };
}

function startGame(previous) {
  return {
    ...createInitialState(),
    phase: "playing",
  };
}

function tick(state) {
  if (state.phase !== "playing") return state;
  return { ...state, elapsed: state.elapsed + 1 };
}

function currentQuestion(state, levels) {
  if (state.phase !== "playing") return null;
  return levels[state.levelIndex]?.questions[state.questionIndex] ?? null;
}

function recover(state) {
  const canRecover =
    !state.recoveryUsed &&
    state.phase === "playing" &&
    state.score >= 20 &&
    state.lives < MAX_LIVES;

  if (!canRecover) return state;

  return {
    ...state,
    score: state.score - 20,
    lives: state.lives + 1,
    recoveryUsed: true,
  };
}

function chooseAnswer(state, selectedIndex, levels) {
  if (state.phase !== "playing") return state;
  const q = currentQuestion(state, levels);
  if (!q) return state;

  const alreadyAnswered = state.history.some(
    (entry) => entry.questionId === q.id
  );
  if (alreadyAnswered) return state;

  const correct = selectedIndex === q.correct;
  const streak = correct ? state.streak + 1 : 0;
  const bonus = streak === 3 || streak === 6 || streak === 9 ? 5 : 0;
  const score = state.score + (correct ? 10 : 0) + bonus;
  const lives = Math.max(0, state.lives - (correct ? 0 : 1));

  const history = [
    ...state.history,
    {
      questionId: q.id,
      question: q.text,
      level: state.levelIndex + 1,
      levelName: levels[state.levelIndex].name,
      choiceIndex: selectedIndex,
      option: q.options[selectedIndex],
      correct,
      result: correct ? "Correcta" : "Incorrecta",
      scoreAfter: score,
    },
  ];

  const result = {
    ...state,
    score,
    lives,
    history,
    streak,
    lastResult: correct ? "correct" : "incorrect",
  };

  if (lives === 0) return { ...result, phase: "lost" };

  let nextLevelIndex = state.levelIndex;
  let nextQuestionIndex = state.questionIndex + 1;
  if (nextQuestionIndex >= levels[state.levelIndex].questions.length) {
    nextLevelIndex += 1;
    nextQuestionIndex = 0;
  }
  if (nextLevelIndex >= levels.length) {
    return {
      ...result,
      phase: "won",
      levelIndex: nextLevelIndex,
      questionIndex: nextQuestionIndex,
    };
  }
  return {
    ...result,
    levelIndex: nextLevelIndex,
    questionIndex: nextQuestionIndex,
  };
}

function getHistory(state) {
  return state.history;
}

module.exports = {
  MAX_LIVES,
  createInitialState,
  startGame,
  tick,
  currentQuestion,
  chooseAnswer,
  recover,
  getHistory,
};