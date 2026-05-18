function Navbar() {
  return (
    <nav
      className="
        fixed
        top-0
        left-0
        w-full
        z-50
        bg-black/30
        backdrop-blur-md
      "
    >
      <div
        className="
          max-w-7xl
          mx-auto
          px-6
          py-5
          flex
          justify-between
          items-center
        "
      >
        {/* Logo */}
        <a
          href="/"
          className="
    text-3xl
    font-bold
    text-white
  "
        >
          DevBhumi Travels
        </a>

        {/* Nav Links */}

        <div
          className="
            hidden
            md:flex
            items-center
            gap-8
            text-white
            font-medium
          "
        >
          <a href="/" className="hover:text-cyan-300 transition">
            Home
          </a>

          <a href="#tours" className="hover:text-cyan-300 transition">
            Tours
          </a>

          <a href="#destinations" className="hover:text-cyan-300 transition">
            Destinations
          </a>

          <a href="#footer" className="hover:text-cyan-300 transition">
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
