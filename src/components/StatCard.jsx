import { Card } from "react-bootstrap";

export default function StatCard({ title, value }) {
  return (
    <Card className="shadow-sm border-0 h-100">
      <Card.Body>
        <Card.Subtitle className="mb-2 text-muted">{title}</Card.Subtitle>
        <Card.Title className="text-danger">
          {value}
        </Card.Title>
      </Card.Body>
    </Card>
  );
}
