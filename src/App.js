import React from "react";
import { Routes, Route, Link, useNavigate, Navigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import Quiz from "./components/Quiz";
// QuizReview.jsx chứa lưới "Question No 1..10" -> dùng cho route /quiz/review
import QuizOverview from "./components/QuizReview";
// QuizResult.jsx chứa bảng tô màu xanh/đỏ đúng-sai -> dùng cho route /quiz/result
import QuizResult from "./components/QuizResult";
import { submitQuiz } from "./redux/quizSlice";
import "./App.css";

function App() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="app-layout">
      {/* Navbar y như trong hình */}
      <nav className="top-nav">
        <Link to="#">Home</Link>
        <Link to="#">About</Link>
        <Link to="#">News</Link>
        <Link to="/quizzes">Quiz</Link>
        <Link to="#">Contact</Link>
      </nav>

      {/* Vùng hiển thị Component theo URL */}
      <div className="main-content">
        <Routes>
          <Route path="/" element={<Navigate to="/quizzes" />} />
          <Route path="/quizzes" element={<Quiz />} />
          <Route path="/quiz/review" element={<QuizOverview />} />
          <Route path="/quiz/result" element={<QuizResult />} />
        </Routes>
      </div>

      {/* 3 Nút Footer ở góc dưới trái */}
      <div className="bottom-buttons">
        <Link to="/quizzes">
          <button className="btn-cyan">Quiz</button>
        </Link>
        <Link to="/quiz/review">
          <button className="btn-cyan">Quiz Review</button>
        </Link>
        {/* Nút Submit: lưu trạng thái submitted vào store rồi chuyển sang trang kết quả */}
        <button
          className="btn-cyan"
          onClick={() => {
            dispatch(submitQuiz());
            navigate("/quiz/result");
          }}
        >
          Submit
        </button>
      </div>
    </div>
  );
}

export default App;
