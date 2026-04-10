// src/app/products/[id]/page.js
"use client";

import { useState, useEffect } from "react";
import { useParams, useRouter } from "next/navigation";
import { useAuth } from "../../../context/AuthContext";
import api from "../../../api/axios";

export default function ProductDetailPage() {
  const { id } = useParams();
  const { user } = useAuth();
  const router = useRouter();
  const [product, setProduct] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [addingToCart, setAddingToCart] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [cartMsg, setCartMsg] = useState("");
  const [review, setReview] = useState({ rating: 5, comment: "" });
  const [reviewMsg, setReviewMsg] = useState("");

  useEffect(() => {
    const fetch = async () => {
      try {
        const [pRes, rRes] = await Promise.all([
          api.get(`/products/${id}`),
          api.get(`/products/${id}/reviews`),
        ]);
        setProduct(pRes.data.data);
        setReviews(rRes.data.data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetch();
  }, [id]);

  const handleAddToCart = async () => {
    setAddingToCart(true);
    try {
      await api.post("/cart/add", { productId: id, quantity });
      setCartMsg("Added to cart!");
      setTimeout(() => setCartMsg(""), 3000);
    } catch (err) {
      setCartMsg(err.response?.data?.message || "Failed to add");
    } finally {
      setAddingToCart(false);
    }
  };

  const handleReviewSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await api.post(`/products/${id}/reviews`, review);
      setReviews((prev) => [res.data.data, ...prev]);
      setReview({ rating: 5, comment: "" });
      setReviewMsg("Review added!");
      setTimeout(() => setReviewMsg(""), 3000);
    } catch (err) {
      setReviewMsg(err.response?.data?.message || "Failed to submit review");
    }
  };

  if (loading)
    return (
      <div className="max-w-4xl mx-auto px-6 py-8">
        <div className="animate-pulse space-y-4">
          <div className="h-64 bg-gray-100 rounded-xl" />
          <div className="h-8 bg-gray-100 rounded w-2/3" />
          <div className="h-4 bg-gray-100 rounded w-1/3" />
        </div>
      </div>
    );

  if (!product)
    return (
      <div className="text-center py-20 text-gray-400">Product not found</div>
    );

  return (
    <div className="max-w-4xl mx-auto px-6 py-8">
      {/* Product detail */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-10">
        <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden">
          {product.images?.[0] ? (
            <img
              src={`http://localhost:5000${product.images[0]}`}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-6xl">
              📦
            </div>
          )}
        </div>

        <div>
          <p className="text-sm text-gray-400 mb-1">{product.category?.name}</p>
          <h1 className="text-2xl font-bold text-gray-800 mb-2">
            {product.name}
          </h1>
          <div className="flex items-center gap-3 mb-4">
            <span className="text-3xl font-bold text-blue-600">
              ₹{product.price}
            </span>
            {product.ratings?.count > 0 && (
              <span className="text-sm text-yellow-500">
                ★ {product.ratings.average} ({product.ratings.count} reviews)
              </span>
            )}
          </div>
          <p className="text-gray-600 text-sm mb-6">{product.description}</p>
          <p
            className={`text-sm mb-4 font-medium ${product.stock > 0 ? "text-green-600" : "text-red-500"}`}
          >
            {product.stock > 0 ? `${product.stock} in stock` : "Out of stock"}
          </p>

          {product.stock > 0 && (
            <div className="flex items-center gap-3 mb-4">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="px-3 py-2 hover:bg-gray-100 text-lg"
                >
                  -
                </button>
                <span className="px-4 py-2 text-sm font-medium">
                  {quantity}
                </span>
                <button
                  onClick={() =>
                    setQuantity((q) => Math.min(product.stock, q + 1))
                  }
                  className="px-3 py-2 hover:bg-gray-100 text-lg"
                >
                  +
                </button>
              </div>
              <button
                onClick={handleAddToCart}
                disabled={addingToCart}
                className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2.5 rounded-lg text-sm font-medium transition"
              >
                {addingToCart ? "Adding..." : "Add to Cart"}
              </button>
            </div>
          )}

          {cartMsg && (
            <p
              className={`text-sm ${cartMsg.includes("!") ? "text-green-600" : "text-red-500"}`}
            >
              {cartMsg}
            </p>
          )}
        </div>
      </div>

      {/* Reviews */}
      <div className="border-t border-gray-100 pt-8">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          Reviews ({reviews.length})
        </h2>

        {/* Write review */}
        <form
          onSubmit={handleReviewSubmit}
          className="bg-gray-50 rounded-xl p-4 mb-6"
        >
          <p className="text-sm font-medium text-gray-700 mb-3">
            Write a review
          </p>
          <div className="flex items-center gap-2 mb-3">
            <span className="text-sm text-gray-600">Rating:</span>
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => setReview((r) => ({ ...r, rating: star }))}
                className={`text-xl ${star <= review.rating ? "text-yellow-400" : "text-gray-300"}`}
              >
                ★
              </button>
            ))}
          </div>
          <textarea
            required
            placeholder="Share your experience..."
            value={review.comment}
            onChange={(e) =>
              setReview((r) => ({ ...r, comment: e.target.value }))
            }
            rows={3}
            className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 mb-3"
          />
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg text-sm"
          >
            Submit Review
          </button>
          {reviewMsg && (
            <p
              className={`text-sm mt-2 ${reviewMsg.includes("!") ? "text-green-600" : "text-red-500"}`}
            >
              {reviewMsg}
            </p>
          )}
        </form>

        {/* Reviews list */}
        {reviews.length === 0 ? (
          <p className="text-gray-400 text-sm">No reviews yet. Be the first!</p>
        ) : (
          <div className="space-y-4">
            {reviews.map((r) => (
              <div
                key={r._id}
                className="bg-white border border-gray-100 rounded-xl p-4"
              >
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-8 h-8 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-xs font-bold">
                    {r.user?.name?.[0]?.toUpperCase()}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-gray-800">
                      {r.user?.name}
                    </p>
                    <div className="flex text-yellow-400 text-xs">
                      {"★".repeat(r.rating)}
                      {"☆".repeat(5 - r.rating)}
                    </div>
                  </div>
                  <span className="ml-auto text-xs text-gray-400">
                    {new Date(r.createdAt).toLocaleDateString()}
                  </span>
                </div>
                <p className="text-sm text-gray-600">{r.comment}</p>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
