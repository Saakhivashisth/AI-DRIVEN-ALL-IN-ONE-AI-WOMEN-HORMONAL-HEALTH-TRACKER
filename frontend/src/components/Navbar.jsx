import { useState, useContext, useRef, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { FiMenu, FiX, FiLogOut, FiUser, FiClock } from "react-icons/fi";
import { BsStars } from "react-icons/bs";
import { AuthContext } from "../context/AuthContext";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useContext(AuthContext);
  const dropdownRef = useRef(null);

  const handleLogout = () => {
    logout();
    setOpen(false);
    setDropdownOpen(false);
    navigate("/");
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const navLinks = user
    ? [
        { name: "Dashboard", path: "/home" },
        { name: "Analyze", path: "/analyze" },
        { name: "Weekly", path: "/weekly" },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Login", path: "/login" },
        { name: "Signup", path: "/signup" },
      ];

  const userInitial = user?.name
    ? user.name.charAt(0).toUpperCase()
    : "W";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/60 backdrop-blur-xl shadow-lg border-b border-white/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      {/* Soft floating glow */}
      <div className="absolute -top-10 left-1/3 w-72 h-72 bg-pink-200 rounded-full blur-3xl opacity-20 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center relative z-10">

        {/* LOGO */}
        <Link to="/" className="flex items-center gap-3 group">
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-br from-pink-400 to-purple-400 flex items-center justify-center text-white shadow-lg group-hover:scale-105 transition-all duration-300">
            <BsStars className="text-xl" />
          </div>
          <span className="text-xl font-bold tracking-tight text-slate-800">
            Wellness<span className="text-pink-500">AI</span>
          </span>
        </Link>

        {/* DESKTOP MENU */}
        <div className="hidden md:flex items-center space-x-6">

          {/* Links */}
          <div className="relative flex items-center bg-white/50 backdrop-blur-xl rounded-full px-2 py-1 border border-white/60 shadow-md">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;

              return (
                <Link
                  key={link.name}
                  to={link.path}
                  className="relative px-5 py-2 rounded-full text-sm font-semibold transition-all duration-300 text-slate-600 hover:text-pink-500"
                >
                  {isActive && (
                    <motion.div
                      layoutId="navActive"
                      className="absolute inset-0 bg-white rounded-full shadow-sm"
                      transition={{ type: "spring", stiffness: 300, damping: 25 }}
                    />
                  )}
                  <span className={`relative z-10 ${isActive ? "text-pink-600" : ""}`}>
                    {link.name}
                  </span>
                </Link>
              );
            })}
          </div>

          {/* USER DROPDOWN */}
          {user && (
            <div className="relative" ref={dropdownRef}>
              <div
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-purple-100 text-pink-600 font-bold text-lg shadow-md border border-white cursor-pointer hover:shadow-xl transition-all duration-300"
              >
                {userInitial}
              </div>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.25 }}
                    className="absolute right-0 top-14 w-64 bg-white/80 backdrop-blur-2xl rounded-2xl shadow-2xl border border-white/60 overflow-hidden"
                  >
                    <div className="px-5 py-4 border-b border-slate-100">
                      <p className="text-sm font-bold text-slate-800 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500 truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate("/profile");
                      }}
                      className="w-full flex items-center px-5 py-3 text-sm font-medium text-slate-700 hover:bg-pink-50 hover:text-pink-600 transition"
                    >
                      <FiUser className="mr-3" /> Profile
                    </button>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate("/weekly");
                      }}
                      className="w-full flex items-center px-5 py-3 text-sm font-medium text-slate-700 hover:bg-pink-50 hover:text-pink-600 transition"
                    >
                      <FiClock className="mr-3" /> Reports
                    </button>

                    <div className="border-t border-slate-100 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center px-5 py-3 text-sm font-medium text-red-500 hover:bg-red-50 transition"
                    >
                      <FiLogOut className="mr-3" /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* MOBILE MENU BUTTON */}
        <div className="md:hidden">
          <button
            onClick={() => setOpen(!open)}
            className="w-10 h-10 rounded-full bg-white/60 backdrop-blur-xl flex items-center justify-center shadow-md border border-white"
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/80 backdrop-blur-xl border-t border-white/60"
          >
            <div className="px-6 py-6 flex flex-col gap-3">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className="px-4 py-3 rounded-xl font-semibold text-slate-600 hover:bg-pink-50 hover:text-pink-600 transition"
                >
                  {link.name}
                </Link>
              ))}

              {user && (
                <button
                  onClick={handleLogout}
                  className="px-4 py-3 rounded-xl font-semibold text-red-500 hover:bg-red-50 transition text-left"
                >
                  Logout
                </button>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;