import jwt from "jsonwebtoken";
import { JWT_USER_SECRET } from "../config.js";
import type { Request,Response,NextFunction } from "express";
const userMiddleware = (req:Request,res:Response,next:NextFunction) => {
    const token = req.headers.token;
    if (typeof token !== "string") {
        return res.status(403).json({ message: "invalid credentials" });
    }
    try {
        const solvedToken = jwt.verify(token, JWT_USER_SECRET) as { id: string };
        req.userId = solvedToken.id;
        next();

    }
    catch(error) {
        res.status(403).json({
            message: "invalid credentials"
        })
    }
}

export default userMiddleware;