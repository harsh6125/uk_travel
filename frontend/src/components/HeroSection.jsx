function HeroSection() {

  return (
    <section className="relative h-screen overflow-hidden">

      {/* Background Image */}
      <img
        src="https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1974&auto=format&fit=crop"
        alt="Kedarnath"
        className="absolute inset-0 w-full h-full object-cover"
      />

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">

        <div className="max-w-7xl mx-auto px-6 w-full">

          <div className="max-w-2xl text-white">

            <p className="uppercase tracking-[4px] text-cyan-300 mb-4 text-sm">
              Explore The Divine Journey
            </p>

            <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
              Begin Your
              <br />
              Spiritual Yatra
            </h1>

            <p className="text-lg text-gray-200 leading-relaxed mb-8">
              Discover breathtaking mountains, sacred temples,
              peaceful rivers, and unforgettable journeys across
              Uttarakhand.
            </p>

            <div className="flex gap-4 flex-wrap">

              <button className="bg-cyan-500 hover:bg-cyan-600 px-8 py-4 rounded-full font-semibold transition">
                View Packages
              </button>

              <button className="border border-white px-8 py-4 rounded-full font-semibold hover:bg-white hover:text-black transition">
                Learn More
              </button>

            </div>

          </div>

        </div>

      </div>

    </section>
  );
}

export default HeroSection;