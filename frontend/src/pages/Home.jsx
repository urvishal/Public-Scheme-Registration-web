import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom";

const Home = () => {
  const navigate = useNavigate();

  return (
    <Container className="my-5">
      <Row className="justify-content-center text-center mb-5">
        <Col md={8}>
          <h1 className="display-4 mb-4">Welcome to Public Scheme Portal</h1>
          <p className="lead">
            Discover and register for various government welfare schemes
            designed to support citizens. Our platform makes it easy to find and
            apply for programs that you're eligible for.
          </p>
          <Button
            variant="primary"
            size="lg"
            className="me-3"
            onClick={() => navigate("/register")}>
            Register Now
          </Button>
          <Button
            variant="outline-primary"
            size="lg"
            onClick={() => navigate("/schemes")}>
            View Schemes
          </Button>
        </Col>
      </Row>

      <Row className="mt-5">
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-search-heart fs-1 text-primary"></i>
              </div>
              <Card.Title>Find Schemes</Card.Title>
              <Card.Text>
                Browse through various government schemes and find the ones that
                match your needs and eligibility.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-pencil-square fs-1 text-primary"></i>
              </div>
              <Card.Title>Easy Registration</Card.Title>
              <Card.Text>
                Simple and straightforward registration process with minimal
                documentation requirements.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
        <Col md={4} className="mb-4">
          <Card className="h-100 shadow-sm">
            <Card.Body className="text-center">
              <div className="mb-3">
                <i className="bi bi-clock-history fs-1 text-primary"></i>
              </div>
              <Card.Title>Track Status</Card.Title>
              <Card.Text>
                Monitor your application status and receive updates on the
                approval process.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Home;
