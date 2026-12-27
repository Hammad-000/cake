import React, { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "motion/react";
import {
  FaHome,
  FaUtensils,
  FaInfoCircle,
  FaEnvelope,
  FaShoppingCart,
  FaSun,
  FaMoon,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { GiCakeSlice } from "react-icons/gi";
import { IoLogInOutline, IoLogOut } from "react-icons/io5";
import { BiSolidDashboard } from "react-icons/bi";
import { useCart } from "./CartContext";
import { useTheme } from "../context/ThemeContext";

const baseDesktop =
  "relative flex items-center space-x-2 px-4 py-2.5 rounded-2xl font-medium text-sm transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";
const baseMobile =
  "w-full flex items-center justify-between px-4 py-3 rounded-xl font-medium text-sm transition-colors duration-200 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2";

const desktopClass = ({ isActive }) =>
  `${baseDesktop} ${isActive ? "nav-link-active" : "nav-link-hover"}`;
const mobileClass = ({ isActive }) =>
  `${baseMobile} ${isActive ? "nav-link-active" : "nav-link-hover"}`;

function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const { totalItems } = useCart();
  const { theme: currentTheme, toggleTheme } = useTheme();

  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const menuRef = useRef(null);

  // NOTE: abhi token localStorage se pada ja raha hai ("authToken" key).
  // Agar aap ke paas AuthContext hai to isay us se replace kar do,
  // warna login ke baad Navbar khud update nahi hoga.
  const [isLoggedIn, setIsLoggedIn] = useState(() => {
    try {
      return Boolean(localStorage.getItem("authToken"));
    } catch {
      return false;
    }
  });

  const closeMenu = () => setIsMobileMenuOpen(false);

  // Elevate the navbar once the page has scrolled past the top.
  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 4);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Close the mobile menu on route change, outside click, or Escape.
  useEffect(() => {
    closeMenu();
  }, [location.pathname]);

  useEffect(() => {
    if (!isMobileMenuOpen) return;

    const onClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) closeMenu();
    };
    const onKeyDown = (e) => {
      if (e.key === "Escape") closeMenu();
    };

    document.addEventListener("mousedown", onClickOutside);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("mousedown", onClickOutside);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleLogout = () => {
    try {
      localStorage.removeItem("authToken");
    } catch {
      /* ignore */
    }
    setIsLoggedIn(false);
    closeMenu();
    navigate("/login");
  };

  const navItems = [
    { to: "/", label: "Home", icon: FaHome },
    { to: "/menu", label: "Menu", icon: FaUtensils },
    { to: "/about", label: "About", icon: FaInfoCircle },
    { to: "/contact", label: "Contact", icon: FaEnvelope },
    ...(isLoggedIn
      ? [{ to: "/dashboard", label: "Dashboard", icon: BiSolidDashboard }]
      : [{ to: "/login", label: "Login", icon: IoLogInOutline }]),
  ];

  const themeClass = currentTheme === "dark" ? "navbar-dark" : "navbar-light";
  const themeLabel =
    currentTheme === "dark" ? "Switch to light mode" : "Switch to dark mode";

  const ThemeIcon = ({ className }) =>
    currentTheme === "dark" ? (
      <FaSun className={`${className} text-amber-400`} />
    ) : (
      <FaMoon className={`${className} text-slate-700`} />
    );

  const CartBadge = ({ extra = "" }) => (
    <AnimatePresence>
      {totalItems > 0 && (
        <motion.span
          key={totalItems}
          initial={{ scale: 0.6, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.6, opacity: 0 }}
          transition={{ type: "spring", stiffness: 500, damping: 20 }}
          aria-label={`${totalItems} items in cart`}
          className={`text-xs font-bold rounded-full h-5 min-w-[20px] px-1 flex items-center justify-center cart-badge ${extra}`}
        >
          {totalItems > 99 ? "99+" : totalItems}
        </motion.span>
      )}
    </AnimatePresence>
  );

  // Shared pill that slides under/behind whichever desktop link is active.
  const DesktopLink = ({ to, label, icon: Icon }) => {
    const isActive =
      to === "/" ? location.pathname === "/" : location.pathname.startsWith(to);
    return (
      <NavLink to={to} end={to === "/"} className={desktopClass}>
        {isActive && (
          <motion.span
            layoutId="nav-active-pill"
            className="absolute inset-0 rounded-2xl nav-link-active -z-10"
            transition={{ type: "spring", stiffness: 380, damping: 32 }}
          />
        )}
        <Icon className="text-base" />
        <span>{label}</span>
      </NavLink>
    );
  };

  return (
    <nav
      className={`sticky top-0 z-50 border-b transition-shadow duration-300 ${themeClass} ${
        isScrolled ? "shadow-md backdrop-blur" : "shadow-none"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="navbar-container">
          {/* Brand Logo */}
          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Link
              to="/"
              onClick={closeMenu}
              aria-label="Cakes Villa home"
              className="flex items-center space-x-3 group"
            >
              <motion.div
                whileHover={{ rotate: 12 }}
                transition={{ type: "spring", stiffness: 300, damping: 15 }}
                className="p-2.5 rounded-2xl shadow-md logo-box"
              >
                <GiCakeSlice className="text-2xl" />
              </motion.div>
              <h1 className="text-2xl font-extrabold tracking-tight drop-shadow-sm">
                <span className="text-brand-primary">Cakes</span>
                <span className="text-brand-secondary">Villa</span>
              </h1>
            </Link>
          </motion.div>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-1.5">
            {navItems.map((item) => (
              <DesktopLink key={item.to} {...item} />
            ))}

            {isLoggedIn && (
              <button
                type="button"
                onClick={handleLogout}
                className={`${baseDesktop} nav-link-hover`}
              >
                <IoLogOut className="text-base" />
                <span>Logout</span>
              </button>
            )}
          </div>

          {/* Action Buttons (Cart & Theme Toggle) */}
          <div className="hidden lg:flex items-center space-x-3">
            <NavLink to="/cart" className={desktopClass}>
              <FaShoppingCart className="text-base" />
              <span>Cart</span>
              <div className="absolute -top-1.5 -right-1.5">
                <CartBadge extra="shadow-md" />
              </div>
            </NavLink>

            <motion.button
              type="button"
              whileTap={{ rotate: 180 }}
              transition={{ duration: 0.3 }}
              onClick={toggleTheme}
              aria-label={themeLabel}
              title={themeLabel}
              className="p-3 rounded-2xl transition-colors duration-200 border border-white/10 dark:border-zinc-800 nav-link-hover cursor-pointer"
            >
              <ThemeIcon className="text-base" />
            </motion.button>
          </div>

          {/* Mobile Right Controls */}
          <div className="flex lg:hidden items-center space-x-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={themeLabel}
              className="p-2.5 rounded-xl cursor-pointer"
            >
              <ThemeIcon className="text-lg" />
            </button>

            <button
              type="button"
              onClick={() => setIsMobileMenuOpen((open) => !open)}
              aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={isMobileMenuOpen}
              aria-controls="mobile-menu"
              className="p-2.5 rounded-xl hover:bg-white/10 text-2xl cursor-pointer focus-visible:outline focus-visible:outline-2"
            >
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={isMobileMenuOpen ? "close" : "open"}
                  initial={{ rotate: -90, opacity: 0 }}
                  animate={{ rotate: 0, opacity: 1 }}
                  exit={{ rotate: 90, opacity: 0 }}
                  transition={{ duration: 0.15 }}
                  className="block"
                >
                  {isMobileMenuOpen ? <FaTimes /> : <FaBars />}
                </motion.span>
              </AnimatePresence>
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              ref={menuRef}
              id="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3, ease: "easeInOut" }}
              className="lg:hidden overflow-hidden"
            >
              <motion.div
                className="pt-2 pb-6 space-y-2"
                initial="closed"
                animate="open"
                exit="closed"
                variants={{
                  open: { transition: { staggerChildren: 0.04 } },
                  closed: {},
                }}
              >
                {navItems.map(({ to, label, icon: Icon }) => (
                  <motion.div
                    key={to}
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: -12 },
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <NavLink
                      to={to}
                      end={to === "/"}
                      onClick={closeMenu}
                      className={mobileClass}
                    >
                      <div className="flex items-center space-x-3">
                        <Icon className="text-base" />
                        <span>{label}</span>
                      </div>
                    </NavLink>
                  </motion.div>
                ))}

                <motion.div
                  variants={{
                    open: { opacity: 1, x: 0 },
                    closed: { opacity: 0, x: -12 },
                  }}
                  transition={{ duration: 0.2 }}
                >
                  <NavLink to="/cart" onClick={closeMenu} className={mobileClass}>
                    <div className="flex items-center space-x-3">
                      <FaShoppingCart className="text-base" />
                      <span>Cart</span>
                    </div>
                    <CartBadge />
                  </NavLink>
                </motion.div>

                {isLoggedIn && (
                  <motion.div
                    variants={{
                      open: { opacity: 1, x: 0 },
                      closed: { opacity: 0, x: -12 },
                    }}
                    transition={{ duration: 0.2 }}
                  >
                    <button
                      type="button"
                      onClick={handleLogout}
                      className={`${baseMobile} nav-link-hover`}
                    >
                      <div className="flex items-center space-x-3">
                        <IoLogOut className="text-base" />
                        <span>Logout</span>
                      </div>
                    </button>
                  </motion.div>
                )}
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </nav>
  );
}

export default Navbar;