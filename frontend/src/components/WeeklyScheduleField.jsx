import { useFieldArray } from "react-hook-form";
import { FaPlus, FaTrash } from "react-icons/fa";

export default function WeeklyScheduleField({
  control,
  register,
  errors,
  DaysOfWeek,
  SessionTypes,
}) {
  const {
    fields: dayFields,
    append: appendDay,
    remove: removeDay,
  } = useFieldArray({
    control,
    name: "weeklySchedule",
  });

  return (
    <div>
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <label className="font-medium text-gray-700">Weekly Schedule</label>

        <button
          type="button"
          onClick={() =>
            appendDay({
              dayOfWeek: DaysOfWeek[0],
              slots: [
                {
                  startTime: 540, // 09:00 AM
                  endTime: 600, // 10:00 AM
                  sessionType: "consultation",
                },
              ],
            })
          }
          className="p-3 bg-blue-600 text-white rounded-full"
        >
          <FaPlus />
        </button>
      </div>

      {/* Days */}
      <div className="space-y-4">
        {dayFields.map((day, dayIndex) => (
          <div key={day.id} className="border rounded-md p-4 space-y-3">
            {/* Day header */}
            <div className="flex flex-col sm:flex-row gap-2 items-start">
              <select
                {...register(`weeklySchedule.${dayIndex}.dayOfWeek`, {
                  required: true,
                })}
                className="border rounded-md p-2 flex-1"
              >
                {DaysOfWeek.map((d) => (
                  <option key={d} value={d}>
                    {d}
                  </option>
                ))}
              </select>

              <button
                type="button"
                onClick={() => removeDay(dayIndex)}
                disabled={dayFields.length === 1}
                className={`p-3 rounded-full text-white ${
                  dayFields.length === 1
                    ? "bg-gray-300 cursor-not-allowed"
                    : "bg-red-500"
                }`}
              >
                <FaTrash />
              </button>
            </div>

            {/* Slots */}
            <SlotField
              control={control}
              register={register}
              dayIndex={dayIndex}
              SessionTypes={SessionTypes}
            />
          </div>
        ))}
      </div>

      {errors?.weeklySchedule && (
        <p className="text-red-500 text-sm mt-1">Weekly schedule is required</p>
      )}
    </div>
  );
}

/* ============================
   SLOT FIELD (NESTED)
============================ */
function SlotField({ control, register, dayIndex, SessionTypes }) {
  const { fields, append, remove } = useFieldArray({
    control,
    name: `weeklySchedule.${dayIndex}.slots`,
  });

  return (
    <div className="space-y-2">
      {fields.map((slot, slotIndex) => (
        <div
          key={slot.id}
          className="grid grid-cols-1 sm:grid-cols-4 gap-2 items-start"
        >
          <input
            type="number"
            {...register(
              `weeklySchedule.${dayIndex}.slots.${slotIndex}.startTime`,
              { required: true, min: 0, max: 1439 }
            )}
            placeholder="Start (minutes)"
            className="border rounded-md p-2"
          />

          <input
            type="number"
            {...register(
              `weeklySchedule.${dayIndex}.slots.${slotIndex}.endTime`,
              { required: true, min: 1, max: 1440 }
            )}
            placeholder="End (minutes)"
            className="border rounded-md p-2"
          />

          <select
            {...register(
              `weeklySchedule.${dayIndex}.slots.${slotIndex}.sessionType`,
              { required: true }
            )}
            className="border rounded-md p-2"
          >
            {SessionTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={() => remove(slotIndex)}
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

      <button
        type="button"
        onClick={() =>
          append({
            startTime: 540,
            endTime: 600,
            sessionType: "consultation",
          })
        }
        className="px-3 py-3 rounded-full bg-blue-600 text-white"
      >
        <FaPlus />
      </button>
    </div>
  );
}
