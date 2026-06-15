import {
  useReducer,
  useEffect,
  useState,
} from "react";

import { questions } from "../data/questions";
import {
  quizReducer,
  initialState,
} from "../reducers/quizReducer";

import Timer from "./Timer";
import QuestionCard from "./QuestionCard";
import Results from "./Results";

function Quiz() {
  const [state, dispatch] =
    useReducer(
      quizReducer,
      initialState
    );

  const [totalTime, setTotalTime] =
    useState(0);
  const [bestScore, setBestScore] =
    useState(0);
  const [newRecord, setNewRecord] =
    useState(false);

  const current =
    questions[
      state.currentQuestion
    ];

  useEffect(() => {
    if (
      state.quizStatus !== "active"
    )
      return;

    const interval =
      setInterval(() => {
        dispatch({
          type: "TICK_TIMER",
        });

        setTotalTime(
          (prev) => prev + 1
        );
      }, 1000);

    return () =>
      clearInterval(interval);
  }, [state.quizStatus]);

  useEffect(() => {
    if (
      state.timeLeft <= 0 &&
      state.quizStatus === "active"
    ) {
      handleNext();
    }
  }, [state.timeLeft, state.quizStatus]);

  const handleNext = () => {
    if (
      state.selectedAnswer ===
      current.answer
    ) {
      dispatch({
        type: "ADD_SCORE",
      });
    }

    if (
      state.currentQuestion ===
      questions.length - 1
    ) {
      dispatch({
        type: "COMPLETE",
      });

      return;
    }

    dispatch({
      type: "NEXT_QUESTION",
    });
  };

  useEffect(() => {
    const storedHighScore =
      Number(
        localStorage.getItem(
          "highScore"
        ) || 0
      );
    setBestScore(storedHighScore);
  }, []);

  useEffect(() => {
    if (
      state.quizStatus ===
      "completed"
    ) {
      const storedHighScore =
        Number(
          localStorage.getItem(
            "highScore"
          ) || 0
        );

      if (state.score > storedHighScore) {
        localStorage.setItem(
          "highScore",
          state.score
        );
        setBestScore(state.score);
        setNewRecord(true);
      } else {
        setNewRecord(false);
      }
    }
  }, [state.quizStatus, state.score]);

  const startQuiz = () => {
    dispatch({ type: "START_QUIZ" });
    setTotalTime(0);
    setNewRecord(false);
  };

  const restartQuiz = () => {
    dispatch({ type: "RESTART" });
    setTotalTime(0);
    setNewRecord(false);
  };

  if (
    state.quizStatus ===
    "not_started"
  ) {
    return (
      <div className="mx-auto w-full rounded-[28px] border border-slate-200 bg-slate-50 p-6 shadow-xl shadow-slate-200/50 dark:border-slate-800 dark:bg-slate-950 dark:shadow-slate-950/30">
        <div className="space-y-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-violet-600">
              Ready to begin?
            </p>
            <h2 className="mt-2 text-2xl font-semibold text-slate-900 dark:text-slate-100">
              Start the quiz
            </h2>
          </div>

          <div className="rounded-3xl bg-white p-4 shadow-sm dark:bg-slate-900">
            <p className="text-sm text-slate-600 dark:text-slate-300">
              Highest score
            </p>
            <p className="mt-2 text-3xl font-semibold text-slate-900 dark:text-slate-100">
              {bestScore}/{questions.length}
            </p>
          </div>

          <button
            onClick={startQuiz}
            className="w-full rounded-3xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-95"
          >
            Start Quiz
          </button>
        </div>
      </div>
    );
  }

  if (
    state.quizStatus ===
    "completed"
  ) {
    return (
      <Results
        score={state.score}
        totalQuestions={
          questions.length
        }
        totalTime={totalTime}
        bestScore={bestScore}
        newRecord={newRecord}
        restart={restartQuiz}
      />
    );
  }

  const progress =
    ((state.currentQuestion + 1) /
      questions.length) *
    100;

  return (
    <div className="space-y-6">
      <div className="rounded-[32px] border border-slate-200 bg-white p-5 shadow-xl shadow-slate-200/40 dark:border-slate-800 dark:bg-slate-950 dark:shadow-slate-950/30">
        <div className="mb-5 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs uppercase tracking-[0.3em] text-violet-600">
              Question {state.currentQuestion + 1} of {questions.length}
            </p>
            <h2 className="mt-2 text-xl font-semibold text-slate-900 dark:text-slate-100">
              {current.question}
            </h2>
          </div>
          <Timer timeLeft={state.timeLeft} />
        </div>

        <div className="mb-5 h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-800">
          <div
            className="h-full rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-600 transition-all duration-300"
            style={{ width: `${progress}%` }}
          />
        </div>

        <QuestionCard
          question={current}
          selectedAnswer={
            state.selectedAnswer
          }
          onSelect={(answer) =>
            dispatch({
              type: "SELECT_ANSWER",
              payload: answer,
            })
          }
        />

        <button
          onClick={handleNext}
          className="mt-4 w-full rounded-3xl bg-gradient-to-r from-violet-600 to-fuchsia-600 px-6 py-4 text-sm font-semibold text-white shadow-lg shadow-violet-500/20 transition hover:opacity-95"
        >
          Next Question
        </button>
      </div>
    </div>
  );
}

export default Quiz;