// components/QuizResult.jsx -> hiển thị bảng tô màu xanh/đỏ đúng-sai (route /quiz/result)
import React from "react";
import { useSelector } from "react-redux";

const QuizResult = () => {
  const { questions } = useSelector((state) => state.quiz);

  return (
    <div className="container">
      <div className="title-banner">
        <h2>Quiz Review</h2>
      </div>

      <div className="result-list">
        {questions.map((q) => {
          const isCorrect = q.selectedAnswer === q.correctAnswer;
          const boxClass = isCorrect ? "correct-box" : "wrong-box";

          return (
            <div key={q.id} className={`result-box ${boxClass}`}>
              <h4>
                Q{q.id}. {q.question}
              </h4>
              <div className="result-options">
                {q.options.map((opt, idx) => (
                  <div key={idx} className="result-option-item">
                    <input
                      type="radio"
                      checked={q.selectedAnswer === opt}
                      readOnly
                    />
                    <span
                      style={{ opacity: q.selectedAnswer === opt ? 1 : 0.5 }}
                    >
                      {opt}
                    </span>
                  </div>
                ))}
              </div>
              <div className="right-answer">
                Right answer is: <strong>{q.correctAnswer}</strong>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default QuizResult;
