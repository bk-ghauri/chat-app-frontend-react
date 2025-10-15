import { useQuery } from "@tanstack/react-query";
import {
  downloadAttachment,
  getSignedUrl,
} from "@/services/api/attachments.api";

export function useSignedUrl(attachmentId: string) {
  return useQuery({
    queryKey: ["signedUrl", attachmentId],
    queryFn: () => getSignedUrl(attachmentId),
    enabled: !!attachmentId, // only runs when ID is available
  });
}

export function useDownloadAttachment(attachmentId: string, token: string) {
  return useQuery({
    queryKey: ["downloadAttachment", attachmentId, token],
    queryFn: () => downloadAttachment(attachmentId, token),
    enabled: !!attachmentId && !!token,
  });
}
