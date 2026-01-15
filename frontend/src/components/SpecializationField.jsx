import { useEffect } from "react";

import { useFieldArray } from "react-hook-form";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function SpecializationField({ control, register, errors }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: "specialization",
  });

  useEffect(() => {
    if (fields.length === 0) {
      append("");
    }
  }, [fields, append]);

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <label className="font-medium text-gray-700">Specializations</label>

        <button
          type="button"
          onClick={() => append("")}
          className="p-3 bg-blue-600 text-white rounded-full"
        >
          <FaPlus />
        </button>
      </div>

      {/* Inputs */}
      <div className="space-y-2">
        {fields.map((field, index) => (
          <div key={field.id} className="flex flex-col sm:flex-row gap-2">
            <input
              {...register(`specialization.${index}`, {
                required: "Specialization is required.",
              })}
              placeholder={`Specialization ${index + 1}`}
              className="flex-1 border rounded-md p-2"
            />

            {/* Remove button (disabled for last item) */}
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

      {/* Error */}
      {errors?.specialization && (
        <p className="text-red-500 text-sm mt-1">
          At least one specialization is required
        </p>
      )}
    </div>
  );
}
