import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, minlength: 3 },
    email: { type: String, required: true, unique: true },
    phone: { type: String, minlength: 10, maxlength: 15 },
    password: { type: String, required: true },
    profile_image: { type: String },
    address: { type: String, maxlength: 150 },
    state: { type: String, required: true },
    country: { type: String, required: true },
    city: { type: String, required: true },
    pincode: { type: String, minlength: 4, maxlength: 10 },
    role: { type: String, default: "admin" } // make first user admin if you want
  },
  { timestamps: true }
);

const User = mongoose.model("User", userSchema);
export default User;
