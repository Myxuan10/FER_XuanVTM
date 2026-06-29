import React, { useState, useEffect, useContext } from "react";
import { QuizContext } from "./QuizContext";

// Dữ liệu câu hỏi mặc định ban đầu bắt buộc theo yêu cầu của đề bài Lab
const initialQuizData = [
  {
    question: "What is ReactJS?",
    answers: [
      "A JavaScript library for building user interfaces",
      "A programming language",
      "A database management system",
    ],
    correctAnswer: "A JavaScript library for building user interfaces",
  },
  {
    question: "What is JSX?",
    answers: [
      "A programming language",
      "A file format",
      "A syntax extension for JavaScript",
    ],
    correctAnswer: "A syntax extension for JavaScript",
  },
];

export default function QuizApp() {
  // --- 1. QUẢN LÝ TRẠNG THÁI BẰNG useState HOOK ---
  const [quizData, setQuizData] = useState(initialQuizData); // Mảng lưu danh sách câu hỏi động
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0); // Vị trí câu hỏi hiện tại đang làm
  const [selectedAnswer, setSelectedAnswer] = useState(""); // Đáp án người làm đang chọn
  const [isAnswered, setIsAnswered] = useState(false); // Trạng thái đã bấm nút "Kiểm Tra Đáp Án" chưa
  const [score, setScore] = useState(0); // Điểm số tích lũy
  const [quizFinished, setQuizFinished] = useState(false); // Trạng thái đã làm xong hết bài

  // Các State quản lý Form nhập liệu khi tự thêm câu hỏi mới (User Input Functionality)
  const [newQuestion, setNewQuestion] = useState("");
  const [ans1, setAns1] = useState("");
  const [ans2, setAns2] = useState("");
  const [ans3, setAns3] = useState("");
  const [correctAns, setCorrectAns] = useState("");

  // --- 2. TỰ ĐỘNG ĐỒNG BỘ TRẠNG THÁI BẰNG useEffect HOOK ---
  // Mỗi khi chỉ mục câu hỏi (currentQuestionIndex) thay đổi, tự động reset trạng thái câu trả lời về ban đầu
  useEffect(() => {
    setSelectedAnswer("");
    setIsAnswered(false);
  }, [currentQuestionIndex]);

  // --- 3. LOGIC HÀM XỬ LÝ SỰ KIỆN (EVENT HANDLERS) ---

  // Hàm xử lý thêm câu hỏi mới từ Form nhập liệu vào mảng State
  const handleAddQuestion = (e) => {
    e.preventDefault();
    if (!newQuestion || !ans1 || !ans2 || !ans3 || !correctAns) {
      alert(
        "Vui lòng nhập đầy đủ nội dung câu hỏi, 3 đáp án và chọn đáp án đúng!",
      );
      return;
    }

    const newQuizItem = {
      question: newQuestion,
      answers: [ans1, ans2, ans3],
      correctAnswer: correctAns,
    };

    // Cập nhật State mảng câu hỏi bằng cách giữ lại mảng cũ và thêm phần tử mới
    setQuizData([...quizData, newQuizItem]);

    // Reset toàn bộ các ô nhập dữ liệu của Form về trống
    setNewQuestion("");
    setAns1("");
    setAns2("");
    setAns3("");
    setCorrectAns("");
  };

  // Hàm chấm điểm khi người dùng bấm nút "Kiểm Tra Đáp Án"
  const handleCheckAnswer = () => {
    if (!selectedAnswer) {
      alert("Vui lòng tích chọn một đáp án trước khi kiểm tra!");
      return;
    }
    setIsAnswered(true); // khóa hành vi chọn lại đáp án
    // Nếu đáp án chọn trùng với correctAnswer của câu hỏi hiện tại thì tăng 1 điểm
    if (selectedAnswer === quizData[currentQuestionIndex].correctAnswer) {
      setScore(score + 1);
    }
  };

  // Hàm chuyển sang câu hỏi tiếp theo hoặc kết thúc bài trắc nghiệm
  const handleNextQuestion = () => {
    if (currentQuestionIndex < quizData.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setQuizFinished(true); // Nếu là câu cuối cùng thì chuyển sang màn hình kết quả
    }
  };

  // Hàm làm lại bài từ đầu
  const handleRestartQuiz = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setQuizFinished(false);
    setSelectedAnswer("");
    setIsAnswered(false);
  };

  return (
    <div style={{ padding: "20px", fontFamily: "sans-serif" }}>
      <h1 style={{ textAlign: "center" }}>ReactJS Hooks Quiz Application</h1>

      <div style={{ display: "flex", gap: "20px", marginTop: "30px" }}>
        {/* ================= CỘT TRÁI: FORM NHẬP THÊM CÂU HỎI ================= */}
        <div style={{ flex: 1, border: "1px solid #000", padding: "15px" }}>
          <h3>Thêm Câu Hỏi Mới</h3>
          <form onSubmit={handleAddQuestion}>
            <div style={{ marginBottom: "10px" }}>
              <label>Nội dung câu hỏi:</label>
              <br />
              <input
                type="text"
                placeholder="Nhập câu hỏi tại đây..."
                value={newQuestion}
                onChange={(e) => setNewQuestion(e.target.value)}
                style={{ width: "90%", padding: "5px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Đáp án A:</label>
              <br />
              <input
                type="text"
                placeholder="Nhập đáp án A"
                value={ans1}
                onChange={(e) => setAns1(e.target.value)}
                style={{ width: "90%", padding: "5px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Đáp án B:</label>
              <br />
              <input
                type="text"
                placeholder="Nhập đáp án B"
                value={ans2}
                onChange={(e) => setAns2(e.target.value)}
                style={{ width: "90%", padding: "5px" }}
              />
            </div>

            <div style={{ marginBottom: "10px" }}>
              <label>Đáp án C:</label>
              <br />
              <input
                type="text"
                placeholder="Nhập đáp án C"
                value={ans3}
                onChange={(e) => setAns3(e.target.value)}
                style={{ width: "90%", padding: "5px" }}
              />
            </div>

            <div style={{ marginBottom: "15px" }}>
              <label>Chọn đáp án đúng chính xác:</label>
              <br />
              <select
                value={correctAns}
                onChange={(e) => setCorrectAns(e.target.value)}
                style={{ width: "90%", padding: "5px" }}
              >
                <option value="">-- Chọn đáp án đúng --</option>
                {ans1 && <option value={ans1}>{ans1}</option>}
                {ans2 && <option value={ans2}>{ans2}</option>}
                {ans3 && <option value={ans3}>{ans3}</option>}
              </select>
            </div>

            <button type="submit" style={{ padding: "8px 15px" }}>
              Thêm Vào Bộ Câu Hỏi
            </button>
          </form>
        </div>

        {/* ================= CỘT PHẢI: KHU VỰC THI TRẮC NGHIỆM ================= */}
        <div style={{ flex: 1, border: "1px solid #000", padding: "15px" }}>
          {/* Sử dụng QuizContext.Provider để truyền toàn bộ dữ liệu động xuống các component con */}
          <QuizContext.Provider
            value={{
              selectedAnswer,
              setSelectedAnswer,
              isAnswered,
              quizData,
              currentQuestionIndex,
            }}
          >
            {!quizFinished ? (
              <div>
                {/* Phần hiển thị tiến độ câu hỏi động dựa trên độ dài thực tế của mảng quizData */}
                <div style={{ marginBottom: "15px" }}>
                  <span>
                    Câu hỏi: {currentQuestionIndex + 1} / {quizData.length}
                  </span>
                  <span style={{ float: "right", fontWeight: "bold" }}>
                    Điểm số hiện tại: {score}
                  </span>
                </div>

                {/* Gọi Component con để hiển thị câu hỏi tách biệt (Component Composition) */}
                <QuizQuestion />

                {/* Giao diện hiển thị thông báo Alert kết quả ngay sau khi bấm nút Check */}
                {isAnswered && (
                  <div
                    style={{
                      marginTop: "15px",
                      padding: "10px",
                      border: "1px solid",
                      backgroundColor:
                        selectedAnswer ===
                        quizData[currentQuestionIndex].correctAnswer
                          ? "#d4edda"
                          : "#f8d7da",
                      color:
                        selectedAnswer ===
                        quizData[currentQuestionIndex].correctAnswer
                          ? "#155724"
                          : "#721c24",
                    }}
                  >
                    {selectedAnswer ===
                    quizData[currentQuestionIndex].correctAnswer
                      ? "Chính xác! Bạn đã trả lời đúng câu hỏi này."
                      : `Sai rồi! Đáp án đúng phải là: ${quizData[currentQuestionIndex].correctAnswer}`}
                  </div>
                )}

                {/* Khu vực chứa các nút chức năng điều khiển làm bài */}
                <div style={{ marginTop: "15px" }}>
                  <button
                    onClick={handleCheckAnswer}
                    disabled={isAnswered}
                    style={{ marginRight: "10px", padding: "8px 15px" }}
                  >
                    Kiểm Tra Đáp Án
                  </button>
                  <button
                    onClick={handleNextQuestion}
                    disabled={!isAnswered}
                    style={{ padding: "8px 15px" }}
                  >
                    {currentQuestionIndex === quizData.length - 1
                      ? "Hoàn Thành"
                      : "Câu Tiếp Theo"}
                  </button>
                </div>
              </div>
            ) : (
              /* GIAO DIỆN KHI NGƯỜI DÙNG ĐÃ HOÀN THÀNH TẤT CẢ CÁC CÂU HỎI */
              <div style={{ textAlign: "center" }}>
                <h2> Chúc mừng bạn đã hoàn thành bài trắc nghiệm!</h2>
                <p>Kết quả tổng số điểm của bạn đạt được là:</p>
                <h3 style={{ fontSize: "2rem", color: "blue" }}>
                  {score} / {quizData.length}
                </h3>
                <button
                  onClick={handleRestartQuiz}
                  style={{ padding: "8px 15px" }}
                >
                  Làm Lại Từ Đầu
                </button>
              </div>
            )}
          </QuizContext.Provider>
        </div>
      </div>
    </div>
  );
}

// --- 4. COMPONENT CON SỬ DỤNG HOOK useContext ĐỂ TIÊU THỤ DỮ LIỆU ĐỘNG ---
function QuizQuestion() {
  const context = useContext(QuizContext);
  if (!context) return null;

  const {
    selectedAnswer,
    setSelectedAnswer,
    isAnswered,
    quizData,
    currentQuestionIndex,
  } = context;
  const currentQuiz = quizData[currentQuestionIndex];

  if (!currentQuiz) return <p>Đang tải câu hỏi...</p>;

  return (
    <div>
      <h4 style={{ backgroundColor: "#f4f4f4", padding: "10px" }}>
        {currentQuiz.question}
      </h4>

      {/* Sửa <Form> thành <div> để chặn hành vi tự động Submit làm mới trang */}
      <div style={{ marginTop: "15px" }}>
        <ul style={{ listStyleType: "none", padding: 0 }}>
          {currentQuiz.answers.map((answer, index) => {
            const isSelected = selectedAnswer === answer;
            return (
              <li
                key={index}
                onClick={() => !isAnswered && setSelectedAnswer(answer)}
                style={{
                  padding: "10px",
                  border: "1px solid #ccc",
                  marginBottom: "5px",
                  backgroundColor: isSelected ? "#ddd" : "transparent",
                  cursor: isAnswered ? "not-allowed" : "pointer",
                }}
              >
                {/* QUAN TRỌNG: Ép kiểu thành div để không bị hiểu là nút button submit */}
                {/* (Do chuyển về giao diện cơ bản nên ta dùng thẻ li thay thế) */}
                <label
                  style={{
                    cursor: isAnswered ? "not-allowed" : "pointer",
                    margin: 0,
                    display: "flex",
                    alignItems: "center",
                  }}
                >
                  {/* dấu chấm tròn */}
                  <input
                    type="radio"
                    name="quiz-options"
                    checked={isSelected}
                    onChange={() => {}}
                    disabled={isAnswered}
                    style={{ marginRight: "10px" }}
                  />
                  {answer}
                </label>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}
