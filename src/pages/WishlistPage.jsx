import Header from "../components/Header";
import { useApp } from "../context/AppContext";

function WishlistPage() {
  const { wishlist } = useApp();

  return (
    <div style={styles.page}>
      <Header />

      <h1 style={styles.heading}>Your Wishlist ❤️</h1>

      <p style={styles.subtext}>
        Events you saved for later will appear here.
      </p>

      {wishlist.length === 0 ? (
        <div style={styles.emptyBox}>
          <h2 style={styles.emptyTitle}>
            Your wishlist is empty
          </h2>
          <p style={styles.emptyText}>
            Explore events and click “Add To Wishlist ❤️”
          </p>
        </div>
      ) : (
        <div style={styles.grid}>
          {wishlist.map((event) => (
            <div key={event.id} style={styles.card}>
              
              {/* IMAGE */}
              <img
                src={
                  event.banner ||
                  "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                }
                alt={event.name}
                style={styles.image}
              />

              {/* CONTENT */}
              <div style={styles.content}>
                <h2 style={styles.title}>{event.name}</h2>

                <p style={styles.city}>📍 {event.city}</p>

                <p style={styles.category}>
                  {event.category}
                </p>

                <p style={styles.date}>
                  📅 {event.date}
                </p>

                {/* BUTTON */}
                <button style={styles.button}>
                  Saved ❤️
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

/* ================= STYLES ================= */

const styles = {
  page: {
    backgroundColor: "#F8FAFC",
    minHeight: "100vh",
    padding: "40px",
  },

  heading: {
    fontSize: "40px",
    fontWeight: "800",
    color: "#1E293B",
    marginBottom: "10px",
  },

  subtext: {
    color: "#64748B",
    marginBottom: "30px",
    fontSize: "16px",
  },

  emptyBox: {
    backgroundColor: "#FFFFFF",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
  },

  emptyTitle: {
    fontSize: "24px",
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: "10px",
  },

  emptyText: {
    color: "#64748B",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(300px, 1fr))",
    gap: "25px",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "20px",
    overflow: "hidden",
    boxShadow: "0 6px 18px rgba(0,0,0,0.06)",
    transition: "0.3s",
  },

  image: {
    width: "100%",
    height: "180px",
    objectFit: "cover",
  },

  content: {
    padding: "20px",
  },

  title: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#1E293B",
    marginBottom: "8px",
  },

  city: {
    color: "#64748B",
    marginBottom: "5px",
  },

  category: {
    color: "#0EA5E9",
    fontWeight: "600",
    marginBottom: "8px",
  },

  date: {
    color: "#6366F1",
    fontWeight: "600",
    marginBottom: "15px",
  },

  button: {
    width: "100%",
    padding: "10px",
    borderRadius: "10px",
    border: "none",
    background: "linear-gradient(to right, #F43F5E, #EC4899)",
    color: "#fff",
    fontWeight: "600",
    cursor: "pointer",
  },
};

export default WishlistPage;