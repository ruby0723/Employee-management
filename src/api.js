import axios from "axios";

const API_BASE = "https://apis.allsoft.co/api/documentManagement";

export const generateOTP = (mobile_number) =>
  axios.post(`${API_BASE}/generateOTP`, { mobile_number });

export const validateOTP = (mobile_number, otp) =>
  axios.post(`${API_BASE}/validateOTP`, { mobile_number, otp });

export const uploadFile = (token, formData) =>
  axios.post(`${API_BASE}/saveDocumentEntry`, formData, {
    headers: { token, "Content-Type": "multipart/form-data" },
  });

export const searchDocuments = (token, data) =>
  axios.post(`${API_BASE}/searchDocumentEntry`, data, {
    headers: { token },
  });

export const getTags = (token, term = "") =>
  axios.post(`${API_BASE}/documentTags`, { term }, {
    headers: { token },
  });
