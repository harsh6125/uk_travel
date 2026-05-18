function Destinations() {

  const destinations = [

    {
      title: "Kedarnath",
      image:
        "https://images.unsplash.com/photo-1626621341517-bbf3d9990a23?q=80&w=1974&auto=format&fit=crop",
    },

    {
      title: "Mussoorie",
      image:
        "https://images.unsplash.com/photo-1506744038136-46273834b3fb?q=80&w=1974&auto=format&fit=crop",
    },

    {
      title: "Rishikesh",
      image:
        "https://images.unsplash.com/photo-1518509562904-e7ef99cdcc86?q=80&w=1974&auto=format&fit=crop",
    },

    {
      title: "Badrinath",
      image:
        "https://images.unsplash.com/photo-1528127269322-539801943592?q=80&w=1974&auto=format&fit=crop",
    },
  ];


  return (

    <section
  id="destinations"
  className="py-24 bg-white"
>

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p
            className="
              text-cyan-600
              uppercase
              tracking-[4px]
              text-sm
              mb-3
            "
          >
            Explore Uttarakhand
          </p>

          <h2
            className="
              text-4xl
              font-bold
              text-gray-800
            "
          >
            Popular Destinations
          </h2>

        </div>


        {/* Grid */}

        <div
          className="
            grid
            grid-cols-1
            md:grid-cols-2
            lg:grid-cols-4
            gap-8
          "
        >

          {destinations.map((place, index) => (

            <div
              key={index}
              className="
                relative
                h-[420px]
                rounded-3xl
                overflow-hidden
                group
                cursor-pointer
              "
            >

              {/* Image */}

              <img
                src={place.image}
                alt={place.title}
                className="
                  w-full
                  h-full
                  object-cover
                  group-hover:scale-110
                  transition
                  duration-700
                "
              />

              {/* Overlay */}

              <div
                className="
                  absolute
                  inset-0
                  bg-black/40
                "
              ></div>

              {/* Text */}

              <div
                className="
                  absolute
                  bottom-8
                  left-6
                  text-white
                "
              >

                <h3
                  className="
                    text-3xl
                    font-bold
                  "
                >
                  {place.title}
                </h3>

                <p className="mt-2 text-sm">

                  Explore Destination

                </p>

              </div>

            </div>

          ))}

        </div>

      </div>

    </section>
  );
}

export default Destinations;