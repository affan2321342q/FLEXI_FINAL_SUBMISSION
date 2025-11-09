// seedCourses.js
import mongoose from "mongoose";
import dotenv from "dotenv";
import Course from "./models/Course.js";

dotenv.config(); // Load environment variables

const seedCourses = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });

    const courses = [
      {
        title: "UI/UX Design Fundamentals",
        category: "Design",
        image: "https://img.freepik.com/free-vector/ux-ui-design-concept-illustration_114360-1096.jpg",
        videos: ["https://www.youtube.com/embed/TG6XSFeOT3g"],
      },
      {
        title: "Business Strategy Basics",
        category: "Business",
        image: "https://img.freepik.com/free-vector/business-strategy-concept-illustration_114360-1203.jpg",
        videos: ["https://www.youtube.com/embed/2tJjKjtQKUs"],
      },
      {
        title: "Digital Marketing Essentials",
        category: "Marketing",
        image: "https://img.freepik.com/free-vector/digital-marketing-concept-illustration_114360-1489.jpg",
        videos: ["https://www.youtube.com/embed/nJZMUq-7AbI"],
      },
      {
        title: "Data Science with Python",
        category: "Data Science",
        image: "https://img.freepik.com/free-vector/data-science-concept-illustration_114360-7961.jpg",
        videos: ["https://www.youtube.com/embed/r-uOLxNrNk8"],
      },
      {
        title: "Creative Thinking & Innovation",
        category: "Other",
        image: "https://img.freepik.com/free-vector/creative-idea-concept-illustration_114360-632.jpg",
        videos: ["https://www.youtube.com/embed/8SOQduoLgRw"],
      },
    ];

    await Course.deleteMany();
    await Course.insertMany(courses);
    console.log("✅ Courses seeded successfully!");
    process.exit();
  } catch (error) {
    console.error("❌ Error seeding courses:", error);
    process.exit(1);
  }
};

seedCourses();
