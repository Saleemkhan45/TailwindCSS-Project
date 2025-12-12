import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Sun, Moon, Search, ChevronDown } from "lucide-react";

// AnimatedNavbar.jsx
// Single-file React component using Tailwind CSS + Framer Motion + lucide-react icons
// Default export: AnimatedNavbar

export default function AnimatedNavbar() {
  const [open, setOpen] = useState(false); // mobile menu
  const [dark, setDark] = useState(false); // dark mode
  const [active, setActive] = useState("Home"); // active link
  const [sticky, setSticky] = useState(false); // sticky state on scroll
  const [query, setQuery] = useState(""); // search query
  const navLinks = [
    { name: "Home" },
    { name: "About" },
    {
      name: "Services",
      submenu: ["Design", "Development", "Marketing"],
    },
    { name: "Contact" },
  ];

  useEffect(() => {
    // simple scroll listener to add sticky effect
    const onScroll = () => {
      setSticky(window.scrollY > 20);
    };
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    // toggle dark class on <html> for Tailwind dark mode (class strategy)
    const root = window.document.documentElement;
    if (dark) root.classList.add("dark");
    else root.classList.remove("dark");
  }, [dark]);

  // framer-motion variants
  const mobileMenu = {
    hidden: { opacity: 0, y: -10 },
    show: { opacity: 1, y: 0, transition: { stiffness: 300 } },
    exit: { opacity: 0, y: -8 },
  };

  const linkHover = { scale: 1.04 };

  // small helper to handle link click
  const handleLinkClick = (name) => {
    setActive(name);
    setOpen(false); // close mobile menu after click
  };

  return (
    <header
      className={`w-full z-50 transition-all duration-300 ${
        sticky ? "backdrop-blur bg-white/60 dark:bg-gray-900/60 shadow-sm" : "bg-transparent"
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: Logo */}
          <div className="flex items-center gap-4">
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: "spring", stiffness: 120 }}
              className="flex items-center gap-3 cursor-pointer"
              onClick={() => setActive("Home")}
            >
              <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-blue-500 to-cyan-400 text-white shadow-lg">
                <span className="font-bold">SB</span>
              </div>
              <div className="hidden sm:block">
                <h1 className="text-xl font-semibold">Saleem's Nav</h1>
                <p className="text-xs -mt-1 text-gray-500 dark:text-gray-300">Animated & Responsive</p>
              </div>
            </motion.div>
          </div>

          {/* Middle: Desktop Menu */}
          <div className="hidden md:flex md:items-center md:gap-6">
            {navLinks.map((link) => (
              <div key={link.name} className="relative">
                <motion.button
                  whileHover={linkHover}
                  onClick={() => handleLinkClick(link.name)}
                  className={`flex items-center gap-1 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    active === link.name
                      ? "text-blue-600 dark:text-blue-400"
                      : "text-gray-700 dark:text-gray-200 hover:text-blue-600"
                  }`}
                >
                  {link.name}

                  {/* submenu indicator */}
                  {link.submenu && <ChevronDown size={16} className="ml-1" />}
                </motion.button>

                {/* Dropdown submenu (desktop) */}
                {link.submenu && active === link.name && (
                  <motion.ul
                    initial={{ opacity: 0, y: -6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="absolute top-10 left-0 mt-2 w-40 bg-white dark:bg-gray-800 rounded-md shadow-lg p-2"
                  >
                    {link.submenu.map((s) => (
                      <li
                        key={s}
                        onClick={() => handleLinkClick(s)}
                        className="px-3 py-2 rounded-md text-sm hover:bg-gray-100 dark:hover:bg-gray-700 cursor-pointer"
                      >
                        {s}
                      </li>
                    ))}
                  </motion.ul>
                )}
              </div>
            ))}
          </div>

          {/* Right: Actions (Search, Dark Mode, Hamburger) */}
          <div className="flex items-center gap-3">
            {/* Search Input (desktop) */}
            <div className="hidden md:flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-1">
              <Search size={16} />
              <input
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search..."
                className="bg-transparent outline-none text-sm w-40 text-gray-700 dark:text-gray-200"
              />
            </div>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDark((d) => !d)}
              className="p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle dark mode"
            >
              {dark ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Mobile Hamburger */}
            <button
              onClick={() => setOpen((o) => !o)}
              className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800"
              aria-label="Toggle menu"
            >
              {open ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>

        {/* Mobile Menu (animated) */}
        <AnimatePresence>
          {open && (
            <motion.div
              key="mobile-menu"
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ type: "spring", stiffness: 220, damping: 20 }}
              className="md:hidden mt-3 overflow-hidden"
            >
              <motion.div variants={mobileMenu} initial="hidden" animate="show" exit="exit" className="bg-white dark:bg-gray-900 p-4 rounded-md shadow-lg">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-9 h-9 rounded-lg bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center text-white font-bold">SB</div>
                  <div>
                    <div className="text-sm font-semibold">Saleem's Nav</div>
                    <div className="text-xs text-gray-500 dark:text-gray-300">Tap a link to close</div>
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  {navLinks.map((ln) => (
                    <div key={ln.name}>
                      <button
                        onClick={() => handleLinkClick(ln.name)}
                        className={`w-full text-left px-3 py-2 rounded-md ${
                          active === ln.name ? "bg-gray-100 dark:bg-gray-800" : "hover:bg-gray-50 dark:hover:bg-gray-800"
                        }`}
                      >
                        <div className="flex items-center justify-between">
                          <span>{ln.name}</span>
                          {ln.submenu && <ChevronDown size={14} />}
                        </div>
                      </button>

                      {/* mobile submenu simple expansion */}
                      {ln.submenu && active === ln.name && (
                        <div className="pl-6 mt-1 flex flex-col gap-1">
                          {ln.submenu.map((s) => (
                            <button key={s} onClick={() => handleLinkClick(s)} className="text-sm text-left px-2 py-1 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800">
                              {s}
                            </button>
                          ))}
                        </div>
                      )}
                    </div>
                  ))}

                  {/* mobile search */}
                  <div className="mt-2">
                    <div className="flex items-center gap-2 bg-gray-100 dark:bg-gray-800 rounded-full px-3 py-2">
                      <Search size={16} />
                      <input
                        value={query}
                        onChange={(e) => setQuery(e.target.value)}
                        placeholder="Search..."
                        className="bg-transparent outline-none text-sm w-full text-gray-700 dark:text-gray-200"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>
    </header>
  );
}
