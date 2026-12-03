import { Request, Response } from "express";
import { db } from "../db";
import { categories } from "../db/schema";
import { eq } from "drizzle-orm";

export const createCategory = async (req: Request, res: Response) => {
  try {
    const { name } = req.body;
    if (!name) return res.status(400).json({ message: "Nama kategori wajib diisi" });

    await db.insert(categories).values({ name });
    res.status(201).json({ message: "Kategori berhasil ditambahkan" });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const getCategories = async (req: Request, res: Response) => {
  try {
    const data = await db.select().from(categories);
    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const updateCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name } = req.body;
    await db.update(categories).set({ name }).where(eq(categories.id, Number(id)));
    res.status(200).json({ message: "Kategori berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const deleteCategory = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await db.delete(categories).where(eq(categories.id, Number(id)));
    res.status(200).json({ message: "Kategori berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};