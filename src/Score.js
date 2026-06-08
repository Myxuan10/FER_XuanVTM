import React, { Component } from "react";

class Score extends Component {
  render() {
    // Nhận biến score và hàm onReplay từ component cha truyền xuống
    const { score, onReplay } = this.props;

    return (
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "20px 0",
        }}
      >
        {/* Chữ to, đậm đà hiển thị kết thúc */}
        <h1
          style={{
            fontSize: "2.8rem",
            fontWeight: "700",
            color: "#212529",
            margin: "0 0 10px 0",
          }}
        >
          Quiz Ended
        </h1>

        {/* Điểm số hiển thị rõ ràng */}
        <h2
          style={{
            fontSize: "2.2rem",
            fontWeight: "500",
            color: "#495057",
            marginBottom: "30px",
          }}
        >
          Your Score:{" "}
          <span style={{ color: "#28a745", fontWeight: "700" }}>{score}</span>
        </h2>

        {/* NÚT CHƠI LẠI (REPLAY) - Đáp ứng hoàn toàn yêu cầu đề bài */}
        <button
          onClick={onReplay}
          style={{
            padding: "12px 35px",
            fontSize: "1.1rem",
            backgroundColor: "#0d6efd",
            color: "#ffffff",
            border: "none",
            borderRadius: "6px",
            cursor: "pointer",
            fontWeight: "600",
            boxShadow: "0 4px 6px rgba(13, 110, 253, 0.2)",
            transition: "all 0.2s ease-in-out",
          }}
          // Tạo hiệu ứng đổi màu nhẹ khi di chuột vào nút
          onMouseOver={(e) => (e.target.style.backgroundColor = "#0b5ed7")}
          onMouseOut={(e) => (e.target.style.backgroundColor = "#0d6efd")}
        >
          Replay
        </button>
      </div>
    );
  }
}

export default Score;
