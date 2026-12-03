import { Request, Response, NextFunction } from "express";
import jwt from "jsonwebtoken";

// Extend Request interface to include user
export interface AuthRequest extends Request {
  user?: { id: number; role: string };
}

// 1. Middleware Cek Login (Autentikasi)
export const authenticateToken = (req: AuthRequest, res: Response, next: NextFunction) => {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ message: "Akses ditolak, token tidak ditemukan" });

  jwt.verify(token, process.env.JWT_SECRET as string, (err, decoded) => {
    if (err) return res.status(403).json({ message: "Token tidak valid atau kedaluwarsa" });
    req.user = decoded as { id: number; role: string };
    next();
  });
};

// 2. Middleware Cek Role (Otorisasi)
export const authorizeRole = (roles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({ message: "Akses ditolak, Anda tidak memiliki izin" });
    }
    next();
  };
};