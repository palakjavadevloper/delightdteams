import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">
      {/* Logo */}
      <div className="logo">
        <img src="/logo.png" alt="BPS Logo" />
      </div>

      {/* Menu */}
      <ul className="menu">
        <li className="active">Home</li>
        <li>About Us ▾</li>
        <li>Products ▾</li>
        <li>Gallery ▾</li>
        <li>Opportunities ▾</li>
        <li>Our Details ▾</li>
        <li>Contact</li>
      </ul>

      {/* Buttons */}
      <div className="nav-buttons">
        <button className="login-btn">Login</button>
        <button className="signup-btn">SignUp</button>
      </div>
    </nav>
  );
}

export default Navbar;
