import { NextFunction, Request, Response } from "express";
import jwt from "jsonwebtoken";

// يجب أن تكون نفس القيمة المستخدمة في index.ts
const JWT_SECRET = process.env.JWT_SECRET || "change-me-in-production";

export interface AuthedRequest extends Request {
  userId?: string;
}

export const requireAuth = (
  req: AuthedRequest,
  res: Response,
  next: NextFunction,
) => {
  const header = req.headers.authorization;

  if (!header?.startsWith("Bearer ")) {
    return res.status(401).json({ code: "unauthorized" });
  }

  try {
    const payload = jwt.verify(header.slice(7), JWT_SECRET) as { sub: string };
    req.userId = payload.sub;
    return next();
  } catch {
    return res.status(401).json({ code: "unauthorized" });
  }
};
