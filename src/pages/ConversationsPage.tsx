import Sidebar from "@/components/Sidebar";
import ChatArea from "@/components/ChatArea";
import { useEffect, useState } from "react";

export default function ConversationsPage() {
  const [selectedConversationId, setSelectedConversationId] = useState<
    string | null
  >(null);

  useEffect(() => {
    console.log("[ConversationsPage] mounted");
  }, []);

  return (
    <div className="flex h-screen">
      <Sidebar onSelect={(id) => setSelectedConversationId(id)} />

      {/* Main chat area */}
      <div className="flex-1 flex flex-col">
        <ChatArea
          title={selectedConversationId ?? "No conversation selected"}
        />
      </div>
    </div>
  );
}
