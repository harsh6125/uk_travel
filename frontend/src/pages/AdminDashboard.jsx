import { useState } from "react";
import axios from "axios";

function AdminDashboard() {

  const [formData, setFormData] = useState({
    title: "",
    description: "",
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
      [name]:
        type === "checkbox"
          ? checked
          : value,
    });
  };

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      await axios.post(
        "http://127.0.0.1:8000/api/tours/",
        formData
      );

      alert("Tour Added!");

      setFormData({
        title: "",
        description: "",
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
    <div className="p-10">

      <h1 className="text-4xl font-bold mb-8">
        Admin Dashboard
      </h1>

      <form
        onSubmit={handleSubmit}
        className="space-y-4 max-w-xl"
      >

        <input
          type="text"
          name="title"
          placeholder="Tour Title"
          value={formData.title}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <textarea
          name="description"
          placeholder="Description"
          value={formData.description}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          name="location"
          placeholder="Location"
          value={formData.location}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          name="duration"
          placeholder="Duration"
          value={formData.duration}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <input
          type="number"
          name="price"
          placeholder="Price"
          value={formData.price}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <input
          type="text"
          name="image"
          placeholder="Image URL"
          value={formData.image}
          onChange={handleChange}
          className="border p-3 w-full rounded"
        />

        <label className="flex items-center gap-2">

          <input
            type="checkbox"
            name="featured"
            checked={formData.featured}
            onChange={handleChange}
          />

          Featured Package

        </label>

        <button
          type="submit"
          className="bg-black text-white px-6 py-3 rounded"
        >
          Add Package
        </button>

      </form>

    </div>
  );
}

export default AdminDashboard;