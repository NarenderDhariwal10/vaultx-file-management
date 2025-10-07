import React from "react";
import { Navbar, Nav, Container, Button, Row, Col, Card } from "react-bootstrap";
import { Upload, ArrowRight } from "react-bootstrap-icons";

const App = () => {
  const styles = {
    body: {
      fontFamily: "'Inter', sans-serif",
      background: "linear-gradient(135deg, #0f172a, #1e293b, #334155)", // dark cool gradient
      color: "#f1f5f9",
    },
    heroSection: {
      minHeight: "100vh",
      paddingTop: "7rem",
      display: "flex",
      alignItems: "center",
    },
    gradientText: {
      background: "linear-gradient(90deg, #7c3aed, #2563eb, #06b6d4)",
      WebkitBackgroundClip: "text",
      WebkitTextFillColor: "transparent",
    },
    navbar: {
      backdropFilter: "blur(12px)",
      background: "rgba(15, 23, 42, 0.85)", // semi-dark glassmorphic
    },
    demoCard: {
      background: "#1e293b",
      borderRadius: "20px",
      border: "1px solid #334155",
      overflow: "hidden",
      color: "#f9fafb",
    },
    demoHeader: {
      background: "#0f172a",
      padding: "0.75rem 1.25rem",
      borderBottom: "1px solid #334155",
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      fontSize: "0.9rem",
      fontWeight: 600,
      color: "#e2e8f0",
    },
    demoBox: {
      background: "#1e293b",
      padding: "30px",
      borderRadius: "0 0 16px 16px",
      minHeight: "220px",
      display: "flex",
      flexDirection: "column",
      justifyContent: "center",
      alignItems: "center",
    },
    demoTabs: {
      display: "flex",
      gap: "1rem",
      fontSize: "0.85rem",
      fontWeight: 500,
      color: "#94a3b8",
    },
    demoText: {
      color: "#e2e8f0",
      fontSize: "1rem",
      fontWeight: 500,
      marginTop: "15px",
    },
  };

  return (
    <div style={styles.body}>
      {/* Navbar */}
      <Navbar expand="lg" fixed="top" style={styles.navbar} className="shadow-sm py-3">
        <Container>
          <Navbar.Brand href="/" className="fw-bold d-flex align-items-center text-light">
            <i className="bi bi-folder2-open text-info fs-3 me-2"></i>
            VaultX
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="me-4">
              <Nav.Link href="#features" className="fw-semibold text-light">
                Features
              </Nav.Link>
              <Nav.Link href="#pricing" className="fw-semibold text-light">
                Pricing
              </Nav.Link>
              <Nav.Link href="#about" className="fw-semibold text-light">
                About
              </Nav.Link>
              <Nav.Link href="#docs" className="fw-semibold text-light">
                Docs
              </Nav.Link>
            </Nav>
            <div className="d-flex gap-2">
              <Button variant="outline-light" className="rounded-pill px-3 fw-semibold">
                Log in
              </Button>
              <Button
                style={{ background: "linear-gradient(90deg, #7c3aed, #2563eb)" }}
                className="rounded-pill px-4 fw-semibold border-0 shadow-sm"
              >
                <Upload className="me-2" /> Get Started
              </Button>
            </div>
          </Navbar.Collapse>
        </Container>
      </Navbar>

      {/* Hero Section */}
      <section style={styles.heroSection}>
        <Container>
          <Row className="align-items-center">
            {/* Left Side */}
            <Col md={6} className="text-md-start text-center mb-5 mb-md-0">
              <h1 className="fw-bold display-4 mb-4 lh-sm">
                Secure, smart & scalable <br /> file management for{" "}
                <span style={styles.gradientText}>modern teams</span>
              </h1>
              <p className="lead text-gray-300 mb-5">
                VaultX helps teams upload, organize, and collaborate on files —
                with enterprise-grade security, version control, and effortless sharing.
              </p>
              <div className="d-flex flex-wrap gap-3">
                <Button
                  style={{ background: "linear-gradient(90deg, #7c3aed, #2563eb)" }}
                  size="lg"
                  className="rounded-pill px-4 fw-semibold border-0 shadow-sm"
                >
                  🚀 Get Started
                </Button>
                <Button
                  variant="outline-light"
                  size="lg"
                  className="rounded-pill px-4 fw-semibold"
                >
                  See Features <ArrowRight className="ms-2" />
                </Button>
              </div>
            </Col>

            {/* Right Side */}
            <Col md={6} className="text-center">
              <Card style={styles.demoCard} className="shadow-lg border-0">
                <div style={styles.demoHeader}>
                  <span>VaultX Drive</span>
                  <span style={{ fontSize: "0.8rem", color: "#64748b" }}>● ● ●</span>
                </div>
                <div style={styles.demoBox}>
                  <div style={styles.demoTabs} className="mb-3">
                    <span className="text-info">📂 Files</span>
                    <span>📁 Folders</span>
                    <span>🔗 Shares</span>
                  </div>
                  <i className="bi bi-folder-fill text-info fs-1"></i>
                  <p style={styles.demoText}>Manage your files like never before</p>
                  <div className="mt-3 d-flex gap-2">
                    <Button
                      size="sm"
                      style={{ background: "linear-gradient(90deg, #7c3aed, #2563eb)" }}
                      className="rounded-pill px-3 border-0"
                    >
                      Upload
                    </Button>
                    <Button size="sm" variant="outline-light" className="rounded-pill px-3">
                      Share
                    </Button>
                  </div>
                </div>
              </Card>
            </Col>
          </Row>
        </Container>
      </section>
    </div>
  );
};

export default App;
