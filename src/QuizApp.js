import React, { Component } from "react";
import Question from "./Question";
import Score from "./Score";

class QuizApp extends Component {
  constructor(props) {
    super(props);
    this.state = {
      questions: [
        {
          id: 1,
          question: "What is the capital of France?",
          options: ["Paris", "London", "Berlin", "Madrid"],
          answer: "Paris",
        },
        {
          id: 2,
          question: "What is the largest planet in our solar system?",
          options: ["Jupiter", "Saturn", "Mars", "Earth"],
          answer: "Jupiter",
        },
      ],
      currentQuestion: 0,
      score: 0,
      quizEnd: false,
    };
  }

  // Hàm kiểm tra đáp án và chuyển câu hỏi
  handleAnswerSelect = (selectedAnswer) => {
    const { questions, currentQuestion, score } = this.state;

    let newScore = score;
    if (selectedAnswer === questions[currentQuestion].answer) {
      newScore = score + 1;
    }

    const nextQuestion = currentQuestion + 1;
    if (nextQuestion < questions.length) {
      this.setState({
        score: newScore,
        currentQuestion: nextQuestion,
      });
    } else {
      this.setState({
        score: newScore,
        quizEnd: true,
      });
    }
  };

  // CHỨC NĂNG MỚI: Reset toàn bộ State về ban đầu để chơi lại
  handleReplay = () => {
    this.setState({
      currentQuestion: 0,
      score: 0,
      quizEnd: false,
    });
  };

  render() {
    const { questions, currentQuestion, score, quizEnd } = this.state;

    return (
      // Căn giữa toàn bộ ứng dụng theo chiều dọc và chiều ngang của màn hình
      <div
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          minHeight: "100vh",
          backgroundColor: "#f8f9fa",
          fontFamily: "sans-serif",
          padding: "20px",
        }}
      >
        <div
          style={{
            width: "100%",
            maxWidth: "500px",
            backgroundColor: "#ffffff",
            padding: "30px",
            borderRadius: "12px",
            boxShadow: "0 4px 15px rgba(0,0,0,0.08)",
          }}
        >
          {!quizEnd ? (
            <div>
              <h2
                style={{
                  fontWeight: "600",
                  color: "#495057",
                  marginBottom: "5px",
                }}
              >
                Question {currentQuestion + 1}
              </h2>
              <div
                style={{
                  height: "3px",
                  backgroundColor: "#0d6efd",
                  width: "50px",
                  marginBottom: "20px",
                }}
              ></div>
              <Question
                questionData={questions[currentQuestion]}
                onAnswerSelect={this.handleAnswerSelect}
              />
            </div>
          ) : (
            // Truyền hàm handleReplay xuống component Score
            <Score score={score} onReplay={this.handleReplay} />
          )}
        </div>
      </div>
    );
  }
}

export default QuizApp;
