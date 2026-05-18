import { useState } from "react";

import { useNavigate } from "react-router-dom";

import { loginUser } from "../services/authService";

function Login() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,

      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await loginUser(formData);

    if (data?.access) {
      localStorage.setItem("token", data.access);

      navigate("/admin-dashboard");
    }
  };

  return (
    <div
      className="
        min-h-screen
        flex
        items-center
        justify-center
        bg-gray-100
      "
    >
      <form
        onSubmit={handleSubmit}
        className="
          bg-white
          p-10
          rounded-3xl
          shadow-xl
          w-full
          max-w-md
        "
      >
        <h1
          className="
            text-4xl
            font-bold
            mb-8
            text-center
          "
        >
          Admin Login
        </h1>

        <div className="space-y-5">
          <input
            type="text"
            name="username"
            placeholder="Username"
            value={formData.username}
            onChange={handleChange}
            className="
              w-full
              border
              p-4
              rounded-xl
            "
          />

          <input
            type="password"
            name="password"
            placeholder="Password"
            value={formData.password}
            onChange={handleChange}
            className="
              w-full
              border
              p-4
              rounded-xl
            "
          />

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
            "
          >
            Login
          </button>
        </div>
      </form>
    </div>
  );
}

export default Login;
