import { Routes, Route, Link } from 'react-router-dom';
import Home from './Home';
import About from './About';
import Registration from './Registration';
import Contact from './Contact';
import NotFound from './NotFound';
import StudentLogin from './../student/StudentLogin';
import AdminLogin from '../admin/AdminLogin';
import { useState } from 'react';

export default function MainNavBar() {
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);

  const appStyle = {
    margin: 0,
    padding: 0,
    width: "100vw",
    minHeight: "100vh",
    backgroundColor: "#0f172a",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box",
  };

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#1f2937",
    color: "white",
    width: "100%",
    boxSizing: "border-box",
  };

  const logoStyle = { fontSize: "22px", fontWeight: "bold" };

  const navLinksStyle = { listStyle: "none", display: "flex", gap: "20px", margin: 0, padding: 0, position: "relative" };

  const linkStyle = { color: "white", textDecoration: "none", fontSize: "16px", cursor: "pointer" };

  const dropdownStyle = {
    position: "absolute",
    top: "100%",
    left: 0,
    backgroundColor: "#1f2937",
    padding: "10px 0",
    minWidth: "150px",
    boxShadow: "0px 4px 6px rgba(0,0,0,0.2)",
    display: showLoginDropdown ? "block" : "none",
    zIndex: 1000,
  };

  const dropdownItemStyle = {
    padding: "8px 20px",
    color: "white",
    textDecoration: "none",
    display: "block",
    fontSize: "16px",
  };

  const contentWrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
  };

  return (
    <div style={appStyle}>
      <nav style={navbarStyle}>
        <div style={logoStyle}>Online Library Management System</div>
        <ul style={navLinksStyle}>
          <li><Link to="/" style={linkStyle}>Home</Link></li>
          <li><Link to="/about" style={linkStyle}>About</Link></li>
          <li><Link to="/studentregistration" style={linkStyle}>Register</Link></li>
          <li><Link to="/contact" style={linkStyle}>Contact</Link></li>

          {/* Login Dropdown */}
          <li
            onMouseEnter={() => setShowLoginDropdown(true)}
            onMouseLeave={() => setShowLoginDropdown(false)}
            style={{ position: "relative" }}
          >
            <span style={linkStyle}>Login ▼</span>
            <div style={dropdownStyle}>
              <Link to="/studentlogin" style={dropdownItemStyle}>Student Login</Link>
              <Link to="/adminlogin" style={dropdownItemStyle}>Admin Login</Link>
              {/* Add more login options here if needed */}
            </div>
          </li>
        </ul>
      </nav>

      <div style={contentWrapperStyle}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/studentregistration" element={<Registration />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/studentlogin" element={<StudentLogin />} />
          <Route path="/adminlogin" element={<AdminLogin />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
    </div>
  );
}
