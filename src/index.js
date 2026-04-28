require("dotenv").config();
const express = require("express");
const cors = require("cors");
const { initDB } = require("./config/db");
const schoolRoutes = require("./routes/schools");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.json({
    success: true,
    message: "School Management API is running 🚀",
    version: "1.0.0",
    endpoints: {
      addSchool: "POST /addSchool",
      listSchools: "GET  /listSchools?latitude=<lat>&longitude=<lon>",
    },
  });
});

app.use("/", schoolRoutes);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route ${req.method} ${req.path} not found`,
  });
});

app.use((err, req, res, _next) => {
  console.error("Unhandled error:", err);
  res.status(500).json({ success: false, message: "Internal server error" });
});

(async () => {
  await initDB();
  app.listen(PORT, () => {
    console.log(`🚀  Server listening on http://localhost:${PORT}`);
  });
})();
