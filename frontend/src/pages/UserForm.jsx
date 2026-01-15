import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { useNavigate, useParams } from "react-router-dom";
import toast from "react-hot-toast";

import { getUser, createUser, updateUser } from "../services/apiUsers";

export default function UserForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    setValue,
    getValues, // <-- needed for password confirm validation
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      email: "",
      role: "user",
      password: "",
      passwordConfirm: "",
    },
  });

  // Load user data in edit mode
  useEffect(() => {
    if (!isEditMode) return;

    async function fetchUser() {
      setLoading(true);
      try {
        const res = await getUser(id);
        setValue("name", res.data.name);
        setValue("email", res.data.email);
        setValue("role", res.data.role);
      } catch {
        toast.error("Failed to load user data");
      } finally {
        setLoading(false);
      }
    }
    fetchUser();
  }, [id, isEditMode, setValue]);

  const onSubmit = async (data) => {
    setLoading(true);
    try {
      if (isEditMode) {
        const { name, email, role, password } = data;
        await updateUser(id, { name, email, role, password });
        toast.success("User updated successfully");
      } else {
        if (data.password !== data.passwordConfirm) {
          toast.error("Passwords do not match");
          setLoading(false);
          return;
        }
        await createUser({
          name: data.name,
          email: data.email,
          password: data.password,
        });
        toast.success("User created successfully");
      }
      navigate("/admin/users");
    } catch (err) {
      console.log(err);
      toast.error(isEditMode ? "Update failed" : "Create failed");
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className="max-w-xl mx-auto p-6 space-y-6">
      <h1 className="text-2xl font-bold">
        {isEditMode ? "Edit User" : "Add User"}
      </h1>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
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

        {/* Role only in edit mode */}
        {isEditMode && (
          <div>
            <label className="block mb-1 font-medium">Role</label>
            <select
              {...register("role")}
              className="w-full border rounded-md p-2"
            >
              <option value="user">User</option>
              <option value="admin">Admin</option>
            </select>
          </div>
        )}

        {/* Password */}
        <div>
          <label className="block mb-1 font-medium">
            {isEditMode
              ? "New Password (leave blank to keep current)"
              : "Password"}
          </label>
          <input
            type="password"
            {...register("password", {
              required: !isEditMode && "Password is required",
            })}
            className="w-full border rounded-md p-2"
          />
          {errors.password && (
            <p className="text-red-500 text-sm">{errors.password.message}</p>
          )}
        </div>

        {/* Confirm Password */}
        <div>
          <label className="block mb-1 font-medium">
            {isEditMode ? "Confirm New Password" : "Confirm Password"}
          </label>
          <input
            type="password"
            {...register("passwordConfirm", {
              required: !isEditMode && "Confirm password is required",
              validate: (value) =>
                value === getValues("password") || "Passwords do not match",
            })}
            className="w-full border rounded-md p-2"
          />
          {errors.passwordConfirm && (
            <p className="text-red-500 text-sm">
              {errors.passwordConfirm.message}
            </p>
          )}
        </div>

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700"
        >
          {isEditMode ? "Update User" : "Create User"}
        </button>
      </form>
    </div>
  );
}
