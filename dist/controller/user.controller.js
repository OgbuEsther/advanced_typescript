import userModel from "../model/user.model.js";
import AppError from "../utils/AppError.js";
import bcrypt from "bcrypt";
import { generateToken } from "../utils/token.js";
import { sendWelcomeEmail } from "../services/email.service.js";
import crypto from "crypto";
//create user
export const register = async (req, res, next) => {
    try {
        const { name, email, password, role } = req.body;
        const findExistingUser = await userModel.findOne({ email });
        if (findExistingUser) {
            throw new AppError("user already exists....proceed to sign in", 409);
        }
        const verificationToken = crypto.randomBytes(32).toString("hex");
        const verificationExpired = new Date(Date.now() + 1000 * 60 * 5);
        const genSalt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, genSalt);
        const newUser = await userModel.create({
            name,
            email,
            password: hashedPassword,
            role: role || "user",
            verificationToken: verificationToken,
            verificationExpired: verificationExpired,
        });
        await sendWelcomeEmail(email, name, `${process.env.BASE_URL}/verify-email?token=${verificationToken}`)
            .then(() => {
            console.log("Email sent successfully");
        })
            .catch((error) => {
            console.log("Error sending email", error);
        });
        return res.status(201).json({
            message: "User created successfully",
            data: newUser,
            id: newUser?._id,
        });
    }
    catch (error) {
        next(error);
    }
};
//login
export const login = async (req, res, next) => {
    try {
        const { email, password } = req.body;
        const user = await userModel.findOne({ email });
        if (!user) {
            throw new AppError("Invalid Credentials", 401);
        }
        const validPassword = await bcrypt.compare(password, user.password);
        if (!validPassword) {
            throw new AppError("Invalid Credentials", 401);
        }
        //create token
        const token = generateToken(user?._id, user.role, user.name);
        return res.status(200).json({
            message: "Login Successfull",
            data: user,
            token: token,
        });
    }
    catch (error) {
        next(error);
    }
};
// profile page
export const profile = async (req, res) => {
    try {
        return res.status(200).json({
            message: "Profile",
            data: req.user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error,
        });
    }
};
//get user : filtering
export const getUser = async (req, res) => {
    try {
        const role = req.query.role;
        const name = req.query.name;
        const filter = {};
        if (req.query.role) {
            filter.role = role;
        }
        if (req.query.name) {
            filter.name = name;
        }
        const user = await userModel.find(filter);
        return res.status(200).json({
            message: "users",
            data: user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error,
        });
    }
};
// //get user : searching
export const getUser2 = async (req, res) => {
    try {
        const search = req.query.search;
        const user = await userModel.find({
            $or: [
                { name: { $regex: search, $options: "i" } },
                { email: { $regex: search, $options: "i" } },
            ],
        });
        return res.status(200).json({
            message: "users",
            data: user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error,
        });
    }
};
//get user : Sorting
export const getUser3 = async (req, res) => {
    try {
        const sortBy = req.query.sortBy;
        //ascending order
        // const user = await userModel.find().sort({ name: 1 });
        //descending order
        const user = await userModel.find().sort({ name: -1 });
        //dynamic sorting
        const users = await userModel.find().sort(sortBy);
        return res.status(200).json({
            message: "users",
            data: user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error,
        });
    }
};
//update user
export const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;
        const user = await userModel.findByIdAndUpdate(id, {
            name,
        });
        return res.status(200).json({
            message: "User updated successfully",
            user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "An error occured",
            error,
        });
    }
};
//get one user
export const getOneUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const user = await userModel.findById(userId).populate({
            path: "products",
        });
        return res.status(200).json({
            message: "user gotten",
            data: user,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Error",
            error,
        });
    }
};
export const deleteUser = async (req, res) => {
    try {
        const { userId } = req.params;
        const removedUser = await userModel.findByIdAndDelete(userId);
        if (!removedUser) {
            return res.status(404).json({
                message: "User not found",
            });
        }
        return res.status(200).json({
            message: "User deleted successfully",
            data: removedUser,
        });
    }
    catch (error) {
        return res.status(500).json({
            message: "Error",
            error,
        });
    }
};
// export const searchUser = async (req: Request, res: Response) => {
//   try {
//   const search = req.query.search as string;
//     const user = await userModel.find({
//       name: { $regex: search, $options: "i" },
//     });
//     return res.status(200).json({
//       message: "user gotten",
//       data: user,
//     });
//   } catch (error) {
//     return res.status(500).json({
//       message: "Error",
//       error,
//     });
//   }
// };
export const forgotPassword = async (req, res, next) => {
    try {
        const { email } = req.body;
        const user = await userModel.findOne({ email });
        //2.
        const resetToken = crypto.randomBytes(32).toString("hex");
        //3. Set the reset token and expiration time on the user document
        const hashedResetToken = crypto
            .createHash("sha256")
            .update(resetToken)
            .digest("hex");
        user.passwordResetToken = hashedResetToken;
        user.passwordResetExpired = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now
        await user?.save();
        const resetLink = `${process.env.BASE_URL}/reset-password?token=${resetToken}`;
        // const html = loadTemplate("reset-password.html", {
        //   name : user?.name,
        //   resetLink,
        // });
        // await sendResetPasswordEmail(user?.email, user?.name, html);
        if (!user) {
            throw new AppError("User not found", 404);
        }
    }
    catch (error) {
        next(error);
    }
};
//# sourceMappingURL=user.controller.js.map