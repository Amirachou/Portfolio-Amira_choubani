import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";

import { logo } from "../../assets";
import { useLang, langs } from "../../i18n";
import { config } from "../../constants/config";

const Navbar = () => {
  const { t, i, setI } = useLang();
  const navLinks = (["about", "experience", "tech", "work", "events", "contact"] as const).map((id) => ({
    id,
    title: t(id === "work" ? "projects" : id === "tech" ? "skills" : id),
  }));
  const languageNames = ["English", "Français", "Italiano"];
  const [active, setActive] = useState("");
  const [toggle, setToggle] = useState(false);
  const [languageOpen, setLanguageOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
      const sections = Array.from(document.querySelectorAll<HTMLElement>("section[id]"));
      const current = sections.find((section) => {
        const bounds = section.getBoundingClientRect();
        return bounds.top <= 140 && bounds.bottom > 140;
      });
      setActive(current?.id ?? "");
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setToggle(false);
        setLanguageOpen(false);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("keydown", handleKeyDown);
    handleScroll();
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  return (
    <nav
      className={`nav-shell fixed inset-x-0 top-0 z-50 flex w-full items-center px-3 sm:px-5 lg:px-10 ${
        scrolled ? "nav-shell-scrolled" : ""
      }`}
    >
      <div
        className={`nav-content mx-auto flex w-full max-w-7xl items-center justify-between gap-3 ${
          scrolled ? "nav-content-scrolled" : ""
        }`}
      >
        <Link
          to="/"
          className="flex min-w-0 items-center gap-2.5"
          onClick={() => {
            window.scrollTo(0, 0);
            setToggle(false);
          }}
        >
          <span className="nav-brand-mark h-11 w-11 shrink-0 sm:h-12 sm:w-12" aria-hidden="true">
            <img src={logo} alt="" className="nav-brand-mark-half nav-brand-mark-mint" />
            <img src={logo} alt="" className="nav-brand-mark-half nav-brand-mark-mauve" />
          </span>
          <p className="nav-brand-name truncate text-sm font-bold tracking-tight text-white sm:text-base">
            {config.html.fullName}
          </p>
        </Link>

        <ul className="hidden list-none flex-row items-center gap-5 xl:gap-7 lg:flex">
          {navLinks.map((nav) => (
            <li
              key={nav.id}
              className="text-sm font-medium"
            >
              <a
                href={`#${nav.id}`}
                aria-current={active === nav.id ? "location" : undefined}
                className={`nav-link ${active === nav.id ? "nav-link-active" : ""}`}
              >
                {nav.title}
              </a>
            </li>
          ))}
        </ul>

        <div className="relative ml-auto lg:ml-0">
          <button
            type="button"
            className="language-trigger"
            onClick={() =>
              setLanguageOpen((open) => {
                const next = !open;
                if (next) setToggle(false);
                return next;
              })
            }
            aria-label={t("language")}
            aria-expanded={languageOpen}
            aria-controls="language-options"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-[18px] w-[18px]">
              <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.6" />
              <path d="M3.5 12h17M12 3c2.2 2.4 3.3 5.4 3.3 9s-1.1 6.6-3.3 9c-2.2-2.4-3.3-5.4-3.3-9S9.8 5.4 12 3Z" stroke="currentColor" strokeWidth="1.4" />
            </svg>
            <span>{langs[i]}</span>
            <span aria-hidden="true" className="text-[10px] text-slate-400">⌄</span>
          </button>
          {languageOpen && (
            <motion.div
              initial={{ opacity: 0, y: -6, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.16 }}
              className="language-menu"
              id="language-options"
              role="group"
              aria-label={t("language")}
            >
              {langs.map((language, index) => (
                <button
                  key={language}
                  type="button"
                  aria-pressed={index === i}
                  onClick={() => {
                    setI(index);
                    setLanguageOpen(false);
                  }}
                  className={`language-option ${index === i ? "language-option-active" : ""}`}
                >
                  <span>{languageNames[index]}</span>
                  <span className="text-xs tracking-widest text-slate-400">{language}</span>
                </button>
              ))}
            </motion.div>
          )}
        </div>

        <button
          type="button"
          className="menu-trigger lg:hidden"
          aria-label={toggle ? t("closeMenu") : t("openMenu")}
          aria-expanded={toggle}
          aria-controls="mobile-navigation"
          onClick={() =>
            setToggle((open) => {
              const next = !open;
              if (next) setLanguageOpen(false);
              return next;
            })
          }
        >
          <span className={`menu-line ${toggle ? "menu-line-top-open" : ""}`} />
          <span className={`menu-line ${toggle ? "menu-line-middle-open" : ""}`} />
          <span className={`menu-line ${toggle ? "menu-line-bottom-open" : ""}`} />
        </button>

        {toggle && (
          <motion.div
            id="mobile-navigation"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.18 }}
            className="mobile-navigation lg:hidden"
          >
            <p className="nav-menu-title mb-3 px-3 text-[10px] font-semibold uppercase tracking-[0.22em]">
              {config.html.fullName}
            </p>
            {navLinks.map((nav, index) => (
              <a
                key={nav.id}
                href={`#${nav.id}`}
                aria-current={active === nav.id ? "location" : undefined}
                onClick={() => setToggle(false)}
                className={`mobile-navigation-link ${active === nav.id ? "mobile-navigation-link-active" : ""}`}
              >
                <span className="text-xs font-medium text-slate-500">0{index + 1}</span>
                <span>{nav.title}</span>
                <span aria-hidden="true" className="ml-auto text-accent">↗</span>
              </a>
            ))}
          </motion.div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
