import { useState } from "react";
import api from "../api/axios";
import { useNavigate, Link } from "react-router-dom";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    password: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await api.post("/auth/register", form);

      alert("Registration successful! Please activate account (or admin activate in DB).");

      navigate("/");

    } catch (err) {
      alert(err.response?.data?.message || "Register Failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl w-96"
      >
        <h2 className="text-white text-2xl mb-6">Register</h2>

        {/* First Name */}
        <input
          name="firstName"
          placeholder="First Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          required
        />

        {/* Last Name */}
        <input
          name="lastName"
          placeholder="Last Name"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          required
        />

        {/* Email */}
        <input
          name="email"
          type="email"
          placeholder="Email"
          onChange={handleChange}
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          required
        />

        {/* Password */}
        <input
          name="password"
          type="password"
          placeholder="Password"
          onChange={handleChange}
          className="w-full p-3 mb-6 rounded bg-gray-700 text-white"
          required
        />

        <button className="w-full bg-green-600 p-3 rounded text-white">
          Register
        </button>

        <p className="text-gray-400 mt-4">
          Already have account?{" "}
          <Link to="/" className="text-blue-400">
            Login
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Register;
