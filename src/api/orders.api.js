import apiClient from "./client";

export const submitCustomInquiry = (formData, referenceImage = null) => {
  if (referenceImage) {
    const payload = new FormData();
    payload.append(
      "data",
      new Blob([JSON.stringify(formData)], { type: "application/json" }),
    );
    payload.append("referenceImage", referenceImage);
    return apiClient.post("/api/orders/custom-inquiry", payload);
  }
  return apiClient.post("/api/orders/custom-inquiry", formData);
};

export const getPublicOrder = (orderId) =>
  apiClient.get(`/api/orders/public/${orderId}`);

export const initiatePayment = (orderId, stage) =>
  apiClient.post(`/api/orders/public/initiate-payment/${orderId}?stage=${stage}`);
