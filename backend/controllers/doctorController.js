const Doctor = require("../models/Doctor");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const {
  uploadImage,
  deleteImage,
} = require("../middlewares/cloudinaryMiddleware");

exports.createDoctor = catchAsync(async (req, res, next) => {
  // Parse JSON fields if sent as strings
  const jsonFields = ["qualifications", "specialization", "weeklySchedule"];

  jsonFields.forEach((field) => {
    if (!req.body[field]) {
      req.body[field] = field === "specialization" ? [""] : [];
    } else if (typeof req.body[field] === "string") {
      try {
        req.body[field] = JSON.parse(req.body[field]);
      } catch {
        req.body[field] = [];
      }
    }
  });

  const doctor = await Doctor.create(req.body);

  res.status(201).json({
    status: "success",
    data: doctor,
  });
});

exports.getAllDoctors = catchAsync(async (req, res, next) => {
  const { department, search } = req.query;

  const queryObj = { isActive: true };

  if (department) {
    queryObj.department = department;
  }

  if (search) {
    queryObj.name = {
      $regex: search,
      $options: "i",
    };
  }

  const page = Number(req.query.page) || 1;
  const limit = Number(req.query.limit) || 10;
  const skip = (page - 1) * limit;

  const doctors = await Doctor.find(queryObj)
    .skip(skip)
    .limit(limit)
    .sort({ createdAt: -1 });

  const total = await Doctor.countDocuments(queryObj);

  res.status(200).json({
    status: "success",
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit),
    },
    data: doctors,
  });
});

exports.getDoctor = catchAsync(async (req, res, next) => {
  const doctor = await Doctor.findById(req.params.doctorId);

  if (!doctor || !doctor.isActive) {
    return next(new AppError("Doctor not found", 404));
  }

  res.status(200).json({
    status: "success",
    data: doctor,
  });
});

exports.updateDoctor = catchAsync(async (req, res, next) => {
  const doctor = await Doctor.findById(req.params.doctorId);

  if (!doctor || !doctor.isActive) {
    return next(new AppError("Doctor not found", 404));
  }

  // ===== Handle Image Upload =====
  if (req.file) {
    if (doctor.photo?.public_id) {
      await deleteImage(doctor.photo.public_id);
    }

    const result = await uploadImage(
      req.file.buffer,
      "doctor-portal/avatars",
      `doctor-${doctor._id}`
    );

    doctor.photo = {
      url: result.secure_url,
      public_id: result.public_id,
    };
  }

  // ===== Update Other Fields Safely =====
  Object.keys(req.body).forEach((field) => {
    let value = req.body[field];

    // Skip photo if it's null or "null"
    if (field === "photo" && (value === null || value === "null")) return;

    // Parse JSON fields safely
    if (
      ["qualifications", "specialization", "weeklySchedule"].includes(field) &&
      typeof value === "string"
    ) {
      try {
        value = JSON.parse(value);
      } catch (err) {
        return next(new AppError(`Invalid format for ${field}`, 400));
      }
    }

    doctor[field] = value;
  });

  await doctor.save();

  res.status(200).json({
    status: "success",
    data: doctor,
  });
});

exports.deleteDoctor = catchAsync(async (req, res, next) => {
  const doctor = await Doctor.findById(req.params.doctorId);

  if (!doctor) {
    return next(new AppError("Doctor not found", 404));
  }

  if (req.query.type === "hard") {
    if (doctor.photo?.public_id) {
      await deleteImage(doctor.photo.public_id);
    }
    await doctor.deleteOne();
  } else {
    doctor.isActive = false;
    await doctor.save();
  }

  res.status(204).json({
    status: "success",
    data: null,
  });
});
