import { Request, Response, NextFunction } from "express";

// In real app, decode JWT or session
export const mockAuth = (req: Request, _res: Response, next: NextFunction) => {
  (req as any).user = { id: "mock-user-1234567890" };
  next();
};
