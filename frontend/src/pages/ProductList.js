import { useEffect, useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";


export default function ProductList() {
  const [products, setProducts] = useState([]);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const fetchProducts = async () => {
    try {
      const res = await API.get("/products");
      setProducts(Array.isArray(res.data) ? res.data : []);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to fetch products");
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const deleteProduct = async (id) => {
    try {
      await API.delete(`/delete-product/${id}`);
      alert("Deleted");
      fetchProducts();
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete product");
    }
  };

  if (error) return <p style={{ color: "red" }}>{error}</p>;
  const styles = {
  container: {
    padding: "20px",
    backgroundColor: "#f9f9f9",
    borderRadius: "8px",
  },
};
  return (
    <div style={styles.container}>
      <h2>Products</h2>
       <button
        style={{ marginBottom: "20px" }}
        onClick={() => navigate("/add")}
      >
        Add Product
      </button>

      {products.length === 0 && <p>No products available</p>}
      {products.map((p) => (
        <div key={p.id} style={{ border: "1px solid #ccc", padding: "10px", marginBottom: "10px" }}>
          <h4>{p.name}</h4>
          <p>Price: {p.price}</p>
          <p>{p.description}</p>
          <button onClick={() => deleteProduct(p.id)}>Delete</button>
        </div>
      ))}
    </div>
  );
}
