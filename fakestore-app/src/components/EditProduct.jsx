import axios from "axios";
import { useState } from "react";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import Container from "react-bootstrap/Container";
import { useParams, useNavigate } from "react-router-dom";
import { useEffect } from "react";

function EditProduct() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState("");
  const [category, setCategory] = useState("");
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  // Fetch product data to pre-fill form fields
  useEffect(() => {
    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((response) => {
        const product = response.data;
        setTitle(product.title || "");
        setDescription(product.description || "");
        setPrice(product.price || "");
        setImage(product.image || "");
        setCategory(product.category || "");
      })
      .catch(() => {
        setError("Failed to fetch product data");
      });
  }, [id]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const updatedProduct = { title, description, price, image, category };
    axios
      .put(`https://fakestoreapi.com/products/${id}`, updatedProduct)
      .then(() => {
        setSuccess(true);
        setError("");
        navigate(`/products/${id}`);
      })
      .catch(() => {
        setError("Failed to update product");
        setSuccess(false);
      });
  };

  return (
    <Container>
      <h1
        style={{
          textAlign: "center",
          color: "blue",
          border: "5px solid grey",
          borderRadius: "5px",
          padding: "10px",
        }}
      >
        Edit Product
      </h1>
      {success && (
        <Alert variant="success">Product updated successfully!</Alert>
      )}
      {error && <Alert variant="danger">{error}</Alert>}
      <Form onSubmit={handleSubmit}>
        <Form.Group controlId="formTitle">
          <Form.Label>Title</Form.Label>
          <Form.Control
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="formDescription">
          <Form.Label>Description</Form.Label>
          <Form.Control
            as="textarea"
            rows={3}
            value={description}
            onChange={(e) => setDescription(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="formPrice">
          <Form.Label>Price</Form.Label>
          <Form.Control
            type="number"
            value={price}
            onChange={(e) => setPrice(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="formImage">
          <Form.Label>Image URL</Form.Label>
          <Form.Control
            type="text"
            value={image}
            onChange={(e) => setImage(e.target.value)}
          />
        </Form.Group>
        <Form.Group controlId="formCategory">
          <Form.Label>Category</Form.Label>
          <Form.Control
            type="text"
            value={category}
            onChange={(e) => setCategory(e.target.value)}
          />
        </Form.Group>
        <Button variant="primary" type="submit">
          Update Product
        </Button>
      </Form>
    </Container>
  );
}

export default EditProduct;
