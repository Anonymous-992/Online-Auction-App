import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Create uploads and temp directories if they don't exist
const uploadsDir = path.join(__dirname, '..', 'uploads');
const tempDir = path.join(__dirname, '..', 'temp');

if (!fs.existsSync(uploadsDir)) {
    fs.mkdirSync(uploadsDir, { recursive: true });
}

if (!fs.existsSync(tempDir)) {
    fs.mkdirSync(tempDir, { recursive: true });
}

const uploadImage = async (file) => {
    try {
        if (!file) {
            throw new Error('No file provided');
        }

        // Generate unique filename
        const timestamp = Date.now();
        const randomString = Math.random().toString(36).substring(2, 15);
        const fileExtension = path.extname(file.originalname);
        const fileName = `${timestamp}-${randomString}${fileExtension}`;
        
        // Define file path
        const filePath = path.join(uploadsDir, fileName);
        
        // Move file from temp location to uploads directory
        if (file.path) {
            // If file is from multer with disk storage
            fs.copyFileSync(file.path, filePath);
            // Clean up temp file
            fs.unlinkSync(file.path);
        } else if (file.buffer) {
            // If file is from multer with memory storage
            fs.writeFileSync(filePath, file.buffer);
        } else {
            throw new Error('Invalid file format');
        }
        
        // Return relative URL path
        return `/uploads/${fileName}`;
    } catch (error) {
        console.error('Error uploading image:', error);
        throw new Error('Error uploading image to local storage');
    }
};

const deleteImage = async (imageUrl) => {
    try {
        if (!imageUrl || !imageUrl.startsWith('/uploads/')) {
            return; // Not a local image or invalid URL
        }
        
        const fileName = path.basename(imageUrl);
        const filePath = path.join(uploadsDir, fileName);
        
        if (fs.existsSync(filePath)) {
            fs.unlinkSync(filePath);
        }
    } catch (error) {
        console.error('Error deleting image:', error);
    }
};

// Export with both names for compatibility
export { uploadImage, deleteImage, uploadImage as saveImageLocally };
export default uploadImage;
