import { useState } from "react";
import { useNavigate } from "react-router-dom";

function CreatorSignupPage() {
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

  const handleSignup = () => {
    if (!form.email || !form.password) {
      alert("Please fill all fields");
      return;
    }

    // get existing creators
    const existingCreators =
      JSON.parse(localStorage.getItem("es_creators")) || [];

    // check duplicate email
    const exists = existingCreators.find(
      (c) => c.email === form.email
    );

    if (exists) {
      alert("Creator already exists!");
      return;
    }

    const newCreator = {
      id: Date.now(),
      email: form.email,
      password: form.password,
    };

    const updatedCreators = [...existingCreators, newCreator];

    localStorage.setItem(
      "es_creators",
      JSON.stringify(updatedCreators)
    );

    alert("Signup successful!");

    navigate("/creator-login");
  };

  return (
    <div style={styles.page}>

      <div style={styles.card}>

        <div style={styles.logoBox}>
          <div style={styles.logo}>✦</div>
        </div>

        <h1 style={styles.heading}>Creator Signup</h1>

        <p style={styles.subtext}>
          Create your organiser account and start hosting events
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

        {/* BUTTON */}
        <button onClick={handleSignup} style={styles.button}>
          Create Account
        </button>

        <p style={styles.bottomText}>
          Already have an account?
          <a href="/creator-login" style={styles.link}>
            Login
          </a>
        </p>

      </div>

    </div>
  );
}

/* =========================
   STYLES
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
    width: "430px",
    padding: "40px",
    borderRadius: "28px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.08)",
    display: "flex",
    flexDirection: "column",
    gap: "18px",
    textAlign: "center",
  },

  logoBox: {
    display: "flex",
    justifyContent: "center",
    marginBottom: "10px",
  },

  logo: {
    width: "55px",
    height: "55px",
    borderRadius: "50%",
    background: "linear-gradient(to right, #6366F1, #0EA5E9)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: "#fff",
    fontSize: "22px",
    fontWeight: "bold",
  },

  heading: {
    fontSize: "38px",
    color: "#1E293B",
    margin: "0",
    fontWeight: "800",
  },

  subtext: {
    color: "#64748B",
    fontSize: "15px",
  },

  input: {
    padding: "16px",
    borderRadius: "14px",
    border: "1px solid #CBD5E1",
    fontSize: "15px",
    outline: "none",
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
    fontSize: "14px",
  },

  link: {
    marginLeft: "6px",
    color: "#6366F1",
    textDecoration: "none",
    fontWeight: "600",
  },
};

export default CreatorSignupPage;