import { useMemo, useState } from "react";
import { initialAttendances } from "./data.js";
import {
  Container,
  Row,
  Col,
  Form,
  FormControl,
  Button,
  Table,
} from "react-bootstrap";
function App() {
  const handleDelete = (id) => {
    window.confirm("Bạn có chắc chắn muốn xóa không?")
  };
  const countPresentArray = initialAttendances.filter(a => a.status === 'PRESENT');
  const [totaAttendanceRecord, setTotaAttendanceRecord] = useState(initialAttendances.length);
  const [totaPresent, setTotaPresent] = useState(countPresentArray.length);
  const attendancePercentage = useMemo(() => {
    return (totaPresent / totaAttendanceRecord * 100).toFixed(1);
  }, [totaAttendanceRecord, totaPresent]);
  return (
    <Container>
      <h2>Hệ Thống Quản Lý Điểm Danh Lớp Học</h2>
      <Form>
        <Form.Group className="mb-3">
          <Form.Label>Email address</Form.Label>
          <Form.Control
            type="email"
            placeholder="Tìm kiếm theo tên sinh viên..."
            autoFocus
          />
          <Form.Select>
            <option value="">-- Tất cả trạng thái --</option>
            <option value="">-- Có mặt (PRESENT) --</option>
            <option value="">-- Vắng mặt (ABSENT) --</option>
          </Form.Select>
          <Button>Reset bộ lọc</Button>
        </Form.Group>
      </Form>
      <p>Tổng số bản ghi:<strong>{totaAttendanceRecord}</strong> Có mặt:<strong>{totaPresent}</strong> Vắng mặt:<strong>{totaAttendanceRecord - totaPresent}</strong> Tỷ lệ đi học:<strong>{attendancePercentage}%</strong> </p>
      <Row>
        <Table striped bordered hover>
          <thead>
            <tr>
              <th>STT</th>
              <th>Mã lớp</th>
              <th>Tên sinh viên</th>
              <th>Ngày</th>
              <th>Trạng thái</th>
              <th>Thao tác</th>
            </tr>
          </thead>
          <tbody>
            {initialAttendances.map((c) => (
              <tr key={c.id}>
                <td>{c.id}</td>
                <td>{c.classId}</td>
                <td>{c.name}</td>
                <td>{c.date}</td>
                <td><Button variant={c.status === 'PRESENT' ? "success" : "danger"}>{c.status}</Button></td>
                <td>
                  <Button
                    variant="danger"
                    size="sm"
                    onClick={() => handleDelete(c.id)}
                  >
                    xóa
                  </Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Row>
    </Container>
  );
}

export default App;
