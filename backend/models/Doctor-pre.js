const mongoose = require("mongoose");

const scheduleSlotSchema = new mongoose.Schema(
  {
    startTime: {
      type: String,
      required: true,
    },
    endTime: {
      type: String,
      required: true,
    },
    sessionType: {
      type: String,
      enum: ["consultation", "surgery"],
      default: "consultation",
    },
  },
  { _id: false }
);

const weeklyScheduleSchema = new mongoose.Schema(
  {
    dayOfWeek: {
      type: String,
      enum: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      required: true,
    },
    slots: [scheduleSlotSchema],
  },
  { _id: false }
);

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "name is required"],
      trim: true,
    },

    designation: {
      type: String,
      required: [true, "designation is required"],
      trim: true,
    },

    specialization: {
      type: [String],
      required: [true, "specialization is required"],
    },

    department: {
      type: String,
      required: [true, "department is required"],
    },

    qualifications: [
      {
        degree: String,
        institution: String,
        year: Number,
      },
    ],

    experience: {
      type: Number,
      default: 0,
    },

    weeklySchedule: [weeklyScheduleSchema],

    photo: {
      url: String,
      public_id: String,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

doctorSchema.index({ isActive: 1 });
doctorSchema.index({ department: 1 });

module.exports = mongoose.model("Doctor", doctorSchema);
