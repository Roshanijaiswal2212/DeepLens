import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    FirstName: {
      type: String,
      required: [true, "First name is required"]
    },
    LastName: {
      type: String,
      required: [true, "Last name is required"]
    },
    Email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, "Password is required"]
    }
  },
  {
    timestamps: true // ✅ Adds createdAt and updatedAt fields automatically
  }
);

export const User = mongoose.model("User", userSchema);