import { Router } from "express";
import prisma from "../prisma.js";
import userMiddleware from "../middleware/user.js";
export const courseRouter = Router();
courseRouter.post("/purchase", userMiddleware, async (req, res) => {
    const { courseId } = req.body;
    await prisma.purchase.create({
        data: {
            userId: req.userId,
            courseId
        }
    });
    res.json({ message: "Course purchased successfully" });
});
courseRouter.get("/preview", async (req, res) => {
    const courses = await prisma.course.findMany();
    res.json({ courses });
});
//# sourceMappingURL=course.js.map