import Navbar from "../components/Navbar";
import { Container, Row, Col } from "react-bootstrap";
import StatCard from "../components/StatCard";
import StudentTable from "../components/StudentTable";

export default function Dashboard() {
  return (
    <>
      <Navbar />
      <Container className="mt-5">
        <Row className="g-4 mb-5">
          <Col xs={12} md={4}>
            <StatCard title="Users" value="1,234" />
          </Col>
          <Col xs={12} md={4}>
            <StatCard title="Orders" value="567" />
          </Col>
          <Col xs={12} md={4}>
            <StatCard title="Revenue" value="₹45,000" />
          </Col>
        </Row>
        <Row>
          <Col xs={12}>
            <StudentTable />
          </Col>
        </Row>
      </Container>
    </>
  );
}
