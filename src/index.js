import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import router from "./routes/user.route.js";
import connectDB from "./db/db.js";
import errorHandler from "./utils/errorHandling.js/errorHandler.js";

dotenv.config();
const app = express();

app.use(express.json());

app.use(cors({
    origin: "*",
}));
connectDB();
app.use("/api", router);

const port = process.env.PORT || 3000;

app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});

app.use(errorHandler)

app.use((req, res,) => {
    res.status(200).json("Welcome to the application. No such api")
})
