// pages/Features.js
import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

const Features = () => {
  const features = [
    { icon: "bi-cloud-arrow-up", title: "Secure Uploads", desc: "Encrypted cloud storage with end-to-end protection." },
    { icon: "bi-people", title: "Team Collaboration", desc: "Share files seamlessly and work together in real time." },
    { icon: "bi-clock-history", title: "Version Control", desc: "Track, manage and restore file versions anytime." },
    { icon: "bi-layers", title: "Scalability", desc: "Handle thousands of files without performance drops." },
  ];

  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={{ padding: "6rem 0", minHeight: "100vh" }}>
        <h1 className="fw-bold text-center mb-5">⚡ Features</h1>
        <Row className="g-4">
          {features.map((f,i) => (
            <Col md={3} key={i}>
              <Card style={{ background:"#1e293b", borderRadius:"16px", border:"1px solid #334155", padding:"2rem", textAlign:"center", color:"#f9fafb" }} className="shadow-lg">
                <i className={`bi ${f.icon} fs-1 text-info mb-3`}></i>
                <h5>{f.title}</h5>
                <p className="text-secondary">{f.desc}</p>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Features;
