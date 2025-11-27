import React from "react";


export default function AboutUs() {
  const styles = {
    page: {
      fontFamily: "Segoe UI, Roboto, system-ui, -apple-system, 'Helvetica Neue', Arial",
      background: "linear-gradient(180deg,#0f1724 0%, #0b1220 100%)",
      color: "#e6eef8",
      minHeight: "100vh",
      padding: 24,
      boxSizing: "border-box",
      display: "flex",
      justifyContent: "center"
    },
    container: {
      width: "100%",
      maxWidth: 900,
      background: "rgba(255,255,255,0.03)",
      borderRadius: 12,
      padding: 28,
      boxShadow: "0 6px 30px rgba(2,6,23,0.6)",
      boxSizing: "border-box"
    },
    header: { marginBottom: 20, borderBottom: "1px solid rgba(255,255,255,0.05)", paddingBottom: 12 },
    title: { margin: 0, fontSize: 28, color: "#eaf2ff" },
    subtitle: { margin: "6px 0 0 0", fontSize: 15, color: "#9fb4d1" },
    section: { marginBottom: 20 },
    sectionTitle: { fontSize: 20, marginBottom: 8, color: "#f1f5f9" },
    text: { fontSize: 15, lineHeight: 1.6, color: "#cfdbe9" },
    team: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(200px,1fr))", gap: 16, marginTop: 12 },
    card: { background: "rgba(255,255,255,0.02)", padding: 14, borderRadius: 10, border: "1px solid rgba(255,255,255,0.03)" },
    name: { fontWeight: 700, margin: "8px 0 4px 0", fontSize: 16 },
    role: { fontSize: 13, color: "#9fb4d1" },
    footer: { marginTop: 24, textAlign: "center", color: "#93a6c0", fontSize: 13 }
  };

  const teamMembers = [
    { id: 1, name: "John Doe", role: "System Administrator" },
    { id: 2, name: "Jane Smith", role: "Librarian" },
    { id: 3, name: "Alice Johnson", role: "Frontend Developer" },
    { id: 4, name: "Michael Lee", role: "Backend Developer" }
  ];

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <h1 style={styles.title}>About Us</h1>
          <p style={styles.subtitle}>Learn more about the Online Library Management System and our team</p>
        </header>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Our Mission</h2>
          <p style={styles.text}>
            Our Online Library Management System is designed to simplify the way students, faculty,
            and librarians interact with library resources. Our goal is to make accessing and
            managing books faster, easier, and more efficient.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Features</h2>
          <p style={styles.text}>
            The system provides features such as book search, borrowing and returning, due date
            tracking, and account management. Admins and librarians can manage inventory, oversee
            student accounts, and generate usage reports.
          </p>
        </section>

        <section style={styles.section}>
          <h2 style={styles.sectionTitle}>Meet Our Team</h2>
          <div style={styles.team}>
            {teamMembers.map(member => (
              <div key={member.id} style={styles.card}>
                <div style={styles.name}>{member.name}</div>
                <div style={styles.role}>{member.role}</div>
              </div>
            ))}
          </div>
        </section>

        <footer style={styles.footer}>
          © {new Date().getFullYear()} Online Library — All Rights Reserved
        </footer>
      </div>
    </div>
  );
}