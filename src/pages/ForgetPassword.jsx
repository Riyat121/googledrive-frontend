import { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

function ForgotPassword() {
  const [email, setEmail] = useState("");

  const submit = async () => {
    try {
      await api.post("/auth/forgot-password", { email });
      toast.success("Reset link sent to email");
    } catch {
      toast.error("Error sending reset email");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded w-96">
        <h2 className="text-white text-xl mb-4">Forgot Password</h2>

        <input
          className="w-full p-3 mb-4 bg-gray-700 text-white rounded"
          placeholder="Enter Email"
          onChange={(e) => setEmail(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full bg-blue-600 p-3 rounded text-white"
        >
          Send Reset Link
        </button>
      </div>
    </div>
  );
}

export default ForgotPassword;
