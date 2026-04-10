// src/app/settings/page.js
"use client";

import { useState } from "react";
import Link from "next/link";
import { useAuth } from "../../context/AuthContext";
import api from "../../api/axios";

export default function SettingsPage() {
  const { user, logout } = useAuth();
  const [form, setForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirm: "",
  });
  const [saving, setSaving] = useState(false);
  const [success, setSuccess] = useState("");
  const [error, setError] = useState("");

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handlePasswordChange = async (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");
    if (form.newPassword !== form.confirm) {
      return setError("New passwords do not match");
    }
    if (form.newPassword.length < 6) {
      return setError("Password must be at least 6 characters");
    }
    setSaving(true);
    try {
      await api.put("/users/profile", {
        currentPassword: form.currentPassword,
        password: form.newPassword,
      });
      setSuccess("Password changed successfully!");
      setForm({ currentPassword: "", newPassword: "", confirm: "" });
      setTimeout(() => setSuccess(""), 3000);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to change password");
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto px-6 py-8">
      <h1 className="text-2xl font-bold text-gray-800 mb-6">Settings</h1>

      {/* Account info card */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <h2 className="font-semibold text-gray-700 mb-3">Account</h2>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-full bg-blue-100 flex items-center justify-center text-blue-600 font-bold text-lg">
            {user?.name?.[0]?.toUpperCase()}
          </div>
          <div>
            <p className="font-medium text-gray-800">{user?.name}</p>
            <p className="text-sm text-gray-400">{user?.email}</p>
            <span
              className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                user?.role === "admin"
                  ? "bg-orange-100 text-orange-700"
                  : "bg-blue-100 text-blue-700"
              }`}
            >
              {user?.role}
            </span>
          </div>
          <Link
            href="/profile"
            className="ml-auto text-sm text-blue-600 hover:underline"
          >
            Edit Profile →
          </Link>
        </div>
      </div>

      {/* Change password */}
      <div className="bg-white border border-gray-200 rounded-xl p-6 mb-4">
        <h2 className="font-semibold text-gray-700 mb-4">Change Password</h2>

        {success && (
          <div className="bg-green-50 border border-green-200 text-green-700 text-sm rounded-lg px-4 py-3 mb-4">
            {success}
          </div>
        )}
        {error && (
          <div className="bg-red-50 border border-red-200 text-red-600 text-sm rounded-lg px-4 py-3 mb-4">
            {error}
          </div>
        )}

        <form onSubmit={handlePasswordChange} className="space-y-4">
          {[
            {
              label: "Current Password",
              name: "currentPassword",
              placeholder: "Your current password",
            },
            {
              label: "New Password",
              name: "newPassword",
              placeholder: "Min 6 characters",
            },
            {
              label: "Confirm Password",
              name: "confirm",
              placeholder: "Repeat new password",
            },
          ].map(({ label, name, placeholder }) => (
            <div key={name}>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                {label}
              </label>
              <input
                name={name}
                type="password"
                required
                placeholder={placeholder}
                value={form[name]}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded-lg px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          ))}
          <button
            type="submit"
            disabled={saving}
            className="w-full bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 text-white py-2.5 rounded-lg text-sm font-medium transition"
          >
            {saving ? "Updating..." : "Update Password"}
          </button>
        </form>
      </div>

      {/* Danger zone */}
      <div className="bg-white border border-red-200 rounded-xl p-6">
        <h2 className="font-semibold text-red-600 mb-3">Danger Zone</h2>
        <p className="text-sm text-gray-500 mb-4">
          Once you log out, you&apos;ll need your email and password to log back
          in.
        </p>
        <button
          onClick={async () => {
            await logout();
          }}
          className="bg-red-50 hover:bg-red-100 text-red-600 border border-red-200 px-4 py-2 rounded-lg text-sm transition"
        >
          Log out of all devices
        </button>
      </div>
    </div>
  );
}
