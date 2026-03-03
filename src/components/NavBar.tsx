import { motion } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const navLinks = [
  { label: "Home", path: "/" },
  { label: "World", path: "/world" },
];

const NavBar = () => {
  const location = useLocation();
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <nav className="bg-background border-b border-border sticky top-0 z-50">
      {/* Top bar */}
      <div className="border-b border-border">
        <div className="container mx-auto px-4 py-2 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-muted-foreground font-sans">
            <span>March 3, 2026</span>
            <span className="hidden sm:inline">•</span>
            <span className="hidden sm:inline">Auto-updates every 30 min</span>
          </div>
          <div className="flex items-center gap-2 bg-primary/10 px-3 py-1 rounded-full">
            <span className="w-2 h-2 rounded-full bg-primary live-pulse" />
            <span className="text-primary text-[11px] font-bold tracking-wide font-sans uppercase">
              Live
            </span>
          </div>
        </div>
      </div>

      {/* Main nav */}
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.4 }}
            className="flex items-center gap-2"
          >
            {/* Logo mark */}
            <div className="relative">
              <div className="w-10 h-10 bg-primary rounded flex items-center justify-center">
                <span className="text-primary-foreground font-black text-xl font-sans tracking-tighter">
                  TP
                </span>
              </div>
            </div>
            <div>
              <h1 className="font-display text-2xl font-bold text-foreground leading-none tracking-tight" style={{ fontFamily: "'Source Serif 4', serif" }}>
                The Perspective
              </h1>
              <p className="text-[10px] tracking-[0.25em] uppercase text-muted-foreground font-sans font-medium mt-0.5">
                Global News • Live Coverage
              </p>
            </div>
          </motion.div>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden md:flex items-center gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`nav-link text-foreground hover:text-primary ${location.pathname === link.path ? 'active text-primary' : ''}`}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden p-2 text-foreground"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile menu */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden border-t border-border"
        >
          <div className="container mx-auto px-4 py-3 flex flex-col gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={() => setMobileOpen(false)}
                className={`py-2 px-3 rounded font-sans text-sm font-medium transition-colors ${
                  location.pathname === link.path
                    ? 'bg-primary/10 text-primary'
                    : 'text-foreground hover:bg-accent'
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
        </motion.div>
      )}
    </nav>
  );
};

export default NavBar;
