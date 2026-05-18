import { Link } from "react-router-dom";

function TourCard({ tour }) {
    return (
        <div
            className="
        bg-white
        rounded-3xl
        overflow-hidden
        shadow-lg
        hover:-translate-y-2
        transition
        duration-300
      "
        >
            {/* Tour Image */}

            <img
                src={tour.image}
                alt={tour.title}
                className="
          w-full
          h-72
          object-cover
        "
            />

            {/* Content */}

            <div className="p-6">
                <p
                    className="
            text-cyan-600
            text-sm
            font-medium
            mb-2
          "
                >
                    {tour.location}
                </p>

                <h3
                    className="
            text-2xl
            font-bold
            mb-4
            text-gray-800
          "
                >
                    {tour.title}
                </h3>

                <p
                    className="
            text-gray-600
            mb-4
            line-clamp-3
          "
                >
                    {tour.description}
                </p>

                <div
                    className="
            flex
            items-center
            justify-between
          "
                >
                    <p
                        className="
              text-xl
              font-bold
              text-gray-900
            "
                    >
                        ₹{tour.price}
                    </p>

                    <Link
                        to={`/tour/${tour.id}`}
                        className="
              bg-cyan-500
              hover:bg-cyan-600
              text-white
              px-5
              py-2
              rounded-full
              transition
            "
                    >
                        Explore
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default TourCard;
