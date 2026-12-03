import { Request, Response } from "express";
import { db } from "../db";
import { products } from "../db/schema";
import { eq } from "drizzle-orm";
import cloudinary from "../config/cloudinary";

// Fungsi bantuan untuk upload ke Cloudinary
const uploadToCloudinary = (buffer: Buffer): Promise<any> => {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      { folder: "bevera_products" },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
};

export const createProduct = async (req: Request, res: Response) => {
  try {
    const { name, description, price, categoryId } = req.body;
    let imageUrl = null;

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      imageUrl = result.secure_url;
    }

    await db.insert(products).values({
      name,
      description,
      price: price.toString(),
      categoryId: Number(categoryId),
      imageUrl,
    });

    res.status(201).json({ message: "Produk berhasil ditambahkan" });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const getProducts = async (req: Request, res: Response) => {
  try {
    const data = await db.select().from(products);
    res.status(200).json({ data });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const getProductById = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const data = await db.select().from(products).where(eq(products.id, Number(id)));
    if (data.length === 0) return res.status(404).json({ message: "Produk tidak ditemukan" });
    res.status(200).json({ data: data[0] });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const updateProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    const { name, description, price, categoryId, isAvailable } = req.body;
    let updateData: any = { name, description, price: price?.toString(), categoryId: Number(categoryId), isAvailable };

    if (req.file) {
      const result = await uploadToCloudinary(req.file.buffer);
      updateData.imageUrl = result.secure_url;
    }

    Object.keys(updateData).forEach(key => updateData[key] === undefined && delete updateData[key]);

    await db.update(products).set(updateData).where(eq(products.id, Number(id)));
    res.status(200).json({ message: "Produk berhasil diupdate" });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};

export const deleteProduct = async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    await db.delete(products).where(eq(products.id, Number(id)));
    res.status(200).json({ message: "Produk berhasil dihapus" });
  } catch (error) {
    res.status(500).json({ message: "Terjadi kesalahan server" });
  }
};