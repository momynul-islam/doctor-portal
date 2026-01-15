const User = require("../models/User");
const AppError = require("../utils/AppError");
const catchAsync = require("../utils/catchAsync");
const { filterObj } = require("../utils/helper");

exports.createUser = catchAsync(async (req, res, next) => {
  const { name, email, password } = req.body;

  const newUser = await User.create({
    name,
    email,
    password,
    role: "user",
  });

  res.status(201).json({ status: "success", data: newUser });
});

exports.getAllUsers = catchAsync(async (req, res, next) => {
  const users = await User.find();

  res.status(200).json({ status: "success", data: users });
});

exports.getUser = catchAsync(async (req, res, next) => {
  const user = await User.findById(req.params.userId);

  if (!user) return next(new AppError("User not found with this id", 404));

  res.status(200).json({ status: "success", data: user });
});

exports.updateUser = catchAsync(async (req, res, next) => {
  const { name, email, password, role } = req.body;

  const oldUser = await User.findById(req.params.userId);

  if (!oldUser) return next(new AppError("User not found", 404));

  let filteredBody;
  if (password) {
    filteredBody = filterObj(req.body, "name", "email", "role", "password");
  } else {
    filteredBody = filterObj(req.body, "name", "email", "role");
  }

  const updatedUser = await User.findByIdAndUpdate(
    req.params.userId,
    filteredBody,
    {
      new: true,
      runValidators: true,
    }
  );

  res.status(200).json({ status: "success", data: updatedUser });
});

exports.deleteUser = catchAsync(async (req, res, next) => {
  const user = await User.findByIdAndDelete(req.params.userId);

  if (!user) return next(new AppError("User not found", 404));

  res.status(204).json({ status: "success", data: null });
});
