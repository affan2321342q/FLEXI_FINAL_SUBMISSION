import express from "express";
import Course from "../models/Course.js"; // adjust the path if your model is elsewhere

const router = express.Router();

// GET all courses
router.get("/", async (req, res) => {
  try {
    const courses = await Course.find();
    res.json(courses);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error fetching courses" });
  }
});

export default router;
