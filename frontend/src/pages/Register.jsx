import { useState, useEffect } from "react";
import {
  Container,
  Row,
  Col,
  Form,
  Button,
  Card,
  Alert,
  Spinner,
} from "react-bootstrap";
import { useNavigate, useLocation } from "react-router-dom";
import { createApplication, getSchemes } from "../services/api";

const Register = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    schemeId: "",
    address: "",
    documents: null,
  });
  const [schemes, setSchemes] = useState([]);
  const [showAlert, setShowAlert] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    const fetchSchemes = async () => {
      try {
        const response = await getSchemes();
        setSchemes(response.data);

        // If a schemeId was passed in the state, set it
        if (location.state?.schemeId) {
          setFormData((prev) => ({
            ...prev,
            schemeId: location.state.schemeId,
          }));
        }
      } catch (err) {
        console.error("Failed to fetch schemes", err);
      }
    };

    fetchSchemes();
  }, [location]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleFileChange = (e) => {
    setFormData({
      ...formData,
      documents: e.target.files[0],
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      // Find the selected scheme to get its name
      const selectedScheme = schemes.find((s) => s._id === formData.schemeId);

      const applicationData = {
        ...formData,
        schemeName: selectedScheme ? selectedScheme.title : "",
        documents: formData.documents
          ? formData.documents.name
          : "No document uploaded",
      };

      await createApplication(applicationData);
      setShowAlert(true);
      setLoading(false);

      // Reset form
      setFormData({
        fullName: "",
        email: "",
        phone: "",
        schemeId: "",
        address: "",
        documents: null,
      });

      setTimeout(() => {
        setShowAlert(false);
        navigate("/schemes");
      }, 3000);
    } catch (err) {
      setError("Failed to submit application");
      setLoading(false);
      console.error(err);
    }
  };

  return (
    <Container className="my-5">
      <Row className="justify-content-center">
        <Col md={8}>
          <h2 className="text-center mb-4">Register for a Scheme</h2>

          {showAlert && (
            <Alert variant="success" className="mb-4">
              Your application has been submitted successfully! You will receive
              a confirmation email shortly.
            </Alert>
          )}

          {error && (
            <Alert variant="danger" className="mb-4">
              {error}
            </Alert>
          )}

          <Card className="shadow">
            <Card.Body>
              <Form onSubmit={handleSubmit}>
                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Full Name *</Form.Label>
                      <Form.Control
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Email Address *</Form.Label>
                      <Form.Control
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                </Row>

                <Row>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Phone Number *</Form.Label>
                      <Form.Control
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        required
                      />
                    </Form.Group>
                  </Col>
                  <Col md={6}>
                    <Form.Group className="mb-3">
                      <Form.Label>Select Scheme *</Form.Label>
                      <Form.Select
                        name="schemeId"
                        value={formData.schemeId}
                        onChange={handleChange}
                        required>
                        <option value="">Choose a scheme</option>
                        <option value="">House Scheme</option>
                        {schemes.map((scheme) => (
                          <option key={scheme._id} value={scheme._id}>
                            {scheme.title}
                          </option>
                        ))}
                      </Form.Select>
                    </Form.Group>
                  </Col>
                </Row>

                <Form.Group className="mb-3">
                  <Form.Label>Address *</Form.Label>
                  <Form.Control
                    as="textarea"
                    rows={3}
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    required
                  />
                </Form.Group>

                <Form.Group className="mb-4">
                  <Form.Label>Upload Required Documents *</Form.Label>
                  <Form.Control
                    type="file"
                    onChange={handleFileChange}
                    required
                  />
                  <Form.Text className="text-muted">
                    Please upload all required documents in PDF format (max
                    size: 5MB)
                  </Form.Text>
                </Form.Group>

                <div className="d-grid">
                  <Button
                    variant="primary"
                    type="submit"
                    size="lg"
                    disabled={loading}>
                    {loading ? (
                      <>
                        <Spinner
                          as="span"
                          animation="border"
                          size="sm"
                          role="status"
                          aria-hidden="true"
                          className="me-2"
                        />
                        Submitting...
                      </>
                    ) : (
                      "Submit Application"
                    )}
                  </Button>
                </div>
              </Form>
            </Card.Body>
          </Card>
        </Col>
      </Row>
    </Container>
  );
};

export default Register;
