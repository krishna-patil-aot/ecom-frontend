// app/not-found.jsx

import Link from "next/link";

export default function NotFound() {
  return (
    <div style={styles.container}>
      <h1 style={styles.title}>404</h1>
      <p style={styles.text}>Page not found</p>

      <Link href="/" style={styles.link}>
        Go back home
      </Link>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: "64px",
    fontWeight: "bold",
  },
  text: {
    marginTop: "10px",
    color: "#666",
  },
  link: {
    marginTop: "20px",
    color: "blue",
    textDecoration: "underline",
  },
};
