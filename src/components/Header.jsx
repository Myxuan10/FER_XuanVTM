import React from "react";
import { Navbar, Nav, Container } from "react-bootstrap";
// CHỈ SỬ DỤNG Link của react-router-dom ĐỂ KHÔNG BỊ LOAD LẠI TRANG
import { Link } from "react-router-dom";

export default function Header() {
  return (
    <Navbar
      bg="light"
      variant="light"
      expand="lg"
      className="border-bottom py-3"
    >
      <Container fluid>
        <Navbar.Toggle aria-controls="basic-navbar-nav" />
        <Navbar.Collapse id="basic-navbar-nav">
          <Nav className="me-auto fs-5 ms-3">
            {/* Sử dụng thẻ Link thuần túy, thêm class "nav-link" để Bootstrap nhận diện CSS. 
                Điều này đảm bảo 100% không bao giờ bị nhảy/reload trang web khác */}
            <Link to="/" className="nav-link text-dark px-3">
              Home
            </Link>
            <Link to="/about" className="nav-link text-dark px-3">
              About
            </Link>
            <Link to="/news" className="nav-link text-dark px-3">
              News
            </Link>
            <Link to="/quiz" className="nav-link text-dark px-3">
              Quiz
            </Link>
            <Link to="/contact" className="nav-link text-dark px-3">
              Contact
            </Link>
          </Nav>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
}
