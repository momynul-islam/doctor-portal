const mongoose = require("mongoose");
const AppError = require("../utils/AppError");

// Helper: validate time range
function validateTimeRange(start, end) {
  return start < end;
}

// Schedule Slot Schema
// Time stored as minutes since midnight
const scheduleSlotSchema = new mongoose.Schema(
  {
    startTime: {
      type: Number,
      required: [true, "Start time is required"],
      min: 0,
      max: 1439,
    },

    endTime: {
      type: Number,
      required: [true, "End time is required"],
      min: 1,
      max: 1440,
    },

    sessionType: {
      type: String,
      enum: ["consultation", "surgery"],
      default: "consultation",
    },
  },
  { _id: false }
);

// Ensure endTime > startTime
scheduleSlotSchema.pre("validate", function () {
  if (!validateTimeRange(this.startTime, this.endTime)) {
    throw new AppError("endTime must be greater than startTime", 400);
  }
});

// Weekly Schedule Schema
const weeklyScheduleSchema = new mongoose.Schema(
  {
    dayOfWeek: {
      type: String,
      required: true,
      enum: [
        "Sunday",
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
    },

    slots: {
      type: [scheduleSlotSchema],
      default: [],
    },
  },
  { _id: false }
);

// Prevent overlapping slots on the same day
weeklyScheduleSchema.pre("validate", function () {
  if (!this.slots || this.slots.length === 0) return;

  const sortedSlots = [...this.slots].sort((a, b) => a.startTime - b.startTime);

  for (let i = 1; i < sortedSlots.length; i++) {
    if (sortedSlots[i].startTime < sortedSlots[i - 1].endTime) {
      throw new AppError(
        `Overlapping slots detected on ${this.dayOfWeek}`,
        400
      );
    }
  }
});

// Doctor Schema
const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true,
    },

    designation: {
      type: String,
      trim: true,
    },

    department: {
      type: String,
      required: [true, "Department is required"],
      trim: true,
      enum: [
        "Cataract",
        "Retina",
        "Glaucoma",
        "Cornea",
        "Pediatric",
        "Oculoplasty",
        "Neuro",
      ],
    },

    specialization: {
      type: [String],
      required: [true, "At least one specialization is required"],
      validate: {
        validator: (v) => Array.isArray(v) && v.length > 0,
        message: "At least one specialization is required",
      },
    },

    qualifications: [
      {
        degree: String,
        institution: String,
        year: String,
      },
    ],

    experience: {
      type: Number,
      default: 0,
      min: [0, "Experience cannot be negative"],
    },

    weeklySchedule: {
      type: [weeklyScheduleSchema],
      default: [],
    },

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

// Ensure unique dayOfWeek per doctor
doctorSchema.pre("validate", function () {
  const days = this.weeklySchedule.map((d) => d.dayOfWeek);

  if (new Set(days).size !== days.length) {
    throw new AppError("Duplicate dayOfWeek is not allowed", 400);
  }
});

doctorSchema.index({ department: 1 });
doctorSchema.index({ isActive: 1 });

module.exports = mongoose.model("Doctor", doctorSchema);
