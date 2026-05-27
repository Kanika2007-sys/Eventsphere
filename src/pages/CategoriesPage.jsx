import Header from "../components/Header"; // ✅ import header

function CategoriesPage() {

  const categories = [
    "AI & Tech",
    "Hackathon",
    "Music",
    "Workshop",
    "Business",
    "Cyber Security",
    "Networking",
    "Startup"
  ];

  return (
    <div style={styles.page}>

      {/* ✅ REUSABLE HEADER */}
      <Header />

      <h1 style={styles.heading}>
        Event Categories
      </h1>

      <div style={styles.grid}>

        {categories.map((category, index) => (

          <div key={index} style={styles.card}>
            {category}
          </div>

        ))}

      </div>

    </div>
  );
}

/* ================= STYLES ================= */

const styles = {

  page: {
    backgroundColor: "#F8FAFC",
    minHeight: "100vh",
    padding: "40px"
  },

  heading: {
    color: "#1E293B",
    marginBottom: "40px",
    fontSize: "36px",
    fontWeight: "700"
  },

  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
    gap: "30px"
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    fontWeight: "600",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
    cursor: "pointer",
    transition: "0.2s"
  }

};

export default CategoriesPage;