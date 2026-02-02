import { Container } from "react-bootstrap";
import Navbar from "../components/Navbar";

export default function Profile() {
  return (
    <>
      <Navbar />
      <Container className="mt-5">
        <h1>User Profile</h1>
        <p className="mt-3">
          This is a sample profile page.
        </p>
      </Container>
    </>
  );
}
