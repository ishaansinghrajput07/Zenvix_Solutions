import express from "express";
import { rateLimit } from "express-rate-limit";
import { submitContactForm } from "../controller/contact_controller.js";

const router = express.Router();
const enquiryLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 10,
  standardHeaders: "draft-7",
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many enquiries. Please try again later.",
  },
});

router.post("/form", enquiryLimiter, submitContactForm);

export default router;
