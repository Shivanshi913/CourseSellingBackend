import dotenv from "dotenv";
dotenv.config();
import express from "express";
import { userRouter } from "./routes/user.js";
import { adminRouter } from "./routes/admin.js";
import { courseRouter } from "./routes/course.js";
const app = express();
app.use(express.json());
app.get("/", (_, res) => res.json({ app: "BackendLearning", ok: true }));
app.use("/api/v1/user", userRouter);
app.use("/api/v1/admin", adminRouter);
app.use("/api/v1/course", courseRouter);
const PORT = Number(process.env.PORT) || 3000;
app.listen(PORT, () => {
    console.log("Server running on port", PORT);
});
//# sourceMappingURL=index.js.map