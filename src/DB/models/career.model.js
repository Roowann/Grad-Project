import mongoose from "mongoose";

const careerSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Types.ObjectId,
    ref: "student",
    required: true
  },
  skills: [String],
  interests: [String]
}, { timestamps: true });

const careerModel = mongoose.models.career || mongoose.model("career", careerSchema);

export default careerModel;