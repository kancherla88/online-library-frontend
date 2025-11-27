import React, { useState } from "react";



export default function HomePage() {
  const [query, setQuery] = useState("");
  const [books] = useState([
    { id: 1, title: "Introduction to Algorithms", author: "Cormen et al.", available: 4 },
    { id: 2, title: "Clean Code", author: "Robert C. Martin", available: 0 },
    { id: 3, title: "Design Patterns", author: "Gamma et al.", available: 2 },
    { id: 4, title: "Modern React with Hooks", author: "Someone Dev", available: 5 }
  ]);

  const filtered = books.filter(b =>
    b.title.toLowerCase().includes(query.toLowerCase()) ||
    b.author.toLowerCase().includes(query.toLowerCase())
  );

  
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
      maxWidth: 1100,
      background: "rgba(255,255,255,0.03)",
      borderRadius: 12,
      padding: 24,
      boxShadow: "0 6px 30px rgba(2,6,23,0.6)",
      boxSizing: "border-box"
    },
    header: { display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, flexWrap: "wrap" },
    brand: { display: "flex", alignItems: "center", gap: 12 },
    logo: { width: 56, height: 56, borderRadius: 8, display: "grid", placeItems: "center", background: "linear-gradient(135deg,#3b82f6,#06b6d4)", color: "white", fontWeight: 700, fontSize: 18 },
    titleBlock: { lineHeight: 1 },
    title: { margin: 0, fontSize: 20, color: "#eaf2ff" },
    subtitle: { margin: 0, fontSize: 13, color: "#9fb4d1" },
    searchWrap: { flex: 1, display: "flex", justifyContent: "flex-end" },
    search: { display: "flex", alignItems: "center", gap: 8, background: "rgba(255,255,255,0.03)", padding: 8, borderRadius: 10, border: "1px solid rgba(255,255,255,0.04)" },
    input: { background: "transparent", border: "none", outline: "none", color: "#eaf2ff", minWidth: 220, fontSize: 14 },
    hero: { display: "flex", gap: 20, marginTop: 20, flexWrap: "wrap" },
    heroLeft: { flex: "1 1 420px" },
    heroRight: { flex: "1 1 300px", minWidth: 260 },
    card: { background: "linear-gradient(180deg, rgba(255,255,255,0.02), rgba(255,255,255,0.01))", borderRadius: 10, padding: 18, boxSizing: "border-box", border: "1px solid rgba(255,255,255,0.03)" },
    cta: { display: "inline-block", marginTop: 12, padding: "10px 14px", borderRadius: 8, background: "#0ea5e9", color: "#05263b", fontWeight: 700, textDecoration: "none" },
    stats: { display: "flex", gap: 12, marginTop: 12, flexWrap: "wrap" },
    stat: { flex: "1 1 120px", padding: 12, borderRadius: 8, background: "rgba(255,255,255,0.02)", textAlign: "center" },
    bookGrid: { display: "grid", gridTemplateColumns: "repeat(auto-fill,minmax(220px,1fr))", gap: 12, marginTop: 16 },
    bookCard: { padding: 12, borderRadius: 10, boxSizing: "border-box", background: "rgba(255,255,255,0.02)", border: "1px solid rgba(255,255,255,0.03)" },
    badge: available => ({ display: "inline-block", padding: "6px 8px", borderRadius: 8, fontSize: 12, fontWeight: 700, background: available ? "#10b981" : "#ef4444", color: "white" }),
    footer: { marginTop: 18, textAlign: "center", color: "#93a6c0", fontSize: 13 }
  };

  const totalBooks = books.length;
  const availableBooks = books.reduce((s, b) => s + (b.available > 0 ? 1 : 0), 0);

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <header style={styles.header}>
          <div style={styles.brand}>
            <div style={styles.logo}>OL</div>
            <div style={styles.titleBlock}>
              <h1 style={styles.title}>Online Library</h1>
              <p style={styles.subtitle}>Search, borrow and manage books — fast and simple</p>
            </div>
          </div>

          <div style={styles.searchWrap}>
            <div style={styles.search}>
              <input
                aria-label="Search books or authors"
                placeholder="Search by title or author..."
                style={styles.input}
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
              <button style={{ background: "transparent", border: "none", color: "#9fb4d1", fontWeight: 700, cursor: "pointer" }} onClick={() => setQuery("")}>Clear</button>
            </div>
          </div>
        </header>

        <main>
          <section style={styles.hero}>
            <div style={{ ...styles.card, ...styles.heroLeft }}>
              <h2 style={{ margin: 0 }}>Welcome back!</h2>
              <p style={{ color: "#9fb4d1", marginTop: 8 }}>Find textbooks, reference books and e-resources. Reserve a copy or read online.</p>
              <a href="#books" style={styles.cta}>Browse Books</a>

              <div style={styles.stats}>
                <div style={styles.stat}>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{totalBooks}</div>
                  <div style={{ fontSize: 12, color: "#9fb4d1" }}>Total Titles</div>
                </div>
                <div style={styles.stat}>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>{availableBooks}</div>
                  <div style={{ fontSize: 12, color: "#9fb4d1" }}>Available Now</div>
                </div>
                <div style={styles.stat}>
                  <div style={{ fontSize: 22, fontWeight: 800 }}>12</div>
                  <div style={{ fontSize: 12, color: "#9fb4d1" }}>Active Borrowers</div>
                </div>
              </div>
            </div>

            <aside style={{ ...styles.card, ...styles.heroRight }}>
              <h3 style={{ marginTop: 0 }}>Quick Actions</h3>
              <ul style={{ paddingLeft: 18, color: "#cfe6ff" }}>
                <li>Request new book</li>
                <li>View issued books</li>
                <li>Renew current loans</li>
              </ul>

              <div style={{ marginTop: 12 }}>
                <strong>Library Hours</strong>
                <div style={{ color: "#9fb4d1", marginTop: 6 }}>Mon - Sat: 9:00 AM - 6:00 PM</div>
              </div>
            </aside>
          </section>

          <section id="books" style={{ marginTop: 16 }}>
            <h3 style={{ margin: "6px 0 0 0" }}>Featured Books</h3>
            <div style={styles.bookGrid}>
              {filtered.map(book => (
                <article key={book.id} style={styles.bookCard}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 8 }}>
                    <div>
                      <div style={{ fontWeight: 800 }}>{book.title}</div>
                      <div style={{ fontSize: 13, color: "#9fb4d1" }}>{book.author}</div>
                    </div>
                    <div style={styles.badge(book.available > 0)}>{book.available > 0 ? "Available" : "Out"}</div>
                  </div>

                  <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                    <button style={{ flex: 1, padding: "8px 10px", borderRadius: 8, border: "none", cursor: book.available > 0 ? "pointer" : "not-allowed", background: book.available > 0 ? "#3b82f6" : "rgba(255,255,255,0.03)", color: book.available > 0 ? "white" : "#7f8ea6" }}>Borrow</button>
                    <button style={{ padding: "8px 10px", borderRadius: 8, border: "1px solid rgba(255,255,255,0.04)", background: "transparent", color: "#cfe6ff", cursor: "pointer" }}>Details</button>
                  </div>
                </article>
              ))}

              {filtered.length === 0 && (
                <div style={{ gridColumn: "1/-1", textAlign: "center", color: "#9fb4d1", padding: 24 }}>No books match your search.</div>
              )}
            </div>
          </section>

          <footer style={styles.footer}>
            © {new Date().getFullYear()} Online Library — Built with ♥️ for learners
          </footer>
        </main>
      </div>
    </div>
  );
}
