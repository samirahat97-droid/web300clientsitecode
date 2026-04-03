import React from "react";
import { NavLink } from "react-router";

const Navbar = () => {
  const activeClass = "text-yellow-400 font-bold"; // Active link style

  return (
    <div className="navbar bg-primary text-white shadow-md">
      
      <div className="navbar-start">
        <div className="dropdown">
          <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden text-white">
            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> 
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> 
            </svg>
          </div>

          <ul
            tabIndex="-1"
            className="menu menu-sm dropdown-content bg-base-100 text-black rounded-box z-1 mt-3 w-52 p-2 shadow">
            <li>
              <NavLink to="/" className={({ isActive }) => isActive ? activeClass : ""}>Home</NavLink>
            </li>
            <li>
              <NavLink to="/lost-items" className={({ isActive }) => isActive ? activeClass : ""}>Lost Items</NavLink>
            </li>
            <li>
              <NavLink to="/found-items" className={({ isActive }) => isActive ? activeClass : ""}>Found Items</NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => isActive ? activeClass : ""}>Contact</NavLink>
            </li>
          </ul>
        </div>

        <NavLink to="/" className="btn btn-ghost text-xl font-bold text-white">
          Lost&Found
        </NavLink>
      </div>

      <div className="navbar-center hidden lg:flex">
        <ul className="menu menu-horizontal px-1 font-medium">
          <li>
            <NavLink to="/" className={({ isActive }) => isActive ? activeClass : ""}>Home</NavLink>
          </li>
          <li>
            <NavLink to="/lost-items" className={({ isActive }) => isActive ? activeClass : ""}>Lost Items</NavLink>
          </li>
          <li>
            <NavLink to="/found-items" className={({ isActive }) => isActive ? activeClass : ""}>Found Items</NavLink>
          </li>
          <li>
            <NavLink to="/contact" className={({ isActive }) => isActive ? activeClass : ""}>Contact</NavLink>
          </li>
        </ul>
      </div>

      {/* RIGHT SIDE BUTTONS */}
      <div className="navbar-end gap-2">
        <NavLink to="/login" className="btn btn-outline btn-sm text-white border-white hover:bg-white hover:text-primary">
          Login
        </NavLink>
        <NavLink to="/register" className="btn btn-secondary btn-sm">
          Register
        </NavLink>
      </div>

    </div>
  );
};

export default Navbar;