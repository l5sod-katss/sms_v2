// src/Components/NavBar.jsx

import { NavLink, useNavigate } from "react-router-dom";

import {
  LayoutDashboard,
  Package,
  PackageOpen,
  FileText,
  LogOut,
  Menu,
  X,
} from "lucide-react";

import { useState } from "react";

import axios from "../api/axiosConfig";

const NavBar = () => {

  const navigate = useNavigate();

  const [open, setOpen] = useState(false);

  // =========================
  // LOGOUT
  // =========================
  const logout = async () => {

    try {

      await axios.post("/logout");

      localStorage.removeItem("userId");

      navigate("/login");

    } catch (err) {

      console.error(err);

      alert("Failed to logout");
    }
  };

  // =========================
  // NAV LINK STYLE
  // =========================
  const linkClass = ({ isActive }) =>
    `
      flex items-center gap-3
      px-4 py-3 rounded-xl
      font-medium
      transition-all duration-200
      ${
        isActive
          ? "bg-blue-600 text-white shadow-md"
          : "text-gray-700 hover:bg-blue-100 hover:text-blue-700"
      }
    `;

  return (

    <>
      {/* =========================
          MOBILE MENU BUTTON
      ========================= */}

      <button
        onClick={() => setOpen(true)}
        className="
          md:hidden
          fixed top-4 left-4
          z-50
          bg-blue-600
          text-white
          p-3
          rounded-xl
          shadow-lg
        "
      >
        <Menu size={22} />
      </button>

      {/* =========================
          MOBILE OVERLAY
      ========================= */}

      {open && (
        <div
          className="
            fixed inset-0
            bg-black/40
            z-40
            md:hidden
          "
          onClick={() => setOpen(false)}
        />
      )}

      {/* =========================
          SIDEBAR
      ========================= */}

      <aside
        className={`
          fixed md:static
          top-0 left-0
          h-screen
          w-72
          bg-white
          shadow-2xl
          z-50
          flex flex-col
          transform
          transition-transform
          duration-300
          ${
            open
              ? "translate-x-0"
              : "-translate-x-full"
          }
          md:translate-x-0
        `}
      >

        {/* =========================
            HEADER
        ========================= */}

        <div className="
          p-6
          border-b
          bg-gradient-to-r
          from-blue-600
          to-blue-700
          text-white
        ">

          <div className="flex justify-between items-center">

            <div>

              <h1 className="text-2xl font-bold">
                DAB Enterprise
              </h1>

              <p className="text-sm text-blue-100 mt-1">
                Store Management System
              </p>

            </div>

            {/* CLOSE BUTTON */}

            <button
              onClick={() => setOpen(false)}
              className="md:hidden"
            >
              <X size={24} />
            </button>

          </div>

        </div>

        {/* =========================
            MENU LINKS
        ========================= */}

        <nav className="
          flex-1
          p-4
          space-y-2
          overflow-y-auto
        ">

          <NavLink
            to="/dashboard"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <LayoutDashboard size={20} />
            Dashboard
          </NavLink>

          <NavLink
            to="/stockin"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <Package size={20} />
            Stock In
          </NavLink>

          <NavLink
            to="/stockout"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <PackageOpen size={20} />
            Stock Out
          </NavLink>

          <NavLink
            to="/report"
            className={linkClass}
            onClick={() => setOpen(false)}
          >
            <FileText size={20} />
            Reports
          </NavLink>

        </nav>

        {/* =========================
            LOGOUT SECTION
        ========================= */}

        <div className="
          p-4
          border-t
          bg-gray-50
        ">

          <button
            onClick={logout}
            className="
              w-full
              flex items-center justify-center
              gap-3
              px-4 py-3
              rounded-xl
              bg-red-500
              hover:bg-red-600
              text-white
              font-medium
              transition-all duration-200
              shadow-md
            "
          >
            <LogOut size={20} />
            Logout
          </button>

        </div>

      </aside>
    </>
  );
};

export default NavBar;