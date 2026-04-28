// src/routes/schools.js
const express = require("express");
const { body, query } = require("express-validator");
const { pool } = require("../config/db");
const { validate } = require("../middleware/validate");
const { haversineDistance } = require("../utils/distance");

const router = express.Router();

// ─────────────────────────────────────────────────────────────
//  POST /addSchool
// ─────────────────────────────────────────────────────────────
const addSchoolValidation = [
  body("name")
    .trim()
    .notEmpty().withMessage("School name is required")
    .isLength({ max: 255 }).withMessage("Name must be under 255 characters"),

  body("address")
    .trim()
    .notEmpty().withMessage("Address is required")
    .isLength({ max: 500 }).withMessage("Address must be under 500 characters"),

  body("latitude")
    .notEmpty().withMessage("Latitude is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a number between -90 and 90"),

  body("longitude")
    .notEmpty().withMessage("Longitude is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a number between -180 and 180"),
];

router.post("/addSchool", addSchoolValidation, validate, async (req, res) => {
  try {
    const { name, address, latitude, longitude } = req.body;

    const [result] = await pool.execute(
      "INSERT INTO schools (name, address, latitude, longitude) VALUES (?, ?, ?, ?)",
      [name.trim(), address.trim(), parseFloat(latitude), parseFloat(longitude)]
    );

    return res.status(201).json({
      success: true,
      message: "School added successfully",
      data: {
        id: result.insertId,
        name: name.trim(),
        address: address.trim(),
        latitude: parseFloat(latitude),
        longitude: parseFloat(longitude),
      },
    });
  } catch (err) {
    console.error("addSchool error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

// ─────────────────────────────────────────────────────────────
//  GET /listSchools
// ─────────────────────────────────────────────────────────────
const listSchoolsValidation = [
  query("latitude")
    .notEmpty().withMessage("Latitude query parameter is required")
    .isFloat({ min: -90, max: 90 }).withMessage("Latitude must be a number between -90 and 90"),

  query("longitude")
    .notEmpty().withMessage("Longitude query parameter is required")
    .isFloat({ min: -180, max: 180 }).withMessage("Longitude must be a number between -180 and 180"),
];

router.get("/listSchools", listSchoolsValidation, validate, async (req, res) => {
  try {
    const userLat = parseFloat(req.query.latitude);
    const userLon = parseFloat(req.query.longitude);

    const [schools] = await pool.execute(
      "SELECT id, name, address, latitude, longitude, created_at FROM schools"
    );

    if (schools.length === 0) {
      return res.status(200).json({
        success: true,
        message: "No schools found",
        data: [],
      });
    }

    // Attach distance to each school and sort ascending
    const sorted = schools
      .map((school) => ({
        ...school,
        distance_km: parseFloat(
          haversineDistance(userLat, userLon, school.latitude, school.longitude).toFixed(2)
        ),
      }))
      .sort((a, b) => a.distance_km - b.distance_km);

    return res.status(200).json({
      success: true,
      message: `${sorted.length} school(s) found, sorted by proximity`,
      user_location: { latitude: userLat, longitude: userLon },
      data: sorted,
    });
  } catch (err) {
    console.error("listSchools error:", err);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
    });
  }
});

module.exports = router;
