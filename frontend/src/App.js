// App.js
import React from "react";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import { Navbar, Nav, Container, Button } from "react-bootstrap";
import { Upload } from "react-bootstrap-icons";

// Import Pages
import Home from "./pages/Home";   // Your hero/landing page
import Files from "./pages/Files";
import Folders from "./pages/Folders";
import Pricing from "./pages/Pricing";
import About from "./pages/About";
import Features from "./pages/Features";
import Docs from "./pages/Docs";
import Login from "./pages/Login";
import Signup from "./pages/Signup";
const styles = {
  navbar: {
    backdropFilter: "blur(12px)",
    background: "rgba(15, 23, 42, 0.85)",
  },
};

const App = () => {
  return (
    <Router>
      {/* Navbar */}
      <Navbar expand="lg" fixed="top" style={styles.navbar} className="shadow-sm py-3">
        <Container>
          <Navbar.Brand as={Link} to="/" className="fw-bold d-flex align-items-center text-light">
            <i className="bi bi-folder2-open text-info fs-3 me-2"></i>
            VaultX
          </Navbar.Brand>
          <Navbar.Toggle aria-controls="basic-navbar-nav" />
          <Navbar.Collapse id="basic-navbar-nav" className="justify-content-end">
            <Nav className="me-4">
              <Nav.Link as={Link} to="/features" className="fw-semibold text-light">
                Features
              </Nav.Link>
              <Nav.Link as={Link} to="/pricing" className="fw-semibold text-light">
                Pricing
              </Nav.Link>
              <Nav.Link as={Link} to="/about" className="fw-semibold text-light">
                About
              </Nav.Link>
              <Nav.Link as={Link} to="/docs" className="fw-semibold text-light">
                Docs
              </Nav.Link>
              <Nav.Link as={Link} to="/files" className="fw-semibold text-light">
                Files
              </Nav.Link>
              <Nav.Link as={Link} to="/folders" className="fw-semibold text-light">
                Folders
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

      {/* Routes */}
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/files" element={<Files />} />
        <Route path="/folders" element={<Folders />} />
        <Route path="/pricing" element={<Pricing />} />
        <Route path="/about" element={<About />} />
        <Route path="/features" element={<Features />} />
        <Route path="/docs" element={<Docs />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Routes>
    </Router>
  );
};

export default App;
