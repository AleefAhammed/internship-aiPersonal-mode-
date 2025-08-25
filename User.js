import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    googleId: { type: String, required: true, unique: true },
    email: { type: String, required: true, unique: true },
    name: String,
    photoUrl: String,
    redirectUri: { type: String, required: true, },
    // Required for future Google API access
    accessToken: String,
    refreshToken: String,
    tokenExpiry: Date,
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
