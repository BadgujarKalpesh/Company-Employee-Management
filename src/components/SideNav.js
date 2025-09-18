import React from 'react';
import { NavLink } from 'react-router-dom';
import './SideNav.css';

function SideNav() {
  return (
    <nav className="side-nav">
      <h2 className="nav-title">Company Management</h2>
      <ul>
        {/* Add Dashboard Link */}
        <li>
          <NavLink to="/dashboard" className={({ isActive }) => isActive ? "active-link" : ""}>
            Dashboard
          </NavLink>
        </li>
        <li>
          <NavLink to="/companies" className={({ isActive }) => isActive ? "active-link" : ""}>
            Company List
          </NavLink>
        </li>
        <li>
          <NavLink to="/company/new" className={({ isActive }) => isActive ? "active-link" : ""}>
            New Company
          </NavLink>
        </li>
      </ul>
    </nav>
  );
}

export default SideNav;