import React from "react";
// YÊU CẦU: In the root component (App), define the routes using BrowserRouter and Link from React Router.
import { BrowserRouter, Routes, Route } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";

import Header from "./components/Header";
import Home from "./pages/Home";
import News from "./pages/News";
import About from "./pages/About";
import Contact from "./pages/Contact";
import QuizList from "./pages/QuizList"; // Route dẫn đến trang danh sách Quiz
import QuizApp from "./QuizApp"; // Component bài Quiz Lab 4

export default function App() {
  return (
    <BrowserRouter>
      {/* Header chứa các thẻ Link phải nằm trong BrowserRouter */}
      <Header />

      {/* YÊU CẦU: Use React Router to create routes for the home page, news page, about page, contact page and quiz page. */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/news" element={<News />} />
        <Route path="/contact" element={<Contact />} />

        {/* Route trang Quiz */}
        <Route path="/quiz" element={<QuizList />} />
        <Route path="/quiz/do-quiz" element={<QuizApp />} />
      </Routes>
    </BrowserRouter>
  );
}
