import mongoose from "mongoose";
const userSchema = new mongoose.Schema({
    name: {
        type: String,
    },
    email: {
        type: String,
        required: true,
        unique: true,
    },
    password: {
        type: String,
        required: true,
    },
    role: {
        type: String,
    },
    enum: ["user", "admin"],
    default: {
        type: String,
    },
    products: [
        {
            type: mongoose.Schema.Types.ObjectId,
            ref: "product",
        },
    ],
    verificationToken: {
        type: String
    },
    verificationExpired: {
        type: Date
    },
    passwordResetToken: {
        type: String
    },
    passwordResetExpired: {
        type: Date
    }
}, { timestamps: true });
const userModel = mongoose.model("user", userSchema);
export default userModel;
//# sourceMappingURL=user.model.js.map