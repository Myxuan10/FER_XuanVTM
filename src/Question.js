import React, { Component } from "react";

class Question extends Component {
  render() {
    const { questionData, onAnswerSelect } = this.props;

    return (
      <div>
        <h3
          style={{
            fontWeight: "500",
            color: "#343a40",
            lineHeight: "1.4",
            marginBottom: "25px",
          }}
        >
          {questionData.question}
        </h3>

        <div
          style={{
            border: "1px solid #dee2e6",
            borderRadius: "8px",
            overflow: "hidden",
          }}
        >
          {questionData.options.map((option, index) => (
            <div
              key={index}
              onClick={() => onAnswerSelect(option)}
              style={{
                padding: "14px 20px",
                borderBottom:
                  index !== questionData.options.length - 1
                    ? "1px solid #dee2e6"
                    : "none",
                color: "#0d6efd",
                cursor: "pointer",
                textDecoration: "underline",
                backgroundColor: "#ffffff",
                transition: "background-color 0.15s",
              }}
              onMouseOver={(e) => (e.target.style.backgroundColor = "#f8f9fa")}
              onMouseOut={(e) => (e.target.style.backgroundColor = "#ffffff")}
            >
              {option}
            </div>
          ))}
        </div>
      </div>
    );
  }
}

export default Question;
