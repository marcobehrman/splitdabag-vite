import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <div className="nav">
      <div className="nav-inner">

        <div className="brand">
          <div className="brand-mark">SB</div>
          <div className="brand-text">
            <div className="brand-title">Split The Bag</div>
            <div className="brand-sub">Fair revenue splits for artists & fans</div>
          </div>
        </div>

        <div className="links">
          <NavLink to="/" end className="link">Home</NavLink>
          <NavLink to="/artists" className="link">Artists</NavLink>
          <NavLink to="/fans" className="link">Fans</NavLink>
          <NavLink to="/how-it-works" className="link">How It Works</NavLink>
        </div>

      </div>
    </div>
  );
}
