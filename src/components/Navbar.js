//import { useState } from "react";
//import { Link } from "react-router-dom";
//import { CiUser } from "react-icons/ci";
//import { LuLayoutDashboard } from "react-icons/lu";
//import { MdHelpCenter } from "react-icons/md";
//import '../styles/theme.css';
//import { LiaChartBar } from "react-icons/lia";
//import { TbUserSquare } from "react-icons/tb";
//import logo from "../styles/ey-logo-black.png"
//
//export default function Navbar() {
//  const [sidebarOpen, setSidebarOpen] = useState(false);
//
//  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);
//
//  return (
//    <nav className="navbar">
//      {/* Hamburger menu for mobile */}
//      <logo/>
//      <button onClick={toggleSidebar} className="hamburger-btn">
//        ☰
//      </button>
//
//      {/* Application title in center */}
//      <div className="app-title">Financial KPI Analyzer</div>
//
//      {/* Right-side icons */}
//      <div className="right-icons">
//        {/* Dashboard & Help icons */}
//        <Link to="/" title="Dashboard" className="menu-icon">
//          <LuLayoutDashboard />
//        </Link>
//        <Link to="/about" title="Help" className="menu-icon">
//          <MdHelpCenter />
//        </Link>
//
//        {/* User icon always visible */}
//        <span className="user-icon" title="User">
//          <TbUserSquare />
//        </span>
//      </div>
//
//      {/* Sidebar for mobile menu */}
//      {sidebarOpen && (
//        <div className="sidebar">
//          <Link to="/" onClick={() => setSidebarOpen(false)}>📊 Dashboard</Link>
//          <Link to="/about" onClick={() => setSidebarOpen(false)}>❓ Help</Link>
//        </div>
//      )}
//    </nav>
//  );
//}

import { useState } from "react";
import { Link } from "react-router-dom";
import { LuLayoutDashboard } from "react-icons/lu";
import { MdHelpCenter } from "react-icons/md";
import { TbUserSquare } from "react-icons/tb";
import '../styles/theme.css';
import logo from "../styles/ey-logo-black.png";

export default function Navbar() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  return (
    <nav className="navbar">
      {/* Logo (replaces hamburger) */}
      <img
        src={logo}
        alt="Company Logo"
        className="navbar-logo"
        onClick={toggleSidebar}   // optional: logo opens menu on mobile
      />

      {/* Application title */}
      <div className="app-title">Financial KPI Analyzer</div>

      {/* Right-side icons */}
      <div className="right-icons">
        <Link to="/" title="Dashboard" className="menu-icon">
          <LuLayoutDashboard />
        </Link>
        <Link to="/about" title="Help" className="menu-icon">
          <MdHelpCenter />
        </Link>

        <span className="user-icon" title="User">
          <TbUserSquare />
        </span>
      </div>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <div className="sidebar">
          <Link to="/" onClick={() => setSidebarOpen(false)}>📊 Dashboard</Link>
          <Link to="/about" onClick={() => setSidebarOpen(false)}>❓ Help</Link>
        </div>
      )}
    </nav>
  );
}
