
import { useState, useEffect } from "react";
import "./App.css";

const questions = [
  {
    question: "Which language is used with React?",
    options: ["Java", "JavaScript", "Python", "C++"],
    answer: "JavaScript"
  },
  {
    question: "Which hook is used to manage state?",
    options: ["useEffect", "useState", "useRef", "useMemo"],
    answer: "useState"
  },
  {
    question: "What is JSX?",
    options: [
      "Java Syntax Extension",
      "JavaScript XML",
      "Java Extra",
      "JSON XML"
    ],
    answer: "JavaScript XML"
  },
  {
    question: "Which method is used to render lists?",
    options: ["filter()", "reduce()", "map()", "find()"],
    answer: "map()"
  },
  {
    question: "Which command creates a Vite project?",
    options: [
      "npm start react",
      "npm create vite",
      "node create react",
      "react install"
    ],
    answer: "npm create vite"
  }
];

function App() {

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);

  // Timer state
  const [timeLeft, setTimeLeft] = useState(15);

  const question = questions[currentQuestion];

  // Countdown timer
  useEffect(() => {

    if (showResult || selectedAnswer !== null) {
      return;
    }

    if (timeLeft === 0) {
      return;
    }

    const timer = setTimeout(() => {
      setTimeLeft(prev => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);

  }, [timeLeft, showResult, selectedAnswer]);

  // Handle answer selection
  const handleAnswer = (option) => {

    if (selectedAnswer !== null) return;

    setSelectedAnswer(option);

    if (option === question.answer) {
      setScore(prev => prev + 1);
    }
  };

  // Next question
  const handleNext = () => {

    if (currentQuestion + 1 < questions.length) {

      setCurrentQuestion(prev => prev + 1);
      setSelectedAnswer(null);
      setTimeLeft(15);

    } else {

      setShowResult(true);

    }
  };

  // Restart quiz
  const handleRestart = () => {

    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setTimeLeft(15);
    setShowResult(false);

  };

  return (
    <div className="app">

      <div className="quiz-container">

        {showResult ? (

          <div className="result">

            <h1>Quiz Completed! 🎉</h1>

            <h2>Your Score: {score} / {questions.length}</h2>

            <button onClick={handleRestart}>
              Restart Quiz
            </button>

          </div>

        ) : (

          <>

            <h1>React Quiz App</h1>

            <p className="progress">
              Question {currentQuestion + 1} of {questions.length}
            </p>

            <div className="timer">
              ⏱ Time Left: <span>{timeLeft}s</span>
            </div>

            <div className="progress-bar">
              <div
                className="progress-fill"
                style={{
                  width: `${((currentQuestion + 1) / questions.length) * 100}%`
                }}
              ></div>
            </div>

            <h2>{question.question}</h2>

            <div className="options">

              {question.options.map((option, index) => (

                <button
                  key={index}
                  onClick={() => handleAnswer(option)}
                  disabled={selectedAnswer !== null || timeLeft === 0}
                  className={
                    selectedAnswer === null
                      ? "option"
                      : option === question.answer
                      ? "option correct"
                      : selectedAnswer === option
                      ? "option wrong"
                      : "option"
                  }
                >
                  {option}
                </button>

              ))}

            </div>

            {timeLeft === 0 && selectedAnswer === null && (
              <p className="feedback">
                Time's up! Correct answer: {question.answer}
              </p>
            )}

            {selectedAnswer !== null && (
              <p className="feedback">
                {selectedAnswer === question.answer
                  ? "Correct Answer! ✅"
                  : `Wrong Answer! Correct answer: ${question.answer}`}
              </p>
            )}

            <button
              className="next-btn"
              onClick={handleNext}
              disabled={selectedAnswer === null && timeLeft > 0}
            >
              {currentQuestion === questions.length - 1
                ? "Finish Quiz"
                : "Next Question"}
            </button>

          </>

        )}

      </div>

    </div>
  );
}

export default App;
