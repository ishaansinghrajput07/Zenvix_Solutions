import test from "node:test";
import assert from "node:assert/strict";
import { validateContactEnquiry } from "../util/contact_validation.js";

const validEnquiry = {
  name: "Jordan Lee",
  email: "jordan@example.com",
  phone: "+1 (555) 123-4567",
  interestedCourse: "Career Guidance",
  service: "Interview Preparation",
  message: "I would like to discuss interview support.",
  source: "Website Popup",
};

test("accepts a valid enquiry from either website form", () => {
  const { error, value } = validateContactEnquiry(validEnquiry);

  assert.equal(error, undefined);
  assert.equal(value.source, "Website Popup");
  assert.equal(value.email, "jordan@example.com");
});

test("rejects malformed email and unexpected fields", () => {
  const { error } = validateContactEnquiry({
    ...validEnquiry,
    email: "not-an-email",
    isAdmin: true,
  });

  assert.ok(error);
});
