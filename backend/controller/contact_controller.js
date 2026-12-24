import Contact from "../models/contact.model.js";
import { sendEnquiryEmails } from "../services/email_service.js";
import { validateContactEnquiry } from "../util/contact_validation.js";

export const submitContactForm = async (req, res, next) => {
  const { error, value } = validateContactEnquiry(req.body);

  if (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }

  try {
    const contact = await Contact.create(value);
    let email = { customerSent: false, adminSent: false };

    try {
      email = await sendEnquiryEmails(contact);
    } catch (emailError) {
      console.error("Enquiry notification emails could not be sent:", emailError.message);
    }

    const emailsSent = email.customerSent && email.adminSent;

    return res.status(emailsSent ? 201 : 202).json({
      success: true,
      message: emailsSent
        ? "Enquiry received and notification emails sent."
        : "Enquiry received, but one or more notification emails could not be sent.",
      contact: {
        id: contact.id,
        createdAt: contact.createdAt,
      },
      email,
    });
  } catch (requestError) {
    return next(requestError);
  }
};
