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
      if (window.scrollY > 20) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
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
        { name: "Week Report", path: "/weekly" },
      ]
    : [
        { name: "Home", path: "/" },
        { name: "Login", path: "/login" },
        { name: "Signup", path: "/signup" },
      ];

  const userAvatar = user?.avatar;
  const userInitial = user?.name ? user.name.charAt(0).toUpperCase() : "W";

  return (
    <nav
      className={`fixed top-0 w-full z-50 transition-all duration-300 ${scrolled ? "bg-white/70 backdrop-blur-lg shadow-sm border-b border-white/20 py-3" : "bg-transparent py-5"}`}
    >
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-pink-500 to-purple-600 flex items-center justify-center text-white shadow-lg shadow-pink-500/30 group-hover:scale-105 transition-transform">
            <BsStars className="text-xl" />
          </div>
          <span className="text-xl font-outfit font-extrabold text-slate-800 tracking-tight">
            Wellness<span className="text-pink-500">AI</span>
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center space-x-2">
          <div className="flex items-center bg-white/50 backdrop-blur-md rounded-full px-2 py-1 border border-white/60 shadow-sm mr-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-5 py-2 rounded-full text-sm font-bold transition-all duration-300 ${
                  location.pathname === link.path
                    ? "bg-white text-pink-600 shadow-sm"
                    : "text-slate-600 hover:text-pink-500 hover:bg-white/40"
                }`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {user && (
            <div className="relative flex items-center" ref={dropdownRef}>
              <div
                title={user.name}
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="w-11 h-11 flex items-center justify-center rounded-full bg-gradient-to-br from-pink-100 to-purple-100 text-pink-600 font-outfit font-bold text-lg shadow-sm border-2 border-white cursor-pointer hover:shadow-md transition-all z-50 relative overflow-hidden"
              >
                {userAvatar ? (
                  <span className="text-2xl leading-none">{userAvatar}</span>
                ) : (
                  userInitial
                )}
              </div>

              {/* Profile Dropdown */}
              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 10, scale: 0.95 }}
                    transition={{ duration: 0.2 }}
                    className="absolute right-0 top-14 w-56 glass dark:bg-slate-900/90 rounded-2xl shadow-xl overflow-hidden border border-white/60 dark:border-slate-700/50 py-2"
                  >
                    <div className="px-4 py-3 border-b border-slate-100 dark:border-slate-800 mb-2">
                      <p className="text-sm font-bold text-slate-800 dark:text-slate-100 truncate">
                        {user.name}
                      </p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 truncate">
                        {user.email}
                      </p>
                    </div>

                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate("/profile");
                      }}
                      className="w-full text-left flex items-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-pink-50 dark:hover:bg-slate-800 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                    >
                      <FiUser className="mr-3 text-lg" /> Account Profile
                    </button>
                    <button
                      onClick={() => {
                        setDropdownOpen(false);
                        navigate("/weekly");
                      }}
                      className="w-full text-left flex items-center px-4 py-2.5 text-sm font-semibold text-slate-700 dark:text-slate-200 hover:bg-pink-50 dark:hover:bg-slate-800 hover:text-pink-600 dark:hover:text-pink-400 transition-colors"
                    >
                      <FiClock className="mr-3 text-lg" /> History & Reports
                    </button>

                    <div className="border-t border-slate-100 dark:border-slate-800 my-2"></div>

                    <button
                      onClick={handleLogout}
                      className="w-full px-4 py-2.5 text-left flex items-center text-sm font-semibold text-red-500 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 transition-colors"
                    >
                      <FiLogOut className="mr-3 text-lg" /> Logout
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>

        {/* Mobile Icon */}
        <div className="md:hidden flex items-center space-x-4">
          <button
            className="w-10 h-10 rounded-full glass flex items-center justify-center text-slate-700 text-xl border border-white/60"
            onClick={() => setOpen(!open)}
          >
            {open ? <FiX /> : <FiMenu />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden glass dark:bg-slate-900 border-t border-white/40 dark:border-slate-800 overflow-hidden"
          >
            <div className="px-6 py-6 flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setOpen(false)}
                  className={`px-4 py-3 rounded-xl font-bold transition-colors ${
                    location.pathname === link.path
                      ? "bg-pink-50 dark:bg-slate-800 text-pink-600 dark:text-pink-400"
                      : "text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              {user && (
                <div className="mt-4 pt-4 border-t border-slate-200/50 dark:border-slate-700/50 flex flex-col gap-2">
                  <div className="px-4 py-2 mb-2">
                    <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
                      {user.name}
                    </p>
                    <p className="text-xs text-slate-500 dark:text-slate-400">
                      {user.email}
                    </p>
                  </div>

                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/profile");
                    }}
                    className="flex items-center text-left w-full px-4 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800"
                  >
                    <FiUser className="mr-3 text-pink-500 dark:text-pink-400" />{" "}
                    Profile
                  </button>
                  <button
                    onClick={() => {
                      setOpen(false);
                      navigate("/weekly");
                    }}
                    className="flex items-center text-left w-full px-4 py-3 rounded-xl font-bold text-slate-600 dark:text-slate-300 hover:bg-white/50 dark:hover:bg-slate-800"
                  >
                    <FiClock className="mr-3 text-pink-500 dark:text-pink-400" />{" "}
                    History
                  </button>
                  <button
                    onClick={handleLogout}
                    className="flex items-center w-full px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 text-left mt-2"
                  >
                    <FiLogOut className="mr-3" /> Logout
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
