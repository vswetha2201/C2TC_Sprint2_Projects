import axios from "axios";

const BASE_URL = "http://localhost:8080/api/orders";

class OrderService {
  getAllOrders() {
    return axios.get(BASE_URL);
  }

  createOrder(order) {
    // Ensure all backend fields are sent properly
    return axios.post(BASE_URL, {
      customerName: order.customerName,
      productName: order.productName,
      quantity: order.quantity,
      price: order.price,
      status: order.status || "Pending",
      orderDate: order.orderDate || new Date().toISOString().split("T")[0]
    });
  }

  updateOrder(id, order) {
    return axios.put(`${BASE_URL}/${id}`, {
      customerName: order.customerName,
      productName: order.productName,
      quantity: order.quantity,
      price: order.price,
      status: order.status,
      orderDate: order.orderDate || new Date().toISOString().split("T")[0]
    });
  }

  deleteOrder(id) {
    return axios.delete(`${BASE_URL}/${id}`);
  }
}

export default new OrderService();
