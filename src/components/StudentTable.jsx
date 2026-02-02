import { Table, Container } from "react-bootstrap";

const students = [
  { roll: "23BAI70306", name: "Kartik Karnwal", grade: "A+" },
  { roll: "23BAI70112", name: "Priya Sharma", grade: "A+" },
  { roll: "23BAI70133", name: "Aman Verma", grade: "B+" },
  { roll: "23BAI70104", name: "Vikram Singh", grade: "B" },
  { roll: "23BAI70105", name: "Neha Gupta", grade: "A" }
];

export default function StudentTable() {
  return (
    <div className="shadow-sm p-3 bg-white rounded">
      <h5 className="mb-3">Student Records</h5>
      <Table striped bordered hover responsive>
        <thead className="table-danger">
          <tr>
            <th>Roll No</th>
            <th>Name</th>
            <th>Grade</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.roll}</td>
              <td>{s.name}</td>
              <td><span className="badge bg-danger">{s.grade}</span></td>
            </tr>
          ))}
        </tbody>
      </Table>
    </div>
  );
}
