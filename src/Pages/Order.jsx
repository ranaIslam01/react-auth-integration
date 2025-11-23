import React, { useContext, useState, useEffect } from "react";
import { AuthContext } from "../Context/AuthContext";
import { useNavigate } from "react-router-dom";

const Order = () => {
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);

  // Check if user is logged in
  useEffect(() => {
    if (!user) {
      navigate("/login");
    } else {
      // Simulate fetching orders
      setTimeout(() => {
        setOrders([
          { id: 1, title: "The Alchemist", quantity: 1, price: 20 },
          { id: 2, title: "Harry Potter", quantity: 2, price: 35 },
          { id: 3, title: "Atomic Habits", quantity: 1, price: 25 },
        ]);
        setLoading(false);
      }, 500); // spinner simulation
    }
  }, [user, navigate]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <div className="w-16 h-16 border-4 border-blue-500 border-dashed rounded-full animate-spin"></div>
      </div>
    );
  }

  // Calculate total price
  const totalPrice = orders.reduce((sum, order) => sum + order.price * order.quantity, 0);

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-blue-700">Your Orders</h1>
      
      {orders.length === 0 ? (
        <p className="text-center text-gray-500 text-lg">You have not ordered any books yet!</p>
      ) : (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-xl shadow-lg p-5 cursor-pointer bg-white"
              >
                <h2 className="text-2xl font-semibold mb-2">{order.title}</h2>
                <p className="text-gray-600 mb-1">Quantity: {order.quantity}</p>
                <p className="text-gray-600 mb-2">Price: ${order.price}</p>
                <p className="text-lg font-medium text-blue-600">
                  Subtotal: ${order.price * order.quantity}
                </p>
              </div>
            ))}
          </div>

          <div className="mt-8 text-right">
            <p className="text-xl font-bold">
              Total: <span className="text-green-600">${totalPrice}</span>
            </p>
          </div>
        </>
      )}
    </div>
  );
};

export default Order;
