import jwt from "jsonwebtoken";
import { JWT_ADMIN_SECRET } from "../config.js";
function adminMiddleware(req, res, next) {
    const token = req.headers.token;
    if (typeof token !== "string") {
        return res.status(403).json({ message: "Invalid credentials" });
    }
    try {
        const solvedToken = jwt.verify(token, JWT_ADMIN_SECRET);
        req.userId = solvedToken.id;
        next();
    }
    catch (error) {
        res.status(403).json({
            message: " Incvalid creds"
        });
    }
}
export default adminMiddleware;
//# sourceMappingURL=admin.js.map