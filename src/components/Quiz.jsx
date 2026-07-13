// Quiz.js
import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { selectAnswer } from "../redux/quizSlice";

function Quiz() {
  const questions = useSelector((state) => state.quiz.questions);
  const dispatch = useDispatch();
  const [currentIndex, setCurrentIndex] = useState(0);

  const current = questions[currentIndex];

  const handleSelect = (option) => {
    dispatch(selectAnswer({ questionId: current.id, answer: option }));
  };

  return (
    <div>
      <h2>
        Q{currentIndex + 1}. {current.question}
      </h2>

      {current.options.map((opt, idx) => (
        <div key={idx} className="quiz-option">
          <input
            type="radio"
            name={`question-${current.id}`}
            checked={current.selectedAnswer === opt}
            onChange={() => handleSelect(opt)}
          />
          <label>{opt}</label>
        </div>
      ))}

      <div className="quiz-nav">
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(0)}
        >
          First
        </button>
        <button
          disabled={currentIndex === 0}
          onClick={() => setCurrentIndex(currentIndex - 1)}
        >
          Prev
        </button>
        <button
          disabled={currentIndex === questions.length - 1}
          onClick={() => setCurrentIndex(currentIndex + 1)}
        >
          Next
        </button>
        <button
          disabled={currentIndex === questions.length - 1}
          onClick={() => setCurrentIndex(questions.length - 1)}
        >
          Last
        </button>
      </div>
    </div>
  );
}

export default Quiz;
