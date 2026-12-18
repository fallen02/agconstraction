import { Link, useLocation } from "react-router";
import { Menu, PhoneCall, X } from "lucide-react";
import { motion } from "motion/react";
import { BrandLogo, Button } from "./ui";
import { headerCta, navLinks } from "../data/site";
import { phoneNo } from "../data/contacts";

interface NavbarProps {
  isSticky?: boolean;
  isHome?: boolean;
  isMobileMenuOpen: boolean;
  onToggleMobileMenu: () => void;
  onCloseMobileMenu: () => void;
}

export default function Navbar({
  isSticky = false,
  isMobileMenuOpen,
  onToggleMobileMenu,
  onCloseMobileMenu,
}: NavbarProps) {
  const { pathname } = useLocation();
  const isTransparent = !isSticky;

  return (
    <header
      className={`fixed top-0 left-0 right-0 w-full z-40 transition-all duration-300 ${
        isTransparent
          ? "bg-linear-to-b from-secondary/80 via-secondary/45 to-transparent border-b border-white/10 py-4 sm:py-5"
          : "bg-secondary/92 backdrop-blur-xl shadow-2xl border-b border-white/12 py-3"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-4">
        {/* Brand Logo */}
        <BrandLogo variant="header" onClick={onCloseMobileMenu} />

        {/* Desktop Glassmorphic Nav Pill with Sliding Active Indicator */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1 px-1.5 py-1.5 rounded-full bg-white/8 border border-white/12 backdrop-blur-md shadow-inner"
        >
          {navLinks.map((link) => {
            const isActive =
              link.to === "/"
                ? pathname === "/"
                : pathname.startsWith(link.to);

            return (
              <Link
                key={link.to}
                to={link.to}
                className={`relative px-4 py-1.5 rounded-full text-xs xl:text-sm font-heading font-bold transition-colors ${
                  isActive
                    ? "text-secondary"
                    : "text-slate-200 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="navbarActivePill"
                    transition={{
                      type: "spring",
                      stiffness: 400,
                      damping: 32,
                    }}
                    className="absolute inset-0 rounded-full bg-primary shadow-sm"
                  />
                )}
                <span className="relative z-10">{link.name}</span>
              </Link>
            );
          })}
        </nav>

        {/* Right Quick-Call Pill, CTA & Mobile Hamburger */}
        <div className="flex items-center gap-3">
          <a
            href={`tel:${phoneNo.replace(/\s+/g, "")}`}
            className="hidden xl:inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-white/8 hover:bg-white/15 border border-white/12 text-xs font-heading font-bold text-slate-100 transition-colors tabular-nums"
          >
            <PhoneCall className="w-3.5 h-3.5 text-primary shrink-0" />
            <span>{phoneNo}</span>
          </a>

          <Button
            to={headerCta.to}
            onClick={onCloseMobileMenu}
            size="sm"
            className="hidden sm:inline-flex"
          >
            {headerCta.label}
          </Button>

          {/* Mobile Menu Toggle Button */}
          <motion.button
            type="button"
            whileTap={{ scale: 0.9 }}
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              onToggleMobileMenu();
            }}
            className="lg:hidden p-2.5 rounded-xl bg-white/10 border border-white/15 text-white hover:bg-white/20 transition-colors cursor-pointer relative z-50"
            aria-label={
              isMobileMenuOpen ? "Close mobile menu" : "Open mobile menu"
            }
            title={isMobileMenuOpen ? "Close menu" : "Open menu"}
          >
            {isMobileMenuOpen ? (
              <X className="w-6 h-6 stroke-[2.5]" />
            ) : (
              <Menu className="w-6 h-6 stroke-[2]" />
            )}
          </motion.button>
        </div>
      </div>
    </header>
  );
}
