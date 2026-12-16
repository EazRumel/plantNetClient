
import { useState, useEffect, useRef } from "react";

import {
  ShoppingCart,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  LogIn,
  LogOut,
  UserRound,
} from "lucide-react";

import { Link, useNavigate, useLocation } from "react-router-dom";

import logo from "../assets/img/1-removebg-preview.png";
import useAuth from "../hooks/useAuth";
import useCart from "../hooks/useCart";
import ThemeToggle from "../components/ThemeToggle";

const NavHomeBar = () => {
  const { user, logOut } = useAuth();
  const [cart] = useCart();

  const navigate = useNavigate();
  const location = useLocation();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const profileRef = useRef(null);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Plants", path: "/plants" },
    { name: "About Us", path: "/about" },
    { name: "Reviews", path: "/reviews" },
  ];

  const isActive = (path) => {
    if (path === "/") {
      return location.pathname === "/";
    }

    return (
      location.pathname === path ||
      location.pathname.startsWith(`${path}/`)
    );
  };

  // Close menus when navigating
  useEffect(() => {
    setMobileMenuOpen(false);
    setProfileOpen(false);
  }, [location.pathname]);

  // Close profile dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target)
      ) {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  // Navbar scroll effect
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };

    handleScroll();

    window.addEventListener("scroll", handleScroll, {
      passive: true,
    });

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Logout
  const handleLogOut = async () => {
    try {
      setLoggingOut(true);
      await logOut();

      setProfileOpen(false);
      setMobileMenuOpen(false);

      navigate("/login");
    } catch (error) {
      console.error("Logout failed:", error.message);
    } finally {
      setLoggingOut(false);
    }
  };

  // Navigation link style
  const linkStyle = (path) =>
    `relative py-2 text-sm font-medium transition-colors duration-300
    ${
      isActive(path)
        ? "text-green-800"
        : "text-gray-600 hover:text-green-700"
    }
    after:absolute after:bottom-0 after:left-0 after:h-[2px]
    after:bg-green-700 after:transition-all after:duration-300
    ${
      isActive(path)
        ? "after:w-full"
        : "after:w-0 hover:after:w-full"
    }`;

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-300 ${
        scrolled
          ? "bg-white shadow-sm"
          : "bg-[#f4f5eb]"
      }`}
    >
      <nav className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">

        <div
          className={`flex items-center justify-between transition-all duration-300 ${
            scrolled ? "h-[68px]" : "h-[88px]"
          }`}
        >
          {/* Logo */}
          <Link to="/" className="flex shrink-0 items-center">
            <img
              src={logo}
              alt="Tree Planet"
              className={`object-contain transition-all duration-300 ${
                scrolled ? "w-14" : "w-16"
              }`}
            />
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8 lg:gap-10">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={linkStyle(link.path)}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-3">

            <ThemeToggle />

            {/* Cart */}
            <Link
              to="/cart"
              aria-label={`Shopping cart with ${cart.length} items`}
              className={`relative flex h-10 w-10 items-center justify-center rounded-full transition-all duration-300 ${
                isActive("/cart")
                  ? "bg-green-100 text-green-800"
                  : "text-gray-600 hover:bg-green-50 hover:text-green-700"
              }`}
            >
              <ShoppingCart size={20} strokeWidth={1.8} />

              {cart.length > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-green-700 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                  {cart.length > 99 ? "99+" : cart.length}
                </span>
              )}
            </Link>

            {/* Profile Dropdown */}
            <div
              className="relative hidden sm:block"
              ref={profileRef}
            >
              <button
                type="button"
                onClick={() => setProfileOpen((prev) => !prev)}
                aria-expanded={profileOpen}
                aria-label="Open profile menu"
                className="flex items-center gap-2 rounded-full p-1 transition-colors hover:bg-green-50"
              >
                {user?.photoURL ? (
                  <img
                    src={user.photoURL}
                    alt=""
                    className="h-9 w-9 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-green-100 text-green-700">
                    <UserRound size={19} />
                  </div>
                )}

                <ChevronDown
                  size={15}
                  className={`text-gray-500 transition-transform duration-200 ${
                    profileOpen ? "rotate-180" : ""
                  }`}
                />
              </button>

              {/* Profile Menu */}
              {profileOpen && (
                <div className="absolute right-0 top-full mt-3 w-72 overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-xl animate-in fade-in slide-in-from-top-2 duration-200">

                  <div className="border-b border-gray-100 bg-green-50/70 px-5 py-4">
                    <div className="flex items-center gap-3">
                      {user?.photoURL ? (
                        <img
                          src={user.photoURL}
                          alt=""
                          className="h-11 w-11 rounded-full object-cover"
                        />
                      ) : (
                        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-green-100 text-green-700">
                          <UserRound size={22} />
                        </div>
                      )}

                      <div className="min-w-0">
                        <p className="truncate text-sm font-semibold text-gray-800">
                          {user?.displayName || "Welcome to Tree Planet"}
                        </p>

                        <p className="mt-1 truncate text-xs text-gray-500">
                          {user?.email || "Sign in to your account"}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="p-2">
                    {user ? (
                      <>
                        <Link
                          to="/dashboard"
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700"
                        >
                          <LayoutDashboard size={18} />
                          Dashboard
                        </Link>

                        <Link
                          to="/cart"
                          className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm text-gray-600 transition-colors hover:bg-green-50 hover:text-green-700"
                        >
                          <ShoppingCart size={18} />
                          My Cart ({cart.length})
                        </Link>

                        <div className="my-2 border-t border-gray-100" />

                        <button
                          type="button"
                          onClick={handleLogOut}
                          disabled={loggingOut}
                          className="flex w-full items-center gap-3 rounded-xl px-3 py-3 text-sm text-red-600 transition-colors hover:bg-red-50 disabled:opacity-50"
                        >
                          <LogOut size={18} />
                          {loggingOut ? "Signing out..." : "Sign Out"}
                        </button>
                      </>
                    ) : (
                      <Link
                        to="/login"
                        className="flex items-center gap-3 rounded-xl px-3 py-3 text-sm font-medium text-green-700 transition-colors hover:bg-green-50"
                      >
                        <LogIn size={18} />
                        Sign In
                      </Link>
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full text-gray-700 transition-colors hover:bg-green-50 hover:text-green-700 md:hidden"
            >
              {mobileMenuOpen ? (
                <X size={22} />
              ) : (
                <Menu size={22} />
              )}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="border-t border-gray-200/70 py-4 md:hidden">
            <div className="flex flex-col gap-1">

              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                    isActive(link.path)
                      ? "bg-green-50 text-green-800"
                      : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                  }`}
                >
                  {link.name}
                </Link>
              ))}

              <Link
                to="/cart"
                className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-medium transition-colors ${
                  isActive("/cart")
                    ? "bg-green-50 text-green-800"
                    : "text-gray-600 hover:bg-green-50 hover:text-green-700"
                }`}
              >
                <span className="flex items-center gap-3">
                  <ShoppingCart size={18} />
                  Cart
                </span>

                <span className="rounded-full bg-green-100 px-2.5 py-1 text-xs font-semibold text-green-700">
                  {cart.length}
                </span>
              </Link>

              <div className="my-2 border-t border-gray-100" />

              {user ? (
                <>
                  <div className="flex items-center gap-3 px-4 py-3">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt=""
                        className="h-10 w-10 rounded-full object-cover"
                      />
                    ) : (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-green-100 text-green-700">
                        <UserRound size={20} />
                      </div>
                    )}

                    <div className="min-w-0">
                      <p className="truncate text-sm font-semibold text-gray-800">
                        {user.displayName || "User"}
                      </p>

                      <p className="truncate text-xs text-gray-500">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <Link
                    to="/dashboard"
                    className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm text-gray-600 hover:bg-green-50 hover:text-green-700"
                  >
                    <LayoutDashboard size={18} />
                    Dashboard
                  </Link>

                  <button
                    type="button"
                    onClick={handleLogOut}
                    disabled={loggingOut}
                    className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-sm text-red-600 hover:bg-red-50 disabled:opacity-50"
                  >
                    <LogOut size={18} />
                    {loggingOut ? "Signing out..." : "Sign Out"}
                  </button>
                </>
              ) : (
                <Link
                  to="/login"
                  className="flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium text-green-700 hover:bg-green-50"
                >
                  <LogIn size={18} />
                  Sign In
                </Link>
              )}
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};

export default NavHomeBar;
