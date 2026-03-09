import { Router } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "../prisma.js";
import { JWT_ADMIN_SECRET } from "../config.js";
import { z } from "zod";
import adminMiddleware from "../middleware/admin.js";
export const adminRouter = Router();
adminRouter.post("/signup", async (req, res) => {
    const schema = z.object({
        email: z.string().email(),
        password: z.string().min(8),
        firstname: z.string(),
        lastname: z.string()
    });
    const parsed = schema.safeParse(req.body);
    if (!parsed.success) {
        return res.json({ message: "Incorrect format" });
    }
    const { email, password, firstname, lastname } = parsed.data;
    const hashed = await bcrypt.hash(password, 10);
    try {
        await prisma.admin.create({
            data: { email, password: hashed, firstname, lastname }
        });
        res.json({ message: "Signup succeeded" });
    }
    catch {
        res.json({ message: "Admin already exists" });
    }
});
adminRouter.post("/signin", async (req, res) => {
    const { email, password } = req.body;
    const admin = await prisma.admin.findUnique({ where: { email } });
    if (!admin || !(await bcrypt.compare(password, admin.password))) {
        return res.status(403).json({ message: "Invalid credentials" });
    }
    const token = jwt.sign({ id: admin.id }, JWT_ADMIN_SECRET);
    res.json({ token });
});
adminRouter.post("/course", adminMiddleware, async (req, res) => {
    const { title, description, price, imageUrl } = req.body;
    const course = await prisma.course.create({
        data: {
            title,
            description,
            price,
            imageUrl,
            creatorId: req.userId
        }
    });
    res.json({ message: "Course created", courseId: course.id });
});
//# sourceMappingURL=admin.js.map