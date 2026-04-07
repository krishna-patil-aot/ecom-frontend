// src/components/Navbar.jsx
"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const handleLogout = async () => {
    await logout();
    router.push("/login");
  };

  return (
    <nav className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
      <Link href="/products" className="text-xl font-bold text-blue-600">
        ShopApp
      </Link>
      <div className="flex items-center gap-6">
        {user ? (
          <>
            <Link
              href="/products"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Products
            </Link>
            <Link
              href="/cart"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Cart
            </Link>
            <Link
              href="/orders"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Orders
            </Link>
            {user.role === "admin" && (
              <Link
                href="/admin/products"
                className="text-sm text-orange-600 font-medium"
              >
                Admin
              </Link>
            )}
            <span className="text-sm text-gray-700 font-medium">
              {user.name}
            </span>
            <button
              onClick={handleLogout}
              className="text-sm bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-lg transition"
            >
              Logout
            </button>
          </>
        ) : (
          <>
            <Link
              href="/login"
              className="text-sm text-gray-600 hover:text-blue-600"
            >
              Login
            </Link>
            <Link
              href="/register"
              className="text-sm bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-lg transition"
            >
              Register
            </Link>
          </>
        )}
      </div>
    </nav>
  );
}
