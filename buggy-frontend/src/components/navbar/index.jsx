import { NavLink, useNavigate, useLocation } from "react-router-dom";
import { useState, useEffect } from "react";
import { api } from "../../utils/api";
import "./style.css";

export default function NavBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isLoggedIn = !!localStorage.getItem("token");
  const [username, setUsername] = useState(localStorage.getItem("username") || '');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (isLoggedIn && !username) {
      api.getUserProfile().then(data => {
        localStorage.setItem("username", data.username);
        setUsername(data.username);
      }).catch(() => {});
    }
  }, [isLoggedIn]);

  // Close menu on route change
  useEffect(() => {
    setMenuOpen(false);
  }, [location]);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userId");
    localStorage.removeItem("username");
    setUsername('');
    navigate("/login");
  };

  return (
    <div className="navbar">
      <nav>
        <div className="logo">
          <img id="logo" src="/logo2.png" alt="logo" />
        </div>

        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
          <span className={`bar ${menuOpen ? 'open' : ''}`}></span>
        </button>

        <div className={`nav-content ${menuOpen ? 'show' : ''}`}>
          <div className="pages">
            <NavLink
              to="/"
              end
              className={({ isActive }) =>
                isActive ? "active" : "notActive"
              }
            >
              Home
            </NavLink>

            {isLoggedIn && (
              <>
                <NavLink
                  to="/scan"
                  className={({ isActive }) =>
                    isActive ? "active" : "notActive"
                  }
                >
                  Scan
                </NavLink>

                <NavLink
                  to="/reports"
                  className={({ isActive }) =>
                    isActive ? "active" : "notActive"
                  }
                >
                  Reports
                </NavLink>
              </>
            )}
          </div>

          <div className="register">
            {isLoggedIn ? (
              <div className="user-actions">
                <button 
                  onClick={() => navigate("/settings")}
                  className="user-profile-btn"
                  title="Profile Settings"
                >
                  <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
                    <path d="M12 12c2.21 0 4-1.79 4-4s-1.79-4-4-4-4 1.79-4 4 1.79 4 4 4zm0 2c-2.67 0-8 1.34-8 4v2h16v-2c0-2.66-5.33-4-8-4z"/>
                  </svg>
                </button>
                <button 
                  className="logout-btn" 
                  onClick={handleLogout} 
                  title="Logout"
                >
                  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor">
                    <path d="M17 7l-1.41 1.41L18.17 11H8v2h10.17l-2.58 2.58L17 17l5-5zM4 5h8V3H4c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h8v-2H4V5z"/>
                  </svg>
                </button>
              </div>
            ) : (
              <div className="auth-buttons">
                <button className="signup" onClick={() => navigate("/register")}>Sign up</button>
                <button className="login" onClick={() => navigate("/login")}>Login</button>
              </div>
            )}
          </div>
        </div>
      </nav>
    </div>
  );
}
