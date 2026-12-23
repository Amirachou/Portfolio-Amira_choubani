import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { styles } from "../../constants/styles";
import { navLinks } from "../../constants";
import { logo, menu, close } from "../../assets";
import { config } from "../../constants/config";

const Navbar = () => {
  const [active, setActive] = useState<string | null>();
  const [toggle, setToggle] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
      const sections = document.querySelectorAll("section[id]");
      sections.forEach((section) => {
        const id = section.getAttribute("id");
        const height = section.clientHeight;
        const top = section.getBoundingClientRect().top - height * 0.2;
        if (top < 0 && top + height > 0) setActive(id);
      });
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`${styles.paddingX} fixed top-0 z-20 flex w-full items-center py-4 transition-colors duration-300 ${scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg" : "bg-transparent"}`}>
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between">
        <Link to="/" className="flex min-w-0 items-center gap-2" onClick={() => window.scrollTo(0, 0)}>
          <img src={logo} alt="Amira Choubani logo" className="h-12 w-12 object-contain" />
          <span className="truncate text-sm font-bold text-white sm:text-base">Amira Choubani</span>
        </Link>
        <ul className="hidden list-none flex-row gap-8 sm:flex">
          {navLinks.map((nav) => (
            <li key={nav.id} className={`cursor-pointer text-sm font-medium transition hover:text-white ${active === nav.id ? "text-white" : "text-secondary"}`}>
              <a href={`#${nav.id}`}>{nav.title}</a>
            </li>
          ))}
        </ul>
        <div className="flex items-center sm:hidden">
          <button type="button" aria-label="Toggle navigation" onClick={() => setToggle(!toggle)}>
            <img src={toggle ? close : menu} alt="" className="h-7 w-7 object-contain" />
          </button>
          {toggle && (
            <div className="black-gradient absolute right-4 top-16 z-10 min-w-[160px] rounded-xl p-5 shadow-xl">
              <ul className="flex flex-col gap-4">
                {navLinks.map((nav) => (
                  <li key={nav.id} className="text-sm font-medium text-secondary hover:text-white" onClick={() => setToggle(false)}>
                    <a href={`#${nav.id}`}>{nav.title}</a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;