const express = require("express");
const router = express.Router();
const testimonialController = require("../contollers/testimonialController");
const authController = require("../contollers/authController");
const { uploadSingle, processImage } = require("../utils/imageUploader");
const addImageToBody = require("../utils/addImageToBody");

router.get("/", testimonialController.getAllTestimonials);

router.post(
  "/",
  authController.protect,
  authController.restrictTo("admin", "editor"),
  uploadSingle("image"),
  processImage("Testimonial"),
  addImageToBody("image"),
  testimonialController.createTestimonial
);

router.patch(
  "/:id",
  authController.protect,
  authController.restrictTo("admin", "editor"),
  uploadSingle("image"),
  processImage("Testimonial"),
  addImageToBody("image"),
  testimonialController.updateTestimonial
);

router.delete(
  "/:id",
  authController.protect,
  authController.restrictTo("admin", "editor"),
  testimonialController.deleteTestimonial
);

module.exports = router;
