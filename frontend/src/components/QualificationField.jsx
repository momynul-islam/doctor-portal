import { useFieldArray } from "react-hook-form";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function QualificationField({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "qualifications",
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <label className="font-medium text-gray-700">Qualifications</label>

        <button
          type="button"
          onClick={() => append({ degree: "", institution: "", year: "" })}
          className="p-3 bg-blue-600 text-white rounded-full"
        >
          <FaPlus />
        </button>
      </div>

      {/* Fields */}
      <div className="space-y-4">
        {fields.map((field, index) => (
          <div
            key={field.id}
            className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-start"
          >
            <input
              {...register(`qualifications.${index}.degree`, {
                required: "Degree is required.",
              })}
              placeholder="Degree"
              className="border rounded-md p-2"
            />

            <input
              {...register(`qualifications.${index}.institution`, {
                required: "Institution is required.",
              })}
              placeholder="Institution"
              className="border rounded-md p-2"
            />

            <input
              type="number"
              {...register(`qualifications.${index}.year`, {
                required: "Year is required.",
              })}
              placeholder="Year"
              className="border rounded-md p-2"
            />

            <button
              type="button"
              onClick={() => remove(index)}
              disabled={fields.length === 1}
              className={`p-3 rounded-full text-white ${
                fields.length === 1
                  ? "bg-gray-300 cursor-not-allowed"
                  : "bg-red-500"
              }`}
            >
              <FaTrash />
            </button>
          </div>
        ))}
      </div>

      {errors?.qualifications && (
        <p className="text-red-500 text-sm mt-1">
          At least one qualification is required
        </p>
      )}
    </div>
  );
}
