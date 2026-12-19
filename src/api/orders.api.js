import apiClient from "./client";

export const submitCustomInquiry = (formData, referenceImage = null) => {
  const payload = new FormData();
  payload.append("fullName", formData.fullName ?? "");
  payload.append("phone", formData.phone ?? "");
  if (formData.email) payload.append("email", formData.email);
  if (formData.city) payload.append("city", formData.city);
  payload.append("description", formData.description ?? "");
  if (referenceImage) {
    payload.append("referenceImage", referenceImage);
  }
  return apiClient.post("/api/orders/custom-inquiry", payload);
};

export const getPublicOrder = (orderId) =>
  apiClient.get(`/api/orders/public/${orderId}`);

export const initiatePayment = (orderId, stage) =>
  apiClient.post(`/api/orders/public/initiate-payment/${orderId}?stage=${stage}`);
