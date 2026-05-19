/**
 * NotFound.jsx
 * 
 * 404 Not Found page component.
 * Displayed when a user navigates to a route that doesn't exist.
 */

export default function NotFound() {
  return (
    <div style={{
      minHeight: "100vh",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      backgroundColor: "#f9fafb",
      padding: "1rem"
    }}>
      <div style={{
        textAlign: "center"
      }}>
        <h1 style={{
          fontSize: "3.75rem",
          fontWeight: "bold",
          color: "#1f2937",
          marginBottom: "1rem"
        }}>
          404
        </h1>
        <p style={{
          fontSize: "1.5rem",
          fontWeight: "600",
          color: "#4b5563",
          marginBottom: "2rem"
        }}>
          Page Not Found
        </p>
        <a href="/" style={{
          backgroundColor: "#2563eb",
          color: "white",
          padding: "0.75rem 1.5rem",
          borderRadius: "0.5rem",
          textDecoration: "none",
          fontWeight: "600",
          display: "inline-block",
          transition: "background-color 0.3s ease"
        }}
        onMouseEnter={(e) => e.target.style.backgroundColor = "#1d4ed8"}
        onMouseLeave={(e) => e.target.style.backgroundColor = "#2563eb"}
        >
          Back to Home
        </a>
      </div>
    </div>
  );
}