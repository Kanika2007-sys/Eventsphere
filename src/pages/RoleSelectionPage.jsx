function RoleSelectionPage() {

  return (

    <div style={styles.page}>

      <h1 style={styles.heading}>
        Welcome To EventSphere
      </h1>

      <p style={styles.subtext}>
        Continue as
      </p>

      <div style={styles.container}>

        <a
          href="/creator-login"
          style={styles.card}
        >
          <h2>🎤 Event Creator</h2>

          <p>Create and manage events</p>
        </a>

        <a
          href="/attendee-login"
          style={styles.card}
        >
          <h2>🎟 Attendee</h2>

          <p>Explore and join events</p>
        </a>

      </div>

    </div>

  )
}

const styles = {

  page: {
    backgroundColor: "#F8FAFC",
    minHeight: "100vh",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center",
    alignItems: "center"
  },

  heading: {
    fontSize: "52px",
    color: "#6366F1"
  },

  subtext: {
    color: "#64748B",
    marginBottom: "50px",
    fontSize: "22px"
  },

  container: {
    display: "flex",
    gap: "40px"
  },

  card: {
    backgroundColor: "#FFFFFF",
    padding: "40px",
    width: "300px",
    borderRadius: "24px",
    textDecoration: "none",
    color: "#1E293B",
    textAlign: "center",
    boxShadow: "0 4px 15px rgba(0,0,0,0.05)"
  }

}

export default RoleSelectionPage