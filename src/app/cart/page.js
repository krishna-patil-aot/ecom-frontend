// src/app/cart/page.js
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import api from "../../api/axios";

export default function CartPage() {
  const router = useRouter();
  const [cart, setCart] = useState(null);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(null); // productId being updated

  const fetchCart = async () => {
    try {
      const res = await api.get("/cart");
      setCart(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCart();
  }, []);

  const updateQty = async (productId, quantity) => {
    if (quantity < 1) return;
    setUpdating(productId);
    try {
      const res = await api.put("/cart/update", { productId, quantity });
      setCart(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const removeItem = async (productId) => {
    setUpdating(productId);
    try {
      const res = await api.delete(`/cart/remove/${productId}`);
      setCart(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setUpdating(null);
    }
  };

  const clearCart = async () => {
    try {
      await api.delete("/cart/clear");
      setCart(null);
    } catch (err) {
      console.error(err);
    }
  };

  if (loading)
    return (
      <div className="max-w-3xl mx-auto px-6 py-8 animate-pulse space-y-4">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="h-24 bg-gray-100 rounded-xl" />
        ))}
      </div>
    );

  const isEmpty = !cart || cart.items?.length === 0;

  return (
    <div className="max-w-3xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Your Cart</h1>

      {isEmpty ? (
        <div className="text-center py-20">
          <div className="text-6xl mb-4">🛒</div>
          <p className="text-gray-400 mb-4">Your cart is empty</p>
          <Link
            href="/products"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2.5 rounded-lg text-sm inline-block"
          >
            Browse Products
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {cart.items.map((item) => (
            <div
              key={item.product._id}
              className="bg-white border border-gray-200 rounded-xl p-4 flex items-center gap-4"
            >
              {/* Image */}
              <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                {item.product.images?.[0] ? (
                  <img
                    src={`http://localhost:5000${item.product.images[0]}`}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-2xl">
                    📦
                  </div>
                )}
              </div>

              {/* Info */}
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-800">
                  {item.product.name}
                </p>
                <p className="text-sm text-blue-600 font-bold">₹{item.price}</p>
              </div>

              {/* Quantity */}
              <div className="flex items-center border border-gray-200 rounded-lg overflow-hidden">
                <button
                  onClick={() => updateQty(item.product._id, item.quantity - 1)}
                  disabled={updating === item.product._id || item.quantity <= 1}
                  className="px-3 py-1.5 hover:bg-gray-100 disabled:opacity-40 text-sm"
                >
                  -
                </button>
                <span className="px-3 py-1.5 text-sm font-medium">
                  {item.quantity}
                </span>
                <button
                  onClick={() => updateQty(item.product._id, item.quantity + 1)}
                  disabled={updating === item.product._id}
                  className="px-3 py-1.5 hover:bg-gray-100 disabled:opacity-40 text-sm"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <p className="text-sm font-bold text-gray-800 w-20 text-right">
                ₹{item.price * item.quantity}
              </p>

              {/* Remove */}
              <button
                onClick={() => removeItem(item.product._id)}
                disabled={updating === item.product._id}
                className="text-red-400 hover:text-red-600 text-lg disabled:opacity-40"
              >
                ×
              </button>
            </div>
          ))}

          {/* Summary */}
          <div className="bg-gray-50 rounded-xl p-4 mt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="text-gray-600">Total</span>
              <span className="text-xl font-bold text-gray-800">
                ₹{cart.totalAmount}
              </span>
            </div>
            <div className="flex gap-3">
              <button
                onClick={clearCart}
                className="flex-1 border border-gray-300 hover:bg-gray-100 text-gray-600 py-2.5 rounded-lg text-sm transition"
              >
                Clear Cart
              </button>
              <button
                onClick={() => router.push("/checkout")}
                className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2.5 rounded-lg text-sm font-medium transition"
              >
                Checkout →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
