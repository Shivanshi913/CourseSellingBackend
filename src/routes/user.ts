import { Router } from "express";
import type { Request, Response } from "express";
import prisma from "../prisma.js";
import { JWT_USER_SECRET } from "../config.js";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import userMiddleware from "../middleware/user.js";
import { z } from "zod";

export const userRouter = Router();

const signupSchema = z.object({
  email: z.string().min(5).max(40).email(),
  password: z
    .string()
    .min(8)
    .regex(/[a-z]/)
    .regex(/[A-Z]/)
    .regex(/[0-9]/)
    .regex(/[^a-zA-Z0-9]/),
  firstname: z.string().min(1).max(30),
  lastname: z.string().min(1).max(30),
});

userRouter.post("/signup", async (req: Request, res: Response) => {
  const parsedData = signupSchema.safeParse(req.body);

  if (!parsedData.success) {
    return res.status(400).json({
      message: "Incorrect format",
      error: parsedData.error.flatten(),
    });
  }

  const { email, password, firstname, lastname } = parsedData.data;

  try {
    const hashedPassword = await bcrypt.hash(password, 10);

    await prisma.user.create({
      data: {
        email,
        password: hashedPassword,
        firstname,
        lastname,
      },
    });

    return res.status(201).json({
      message: "Signup succeeded",
    });
  } catch {
    return res.status(409).json({
      message: "User already exists",
    });
  }
});

userRouter.post("/signin", async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = await prisma.user.findUnique({ where: { email } });

  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(403).json({ message: "Invalid credentials" });
  }

  const token = jwt.sign({ id: user.id }, JWT_USER_SECRET);
  res.json({ token });
});
userRouter.get("/courses", userMiddleware, async (req: Request , res: Response) =>{
  const userId = req.userId as string ;
  const purchases = await prisma.purchase.findMany({
    where:{ userId},
    include: {
      course: true,
    },
  });

  const courses = purchases.map((p)=> p.course);
  res.json({courses});
});