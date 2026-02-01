import { useState, useContext } from "react";
import api from "../api/axios";
import { AuthContext } from "../context/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import { toast } from "react-toastify";

function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [form, setForm] = useState({
    email: "",
    password: ""
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", form);

      login(res.data.token);
      toast.success("Login successful");

      navigate("/dashboard");

    } catch (err) {
      toast.error(err.response?.data?.message || "Login Failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-8 rounded-xl w-96"
      >
        <h2 className="text-white text-2xl mb-6">Login</h2>

        {/* EMAIL */}
        <input
          className="w-full p-3 mb-4 rounded bg-gray-700 text-white"
          placeholder="Email"
          onChange={(e) =>
            setForm({ ...form, email: e.target.value })
          }
        />

        {/* PASSWORD */}
        <input
          type="password"
          className="w-full p-3 mb-2 rounded bg-gray-700 text-white"
          placeholder="Password"
          onChange={(e) =>
            setForm({ ...form, password: e.target.value })
          }
        />

        {/* ⭐ FORGOT PASSWORD LINK */}
        <div className="text-right mb-4">
          <Link
            to="/forgot-password"
            className="text-blue-400 text-sm hover:underline"
          >
            Forgot Password?
          </Link>
        </div>

        {/* LOGIN BUTTON */}
        <button className="w-full bg-blue-600 p-3 rounded text-white">
          Login
        </button>

        {/* REGISTER LINK */}
        <p className="text-gray-400 mt-4 text-center">
          No account?{" "}
          <Link to="/register" className="text-blue-400">
            Register
          </Link>
        </p>
      </form>
    </div>
  );
}

export default Login;
