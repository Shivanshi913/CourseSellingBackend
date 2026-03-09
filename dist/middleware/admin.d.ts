import type { Request, Response, NextFunction } from "express";
declare function adminMiddleware(req: Request, res: Response, next: NextFunction): Response<any, Record<string, any>> | undefined;
export default adminMiddleware;
//# sourceMappingURL=admin.d.ts.map