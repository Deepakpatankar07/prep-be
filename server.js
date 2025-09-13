import "dotenv/config";
import express from "express";
import cors from "cors";
import cookieParser from "cookie-parser";
import connectDB from "./db/connectdb.js";
import userRouter from "./routes/userRoute.js"

const app = express();

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cookieParser());
app.use(cors());

app.use("/api/v1/user", userRouter);

app.get("/", (req, res) => {
  res.status(200).json({
    message: "welcome to the app",
  });
});

const PORT = process.env.PORT || 8080
app.listen(PORT, async () => {
  await connectDB();
  console.log(`server started at port : ${PORT}`);
});
