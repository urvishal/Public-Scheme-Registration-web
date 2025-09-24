import { Container, Row, Col, Card } from "react-bootstrap";

const About = () => {
  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={10}>
          <h2 className="text-center mb-5">About Public Scheme Portal</h2>

          <Row className="mb-5">
            <Col md={6}>
              <h4>Our Mission</h4>
              <p>
                The Public Scheme Portal aims to simplify access to various
                government welfare programs by providing a unified platform for
                discovery, application, and tracking. We believe that every
                citizen should be able to easily benefit from the schemes
                designed for their welfare.
              </p>
            </Col>
            <Col md={6}>
              <h4>What We Do</h4>
              <p>
                We aggregate information about all government schemes, provide
                clear eligibility criteria, offer a streamlined application
                process, and allow applicants to track their application status
                in real-time. Our platform reduces paperwork and makes the
                process transparent and efficient.
              </p>
            </Col>
          </Row>

          <h4 className="text-center mb-4">Key Features</h4>
          <Row>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-3">
                    <i className="bi bi-search-heart fs-1 text-primary"></i>
                  </div>
                  <Card.Title>Scheme Discovery</Card.Title>
                  <Card.Text>
                    Easily find schemes that match your profile and needs with
                    our intuitive search and filtering options.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-3">
                    <i className="bi bi-card-checklist fs-1 text-primary"></i>
                  </div>
                  <Card.Title>Simple Application</Card.Title>
                  <Card.Text>
                    Apply for multiple schemes through a single platform with
                    minimal paperwork and documentation.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
            <Col md={4} className="mb-4">
              <Card className="h-100 border-0 shadow-sm">
                <Card.Body className="text-center">
                  <div className="mb-3">
                    <i className="bi bi-graph-up fs-1 text-primary"></i>
                  </div>
                  <Card.Title>Track Status</Card.Title>
                  <Card.Text>
                    Monitor your application status in real-time and receive
                    notifications at each step of the process.
                  </Card.Text>
                </Card.Body>
              </Card>
            </Col>
          </Row>
        </Col>
      </Row>
    </Container>
  );
};

export default About;
