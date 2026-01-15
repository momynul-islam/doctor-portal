const express = require("express");

const authMiddleware = require("../middlewares/authMiddleware");
const doctorController = require("../controllers/doctorController");
const { uploadDoctorPhoto } = require("../middlewares/multerMiddleware");

const router = express.Router();

router
  .route("/")
  .get(doctorController.getAllDoctors)
  .post(
    authMiddleware.protect,
    authMiddleware.restrictTo("admin"),
    doctorController.createDoctor
  );

router
  .route("/:doctorId")
  .get(doctorController.getDoctor)
  .patch(
    authMiddleware.protect,
    authMiddleware.restrictTo("admin"),
    uploadDoctorPhoto,
    doctorController.updateDoctor
  )
  .delete(
    authMiddleware.protect,
    authMiddleware.restrictTo("admin"),
    doctorController.deleteDoctor
  );

module.exports = router;
