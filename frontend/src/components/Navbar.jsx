import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="logo">
        🏥 AIVOA CRM
      </div>

      <div className="nav-links">
        <a href="/">Dashboard</a>
        <a href="/">Interactions</a>
        <a href="/">AI Assistant</a>
      </div>

    </nav>
  );
}

export default Navbar;