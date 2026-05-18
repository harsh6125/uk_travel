import { useEffect, useState } from "react";

import { useParams } from "react-router-dom";

import axios from "axios";

function TourDetails() {
  const { id } = useParams();

  const [tour, setTour] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/tours/${id}/`).then((response) => {
      setTour(response.data);
    });
  }, [id]);

  if (!tour) {
    return <h1>Loading...</h1>;
  }

  return (
    <div>
      {/* Hero Image */}

      <div className="relative h-[70vh]">
        <img
          src={tour.image}
          alt={tour.title}
          className="
            w-full
            h-full
            object-cover
          "
        />

        <div className="absolute inset-0 bg-black/40"></div>

        <div
          className="
            absolute
            bottom-10
            left-10
            text-white
          "
        >
          <p className="mb-3 text-cyan-300">{tour.location}</p>

          <h1 className="text-6xl font-bold">{tour.title}</h1>
        </div>
      </div>

      {/* Content */}

      <div
        className="
          max-w-6xl
          mx-auto
          px-6
          py-16
        "
      >
        <div className="grid md:grid-cols-3 gap-10">
          {/* Left Section */}

          <div className="md:col-span-2">
            {/* About */}

            <h2
              className="
                text-3xl
                font-bold
                mb-6
              "
            >
              About This Tour
            </h2>

            <p
              className="
                text-gray-700
                leading-relaxed
                text-lg
              "
            >
              {tour.description}
            </p>

            {/* Itinerary */}

            <div className="mt-12">
              <h2
                className="
                  text-3xl
                  font-bold
                  mb-6
                "
              >
                Tour Itinerary
              </h2>

              <div
                className="
                  bg-gray-100
                  rounded-3xl
                  p-8
                  whitespace-pre-line
                  leading-relaxed
                  text-gray-700
                "
              >
                {tour.itinerary}
              </div>
            </div>
          </div>

          {/* Right Card */}

          <div
            className="
              bg-white
              shadow-xl
              rounded-3xl
              p-8
              h-fit
            "
          >
            <h3
              className="
                text-2xl
                font-bold
                mb-6
              "
            >
              Tour Info
            </h3>

            <div className="space-y-4">
              <div>
                <p className="text-gray-500">Duration</p>

                <p className="font-semibold">{tour.duration}</p>
              </div>

              <div>
                <p className="text-gray-500">Location</p>

                <p className="font-semibold">{tour.location}</p>
              </div>

              <div>
                <p className="text-gray-500">Price</p>

                <p
                  className="
                    text-3xl
                    font-bold
                    text-cyan-600
                  "
                >
                  ₹{tour.price}
                </p>
              </div>
            </div>

            <button
              className="
                mt-8
                w-full
                bg-cyan-500
                hover:bg-cyan-600
                text-white
                py-4
                rounded-full
                font-semibold
                transition
              "
            >
              Book Now
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TourDetails;
