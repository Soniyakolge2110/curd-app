import { useState } from "react";
import API from "../services/api";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [description, setDescription] = useState("");
  const navigate = useNavigate();

  const addProduct = async () => {
    try {
      await API.post("/add-product", { name, price, description });
      alert("Product Added");
      navigate("/products"); // redirect to products page
    } catch (err) {
      alert("Failed to add product. Are you logged in?");
    }
  };

  return (
    <div style={styles.container }>
      <h2>Add Product</h2>
      <input placeholder="Name" onChange={(e) => setName(e.target.value)} />
      <input placeholder="Price" onChange={(e) => setPrice(e.target.value)} />
      <input placeholder="Description" onChange={(e) => setDescription(e.target.value)} />
      <button onClick={addProduct}>Add</button>
    </div>
  );
}
const styles = {
  container: { maxWidth: "600px", margin: "50px auto" },
  heading: { textAlign: "center" },
  addButton: {
    marginBottom: "20px",
    padding: "10px",
    backgroundColor: "#007bff",
    color: "#fff",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
  productCard: {
    border: "1px solid #ccc",
    padding: "15px",
    marginBottom: "15px",
    borderRadius: "5px",
    boxShadow: "1px 1px 5px rgba(0,0,0,0.1)",
  },
  deleteButton: {
    backgroundColor: "#dc3545",
    color: "#fff",
    border: "none",
    padding: "5px 10px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};