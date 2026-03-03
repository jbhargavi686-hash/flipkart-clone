import React from "react";

function Header({ cartCount, searchTerm, setSearchTerm }) {
  return (
    <div className="navbar">
      <h2 className="logo">Flipkart Clone</h2>

      <input
        type="text"
        placeholder="Search products..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      <button className="login-btn"onClick={()=>alert("login feature coming soon!")}>Login</button>

      <div className="cart">
        Cart ({cartCount})
      </div>
    </div>
  );
}

export default Header;