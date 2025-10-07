// pages/Docs.js
import React from "react";
import { Container, Accordion } from "react-bootstrap";

const Docs = () => {
  const docs = [
    { q: "How do I upload files?", a: "Click the Upload button in the dashboard and select files." },
    { q: "Can I share files with non-users?", a: "Yes, you can generate secure share links." },
    { q: "Is my data secure?", a: "VaultX uses AES-256 encryption and enterprise-grade security." },
  ];

  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={{ padding: "6rem 0", minHeight: "100vh" }}>
        <h1 className="fw-bold text-center mb-5">📖 Documentation</h1>
        <Accordion defaultActiveKey="0">
          {docs.map((item,i) => (
            <Accordion.Item eventKey={i.toString()} key={i}>
              <Accordion.Header>{item.q}</Accordion.Header>
              <Accordion.Body>{item.a}</Accordion.Body>
            </Accordion.Item>
          ))}
        </Accordion>
      </Container>
    </div>
  );
};

export default Docs;
