import { useState } from "react";
import axios from "axios";

function AdminDashboard() {
  const [formData, setFormData] = useState({
    title: "",
    category: "",
    description: "",
    itinerary: "",
    location: "",
    duration: "",
    price: "",
    image: "",
    featured: false,
  });

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;

    setFormData({
      ...formData,

      [name]: type === "checkbox" ? checked : value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await axios.post("http://127.0.0.1:8000/api/tours/", formData);

      alert("Tour Added!");

      setFormData({
        title: "",
        category: "",
        description: "",
        itinerary: "",
        location: "",
        duration: "",
        price: "",
        image: "",
        featured: false,
      });
    } catch (error) {
      console.log(error);

      alert("Something went wrong");
    }
  };

  return (
    <div className="p-10 bg-gray-100 min-h-screen">
      <div
        className="
          bg-white
          max-w-3xl
          mx-auto
          p-10
          rounded-3xl
          shadow-xl
        "
      >
        <h1
          className="
            text-4xl
            font-bold
            mb-8
          "
        >
          Admin Dashboard
        </h1>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Title */}

          <input
            type="text"
            name="title"
            placeholder="Tour Title"
            value={formData.title}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          />

          {/* Category */}

          <select
            name="category"
            value={formData.category}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          >
            <option value="">Select Category</option>

            <option value="spiritual">Spiritual</option>

            <option value="hill-station">Hill Station</option>

            <option value="adventure">Adventure</option>

            <option value="weekend">Weekend</option>
          </select>

          {/* Description */}

          <textarea
            name="description"
            placeholder="Tour Description"
            value={formData.description}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
              h-32
            "
          />

          {/* Itinerary */}

          <textarea
            name="itinerary"
            placeholder="
Day 1 - Arrival
Day 2 - Kedarnath
Day 3 - Badrinath
            "
            value={formData.itinerary}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
              h-40
            "
          />

          {/* Location */}

          <input
            type="text"
            name="location"
            placeholder="Location"
            value={formData.location}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          />

          {/* Duration */}

          <input
            type="text"
            name="duration"
            placeholder="Duration"
            value={formData.duration}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          />

          {/* Price */}

          <input
            type="number"
            name="price"
            placeholder="Price"
            value={formData.price}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          />

          {/* Image URL */}

          <input
            type="text"
            name="image"
            placeholder="Image URL"
            value={formData.image}
            onChange={handleChange}
            className="
              border
              p-4
              w-full
              rounded-xl
            "
          />

          {/* Featured */}

          <label
            className="
              flex
              items-center
              gap-3
              font-medium
            "
          >
            <input
              type="checkbox"
              name="featured"
              checked={formData.featured}
              onChange={handleChange}
            />
            Featured Package
          </label>

          {/* Submit Button */}

          <button
            type="submit"
            className="
              w-full
              bg-cyan-500
              hover:bg-cyan-600
              text-white
              py-4
              rounded-xl
              font-semibold
              transition
            "
          >
            Add Package
          </button>
        </form>
      </div>
    </div>
  );
}

export default AdminDashboard;
