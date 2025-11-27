import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import StudentHome from './StudentHome';
import StudentProfile from './StudentProfile';
import UpdateProfile from './UpdateProfile';
import RequestBooks from './RequestBooks';
import ViewAllBooks from './ViewAllBooks';

export default function StudentNavBar() {
  const navigate = useNavigate();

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

  const navLinksStyle = { listStyle: "none", display: "flex", gap: "20px", margin: 0, padding: 0 };

  const linkStyle = { color: "white", textDecoration: "none", fontSize: "16px" };

  const contentWrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
  };

  const handleLogout = () => {
    // clear any auth tokens or session storage if needed
    alert("Logged out successfully!");
    navigate("/"); // redirect to home/login page
  };

  return (
    <div style={appStyle}>
      <nav style={navbarStyle}>
        <div style={logoStyle}>Online Library System</div>
        <ul style={navLinksStyle}>
          <li><Link to="/studenthome" style={linkStyle}>Home</Link></li>
          <li><Link to="/studentprofile" style={linkStyle}>Profile</Link></li>
          <li><Link to="/updateprofile" style={linkStyle}>Update Profile</Link></li>
          <li><Link to="/requestbooks" style={linkStyle}>Request Books</Link></li>
          <li><Link to="/viewallbooks" style={linkStyle}>View Books</Link></li>
          <li><span onClick={handleLogout} style={{ ...linkStyle, cursor: "pointer" }}>Logout</span></li>
        </ul>
      </nav>

      <div style={contentWrapperStyle}>
        <Routes>
          <Route path="/studenthome" element={<StudentHome />} />
          <Route path="/studentprofile" element={<StudentProfile />} />
          <Route path="/updateprofile" element={<UpdateProfile />} />
          <Route path="/requestbooks" element={<RequestBooks />} />
          <Route path="/viewallbooks" element={<ViewAllBooks />} />
         
        </Routes>
      </div>
    </div>
  );
}
