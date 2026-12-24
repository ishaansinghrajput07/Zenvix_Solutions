import axios from "axios";

const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || "http://localhost:5000/api";

const contactAPI = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: {
    "Content-Type": "application/json",
  },
});

export const submitContactEnquiry = async (lead) => {
  const response = await contactAPI.post("/v1/contact/form", {
    name: lead.name,
    email: lead.email,
    phone: lead.phone,
    interestedCourse: lead.interestedCourse || "",
    service: lead.service,
    message: lead.message,
    source: lead.source,
  });

  return response.data;
};

export default contactAPI;
