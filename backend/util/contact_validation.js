import Joi from "joi";

const contactSchema = Joi.object({
  name: Joi.string().trim().min(2).max(100).required(),
  email: Joi.string().trim().lowercase().email().max(254).required(),
  phone: Joi.string()
    .trim()
    .pattern(/^[0-9+\-\s()]{8,20}$/)
    .required(),
  interestedCourse: Joi.string().trim().max(120).allow("").default(""),
  service: Joi.string().trim().max(120).required(),
  message: Joi.string().trim().min(5).max(3000).required(),
  source: Joi.string()
    .valid("Contact Form", "Website Popup")
    .default("Contact Form"),
}).unknown(false);

export const validateContactEnquiry = (payload) =>
  contactSchema.validate(payload, {
    abortEarly: false,
    stripUnknown: false,
  });
