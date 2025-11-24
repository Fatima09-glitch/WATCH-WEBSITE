import { useState } from "react";
import { Link } from "react-router-dom";
import logo from "../assets/logo.jpg";
import "../styles/NavBar.css";
import ReorderIcon from "@mui/icons-material/Reorder"
import { FaUserCircle } from "react-icons/fa";
import { useAuth } from "../auth/AuthContext";



const  NavBar= () => {
  const { user, logout } = useAuth();
  const [menuOpen, setMenuOpen] = useState(false);

  const toggleMenu = () => setMenuOpen(!menuOpen);
  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="navbar-left">
        <Link to="/" onClick={closeMenu}>
          <img src={logo} alt="Logo" className="navbar-logo" />
        </Link>
      </div>

      <button className="menu-toggle" onClick={toggleMenu}>
        {menuOpen ? "✖" : <ReorderIcon style={{ fontSize: "32px" }} />}
      </button>

      <div className={`navbar-links ${menuOpen ? "active" : ""}`}>

        {!user && <Link to="/login" onClick={closeMenu}>Login</Link>}

        {user && (
            <Link to="/profile" className="navProfile" onClick={closeMenu}>
               <FaUserCircle className="userIcon" />
               <span>{user.username}</span>
           </Link>
        )}
        {user && ( <Link to="/" onClick={() => { logout(); closeMenu(); }}> Logout </Link>)}
        
        {user && user.role === "admin" && <Link to="/admin" onClick={closeMenu}> Panel</Link>}
        

        <Link to="/" onClick={closeMenu}>Home</Link>
        <Link to="/movies" onClick={closeMenu}>Movies</Link>
        <Link to="/Tv_Shows" onClick={closeMenu}>Tv Shows</Link>

        
      </div>
    </nav>
  );
}
export default NavBar;
