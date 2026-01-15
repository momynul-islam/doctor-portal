import { useEffect, useState } from "react";

import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

import { getDoctor, createDoctor, updateDoctor } from "../services/apiDoctors";
import Spinner from "../components/Spinner";
import SpecializationField from "../components/SpecializationField";
import QualificationField from "../components/QualificationField";
import WeeklyScheduleField from "../components/WeeklyScheduleField";
import { DEPARTMENTS, DAYS_OF_WEEK, SESSION_TYPES } from "../utils/constants";

export default function DoctorForm() {
  const { id } = useParams();
  const navigate = useNavigate();
  const isEditMode = Boolean(id);

  const [loading, setLoading] = useState(false);
  const [imagePreview, setImagePreview] = useState(null);

  const {
    register,
    handleSubmit,
    control,
    setValue,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "",
      designation: "",
      department: "",
      specialization: [""],
      qualifications: [{ degree: "", institution: "", year: "" }],
      experience: 0,
      weeklySchedule: [
        {
          dayOfWeek: DAYS_OF_WEEK[0],
          slots: [
            { startTime: 540, endTime: 600, sessionType: "consultation" },
          ],
        },
      ],
      photo: null,
    },
  });

  // Load doctor data for edit mode
  useEffect(() => {
    if (!isEditMode) return;

    const fetchDoctor = async () => {
      setLoading(true);
      try {
        const res = await getDoctor(id);

        const fields = [
          "name",
          "designation",
          "department",
          "specialization",
          "qualifications",
          "experience",
          "weeklySchedule",
        ];
        fields.forEach((field) => setValue(field, res.data[field] || ""));

        if (res.data.photo?.url) setImagePreview(res.data.photo.url);
      } catch {
        toast.error("Failed to load doctor data");
      } finally {
        setLoading(false);
      }
    };

    fetchDoctor();
  }, [id, isEditMode, setValue]);

  // Handle image selection
  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setValue("photo", file);
    setImagePreview(URL.createObjectURL(file));
  };

  const onSubmit = async (data) => {
    setLoading(true);

    try {
      const formData = new FormData();

      for (const key in data) {
        if (key === "photo" && data.photo) {
          formData.append("photo", data.photo);
        } else if (Array.isArray(data[key]) || typeof data[key] === "object") {
          formData.append(key, JSON.stringify(data[key]));
        } else {
          formData.append(key, data[key]);
        }
      }

      if (isEditMode) {
        await updateDoctor(id, formData);
        toast.success("Doctor updated successfully");
      } else {
        await createDoctor(formData);
        toast.success("Doctor created successfully");
      }

      navigate("/doctors");
    } catch (err) {
      console.log(err);
      toast.error(
        isEditMode ? "Doctor update failed" : "Doctor creation failed"
      );
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Spinner />
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto p-4">
      <h1 className="text-3xl font-bold text-gray-800 mb-6">
        {isEditMode ? "Edit Doctor" : "Add New Doctor"}
      </h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="space-y-6 bg-white p-6 rounded-xl shadow-md"
      >
        {/* Photo (only in edit mode) */}
        {isEditMode && (
          <div>
            <label className="block text-gray-700 font-medium mb-1">
              Photo
            </label>
            {imagePreview && (
              <img
                src={imagePreview}
                alt="preview"
                className="w-32 h-32 object-cover rounded-full mb-2 shadow"
              />
            )}
            <input
              type="file"
              accept="image/*"
              className="block w-full text-gray-700"
              onChange={handleImageChange}
            />
          </div>
        )}

        {/* Name */}
        <InputField
          label="Full Name"
          {...register("name", { required: "Name is required" })}
          error={errors.name?.message}
        />

        {/* Designation */}
        <InputField
          label="Designation"
          {...register("designation", { required: "Designation is required" })}
          error={errors.designation?.message}
        />

        {/* Department */}
        <div>
          <label className="block text-gray-700 font-medium mb-1">
            Department
          </label>
          <select
            {...register("department", { required: "Department is required" })}
            className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
          >
            <option value="">Select Department</option>
            {DEPARTMENTS.map((dept) => (
              <option key={dept} value={dept}>
                {dept}
              </option>
            ))}
          </select>
          {errors.department && (
            <p className="text-red-500 text-sm mt-1">
              {errors.department.message}
            </p>
          )}
        </div>

        {/* Experience */}
        <InputField
          label="Experience (years)"
          type="number"
          {...register("experience", { required: "Experience is required" })}
          error={errors.experience?.message}
        />

        {/* Specializations */}
        <SpecializationField
          control={control}
          register={register}
          errors={errors}
        />

        {/* Qualifications */}
        <QualificationField
          control={control}
          register={register}
          errors={errors}
        />

        {/* Weekly Schedule */}
        <WeeklyScheduleField
          control={control}
          register={register}
          errors={errors}
          DaysOfWeek={DAYS_OF_WEEK}
          SessionTypes={SESSION_TYPES}
        />

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-md hover:bg-blue-700 font-medium transition"
        >
          {loading ? (
            <Spinner size="sm" />
          ) : isEditMode ? (
            "Update Doctor"
          ) : (
            "Add Doctor"
          )}
        </button>
      </form>
    </div>
  );
}

/* ===== Reusable Input Field ===== */
function InputField({ label, error, ...props }) {
  return (
    <div>
      <label className="block text-gray-700 font-medium mb-1">{label}</label>
      <input
        {...props}
        className="w-full border border-gray-300 rounded-md p-2 focus:outline-none focus:ring-2 focus:ring-blue-400"
      />
      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}
