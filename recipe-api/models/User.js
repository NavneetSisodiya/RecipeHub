import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true },
    password: { type: String, required: true, minlength: 6 },

    // Profile fields
    dietaryPreferences: [{ type: String }],   
    allergies: [{ type: String }],           
    cookingSkill: { type: String, default: "Beginner" },
    likedIngredients: [{ type: String }],
    dislikedIngredients: [{ type: String }],
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
