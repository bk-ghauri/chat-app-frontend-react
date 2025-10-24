import { Avatar, Input } from "antd";
import { useQuery } from "@tanstack/react-query";
import api from "@/services/api/api";
import { type Conversation } from "@/types/conversations.types";
import ConversationList from "./ConversationList";

export default function Sidebar({
  onSelect,
}: {
  onSelect?: (id: string) => void;
}) {
  const { data, isLoading, error } = useQuery({
    queryKey: ["conversations"],
    queryFn: async (): Promise<Conversation[]> => {
      const res = await api.get("/conversations");
      return res.data;
    },
  });

  if (isLoading) return <div className="p-4">Loading chats...</div>;
  if (error)
    return <div className="p-4 text-red-500">Failed to load chats</div>;

  return (
    <div className="w-1/3 max-w-sm border-r border-gray-200 p-4 flex flex-col">
      {/* Top bar */}
      <div className="flex justify-between items-center mb-4">
        <div className="text-lg font-semibold">Chats</div>
        <Avatar src="/default-avatar.png" />
      </div>

      {/* Search */}
      <Input.Search placeholder="Search chats" className="mb-4" />

      {/* Chat list */}
      <div className="flex-1 overflow-y-auto">
        <ConversationList conversations={data ?? []} onSelect={onSelect} />
      </div>
    </div>
  );
}
