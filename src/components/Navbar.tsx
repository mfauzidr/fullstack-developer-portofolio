import { type MouseEvent, useState } from "react";
import { Menu, X } from "react-feather";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  const scrollToSection = (event: MouseEvent<HTMLAnchorElement>, id: string) => {
    event.preventDefault();
    const target = document.querySelector(id);
    if (!target) return;

    target.scrollIntoView({ behavior: "smooth" });
    setOpen(false);
  };

  return (
    <nav
      id="navbar"
      className="fixed z-20 flex h-14 w-full justify-center items-center px-8 md:px-16 md:mt-4 lg:px-32 gap-4 lg:gap-0 py-6 lg:py-0 overflow-visible"
    >
      <div className="hidden lg:flex bg-gradient-to-b from-black/70 to-white/30 lg:w-auto px-6 py-4 rounded-full items-center justify-between w-full border border-slate-400">
        <ul className="flex items-center gap-4">
          <li>
            <a
              href="#home"
              onClick={(event) => scrollToSection(event, "#home")}
              className="text-sky-100 hover:text-sky-500"
            >
              Home
            </a>
          </li>
          <li>
            <a
              href="#projects"
              onClick={(event) => scrollToSection(event, "#projects")}
              className="text-sky-100 hover:text-sky-500"
            >
              Projects
            </a>
          </li>
          <li>
            <a
              href="#about"
              onClick={(event) => scrollToSection(event, "#about")}
              className="text-sky-100 hover:text-sky-500"
            >
              About Me
            </a>
          </li>
          <li>
            <a
              href="#contacts"
              onClick={(event) => scrollToSection(event, "#contacts")}
              className="text-sky-100 hover:text-sky-500"
            >
              Contacts
            </a>
          </li>
        </ul>
      </div>
      <div className="flex items-center gap-6 lg:hidden">
        <button onClick={() => setOpen(!open)} className="text-sky-100">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
        {open && (
          <div className="absolute top-20 left-0 w-full bg-blue-950 flex flex-col items-center gap-4 py-4">
            <a
              href="#home"
              onClick={(event) => scrollToSection(event, "#home")}
              className="text-sky-100 hover:text-sky-500"
            >
              Home
            </a>
            <a
              href="#projects"
              onClick={(event) => scrollToSection(event, "#projects")}
              className="text-sky-100 hover:text-sky-500"
            >
              Projects
            </a>
            <a
              href="#about"
              onClick={(event) => scrollToSection(event, "#about")}
              className="text-sky-100 hover:text-sky-500"
            >
              About Me
            </a>
            <a
              href="#contacts"
              onClick={(event) => scrollToSection(event, "#contacts")}
              className="text-sky-100 hover:text-sky-500"
            >
              Contacts
            </a>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
