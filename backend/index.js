const express = require("express");
const authRouter = require("./routes/auth");
const dotEnv = require("dotenv").config();
const Dbconnect = require("./utils/db");
const noteRouter = require("./routes/notesRoutes");
const cookieParser = require("cookie-parser");
const cors = require("cors");

// mongodb connection
Dbconnect();

const app = express();
app.use(
  cors({
    credentials: true,
    origin: "https://fullstacknotesapp-1.onrender.com",
  })
);
app.use(express.json());
app.use(cookieParser());

app.use("/auth", authRouter);
app.use("/notes", noteRouter);

app.get("/", (req, res) => {
  res.send("server is running");
});

const PORT = process.env.PORT;
app.listen(PORT, () => {
  console.log(`app is running on  http://localhost:${PORT}`);
});
