import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import OrderService from "../services/OrderService";
import OrderForm from "./OrderForm";
import "../App.css";

const OrderList = () => {
  const [orders, setOrders] = useState([]);
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = () => {
    OrderService.getAllOrders()
      .then((res) => setOrders(res.data))
      .catch((err) => console.error(err));
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this order?")) {
      OrderService.deleteOrder(id)
        .then(() => {
          alert("🗑️ Order deleted!");
          fetchOrders();
        })
        .catch((err) => {
          console.error("Delete failed:", err);
          alert("❌ Failed to delete order.");
        });
    }
  };

  const handleEdit = (order) => {
    setSelectedOrder(order);
    setShowForm(true);
  };

  const handleAdd = () => {
    setSelectedOrder(null);
    setShowForm(true);
  };

  const handleFormClose = () => {
    setShowForm(false);
    fetchOrders();
  };

  return (
    <div className="container">
      <div className="top-bar">
        <h2 className="title">🛍️ Order Management</h2>
        
      </div>

      {!showForm && (
        <>
          <button className="add-btn" onClick={handleAdd}>
            ➕ Add New Order
          </button>
          
          

          <table className="order-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Customer</th>
                <th>Product</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Status</th>
                <th>Date</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {orders.map((order) => (
                <tr key={order.id || order.orderId}>
                  <td>{order.id || order.orderId}</td>
                  <td>{order.customerName}</td>
                  <td>{order.productName}</td>
                  <td>{order.quantity}</td>
                  <td>{order.price}</td>
                  <td>{order.status}</td>
                  <td>{order.orderDate}</td>
                  <td>
                    <button className="edit-btn" onClick={() => handleEdit(order)}>
                      ✏️ Edit
                    </button>
                    <button className="delete-btn" onClick={() => handleDelete(order.id || order.orderId)}>
                      ❌ Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </>
      )}

      {showForm && <OrderForm order={selectedOrder} onClose={handleFormClose} />}
    </div>
  );
};

export default OrderList;
