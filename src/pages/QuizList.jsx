import React from "react";
import { Container, Card, Button } from "react-bootstrap";
// YÊU CẦU: In the ... QuizList components, use Link from React Router to create links
import { Link } from "react-router-dom";

export default function QuizList() {
  return (
    <Container className="py-5">
      <h2 className="text-primary fw-bold mb-4">Quiz Page</h2>

      <Card className="shadow-sm mb-3">
        <Card.Body className="d-flex justify-content-between align-items-center">
          <div>
            <Card.Title>ReactJS Hooks Quiz</Card.Title>
            <Card.Text className="text-muted">
              Test your knowledge about React Hooks.
            </Card.Text>
          </div>

          {/* YÊU CẦU: use Link from React Router to create links to the respective pages */}
          <Link to="/quiz/do-quiz">
            <Button variant="success" className="fw-bold px-4">
              Start Quiz
            </Button>
          </Link>
        </Card.Body>
      </Card>
    </Container>
  );
}
