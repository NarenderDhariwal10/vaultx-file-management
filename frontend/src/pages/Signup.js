import React from "react";
import { Container, Row, Col, Card, Form, Button } from "react-bootstrap";

const styles = {
  wrapper: {
    background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)",
    minHeight: "100vh",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#f1f5f9",
    fontFamily: "'Inter', sans-serif",
    paddingTop: "5rem",
  },
  card: {
    background: "#1e293b",
    borderRadius: "20px",
    border: "1px solid #334155",
    padding: "2rem",
    maxWidth: "480px",
    width: "100%",
    boxShadow: "0 8px 24px rgba(0,0,0,0.4)",
  },
  gradientBtn: {
    background: "linear-gradient(90deg, #7c3aed, #2563eb)",
    border: "none",
  },
};

const Signup = () => {
  return (
    <div style={styles.wrapper}>
      <Container>
        <Row className="justify-content-center">
          <Col md={6} lg={5}>
            <Card style={styles.card}>
              <h2 className="fw-bold text-center mb-4">Sign Up</h2>
              <Form>
                <Form.Group className="mb-3">
                  <Form.Label>Full Name</Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Enter your name"
                    className="bg-dark text-light border-0"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Email</Form.Label>
                  <Form.Control
                    type="email"
                    placeholder="Enter your email"
                    className="bg-dark text-light border-0"
                  />
                </Form.Group>
                <Form.Group className="mb-3">
                  <Form.Label>Password</Form.Label>
                  <Form.Control
                    type="password"
                    placeholder="Create a password"
                    className="bg-dark text-light border-0"
                  />
                </Form.Group>
                <Button
                  type="submit"
                  style={styles.gradientBtn}
                  className="w-100 rounded-pill fw-semibold shadow-sm py-2"
                >
                  Create Account
                </Button>
              </Form>
              <p className="mt-3 text-center">
                Already have an account?{" "}
                <a href="/login" className="text-info fw-semibold">
                  Log In
                </a>
              </p>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default Signup;
