/* eslint-disable @typescript-eslint/no-explicit-any */
import api from "@/services/api/api";

// Upload multiple attachments
export async function uploadAttachments(formData: FormData): Promise<any> {
  const response = await api.post("/attachments", formData, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return response.data;
}

// Get a signed URL for download
export async function getSignedUrl(attachmentId: string): Promise<any> {
  const response = await api.get(`/attachments/${attachmentId}/signed-url`);
  return response.data;
}

// Direct download using signed token (public)
export async function downloadAttachment(
  attachmentId: string,
  token: string
): Promise<Blob> {
  const response = await api.get(`/attachments/download/${attachmentId}`, {
    params: { token },
    responseType: "blob", // receive binary data for download
  });
  return response.data;
}
