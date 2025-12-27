import mongoose from "mongoose";

const clubSchema = new mongoose.Schema(
  {
    name: String,
    description: String,
  },
  { timestamps: true }
);

export default mongoose.model("Club", clubSchema);
