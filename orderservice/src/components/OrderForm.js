import React, { useState, useEffect } from "react";
import OrderService from "../services/OrderService";
import "../App.css";

const OrderForm = ({ order, onClose }) => {
  const [formData, setFormData] = useState({
    customerName: "",
    productName: "",
    quantity: "",
    price: "",
    status: "",
    orderDate: new Date().toISOString().split("T")[0], // ✅ added default date
  });

  useEffect(() => {
    if (order) {
      setFormData({
        ...order,
        orderDate: order.orderDate || new Date().toISOString().split("T")[0],
      });
    }
  }, [order]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // ✅ Convert numbers and ensure valid data
    const formattedData = {
      ...formData,
      quantity: parseInt(formData.quantity),
      price: parseFloat(formData.price),
    };

    if (order && order.id) {
      // ✅ update existing order
      OrderService.updateOrder(order.id, formattedData)
        .then(() => {
          alert("✅ Order updated successfully!");
          onClose();
        })
        .catch((err) => {
          console.error("Update failed:", err);
          alert("❌ Failed to update order.");
        });
    } else {
      // ✅ create new order
      OrderService.createOrder(formattedData)
        .then(() => {
          alert("✅ Order added successfully!");
          onClose();
        })
        .catch((err) => {
          console.error("Creation failed:", err);
          alert("❌ Failed to add order.");
        });
    }
  };

  return (
    <div className="form-container">
      <h3>{order ? "✏️ Edit Order" : "➕ Add New Order"}</h3>
      <form onSubmit={handleSubmit}>
        <input
          name="customerName"
          placeholder="Customer Name"
          value={formData.customerName}
          onChange={handleChange}
          required
        />
        <input
          name="productName"
          placeholder="Product Name"
          value={formData.productName}
          onChange={handleChange}
          required
        />
        <input
          name="quantity"
          placeholder="Quantity"
          type="number"
          value={formData.quantity}
          onChange={handleChange}
          required
        />
        <input
          name="price"
          placeholder="Price"
          type="number"
          value={formData.price}
          onChange={handleChange}
          required
        />
        <input
          name="status"
          placeholder="Status"
          value={formData.status}
          onChange={handleChange}
          required
        />
        <input
          name="orderDate"
          type="date"
          value={formData.orderDate}
          onChange={handleChange}
        />

        <div className="btn-group">
          <button type="submit" className="save-btn">
            Save
          </button>
          <button type="button" className="cancel-btn" onClick={onClose}>
            Cancel
          </button>
        </div>
      </form>
    </div>
  );
};

export default OrderForm;
