// components/QuizReview.jsx -> hiển thị lưới "Question No 1..10" (route /quiz/review)
import React from "react";
import { useSelector } from "react-redux";
import { Link } from "react-router-dom";

function QuizOverview() {
  const questions = useSelector((state) => state.quiz.questions);

  return (
    <div className="container">
      <div className="title-banner">
        <h2>Quiz Review</h2>
      </div>
      <div className="overview-grid">
        {questions.map((q, idx) => {
          const isAnswered = Boolean(q.selectedAnswer);
          return (
            <div
              key={q.id}
              className={`overview-box ${isAnswered ? "answered-box" : "not-answered-box"}`}
            >
              <Link to="/quizzes">Question No {idx + 1}</Link>
              <br />
              <strong>{isAnswered ? "Answered" : "Not Answered"}</strong>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default QuizOverview;
