import React from "react";
import { Carousel, Container, Row, Col, Image } from "react-bootstrap";
// YÊU CẦU: ...use Link from React Router to create links
import { Link } from "react-router-dom";

export default function Home() {
  const menuItems = [
    { id: 1, path: "/about", img: "/images/menu-01.jpg", label: "About" },
    { id: 2, path: "/news", img: "/images/menu-02.jpg", label: "News" },
    { id: 3, path: "/quiz", img: "/images/menu-03.jpg", label: "Quiz" },
    { id: 4, path: "/contact", img: "/images/menu-04.jpg", label: "Contact" },
    { id: 5, path: "/", img: "/images/menu-05.jpg", label: "Menu 5" },
    { id: 6, path: "/", img: "/images/menu-06.jpg", label: "Menu 6" },
  ];

  return (
    <Container fluid className="p-0">
      {/* YÊU CẦU: Display slide on the home page. */}
      <Carousel controls={true} indicators={true}>
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="/images/slide1.jpg"
            alt="First slide"
          />
        </Carousel.Item>
      </Carousel>

      <Container className="mt-5">
        <Row className="justify-content-center text-center">
          {menuItems.map((item) => (
            <Col xs={4} md={2} key={item.id} className="mb-3">
              {/* YÊU CẦU: In the Home ... use Link from React Router to create links */}
              {/* Sử dụng thẻ Link bọc lấy hình ảnh để nhấp vào không bị reload trình duyệt */}
              <Link to={item.path} className="text-decoration-none text-dark">
                <Image
                  src={item.img}
                  roundedCircle
                  className="shadow-sm border"
                  style={{
                    width: "120px",
                    height: "120px",
                    objectFit: "cover",
                  }}
                />
              </Link>
            </Col>
          ))}
        </Row>
      </Container>

      <Container className="mt-4 mb-5">
        <h2 className="text-danger fw-bold">This is Home Page</h2>
      </Container>
    </Container>
  );
}
