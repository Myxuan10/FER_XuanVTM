import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  questions: [
    {
      id: 1,
      question: "Inside which HTML element do we put the JavaScript?",
      options: ["javascript", "scripting", "script", "js"],
      correctAnswer: "script",
      selectedAnswer: null,
    },
    {
      id: 2,
      question: "What are variables used for in JavaScript Programs?",
      options: [
        "Storing numbers, dates, or other values",
        "Varying randomly",
        "Causing high-school algebra flashbacks",
        "None of these",
      ],
      correctAnswer: "Storing numbers, dates, or other values",
      selectedAnswer: null,
    },
    {
      id: 3,
      question:
        "Which of the following can't be done with client-side JavaScript?",
      options: [
        "Validating a form",
        "Sending a form's contents by email",
        "Reading and writing client-side files",
        "Detecting the browser being used",
      ],
      correctAnswer: "Reading and writing client-side files",
      selectedAnswer: null,
    },
    {
      id: 4,
      question: "How do you insert a comment in a JavaScript file?",
      options: ["//comment", "'comment", "<!-- comment -->", "**comment**"],
      correctAnswer: "//comment",
      selectedAnswer: null,
    },
    {
      id: 5,
      question: "How do you round the number 7.25, to the nearest integer?",
      options: [
        "round(7.25)",
        "Math.rnd(7.25)",
        "Math.round(7.25)",
        "rnd(7.25)",
      ],
      correctAnswer: "Math.round(7.25)",
      selectedAnswer: null,
    },
    {
      id: 6,
      question: 'What is the correct JavaScript syntax to write "Hello World"?',
      options: [
        'document.write("Hello World");',
        '"Hello World";',
        'response.write("Hello World");',
        "print('Hello World');",
      ],
      correctAnswer: 'document.write("Hello World");',
      selectedAnswer: null,
    },
    {
      id: 7,
      question: "How do you declare a JavaScript variable?",
      options: [
        "variable carName;",
        "v carName;",
        "var carName;",
        "let carName = ;",
      ],
      correctAnswer: "var carName;",
      selectedAnswer: null,
    },
    {
      id: 8,
      question: "Which operator is used to assign a value to a variable?",
      options: ["*", "=", "-", "x"],
      correctAnswer: "=",
      selectedAnswer: null,
    },
    {
      id: 9,
      question: "What will the following code return: Boolean(10 > 9)",
      options: ["NaN", "false", "true", "undefined"],
      correctAnswer: "true",
      selectedAnswer: null,
    },
    {
      id: 10,
      question: "How does a WHILE loop start?",
      options: [
        "while (i <= 10; i++)",
        "while i = 1 to 10",
        "while (condition)",
        "while i <= 10",
      ],
      correctAnswer: "while (condition)",
      selectedAnswer: null,
    },
  ],
  submitted: false,
};

const quizSlice = createSlice({
  name: "quiz",
  initialState,
  reducers: {
    selectAnswer: (state, action) => {
      const { questionId, answer } = action.payload;
      const q = state.questions.find((q) => q.id === questionId);
      if (q) q.selectedAnswer = answer;
    },
    submitQuiz: (state) => {
      state.submitted = true;
    },
    resetQuiz: (state) => {
      state.questions.forEach((q) => (q.selectedAnswer = null));
      state.submitted = false;
    },
  },
});

export const { selectAnswer, submitQuiz, resetQuiz } = quizSlice.actions;
export default quizSlice.reducer;
