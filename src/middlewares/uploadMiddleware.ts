import multer from "multer";

// Gunakan memory storage agar file tidak disimpan permanen di server lokal
const storage = multer.memoryStorage();

export const upload = multer({
  storage: storage,
  limits: { fileSize: 2 * 1024 * 1024 }, // Maksimal 2MB (Sesuai ketentuan validasi file)
  fileFilter: (req, file, cb) => {
    if (file.mimetype.startsWith("image/")) {
      cb(null, true);
    } else {
      cb(new Error("Hanya file gambar yang diizinkan!"));
    }
  },
});