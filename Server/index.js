const express = require("express");
require("dotenv").config();
const PORT = process.env.PORT || 5556;
const app = express();
const connectDb = require("./config/db");
const userRouter = require("./Routes/user.route");
const cors = require("cors");
const cookieParser = require("cookie-parser");

connectDb();

// CORS config
app.use(
  cors({
    origin: "http://localhost:4200", // frontend URL
    credentials: true, // allow cookies / auth headers
    methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json());
app.use(cookieParser());

// Routes
app.use("/auth", userRouter);

app.listen(PORT, () => {
  console.log(`app is listening on port ${PORT}`);
});
