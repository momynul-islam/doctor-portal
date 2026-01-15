import { useEffect, useState } from "react";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import {
  getCurrentUser,
  updateMyPassword,
  updateMe,
} from "../services/apiAuth";
import Spinner from "../components/Spinner";

export default function Profile() {
  const [loading, setLoading] = useState(true);

  /* =========================
     PROFILE FORM
  ========================= */
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
    },
  });

  /* =========================
     PASSWORD FORM
  ========================= */
  const {
    register: registerPassword,
    handleSubmit: handleSubmitPassword,
    reset: resetPassword,
    getValues,
    formState: { errors: passwordErrors },
  } = useForm({
    defaultValues: {
      currentPassword: "",
      password: "",
      passwordConfirm: "",
    },
  });

  /* =========================
     LOAD USER
  ========================= */
  useEffect(() => {
    async function loadUser() {
      try {
        const res = await getCurrentUser();
        setValue("name", res.data.name);
        setValue("email", res.data.email);
      } catch {
        toast.error("Failed to load profile");
      } finally {
        setLoading(false);
      }
    }
    loadUser();
  }, [setValue]);

  /* =========================
     UPDATE PROFILE
  ========================= */
  const onUpdateProfile = async (data) => {
    try {
      await updateMe(data);
      toast.success("Profile updated successfully");
    } catch {
      toast.error("Profile update failed");
    }
  };

  /* =========================
     UPDATE PASSWORD
  ========================= */
  const onUpdatePassword = async (data) => {
    try {
      await updateMyPassword(data);
      toast.success("Password updated successfully");
      resetPassword();
    } catch {
      toast.error("Password update failed");
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-6 space-y-8">
      <h1 className="text-2xl font-bold text-gray-800">My Profile</h1>

      {/* =========================
          UPDATE PROFILE
      ========================= */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Profile Information</h2>

        <form onSubmit={handleSubmit(onUpdateProfile)} className="space-y-4">
          {/* Name */}
          <div>
            <label className="block mb-1 font-medium">Name</label>
            <input
              {...register("name", { required: "Name is required" })}
              className="w-full border rounded-md p-2"
            />
            {errors.name && (
              <p className="text-red-500 text-sm">{errors.name.message}</p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="block mb-1 font-medium">Email</label>
            <input
              type="email"
              {...register("email", { required: "Email is required" })}
              className="w-full border rounded-md p-2"
            />
            {errors.email && (
              <p className="text-red-500 text-sm">{errors.email.message}</p>
            )}
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Update Profile
          </button>
        </form>
      </div>

      {/* =========================
          UPDATE PASSWORD
      ========================= */}
      <div className="bg-white rounded-lg shadow p-6">
        <h2 className="text-lg font-semibold mb-4">Change Password</h2>

        <form
          onSubmit={handleSubmitPassword(onUpdatePassword)}
          className="space-y-4"
        >
          {/* Current Password */}
          <div>
            <label className="block mb-1 font-medium">Current Password</label>
            <input
              type="password"
              {...registerPassword("currentPassword", {
                required: "Current password is required",
              })}
              className="w-full border rounded-md p-2"
            />
            {passwordErrors.currentPassword && (
              <p className="text-red-500 text-sm">
                {passwordErrors.currentPassword.message}
              </p>
            )}
          </div>

          {/* New Password */}
          <div>
            <label className="block mb-1 font-medium">New Password</label>
            <input
              type="password"
              {...registerPassword("password", {
                required: "New password is required",
                minLength: {
                  value: 8,
                  message: "Password must be at least 8 characters",
                },
              })}
              className="w-full border rounded-md p-2"
            />
            {passwordErrors.password && (
              <p className="text-red-500 text-sm">
                {passwordErrors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label className="block mb-1 font-medium">
              Confirm New Password
            </label>
            <input
              type="password"
              {...registerPassword("passwordConfirm", {
                required: "Please confirm password",
                validate: (value) =>
                  value === getValues("password") || "Passwords do not match",
              })}
              className="w-full border rounded-md p-2"
            />
            {passwordErrors.passwordConfirm && (
              <p className="text-red-500 text-sm">
                {passwordErrors.passwordConfirm.message}
              </p>
            )}
          </div>

          <button className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
            Update Password
          </button>
        </form>
      </div>
    </div>
  );
}
