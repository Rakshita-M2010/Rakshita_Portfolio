import { useState } from "react";
import { Menu, X } from "lucide-react";
import ThemeToggle from "./ThemeToggle";
import type { Theme } from "../hooks/useTheme";

interface NavigationProps {
  theme: Theme;
  onToggleTheme: () => void;
  name: string;
  initials: string;
  items: { label: string; href: string }[];
}

export default function Navigation({
  theme,
  onToggleTheme,
  name,
  initials,
  items,
}: NavigationProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="site-header">
      <a className="wordmark" href="#home" onClick={closeMenu} aria-label={`${name}, home`}>
        <span className="wordmark__mark">{initials}</span>
        <span>{name}</span>
      </a>

      <button
        className="menu-toggle"
        type="button"
        aria-label={menuOpen ? "Close navigation" : "Open navigation"}
        aria-expanded={menuOpen}
        aria-controls="primary-navigation"
        onClick={() => setMenuOpen((open) => !open)}
      >
        {menuOpen ? <X size={21} /> : <Menu size={21} />}
      </button>

      <nav
        className={`primary-navigation${menuOpen ? " primary-navigation--open" : ""}`}
        id="primary-navigation"
        aria-label="Main navigation"
      >
        {items.map(({ label, href }) => (
          <a href={href} key={href} onClick={closeMenu}>
            {label}
          </a>
        ))}
        <ThemeToggle theme={theme} onToggle={onToggleTheme} />
      </nav>
    </header>
  );
}
