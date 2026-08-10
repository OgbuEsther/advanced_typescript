import "dotenv/config";
import app from "./app.js";
import { connectDB } from "./configuration/database.js";
connectDB();
const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
//# sourceMappingURL=index.js.map