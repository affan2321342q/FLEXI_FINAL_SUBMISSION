// checkCourses.js
import mongoose from "mongoose";
import dotenv from "dotenv";

dotenv.config({ path: "./.env" });

const run = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("✅ Connected to MongoDB");

    const courses = await mongoose.connection.db
      .collection("courses")
      .find()
      .toArray();

    console.log("📚 Found courses:", courses.length);
    console.log(courses);
    process.exit();
  } catch (err) {
    console.error("❌ Error:", err);
    process.exit(1);
  }
};

run();
