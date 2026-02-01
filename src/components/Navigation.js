import React from "react";
import { Container, Navbar } from "react-bootstrap";

const Navigation = () => {
  return (
    <Navbar className="bg-dark" data-bs-theme="dark">
      <Container>
        <Navbar.Brand href="#home">React-State</Navbar.Brand>
        <Navbar.Toggle />
        <Navbar.Collapse className="justify-content-end">
          <Navbar.Text>
            Signed in as: <a href="#login">Mark Otto</a>
          </Navbar.Text>
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default Navigation;
