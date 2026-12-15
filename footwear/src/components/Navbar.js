import React from 'react';
import { Link } from 'react-router-dom';
import {
  FiSearch,
  FiHeart,
  FiShoppingBag,
  FiUser
} from 'react-icons/fi';

import '../styles/Navbar.css';

function Navbar() {
  return (
    <nav className="navbar">

      {/* Left Side - Logo */}
      <div className="navbar-logo">
        <Link to="/">
          <img
            src="/images/STEPORA-logo.webp"
            alt="STEPORA Logo"
          />
        </Link>
      </div>

      {/* Center - Menu */}
      <div className="navbar-menu">
        <Link to="/">Home</Link>
        <Link to="/shop">Shop</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </div>

      {/* Right Side - Search and Icons */}
      <div className="navbar-icons">

        <div className="navbar-search">
          <FiSearch />
          <input
            type="text"
            placeholder="Search products..."
          />
        </div>

        <Link to="/wishlist" title="Wishlist">
          <FiHeart />
        </Link>

        <Link to="/cart" title="Shopping Cart">
          <FiShoppingBag />
        </Link>

        <Link to="/profile" title="My Profile">
          <FiUser />
        </Link>

      </div>

    </nav>
  );
}

export default Navbar;