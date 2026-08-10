import express from "express";
import userRouter from "./routes/user.routes.js";
import { errorHandler } from "./middlewares/error.middleware.js";
import productRouter from "./routes/product.routes.js";
const app = express();
app.use(express.json());
app.get("/", (req, res) => {
    res.send("API is Readyyyyyy!!!🔥🔥");
});
app.use("/user", userRouter);
app.use("/product", productRouter);
app.use(errorHandler);
export default app;
//http://localhost:3000/v1/api/create
//# sourceMappingURL=app.js.map