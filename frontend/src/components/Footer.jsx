import { Container, Row, Col } from "react-bootstrap";

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-5">
      <Container>
        <Row>
          <Col md={6}>
            <h5>Public Scheme Registration</h5>
            <p>Simplifying access to government welfare programs</p>
          </Col>
          <Col md={6} className="text-md-end">
            <p>Contact: info@schemes.gov | Helpline: 1800-123-4567</p>
            <p>&copy; {new Date().getFullYear()} Government Portal</p>
          </Col>
        </Row>
      </Container>
    </footer>
  );
};

export default Footer;
