import productModel from "../model/product.model.js";
import AppError from "../utils/AppError.js";
import cloudinary from "../configuration/cloudinary.js";
import fs from "fs";
import userModel from "../model/user.model.js";
export const createProduct = async (req, res, next) => {
    try {
        const { productName, price, details, status, image, category } = req.body;
        const getUserId = await userModel.findById(req.params.userId);
        if (!getUserId) {
            throw new AppError("User not found", 404);
        }
        if (!req.file) {
            throw new AppError("Image is required", 400);
        }
        const result = await cloudinary.uploader.upload(req.file.path);
        const product = await productModel.create({
            productName,
            price,
            details,
            status,
            image: {
                url: result.secure_url,
                public_id: result.public_id
            },
            category,
        });
        await getUserId.products.push(product._id);
        await getUserId.save();
        // fs.unlinkSync(req.file.path);
        res.status(201).json({ message: "product created successfully", product });
    }
    catch (err) {
        next(err);
    }
};
//# sourceMappingURL=product.controller.js.map