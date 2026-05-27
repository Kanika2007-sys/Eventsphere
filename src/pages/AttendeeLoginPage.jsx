import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApp } from "../context/AppContext";

function AttendeeLoginPage() {
  const navigate = useNavigate();
  const { setUser } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // get stored user
    const storedUser = JSON.parse(localStorage.getItem("es_user"));

    if (!storedUser) {
      alert("No account found. Please signup first.");
      navigate("/attendee-signup");
      return;
    }

    // simple validation (frontend only system)
    if (
      storedUser.email === email &&
      storedUser.password === password
    ) {
      setUser(storedUser);

      alert("Login successful!");

      navigate("/events");
    } else {
      alert("Invalid credentials");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Attendee Login</h1>

        <p style={styles.subtext}>
          Login to continue exploring events
        </p>

        <input
          type="email"
          placeholder="Email"
          style={styles.input}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          style={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button style={styles.button} onClick={handleLogin}>
          Login
        </button>

        <p style={styles.bottomText}>
          New Attendee?
          <a href="/attendee-signup" style={styles.link}>
            Signup
          </a>
        </p>
      </div>
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    backgroundColor: "#F8FAFC",
    minHeight: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    padding: "20px",
  },

  card: {
    backgroundColor: "#FFFFFF",
    width: "420px",
    padding: "40px",
    borderRadius: "24px",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    display: "flex",
    flexDirection: "column",
    gap: "20px",
    textAlign: "center",
  },

  heading: {
    fontSize: "40px",
    color: "#1E293B",
    margin: "0",
    lineHeight: "1.2",
  },

  subtext: {
    color: "#64748B",
  },

  input: {
    padding: "18px",
    borderRadius: "14px",
    border: "1px solid #CBD5E1",
    fontSize: "16px",
  },

  button: {
    background: "linear-gradient(to right, #6366F1, #0EA5E9)",
    color: "#FFFFFF",
    border: "none",
    padding: "16px",
    borderRadius: "14px",
    fontSize: "16px",
    fontWeight: "600",
    cursor: "pointer",
  },

  bottomText: {
    color: "#64748B",
  },

  link: {
    marginLeft: "8px",
    color: "#6366F1",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default AttendeeLoginPage;