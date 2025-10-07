// pages/Files.js
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const styles = {
  section: { padding: "6rem 0", minHeight: "100vh" },
  card: {
    background: "#1e293b",
    borderRadius: "20px",
    border: "1px solid #334155",
    padding: "2rem",
    color: "#f9fafb",
    textAlign: "center",
    transition: "all 0.3s ease",
  },
};

const Files = () => {
  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={styles.section}>
        <h1 className="fw-bold text-center mb-5">
          📂 Your <span style={{ background: "linear-gradient(90deg,#7c3aed,#2563eb,#06b6d4)", WebkitBackgroundClip:"text", WebkitTextFillColor:"transparent" }}>Files</span>
        </h1>
        <Row className="g-4">
          {[1,2,3,4,5,6].map((i) => (
            <Col md={4} key={i}>
              <Card style={styles.card} className="shadow-lg hover-shadow">
                <i className="bi bi-file-earmark-text fs-1 text-info mb-3"></i>
                <h5>Document {i}</h5>
                <p className="text-secondary">Uploaded recently</p>
                <Button size="sm" variant="outline-light" className="rounded-pill px-3">Open</Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Files;
