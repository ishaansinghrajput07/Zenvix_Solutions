import mongoose from "mongoose";

const contactSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
      maxlength: 100,
    },
    email: {
      type: String,
      required: true,
      trim: true,
      lowercase: true,
      maxlength: 254,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
      maxlength: 20,
    },
    interestedCourse: {
      type: String,
      trim: true,
      default: "",
      maxlength: 120,
    },
    service: {
      type: String,
      required: true,
      trim: true,
      maxlength: 120,
    },
    message: {
      type: String,
      required: true,
      trim: true,
      maxlength: 3000,
    },
    source: {
      type: String,
      required: true,
      enum: ["Contact Form", "Website Popup"],
      default: "Contact Form",
    },
    status: {
      type: String,
      default: "New",
    },
  },
  { timestamps: true },
);

export default mongoose.model("Contact", contactSchema);
