import { useState, useEffect } from "react";
import { FaBars, FaTimes } from "react-icons/fa";

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };

    window.addEventListener("scroll", handleScroll);

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Research", link: "#research" },
    { name: "Experience", link: "#experience" },
    { name: "Certificates", link: "#certificates" },
    { name: "Contact", link: "#contact" },
  ];

  return (
    <nav
      className={`fixed w-full top-0 left-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#08111f]/90 backdrop-blur-md shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 h-20 flex justify-between items-center">

        <h1 className="text-2xl font-bold text-white">
          Khushi<span className="text-violet-400">.</span>
        </h1>

        {/* Desktop Menu */}
        <ul className="hidden md:flex gap-8 text-white">

          {navLinks.map((item) => (
            <li key={item.name}>
              <a
                href={item.link}
                className="hover:text-violet-400 transition"
              >
                {item.name}
              </a>
            </li>
          ))}

          <li>
            <a
              href="/resume.pdf"
              download
              className="px-5 py-2 rounded-lg bg-violet-600 hover:bg-violet-700"
            >
              Resume
            </a>
          </li>

        </ul>

        {/* Mobile Icon */}
        <div
          className="md:hidden text-2xl text-white cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <FaTimes /> : <FaBars />}
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-[#08111f] text-white">

          {navLinks.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => setMenuOpen(false)}
              className="block px-6 py-4 border-b border-gray-700 hover:bg-violet-600"
            >
              {item.name}
            </a>
          ))}

          <a
            href="/resume.pdf"
            download
            className="block px-6 py-4 bg-violet-600 text-center"
          >
            Resume
          </a>

        </div>
      )}
    </nav>
  );
}

export default Navbar;