export const initialState = {
  currentQuestion: 0,
  score: 0,
  selectedAnswer: "",
  timeLeft: 30,
  quizStatus: "not_started",
};

export const quizReducer = (
  state,
  action
) => {
  switch (action.type) {
    case "START_QUIZ":
      return {
        ...initialState,
        quizStatus: "active",
      };

    case "SELECT_ANSWER":
      return {
        ...state,
        selectedAnswer: action.payload,
      };

    case "ADD_SCORE":
      return {
        ...state,
        score: state.score + 1,
      };

    case "NEXT_QUESTION":
      return {
        ...state,
        currentQuestion:
          state.currentQuestion + 1,
        selectedAnswer: "",
        timeLeft: 30,
      };

    case "TICK_TIMER":
      return {
        ...state,
        timeLeft: state.timeLeft - 1,
      };

    case "COMPLETE":
      return {
        ...state,
        quizStatus: "completed",
      };

    case "RESTART":
      return initialState;

    default:
      return state;
  }
};