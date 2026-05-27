import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useApp } from "../context/AppContext";

function AttendeeSignupPage() {
  const navigate = useNavigate();
  const { setUser } = useApp();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleSignup = () => {
    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    const newUser = {
      email,
      password,
      type: "attendee",
    };

    // save to localStorage
    localStorage.setItem("es_user", JSON.stringify(newUser));

    // save to global context
    setUser(newUser);

    alert("Signup successful!");

    // redirect safely
    navigate("/attendee-login");
  };

  return (
    <div style={styles.page}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Attendee Signup</h1>

        <p style={styles.subtext}>
          Create your attendee account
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

        <button style={styles.button} onClick={handleSignup}>
          Signup
        </button>

        <p style={styles.bottomText}>
          Already have an account?{" "}
          <Link to="/attendee-login" style={styles.link}>
            Login
          </Link>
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
    marginLeft: "6px",
    color: "#6366F1",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default AttendeeSignupPage;