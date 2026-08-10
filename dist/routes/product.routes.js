import { Router } from "express";
import { createProduct } from "../controller/product.controller.js";
import upload from "../configuration/multer.js";
const productRouter = Router();
productRouter.post("/:userId", upload.single("image"), createProduct);
export default productRouter;
//# sourceMappingURL=product.routes.js.map