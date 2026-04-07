// src/app/layout.js
import { AuthProvider } from "../context/AuthContext";

import Navbar from "../components/Navbar";

import "./globals.css";

export const metadata = {
  title: "ShopApp",
  description: "E-commerce built with Next.js",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <AuthProvider>
          <Navbar />
          <main>{children}</main>
        </AuthProvider>
      </body>
    </html>
  );
}
