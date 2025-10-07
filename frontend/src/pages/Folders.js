// pages/Folders.js
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const Folders = () => {
  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={{ padding: "6rem 0", minHeight: "100vh" }}>
        <h1 className="fw-bold text-center mb-5">📁 Folders</h1>
        <Row className="g-4">
          {["Projects","Designs","Reports","Teams"].map((folder,i) => (
            <Col md={3} key={i}>
              <Card
                style={{ background:"#1e293b", borderRadius:"16px", border:"1px solid #334155", padding:"1.5rem", textAlign:"center", color:"#f9fafb" }}
                className="shadow-lg"
              >
                <i className="bi bi-folder-fill fs-1 text-info mb-3"></i>
                <h5>{folder}</h5>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Folders;
