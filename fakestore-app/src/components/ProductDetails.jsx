import { useState, useEffect } from "react";
import axios from "axios";
import Card from 'react-bootstrap/Card';
import Container from 'react-bootstrap/Container';
import Row from 'react-bootstrap/Row';
import Col from 'react-bootstrap/Col';
import { Link } from 'react-router';
import ProductList from "./ProductList";
import { useParams } from "react-router-dom";

function ProductDetails() {
    const { id } = useParams();
    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
   const handleDelete = () => {
     axios
       .delete(`https://fakestoreapi.com/products/${id}`)
       .then(() => {
         alert("Product deleted!");
         // Optionally redirect or update UI here
       })
       .catch(() => {
         alert("Failed to delete product.");
       });
   };
    useEffect(() => {
        axios
            .get(`https://fakestoreapi.com/products/${id}`)
            .then((response) => {
                setProduct(response.data);
                setLoading(false);
            })
            .catch(() => {
                setError("Failed to fetch product details");
                setLoading(false);
            });
    }, [id]);

    if (loading) return <p>Loading product details...</p>;
    if (error) return <p>{error}</p>;

    return (
        <>
            <h1 className="mt-5" style={{ textAlign: "center", color: "blue", border: "5px solid grey", borderRadius: "5px", padding: "10px", }}>Product Details</h1>
            <Card className="mt-4">
                <Card.Img variant="top" src={product.image} alt={product.title} style={{ height: "400px", objectFit: "contain" }} />
                <Card.Body>
                    <Card.Title>{product.title}</Card.Title>
                    <Card.Text>{product.description}</Card.Text>
                    <Card.Text>${product.price}</Card.Text>
                    <Link to={`/products/${product.id}`} className="btn btn-primary">Add to Cart</Link>
                    <button className="btn btn-danger" onClick={handleDelete}>Delete</button>
                </Card.Body>
            </Card>
        </>
    );
}
export default ProductDetails