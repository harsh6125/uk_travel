function Navbar() {
  return (
    <nav className="absolute top-0 left-0 w-full z-50">
      <div className="max-w-7xl mx-auto px-6 py-5 flex items-center justify-between text-white">

        <h1 className="text-2xl font-bold tracking-wide">
          TravelYatra
        </h1>

        <div className="hidden md:flex gap-8 font-medium">
          <a href="#">Home</a>
          <a href="#">Tours</a>
          <a href="#">Destinations</a>
          <a href="#">Gallery</a>
          <a href="#">Contact</a>
        </div>

        <button className="bg-cyan-500 hover:bg-cyan-600 px-5 py-2 rounded-full text-sm font-semibold transition">
          Explore Tours
        </button>

      </div>
    </nav>
  );
}

export default Navbar;