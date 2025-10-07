// pages/Pricing.js
import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";

const Pricing = () => {
  const plans = [
    { title: "Free", price: "$0", features: ["5GB Storage","Basic Sharing","Community Support"] },
    { title: "Pro", price: "$9/mo", features: ["1TB Storage","Advanced Sharing","Version Control","Priority Support"] },
    { title: "Enterprise", price: "Contact Us", features: ["Unlimited Storage","Custom Security","Dedicated Manager"] },
  ];

  return (
    <div style={{ background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", color: "#f1f5f9" }}>
      <Container style={{ padding: "6rem 0", minHeight: "100vh" }}>
        <h1 className="fw-bold text-center mb-5">💲 Pricing Plans</h1>
        <Row className="g-4 justify-content-center">
          {plans.map((plan,i) => (
            <Col md={4} key={i}>
              <Card style={{ background:"#1e293b", borderRadius:"20px", border:"1px solid #334155", color:"#f9fafb" }} className="shadow-lg p-4 text-center">
                <h3 className="mb-3">{plan.title}</h3>
                <h2 style={{ color:"#7c3aed" }}>{plan.price}</h2>
                <ul className="list-unstyled mt-3 mb-4">
                  {plan.features.map((f,j) => <li key={j} className="mb-2">✅ {f}</li>)}
                </ul>
                <Button style={{ background:"linear-gradient(90deg,#7c3aed,#2563eb)" }} className="rounded-pill border-0 shadow-sm px-4">
                  Choose Plan
                </Button>
              </Card>
            </Col>
          ))}
        </Row>
      </Container>
    </div>
  );
};

export default Pricing;
