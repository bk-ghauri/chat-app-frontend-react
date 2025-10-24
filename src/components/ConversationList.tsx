import { List } from "antd";
import ConversationListItem from "./ConversationListItem";
import { type Conversation } from "@/types/conversations.types";

export default function ConversationList({
  conversations,
  onSelect,
}: {
  conversations: Conversation[];
  onSelect?: (id: string) => void;
}) {
  return (
    <List
      itemLayout="horizontal"
      dataSource={conversations}
      renderItem={(conv) => (
        <List.Item className="p-0 border-0">
          <ConversationListItem conv={conv} onClick={onSelect} />
        </List.Item>
      )}
    />
  );
}
