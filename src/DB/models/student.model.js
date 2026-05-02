import mongoose from "mongoose";
import bcrypt from "bcrypt";

const studentSchema = new mongoose.Schema({
  firstName: { type: String, required: true },
  lastName: { type: String, required: true },
  email: {  
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    trim: true
  },
  DOB: { type: Date, required: true },
  University: { type: String },
  location: { type: String, required: true },
  gender: {
    type: String,
    enum: ["male", "female"],
    required: true
  },
  otpVerified: {
  type: Boolean,
  default: false
},

  otp: { type: String },
  otpExpires: { type: Date },
  otpAttempts: { type: Number, default: 0 },
  otpBlockedUntil: { type: Date },

  expiresAt: {
    type: Date,
    default: function () {
      if (this.confirmed) return null;
      return new Date(Date.now() + 24 * 60 * 60 * 1000);
    },
    expires: 0
  }

}, {
  timestamps: true
});


// ✅ 1. HASH PASSWORD
studentSchema.pre("save", async function () {
  if (!this.isModified("password")) return;
  this.password = await bcrypt.hash(this.password, 10);
});


// ✅ 2. COMPARE PASSWORD
studentSchema.methods.comparePassword = async function (password) {
  return await bcrypt.compare(password, this.password);
};


// virtual
studentSchema.virtual("userName")
.set(function(v){
  const [firstName, lastName = ""] = v.split(" ");
  this.set({firstName,lastName})
});


const studentModel = mongoose.models.student || mongoose.model("student", studentSchema);

export default studentModel;