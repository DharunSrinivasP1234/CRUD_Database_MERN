const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
     email: {
        type: String,
        required: true
    },
     address: {
        type: String,
        required: true
    },
     employeeId: {
      type: String,
      required: true,
      unique: true
    },
    phone: {
      type: String,
      required: true
    },
    age: {
      type: Number,
      min: 18
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"]
    },
    department: {
      type: String,
      required: true
    },
    role: {
      type: String
    },
    salary: {
      type: Number
    },
    joiningDate: {
      type: Date,
      default: Date.now
    },
    isActive: {
      type: Boolean,
      default: true
    }
  },
  { timestamps: true 
});

module.exports = mongoose.model("User",userSchema)