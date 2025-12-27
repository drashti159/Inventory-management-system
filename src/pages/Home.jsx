import React, { useEffect, useState } from "react";
import api from "../api/api";
function Home() {
  const [form, setForm] = useState({
    name: "",
    category: "",
    quantity: "",
    price: "",
  });
  const [products, setProducts] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [isEditing, setIsEditing] = useState(false);
  const fetchProducts = () => {
    api.get("products/read.php").then((res) => {
      setProducts(res.data);
    });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    const data = {
      name: form.name,
      category: form.category,
      quantity: form.quantity,
      price: form.price,
    };
    api.post("products/create.php", data).then((res) => {
      if (res.data.status === "success") {
        alert(res.data.message);
        fetchProducts();
        setForm({
          name: "",
          category: "",
          quantity: "",
          price: "",
        });
      } else {
        alert(res.data.message);
      }
    });
  };

  const handleUpdateProduct = (e) => {
    e.preventDefault();
    const data = {
      id: editingId,
      name: form.name,
      category: form.category,
      quantity: form.quantity,
      price: form.price,
    };
    api.post("products/update.php", data).then((res) => {
      if (res.data.status === "success") {
        alert(res.data.message);
        fetchProducts();
        setForm({
          name: "",
          category: "",
          quantity: "",
          price: "",
        });
        setEditingId(null);
      } else {
        alert(res.data.message);
      }
    });
  };

  const handleDeleteProduct = (id) => {
    console.log("🚀 ~ handleDeleteProduct ~ id:", id);
    api.post("products/delete.php", { id }).then((res) => {
      if (res.data.status === "success") {
        alert(res.data.message);
        fetchProducts();
      } else {
        alert(res.data.message);
      }
    });
  };
  return (
    <div className="container mt-5">
      <h4>Add Product</h4>
      <form onSubmit={isEditing ? handleUpdateProduct : handleAddProduct}>
        <input
          name="name"
          className="form-control mb-2"
          placeholder="Product Name"
          onChange={handleChange}
          value={form.name}
        />
        <input
          name="category"
          className="form-control mb-2"
          placeholder="Product Category"
          onChange={handleChange}
          value={form.category}
        />
        <input
          name="quantity"
          className="form-control mb-2"
          placeholder="Product Quantity"
          onChange={handleChange}
          value={form.quantity}
        />
        <input
          name="price"
          className="form-control mb-2"
          placeholder="Product Price"
          onChange={handleChange}
          value={form.price}
        />
        <button className="btn btn-success">
          {isEditing ? "Update Product" : "Add Product"}
        </button>
      </form>

      <table className="table table-bordered mt-4">
        <thead className="table-dark">
          <tr>
            <th>Name</th>
            <th>Category</th>
            <th>Quantity</th>
            <th>Price</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {/* Product rows will go here */}
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.name}</td>
              <td>{product.category}</td>
              <td>{product.quantity}</td>
              <td>{product.price}</td>
              <td>
                <button
                  className="btn btn-warning btn-sm"
                  onClick={() => {
                    setEditingId(product.id);
                    setIsEditing(true);
                    setForm({
                      name: product.name,
                      category: product.category,
                      quantity: product.quantity,
                      price: product.price,
                    });
                  }}
                >
                  Edit
                </button>
                <button
                  className="btn btn-danger btn-sm ms-2"
                  onClick={() => {
                    handleDeleteProduct(product.id);
                  }}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Home;
