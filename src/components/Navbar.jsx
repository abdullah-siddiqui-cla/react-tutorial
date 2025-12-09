import React from "react";
import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full p-4 bg-gray-800 text-white">
      <div className="flex items-center justify-between max-w-3xl mx-auto">
        <div className="text-sm font-bold">
          <Link to="/">Navbar Brand</Link>
        </div>

        <div className="flex gap-6">
          <Link to="/">Home</Link>
          <Link to="/about">About</Link>
          <Link to="/products">Products</Link>
          <Link to="/use-ref">UseRef</Link>
          <Link to="/signin">Sign In</Link>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
