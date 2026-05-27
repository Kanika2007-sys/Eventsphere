import { useApp } from "../context/AppContext";
import Header from "../components/Header";

function AIPersonalisationPage() {

  const {
    getRecommendedEvents,
    wishlist,
    addToWishlist,
    userInterests,
    searchHistory,
  } = useApp();

  /* =========================
     AI RECOMMENDATIONS
  ========================= */

  const recommendedEvents =
    getRecommendedEvents();

  return (

    <div style={styles.page}>

      {/* HEADER */}
      <Header />

      {/* PAGE TITLE */}
      <h1 style={styles.heading}>
        AI Personalisation
      </h1>

      {/* SUBTITLE */}
      <p style={styles.subtext}>
        Smart recommendations based on your interests,
        wishlist and booking activity.
      </p>

      {/* USER INTERESTS */}
      <div style={styles.interestsBox}>

        <h3 style={styles.sectionTitle}>
          Your Interests
        </h3>

        <div style={styles.tags}>

          {userInterests.length === 0 ? (

            <p style={styles.emptyText}>
              No interests learned yet
            </p>

          ) : (

            userInterests.map(
              (interest, index) => (

                <span
                  key={index}
                  style={styles.tag}
                >
                  {interest}
                </span>
              )
            )
          )}

        </div>

      </div>

      {/* SEARCH HISTORY */}
      <div style={styles.interestsBox}>

        <h3 style={styles.sectionTitle}>
          Recent Searches
        </h3>

        <div style={styles.tags}>

          {searchHistory.length === 0 ? (

            <p style={styles.emptyText}>
              No searches yet
            </p>

          ) : (

            searchHistory.map(
              (item, index) => (

                <span
                  key={index}
                  style={styles.searchTag}
                >
                  {item}
                </span>
              )
            )
          )}

        </div>

      </div>

      {/* WISHLIST */}
      <div style={styles.interestsBox}>

        <h3 style={styles.sectionTitle}>
          Wishlist
        </h3>

        <div style={styles.tags}>

          {wishlist.length === 0 ? (

            <p style={styles.emptyText}>
              Wishlist is empty
            </p>

          ) : (

            wishlist.map(
              (event, index) => (

                <span
                  key={index}
                  style={styles.wishlistTag}
                >
                  {event.name}
                </span>
              )
            )
          )}

        </div>

      </div>

      {/* AI BANNER */}
      <div style={styles.banner}>

        <div>

          <h2 style={styles.bannerTitle}>
            Recommended For You 🤖
          </h2>

          <p style={styles.bannerText}>
            Our AI engine analyses your interests,
            bookings, wishlist and activity to
            suggest personalized events.
          </p>

        </div>

      </div>

      {/* RECOMMENDED EVENTS */}
      <div style={styles.grid}>

        {recommendedEvents.length === 0 ? (

          <p style={styles.emptyText}>
            No recommendations yet.
            Explore more events to improve AI suggestions.
          </p>

        ) : (

          recommendedEvents.map(
            (event) => (

              <div
                key={event.id}
                style={styles.card}
              >

                {/* EVENT IMAGE */}
                <img
                  src={
                    event.banner ||
                    "https://images.unsplash.com/photo-1521737604893-d14cc237f11d"
                  }
                  alt="event"
                  style={styles.image}
                />

                {/* CONTENT */}
                <div style={styles.content}>

                  <h2 style={styles.title}>
                    {event.name}
                  </h2>

                  <p style={styles.city}>
                    📍 {event.city}
                  </p>

                  <p style={styles.category}>
                    {event.category}
                  </p>

                  <p style={styles.reason}>
                    Recommended based on your interests
                  </p>

                  {/* EVENT DETAILS */}
                  <div style={styles.detailsBox}>

                    <div>

                      <p style={styles.detailLabel}>
                        Date
                      </p>

                      <p style={styles.detailValue}>
                        {event.date}
                      </p>

                    </div>

                    <div>

                      <p style={styles.detailLabel}>
                        Seats
                      </p>

                      <p style={styles.detailValue}>
                        {event.capacity}
                      </p>

                    </div>

                  </div>

                  {/* BUTTON */}
                  <button
                    style={styles.button}
                    onClick={() =>
                      addToWishlist(event)
                    }
                  >

                    Add To Wishlist ❤️

                  </button>

                </div>

              </div>
            )
          )
        )}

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
    padding: "40px",
  },

  heading: {
    color: "#1E293B",
    fontSize: "42px",
    marginBottom: "10px",
    fontWeight: "700",
  },

  subtext: {
    color: "#64748B",
    marginBottom: "35px",
    fontSize: "18px",
  },

  interestsBox: {
    backgroundColor: "#FFFFFF",
    padding: "25px",
    borderRadius: "20px",
    marginBottom: "25px",
    boxShadow:
      "0 4px 12px rgba(0,0,0,0.04)",
  },

  sectionTitle: {
    color: "#1E293B",
    marginBottom: "20px",
    fontSize: "22px",
    fontWeight: "700",
  },

  tags: {
    display: "flex",
    flexWrap: "wrap",
    gap: "12px",
  },

  tag: {
    background:
      "linear-gradient(to right, #6366F1, #0EA5E9)",
    color: "#FFFFFF",
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: "600",
  },

  searchTag: {
    backgroundColor: "#E2E8F0",
    color: "#334155",
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: "500",
  },

  wishlistTag: {
    backgroundColor: "#FCE7F3",
    color: "#BE185D",
    padding: "10px 18px",
    borderRadius: "999px",
    fontWeight: "600",
  },

  banner: {
    background:
      "linear-gradient(to right, #6366F1, #0EA5E9)",
    padding: "40px",
    borderRadius: "24px",
    color: "#FFFFFF",
    marginBottom: "50px",
  },

  bannerTitle: {
    fontSize: "32px",
    marginBottom: "15px",
    fontWeight: "700",
  },

  bannerText: {
    fontSize: "18px",
    lineHeight: "1.7",
  },

  grid: {
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fit, minmax(320px, 1fr))",
    gap: "30px",
  },

  card: {
    backgroundColor: "#FFFFFF",
    borderRadius: "24px",
    overflow: "hidden",
    boxShadow:
      "0 4px 15px rgba(0,0,0,0.05)",
    transition: "0.3s",
  },

  image: {
    width: "100%",
    height: "220px",
    objectFit: "cover",
  },

  content: {
    padding: "25px",
  },

  title: {
    color: "#1E293B",
    marginBottom: "10px",
    fontSize: "24px",
    fontWeight: "700",
  },

  city: {
    color: "#64748B",
    marginBottom: "10px",
  },

  category: {
    color: "#0EA5E9",
    fontWeight: "600",
    marginBottom: "15px",
  },

  reason: {
    color: "#6366F1",
    marginBottom: "20px",
    fontWeight: "600",
  },

  detailsBox: {
    display: "flex",
    justifyContent: "space-between",
    backgroundColor: "#F8FAFC",
    padding: "15px",
    borderRadius: "14px",
    marginBottom: "20px",
  },

  detailLabel: {
    color: "#64748B",
    fontSize: "14px",
  },

  detailValue: {
    color: "#1E293B",
    fontWeight: "700",
    marginTop: "4px",
  },

  button: {
    background:
      "linear-gradient(to right, #6366F1, #0EA5E9)",
    color: "#FFFFFF",
    border: "none",
    padding: "14px 24px",
    borderRadius: "12px",
    cursor: "pointer",
    fontWeight: "600",
    width: "100%",
    fontSize: "16px",
  },

  emptyText: {
    color: "#64748B",
    fontSize: "16px",
  },
};

export default AIPersonalisationPage;