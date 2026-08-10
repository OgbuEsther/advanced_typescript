import mongoose from "mongoose";
interface user {
  name: string;
  email: string;
  password: string;
  role: string;
  enum: any[];
  default: any;
  products: {}[];
  verificationToken : string;
  verificationExpired : Date
  passwordResetToken : string;
  passwordResetExpired : Date;

}

interface iuser extends user, mongoose.Document {}

const userSchema: mongoose.Schema<iuser> = new mongoose.Schema(
  {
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
    verificationToken : {
      type : String
    },
    verificationExpired : {
      type : Date
    },
    passwordResetToken : {
      type : String
    },
    passwordResetExpired : {
      type : Date
    }
  },
  { timestamps: true },
);

const userModel = mongoose.model<user>("user", userSchema);

export default userModel;
