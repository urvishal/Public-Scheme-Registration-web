import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Badge,
  Spinner,
  Alert,
} from "react-bootstrap";
import { useNavigate } from "react-router-dom";
import { getSchemes } from "../services/api";

const Schemes = () => {
  const [schemes, setSchemes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const response = await getSchemes();
        setSchemes(response.data);
        setLoading(false);
      } catch (err) {
        setError("Failed to fetch schemes");
        setLoading(false);
        console.error(err);
      }
    };

    fetchSchemes();
  }, []);

  const handleApplyClick = (schemeId) => {
    navigate("/register", { state: { schemeId } });
  };

  if (loading) {
    return (
      <Container className="my-5 text-center">
        <Spinner animation="border" role="status">
          <span className="visually-hidden">Loading...</span>
        </Spinner>
      </Container>
    );
  }

  if (error) {
    return (
      <Container className="my-5">
        <Alert variant="danger">{error}</Alert>
      </Container>
    );
  }

  return (
    <Container className="my-5">
      <Row className="justify-content-center mb-5">
        <Col md={8} className="text-center">
          <h2 className="mb-3">Available Government Schemes</h2>
          <p className="lead">
            Browse through various government welfare programs and find the ones
            you're eligible for.
          </p>
        </Col>
      </Row>

      <Row>
        {schemes.map((scheme) => (
          <Col md={6} lg={4} key={scheme._id} className="mb-4">
            <Card className="h-100 shadow-sm">
              <Card.Body>
                <div className="d-flex justify-content-between align-items-start mb-3">
                  <Badge bg="secondary">{scheme.category}</Badge>
                  <div className="text-primary">
                    <i className="bi bi-bookmark-plus"></i>
                  </div>
                </div>
                <Card.Title>{scheme.title}</Card.Title>
                <Card.Text>{scheme.description}</Card.Text>

                <div className="mt-auto">
                  <h6 className="text-muted">Eligibility:</h6>
                  <p className="small">{scheme.eligibility}</p>

                  <h6 className="text-muted">Benefits:</h6>
                  <p className="small">{scheme.benefits}</p>
                </div>
              </Card.Body>
              <Card.Footer className="bg-white border-0">
                <Button
                  variant="outline-primary"
                  size="sm"
                  onClick={() => handleApplyClick(scheme._id)}>
                  Apply Now
                </Button>
              </Card.Footer>
            </Card>
          </Col>
        ))}
      </Row>
    </Container>
  );
};

export default Schemes;
