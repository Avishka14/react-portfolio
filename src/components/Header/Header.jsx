import React, { useState } from "react";
import "./Header.css";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const scrollToSection = (id) => {
    const section = document.getElementById(id);

    if (section) {
      section.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }

    setMenuOpen(false);
  };

  return (
    <header
      className="
        header-fade
        sticky
        top-0
        z-[9999]
        w-full
        border-b
        border-[#66d99a]/15
        bg-white
      "
    >
      <div
        className="
          mx-auto flex
          h-[60px]
          max-w-[1200px]
          items-center
          justify-between
          px-8
          max-md:h-[56px]
          max-md:px-5
          max-[400px]:px-4
        "
      >
        {/* Logo */}
        <button
          onClick={() => scrollToSection("top")}
          className="
            cursor-pointer
            border-0
            bg-transparent
            p-0
            text-[1.15rem]
            font-bold
            text-[#111]
            transition
            duration-250
            hover:-translate-y-[1px]
            hover:text-[#66d99a]
            max-md:text-[1.05rem]
          "
        >
          Avishka Chamod
        </button>

        {/* Desktop Navigation */}
        <nav
          className="
            absolute
            left-1/2
            flex
            -translate-x-1/2
            gap-[36px]
            max-md:hidden
          "
          aria-label="Main navigation"
        >
          <button
            onClick={() => scrollToSection("projects")}
            className="nav-link cursor-pointer border-0 bg-transparent px-1 py-1 text-[0.9rem] font-medium text-[#555]"
          >
            Projects
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="nav-link cursor-pointer border-0 bg-transparent px-1 py-1 text-[0.9rem] font-medium text-[#555]"
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="nav-link cursor-pointer border-0 bg-transparent px-1 py-1 text-[0.9rem] font-medium text-[#555]"
          >
            Contact
          </button>
        </nav>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label={menuOpen ? "Close navigation" : "Open navigation"}
          aria-expanded={menuOpen}
          className="
            flex
            h-9
            w-9
            cursor-pointer
            items-center
            justify-center
            rounded-full
            border-0
            bg-[#66d99a]
            text-lg
            text-white
            transition
            duration-250
            hover:scale-105
            md:hidden
          "
        >
          <span>→</span>
        </button>

        {/* Mobile Navigation */}
        <nav
          className={`
            fixed
            right-2.5
            top-2.5
            z-[10000]
            flex
            min-h-[280px]
            w-[min(280px,calc(100vw-20px))]
            flex-col
            gap-1
            rounded-[32px]
            border
            border-[#66d99a]/20
            bg-white/95
            px-7
            pb-[25px]
            pt-[68px]
            shadow-[0_20px_60px_rgba(0,0,0,0.12)]
            backdrop-blur-[18px]
            transition
            duration-400
            md:hidden
            ${
              menuOpen
                ? "translate-x-0 opacity-100 pointer-events-auto"
                : "translate-x-[calc(100%+30px)] opacity-0 pointer-events-none"
            }
          `}
          aria-label="Mobile navigation"
        >
          {/* Close Button */}
          <button
            onClick={() => setMenuOpen(false)}
            aria-label="Close navigation"
            className="
              absolute
              right-[18px]
              top-[18px]
              flex
              h-9
              w-9
              cursor-pointer
              items-center
              justify-center
              rounded-full
              border-0
              bg-[#66d99a]
              text-lg
              text-white
              transition
              duration-250
              hover:scale-105
            "
          >
            ←
          </button>

          {/* Links */}
          <button
            onClick={() => scrollToSection("projects")}
            className="
              w-full
              cursor-pointer
              rounded-2xl
              border-0
              bg-transparent
              px-4
              py-3
              text-left
              font-semibold
              text-[#222]
              transition
              duration-250
              hover:translate-x-[5px]
              hover:bg-[#66d99a]/10
            "
          >
            Projects
          </button>

          <button
            onClick={() => scrollToSection("about")}
            className="
              w-full
              cursor-pointer
              rounded-2xl
              border-0
              bg-transparent
              px-4
              py-3
              text-left
              font-semibold
              text-[#222]
              transition
              duration-250
              hover:translate-x-[5px]
              hover:bg-[#66d99a]/10
            "
          >
            About
          </button>

          <button
            onClick={() => scrollToSection("contact")}
            className="
              w-full
              cursor-pointer
              rounded-2xl
              border-0
              bg-transparent
              px-4
              py-3
              text-left
              font-semibold
              text-[#222]
              transition
              duration-250
              hover:translate-x-[5px]
              hover:bg-[#66d99a]/10
            "
          >
            Contact
          </button>
        </nav>
      </div>
    </header>
  );
}

export default Header;
