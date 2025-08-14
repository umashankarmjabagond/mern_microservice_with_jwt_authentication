const express = require("express");
const app = express();
app.use(express.json());
const connectDB = require("./config/db");
const cors = require("cors");

app.use(cors());

connectDB();

const allUserRoutes = require("./routes");
const { getUserProfile } = require("./controllers/userProfile/userProfile");

// app.get("/users/:id", (req, res) => {
//   const { id } = req.params;
//   res.json({ id, name: "John Doe", email: "john@example.com" });
// });

app.use("/", allUserRoutes);
// app.get("/user/getUserProfile", getUserProfile);
// app.get("/test", (req, res) => {
//   res.status(200).json({
//     success: true,
//     message: "Backend connected successfully!",
//   });
// });

app.listen(3002, () => console.log("User Service on port 3002"));

// const express = require("express");
// const app = express();
// const PORT = 5000; // You can change this to any port like 3000, 8080, etc.

// app.get("/user/getUserProfile", (req, res) => {
//   console.log("GET / called");
//   res.send("Server is working!");
// });

// app.listen(PORT, () => {
//   console.log(`✅ Server is running on http://localhost:${PORT}`);
// });
