import { useState } from "react";
import {
  FaHome,
  FaUser,
  FaCog,
  FaEnvelope,
  FaBars
} from "react-icons/fa";
import "../css/Sidebar.css";

const Sidebar = () => {
  const [open, setOpen] = useState(false);

  return (
    <>
      {/* Mobile overlay */}
      {open && <div className="overlay" onClick={() => setOpen(false)} />}

      {/* Sidebar */}
      <div className={`sidebar ${open ? "open" : "closed"}`}>
        
        {/* Toggle button */}
        <button className="toggle-btn" onClick={() => setOpen(!open)}>
          <FaBars />
        </button>

        <div className="logo">LOGO</div>

        <ul className="menu">
          <li><FaHome /> <span>Home</span></li>
          <li><FaUser /> <span>Profile</span></li>
          <li><FaEnvelope /> <span>Messages</span></li>
          <li><FaCog /> <span>Settings</span></li>
        </ul>
      </div>
    </>
  );
};

export default Sidebar;
