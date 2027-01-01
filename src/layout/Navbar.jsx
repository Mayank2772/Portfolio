import { useEffect, useRef, useState } from "react";
import Button from "../assets/components/Button";
import { ArrowRight, ChevronRight, Menu, X } from "lucide-react";

const navLinks = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#experience", label: "Experience" },
];

const Navbar = () => {
  const menu = useRef(null);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        menu.current?.close();
      }
    };

    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  const closeMobileMenu = () => menu.current?.close();

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 px-5 sm:px-6 pt-5 sm:pt-6 transition-all duration-500 ${
        isScrolled
          ? "max-md:bg-background/95 max-md:backdrop-blur-md max-md:!pt-1 max-md:pb-1 md:opacity-0 md:-translate-y-8 md:pointer-events-none"
          : "opacity-100 translate-y-0"
      }`}
    >
      <div className="relative max-w-7xl mx-auto h-12 md:h-16">
        <a
          href="#home"
          className="
            absolute
            left-0
            top-1/2
            -translate-y-1/2
            text-2xl
            font-bold
            tracking-tight
            text-white
            transition-transform
            duration-300
            hover:scale-105
            md:hidden
          "
        >
          MG<span className="text-primary">.</span>
        </a>

        <div className="absolute right-0 top-1/2 -translate-y-1/2 hidden md:block">
          <a href="#contact">
            <Button
              size="sm"
              className="
                px-6
                py-2.5
                rounded-xl
                shadow-[0_0_25px_hsl(var(--primary)/0.25)]
                hover:shadow-[0_0_35px_hsl(var(--primary)/0.45)]
                hover:scale-[1.03]
                transition-all
                duration-300
              "
            >
              Contact Me
            </Button>
          </a>
        </div>

        <nav
          className="
            absolute
            left-1/2
            top-1/2
            -translate-x-1/2
            -translate-y-1/2
            hidden
            md:flex
            items-center
            px-3
            py-2
            rounded-[1.5rem]
            border
            border-white/10
            backdrop-blur-xl
            bg-white/[0.07]
            shadow-[0_8px_40px_rgba(0,0,0,0.15)]
          "
        >
          <a
            href="#home"
            className="
              px-4
              text-xl
              font-bold
              tracking-tight
              text-white
              hover:scale-105
              transition-transform
              duration-300
              whitespace-nowrap
            "
          >
            MG<span className="text-primary">.</span>
          </a>

          <div className="h-6 w-px bg-white/10 mx-1" />

          <div className="flex items-center gap-0.5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="
                  px-4
                  py-2
                  rounded-xl
                  text-sm
                  font-medium
                  text-white/60
                  hover:text-white
                  hover:bg-white/[0.08]
                  transition-all
                  duration-300
                  whitespace-nowrap
                "
              >
                {link.label}
              </a>
            ))}
          </div>
        </nav>

        <button
          type="button"
          className="
            absolute
            right-0
            top-1/2
            -translate-y-1/2
            md:hidden
            flex
            items-center
            justify-center
            w-11
            h-11
            rounded-xl
            text-white
            bg-white/[0.07]
            border
            border-white/10
            backdrop-blur-xl
            hover:bg-primary/10
            hover:text-primary
            transition-all
            duration-300
          "
          onClick={(event) => {
            const button = event.currentTarget.getBoundingClientRect();
            menu.current.style.setProperty("--menu-top", `${button.bottom + 8}px`);
            menu.current.showModal();
          }}
          aria-haspopup="dialog"
          aria-controls="mobile-navigation"
          aria-label="Open navigation menu"
        >
          <Menu size={22} />
        </button>
      </div>

      <dialog
        ref={menu}
        id="mobile-navigation"
        aria-labelledby="menu-title"
        className="mobile-nav-sheet"
        onClick={(event) => {
          if (event.target === event.currentTarget) closeMobileMenu();
        }}
      >
        <div className="mobile-nav-inner">
          <div className="flex items-center justify-between">
            <h2 id="menu-title" className="font-serif italic text-3xl text-teal-100">Menu</h2>
            <button type="button" aria-label="Close navigation menu" onClick={closeMobileMenu}
              className="grid size-11 place-items-center rounded-full border border-white/15 text-white/85">
              <X size={19} />
            </button>
          </div>
          <nav aria-label="Portfolio sections" className="mt-3">
            {navLinks.map(({ href, label }) => (
              <a key={href} href={href} onClick={closeMobileMenu} className="mobile-nav-link">
                {label}<ChevronRight size={18} aria-hidden="true" />
              </a>
            ))}
            <a href="#contact" onClick={closeMobileMenu} className="mobile-nav-contact">
              Contact me <ArrowRight size={18} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </dialog>
    </header>
  );
};

export default Navbar;
