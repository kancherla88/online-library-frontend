import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// Import the components listed in the file structure
import AddBooks from './AddBooks';
import AdminHome from './AdminHome';
import DeleteBooks from './DeleteBooks';
import ViewAllStudents from './ViewAllStudents';
import AdminLogin from './AdminLogin'; 

// Note: This component acts as the AdminNavBar and the main layout wrapper.

export default function AdminMasterLayout() {
  const navigate = useNavigate();

  // --- Inline CSS Styles ---

  const appStyle = {
    margin: 0,
    padding: 0,
    width: "100vw",
    minHeight: "100vh",
    backgroundColor: "#1e293b", // Darker blue/slate background
    fontFamily: "Roboto, sans-serif",
    boxSizing: "border-box",
  };

  const navbarStyle = {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    backgroundColor: "#0f172a", // Very dark navy for nav bar
    color: "white",
    width: "100%",
    boxSizing: "border-box",
    boxShadow: "0 4px 6px rgba(0, 0, 0, 0.3)",
  };

  const logoStyle = { fontSize: "24px", fontWeight: "bold", letterSpacing: "1px" };

  const navLinksStyle = { listStyle: "none", display: "flex", gap: "25px", margin: 0, padding: 0 };

  const linkStyle = { 
    color: "white", 
    textDecoration: "none", 
    fontSize: "16px",
    padding: "8px 12px",
    borderRadius: "4px",
    transition: "background-color 0.2s" 
  };
  
  const logoutButtonStyle = {
    ...linkStyle, 
    backgroundColor: "#dc2626", // Red background for logout
    cursor: "pointer" 
  };

  const contentWrapperStyle = {
    display: "flex",
    justifyContent: "center",
    alignItems: "flex-start",
    padding: "40px 20px",
  };

  // --- Handler Function ---

  const handleLogout = () => {
    // In a real app, you would clear the admin authentication token here
    console.log("Admin logged out.");
    alert("Admin Logged out successfully!");
    navigate("/admin/login"); // Redirect to AdminLogin.jsx path
  };

  // --- Component Render ---

  return (
    <div style={appStyle}>
      {/* CONDITIONAL RENDERING: 
        In a real app, you would hide the <nav> bar if the user is on the /admin/login route. 
        For simplicity here, we'll keep it visible, but note it should typically be hidden 
        on the login screen.
      */}
      <nav style={navbarStyle}>
        <div style={logoStyle}>Online library Management Syatem</div>
        <ul style={navLinksStyle}>
          {/* AdminHome.jsx */}
          <li><Link to="/admin/home" style={linkStyle}>Dashboard</Link></li> 
          
          {/* AddBooks.jsx */}
          <li><Link to="/admin/add-books" style={linkStyle}>Add Books</Link></li>
          
          {/* DeleteBooks.jsx */}
          <li><Link to="/admin/delete-books" style={linkStyle}>Delete Books</Link></li>
          
          {/* ViewAllStudents.jsx */}
          <li><Link to="/admin/view-students" style={linkStyle}>View Students</Link></li>
          
          {/* Logout (redirects to AdminLogin.jsx route) */}
          <li><span onClick={handleLogout} style={logoutButtonStyle}>Logout</span></li>
        </ul>
      </nav>

      {/* Routes for rendering the content of the selected page */}
      <div style={contentWrapperStyle}>
        <Routes>
          {/* The new AdminLogin route */}
          <Route path="/admin/login" element={<AdminLogin />} /> 
          
          {/* Protected Routes (Dashboard requires login) */}
          <Route path="/admin/home" element={<AdminHome />} />
          <Route path="/admin/add-books" element={<AddBooks />} />
          <Route path="/admin/delete-books" element={<DeleteBooks />} />
          <Route path="/admin/view-students" element={<ViewAllStudents />} />
          
          {/* Default/Catch-all path for /admin */}
          <Route path="/admin" element={<AdminHome />} /> 
        </Routes>
      </div>
    </div>
  );
}