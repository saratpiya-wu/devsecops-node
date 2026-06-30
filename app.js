const express = require("express");
const userRoutes = require("./routes/userRoutes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.status(200).json({
    message: "DevSecOps Node.js App is running successfully",
    status: "success"
  });
});

app.get("/health", (req, res) => {
  res.status(200).json({
    status: "UP",
    service: "devsecops-node-app"
  });
});

app.use("/api/users", userRoutes);

const PORT = process.env.PORT || 3000;

if (require.main === module) {
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
}

module.exports = app;