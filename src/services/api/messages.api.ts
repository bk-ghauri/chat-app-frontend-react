import api from "./api";

export const fetchMessages = async (
  conversationId: string,
  page = 1,
  limit = 20
) => {
  const { data } = await api.get(`/conversations/${conversationId}/messages`, {
    params: { page, limit },
  });
  return data;
};
