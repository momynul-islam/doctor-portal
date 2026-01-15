import { useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";

import { useAuth } from "../hooks/useAuth";
import Spinner from "../components/Spinner";

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      await login({
        email: data.email,
        password: data.password,
      });
      navigate("/");
    } catch (err) {
      // handled in AuthContext (toast)
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <div className="w-full max-w-md bg-white border border-gray-200 rounded-xl shadow-sm p-8">
        {/* Title */}
        <h1 className="text-2xl font-semibold text-gray-800 text-center mb-2">
          Welcome Back
        </h1>
        <p className="text-sm text-gray-600 text-center mb-6">
          Sign in to continue
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email address
            </label>
            <input
              type="email"
              placeholder="you@example.com"
              className={`
                w-full rounded-md border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
                ${
                  errors.email
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300"
                }
              `}
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Invalid email address",
                },
              })}
            />
            {errors.email && (
              <p className="mt-1 text-sm text-red-600">
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Password */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              type="password"
              placeholder="••••••••"
              className={`
                w-full rounded-md border px-3 py-2 text-sm
                focus:outline-none focus:ring-2 focus:ring-blue-500
                ${
                  errors.password
                    ? "border-red-500 focus:ring-red-500"
                    : "border-gray-300"
                }
              `}
              {...register("password", {
                required: "Password is required",
              })}
            />
            {errors.password && (
              <p className="mt-1 text-sm text-red-600">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Submit */}
          <button
            type="submit"
            disabled={loading}
            className="
              w-full flex items-center justify-center gap-2
              rounded-md bg-blue-600 px-4 py-2.5 text-sm font-medium text-white
              hover:bg-blue-700 transition
              disabled:opacity-70 disabled:cursor-not-allowed
            "
          >
            {loading ? <Spinner size="sm" /> : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}
