import TourCard from "./tours/TourCard";
import { getTours } from "../services/tourService";
import { useEffect, useState } from "react";

function FeaturedTours() {

  const [tours, setTours] = useState([]);

  useEffect(() => {

  getTours()
    .then((data) => {

      setTours(data);
      });
  
  }, []);


  return (

    <section className="py-24 bg-gray-50">

      <div className="max-w-7xl mx-auto px-6">

        {/* Heading */}

        <div className="text-center mb-16">

          <p className="text-cyan-600 uppercase tracking-[4px] text-sm mb-3">

            Spiritual Journeys

          </p>

          <h2 className="text-4xl font-bold text-gray-800">

            Featured Tour Packages

          </h2>

        </div>

        {/* Cards */}

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">

          {tours.map((tour) => (

  <TourCard
    key={tour.id}
    tour={tour}
  />

))}

        </div>

      </div>

    </section>
  );
}

export default FeaturedTours;