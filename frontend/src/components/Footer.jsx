function Footer() {

  return (
    <footer id="footer" className="bg-black text-white py-14">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-3 gap-10">

        <div>
          <h2 className="text-2xl font-bold mb-4">
            TravelYatra
          </h2>

          <p className="text-gray-400 leading-relaxed">
            Explore the beauty of Uttarakhand with
            spiritual tours, adventure trips, and
            unforgettable experiences.
          </p>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Quick Links
          </h3>

          <div className="flex flex-col gap-2 text-gray-400">
            <a href="#">Home</a>
            <a href="#">Tours</a>
            <a href="#">Destinations</a>
            <a href="#">Gallery</a>
          </div>
        </div>

        <div>
          <h3 className="text-xl font-semibold mb-4">
            Contact
          </h3>

          <div className="text-gray-400 space-y-2">
            <p>+91 9876543210</p>
            <p>travelyatra@gmail.com</p>
            <p>Dehradun, Uttarakhand</p>
          </div>
        </div>

      </div>

    </footer>
  );
}

export default Footer;