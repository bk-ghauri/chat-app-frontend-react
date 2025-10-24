import { Avatar } from "antd";
import { type Conversation } from "@/types/conversations.types";

export default function ConversationListItem({
  conv,
  onClick,
}: {
  conv: Conversation;
  onClick?: (id: string) => void;
}) {
  // Derive display name and avatar. For group conversations use conv.name.
  const displayName = conv.name
    ? conv.name
    : conv.members?.map((m) => m.displayName).join(", ") || "Unknown";

  const avatarSrc =
    // prefer first member avatar if exists
    conv.members && conv.members.length > 0
      ? conv.members[0].avatarUrl
      : undefined;

  return (
    <div
      role="button"
      className="flex items-center gap-3 p-3 hover:bg-gray-50 rounded-lg cursor-pointer"
      onClick={() => onClick?.(conv.id)}
    >
      <Avatar size={44} src={avatarSrc || "/default-avatar.png"}>
        {displayName?.charAt(0)}
      </Avatar>

      <div className="flex-1 min-w-0">
        <div className="flex justify-between items-center">
          <div className="font-medium truncate">{displayName}</div>
          <div className="text-xs text-gray-400 ml-2">
            {new Date(conv.createdAt).toLocaleDateString()}
          </div>
        </div>

        <div className="text-sm text-gray-500 truncate mt-1">
          No messages yet
        </div>
      </div>
    </div>
  );
}
