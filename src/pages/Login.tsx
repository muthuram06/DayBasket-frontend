import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBasket, Leaf } from "lucide-react";
import { loginUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

const Login = () => {
  const navigate = useNavigate();
  const { login } = useAuth();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      const response = await loginUser({ email, password });
      login(response);
      navigate("/");
    } catch {
      setError("Login failed. Check your email and password.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-[#FFF9ED] px-5 py-12">
      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md rounded-3xl border border-[#E8DFC9] bg-white p-8 shadow-sm"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E8F2DF] text-[#166534]">
          <ShoppingBasket size={32} />
        </div>

        <div className="mt-6 text-center">
          <h1 className="text-3xl font-bold text-[#1F2937]">
            Welcome Back
          </h1>
          <p className="mt-2 text-sm text-[#647067]">
            Login to your DayBasket account.
          </p>
        </div>

        <label
          htmlFor="loginEmail"
          className="mt-8 block text-sm font-medium text-[#1F2937]"
        >
          Email Address
        </label>
        <input
          id="loginEmail"
          type="email"
          required
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="Enter your email"
          className="mt-2 w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-3 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-[#E8F2DF]"
        />

        <label
          htmlFor="loginPassword"
          className="mt-5 block text-sm font-medium text-[#1F2937]"
        >
          Password
        </label>
        <input
          id="loginPassword"
          type="password"
          required
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="Enter your password"
          className="mt-2 w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-3 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-[#E8F2DF]"
        />

        {error && (
          <p role="alert" className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600">
            {error}
          </p>
        )}

        <button
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-[#166534] py-3 font-semibold text-white transition hover:bg-[#14532D] disabled:opacity-50"
        >
          {loading ? "Logging in..." : "Login"}
        </button>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-[#647067]">
          <Leaf size={14} className="text-[#166534]" />
          Everyday essentials, delivered with care.
        </div>

        <p className="mt-5 text-center text-sm text-[#647067]">
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-semibold text-[#166534] hover:underline"
          >
            Register
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Login;