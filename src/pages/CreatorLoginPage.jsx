import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreatorLoginPage() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: "",
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleLogin = () => {
    const creators =
      JSON.parse(localStorage.getItem("es_creators")) || [];

    const foundCreator = creators.find(
      (c) =>
        c.email === form.email &&
        c.password === form.password
    );

    if (!foundCreator) {
      alert("Invalid email or password");
      return;
    }

    // Save session
    localStorage.setItem(
      "es_creator_user",
      JSON.stringify(foundCreator)
    );

    alert("Login successful!");

    navigate("/dashboard");
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        {/* HEADER */}
        <h1 style={styles.heading}>Creator Login</h1>

        <p style={styles.subtext}>
          Login to manage your events and dashboard
        </p>

        {/* EMAIL */}
        <input
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          style={styles.input}
        />

        {/* PASSWORD */}
        <input
          type="password"
          name="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          style={styles.input}
        />

        {/* LOGIN BUTTON */}
        <button onClick={handleLogin} style={styles.button}>
          Login
        </button>

        {/* LINK */}
        <p style={styles.bottomText}>
          New Creator?
          <a href="/creator-signup" style={styles.link}>
            Signup
          </a>
        </p>

      </div>

    </div>
  );
}

/* =========================
   STYLES (UPGRADED UI)
========================= */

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
    padding: "40px",
    borderRadius: "24px",
    width: "380px",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    textAlign: "center",
  },

  heading: {
    fontSize: "32px",
    fontWeight: "800",
    color: "#1E293B",
    margin: "0",
  },

  subtext: {
    color: "#64748B",
    fontSize: "14px",
  },

  input: {
    padding: "16px",
    borderRadius: "12px",
    border: "1px solid #CBD5E1",
    fontSize: "15px",
    outline: "none",
  },

  button: {
    background: "linear-gradient(to right, #6366F1, #0EA5E9)",
    color: "#FFFFFF",
    border: "none",
    padding: "16px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "15px",
  },

  bottomText: {
    color: "#64748B",
    fontSize: "14px",
  },

  link: {
    marginLeft: "6px",
    color: "#6366F1",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default CreatorLoginPage;