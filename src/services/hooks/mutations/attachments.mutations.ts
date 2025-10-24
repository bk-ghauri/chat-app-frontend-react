import { useMutation } from "@tanstack/react-query";
import { uploadAttachments } from "@/services/api/attachments.api";

export function useUploadAttachments() {
  return useMutation({
    mutationFn: (formData: FormData) => uploadAttachments(formData),
  });
}
