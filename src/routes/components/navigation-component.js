import React from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { signOut } from "firebase/auth";
import { auth } from "../utils/firebase";
import { useAuth } from "../context/AuthContext";
import "./navigation-module.css";

function Navbar() {
  const { currentUser } = useAuth();
  const isLoggedIn = !!currentUser;
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (err) {
      console.error("Sign-out failed:", err);
    }
  };

  return (
    <section className="navbar">
      <nav className="main-nav">
        <h1>
          <Link className="nav-link" to="/">
            Garage Site
          </Link>
        </h1>
        <ul>
          {isHomePage && (
            <>
              <li>
                <a className="nav-link" href="#about">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/gear.png`}
                    alt=""
                    className="gear-icon"
                  />
                  About
                </a>
              </li>
              <li>
                <a className="nav-link" href="#services">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/gear.png`}
                    alt=""
                    className="gear-icon"
                  />
                  Services
                </a>
              </li>
              <li>
                <a className="nav-link" href="#contact">
                  <img
                    src={`${process.env.PUBLIC_URL}/images/gear.png`}
                    alt=""
                    className="gear-icon"
                  />
                  Contact
                </a>
              </li>
            </>
          )}
          {isLoggedIn ? (
            <>
              <li>
                <span className="nav-user">
                  {currentUser.displayName || currentUser.email}
                </span>
              </li>
              <li>
                <button
                  className="nav-link nav-logout-btn"
                  onClick={handleLogout}
                >
                  Logout
                </button>
              </li>
            </>
          ) : (
            <li>
              <NavLink
                to="/login"
                className={({ isActive }) =>
                  isActive ? "nav-link active" : "nav-link"
                }
              >
                Login
              </NavLink>
            </li>
          )}
        </ul>
      </nav>
    </section>
  );
}

export default Navbar;
