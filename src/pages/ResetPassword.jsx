import { useParams, useNavigate } from "react-router-dom";
import { useState } from "react";
import api from "../api/axios";
import { toast } from "react-toastify";

function ResetPassword() {
  const { token } = useParams();
  const navigate = useNavigate();
  const [password, setPassword] = useState("");

  const submit = async () => {
    try {
      await api.post("/auth/reset-password", {
        token,
        password
      });

      toast.success("Password changed");
      navigate("/");

    } catch {
      toast.error("Reset failed");
    }
  };

  return (
    <div className="h-screen flex justify-center items-center bg-gray-900">
      <div className="bg-gray-800 p-8 rounded w-96">
        <h2 className="text-white text-xl mb-4">Reset Password</h2>

        <input
          type="password"
          placeholder="New Password"
          className="w-full p-3 mb-4 bg-gray-700 text-white rounded"
          onChange={(e) => setPassword(e.target.value)}
        />

        <button
          onClick={submit}
          className="w-full bg-green-600 p-3 rounded text-white"
        >
          Reset Password
        </button>
      </div>
    </div>
  );
}

export default ResetPassword;
