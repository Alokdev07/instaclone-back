import mongoose from "mongoose";

const userSchema = new mongoose.Schema({
  identifier: {
    type: String,
    required: true,
    minlength: 3,
    maxlength: 100,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  }
}, { timestamps: true });

const User = mongoose.model("User", userSchema);

export default User;
