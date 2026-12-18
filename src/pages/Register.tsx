import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { ShoppingBasket, Leaf } from "lucide-react";
import { registerUser, logoutUser } from "../services/authService";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const navigate = useNavigate();
  const { logout } = useAuth();

  const [form, setForm] = useState({
    fullName: "",
    email: "",
    phone: "",
    password: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      // Create the new customer account.
      await registerUser({
        ...form,
        email: form.email.trim().toLowerCase(),
        fullName: form.fullName.trim(),
        phone: form.phone.trim(),
      });

      // Clear the previous customer's session.
      // Registration does not automatically log in the new customer.
      logout();
      logoutUser();

      navigate("/login", { replace: true });
    } catch (err: any) {
      const message =
        err?.response?.data?.detail ||
        err?.response?.data?.message ||
        err?.response?.data?.error;

      setError(
        message || "Registration failed. Please check your details."
      );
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
            Create Account
          </h1>
          <p className="mt-2 text-sm text-[#647067]">
            Join DayBasket today.
          </p>
        </div>

        {[
          { key: "fullName", label: "Full Name", type: "text" },
          { key: "email", label: "Email Address", type: "email" },
          { key: "phone", label: "Phone Number", type: "tel" },
          { key: "password", label: "Password", type: "password" },
        ].map((field) => (
          <div key={field.key} className="mt-4">
            <label
              htmlFor={`register-${field.key}`}
              className="mb-2 block text-sm font-medium text-[#1F2937]"
            >
              {field.label}
            </label>

            <input
              id={`register-${field.key}`}
              type={field.type}
              required={field.key !== "phone"}
              placeholder={`Enter ${field.label.toLowerCase()}`}
              value={form[field.key as keyof typeof form]}
              onChange={(e) =>
                setForm({ ...form, [field.key]: e.target.value })
              }
              className="w-full rounded-xl border border-[#E8DFC9] bg-[#FFFDF8] p-3 outline-none transition focus:border-[#166534] focus:ring-2 focus:ring-[#E8F2DF]"
            />
          </div>
        ))}

        {error && (
          <p
            role="alert"
            className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-600"
          >
            {error}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="mt-6 w-full rounded-xl bg-[#166534] py-3 font-semibold text-white transition hover:bg-[#14532D] disabled:opacity-50"
        >
          {loading ? "Creating Account..." : "Register"}
        </button>

        <div className="mt-5 flex items-center justify-center gap-2 text-xs text-[#647067]">
          <Leaf size={14} className="text-[#166534]" />
          Fresh essentials for everyday living.
        </div>

        <p className="mt-5 text-center text-sm text-[#647067]">
          Already registered?{" "}
          <Link
            to="/login"
            className="font-semibold text-[#166534] hover:underline"
          >
            Login
          </Link>
        </p>
      </form>
    </div>
  );
};

export default Register;