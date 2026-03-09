import jwt from "jsonwebtoken";
import { JWT_USER_SECRET } from "../config.js";
const userMiddleware = (req, res, next) => {
    const token = req.headers.token;
    if (typeof token !== "string") {
        return res.status(403).json({ message: "invalid credentials" });
    }
    try {
        const solvedToken = jwt.verify(token, JWT_USER_SECRET);
        req.userId = solvedToken.id;
        next();
    }
    catch (error) {
        res.status(403).json({
            message: "invalid credentials"
        });
    }
};
export default userMiddleware;
//# sourceMappingURL=user.js.map