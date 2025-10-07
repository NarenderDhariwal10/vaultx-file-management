// pages/About.js
import React from "react";
import { Container, Row, Col } from "react-bootstrap";

const About = () => {
  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={{ padding: "6rem 0", minHeight: "100vh" }}>
        <Row className="align-items-center">
          <Col md={6}>
            <h1 className="fw-bold mb-4">About VaultX</h1>
            <p className="lead">
              VaultX is a modern, secure file management platform built for
              collaboration, speed, and enterprise-grade scalability. Our
              mission is to empower teams to work smarter, safer, and faster.
            </p>
          </Col>
          <Col md={6} className="text-center">
            <i className="bi bi-shield-lock-fill text-info display-1"></i>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default About;
