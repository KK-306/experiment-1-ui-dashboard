import { Navbar as BootstrapNavbar, Container } from "react-bootstrap";

export default function Navbar() {
  return (
    <BootstrapNavbar bg="danger" expand="lg" sticky="top">
      <Container>
        <BootstrapNavbar.Brand href="/" className="fw-bold">
          📊 Bootstrap Dashboard
        </BootstrapNavbar.Brand>
      </Container>
    </BootstrapNavbar>
  );
}
