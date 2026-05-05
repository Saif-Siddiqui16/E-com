const express = require('express');
const router = express.Router();
const multer = require('multer');
const path = require('path');
const cloudinary = require('cloudinary').v2;
const { Readable } = require('stream');


// Configure Multer for Memory Storage
const storage = multer.memoryStorage();

// File Filter for Images
const fileFilter = (req, file, cb) => {
    const filetypes = /jpe?g|png|webp/;
    const mimetypes = /image\/jpe?g|image\/png|image\/webp/;
    
    // Check extension AND mimetype
    const extname = filetypes.test(path.extname(file.originalname).toLowerCase());
    const mimetype = mimetypes.test(file.mimetype);

    if (extname || mimetype) {
        cb(null, true);
    } else {
        cb(new Error('Images only! (Support: jpg, jpeg, png, webp)'), false);
    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: { fileSize: 5000000 } // 5MB
});

// @desc    Upload image to Cloudinary
// @route   POST /api/upload
router.post('/', upload.single('image'), async (req, res) => {
    // Re-verify config inside the request to ensure process.env is ready
    cloudinary.config({
        cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
        api_key: process.env.CLOUDINARY_API_KEY,
        api_secret: process.env.CLOUDINARY_API_SECRET,
    });

    if (!req.file) {
        return res.status(400).json({ message: 'Please upload an image' });
    }

    try {
        // Upload to Cloudinary using buffer stream
        const streamUpload = (fileBuffer) => {
            return new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    { 
                        folder: 'oxidur_products',
                        resource_type: 'auto'
                    },
                    (error, result) => {
                        if (result) {
                            resolve(result);
                        } else {
                            reject(error);
                        }
                    }
                );
                
                const readableStream = new Readable();
                readableStream.push(fileBuffer);
                readableStream.push(null);
                readableStream.pipe(stream);
            });
        };

        const result = await streamUpload(req.file.buffer);
        
        // Return the secure cloud URL
        res.json({ 
            imageUrl: result.secure_url,
            public_id: result.public_id 
        });
    } catch (error) {
        console.error('Cloudinary Upload Error:', error);
        res.status(500).json({ message: 'Error uploading to Cloudinary', error: error.message });
    }
});

module.exports = router;
