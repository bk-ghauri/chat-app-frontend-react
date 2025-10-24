import { Avatar, Input } from "antd";

export default function ChatArea({
  title = "No chat selected",
}: {
  title?: string;
}) {
  return (
    <div className="flex-1 flex flex-col">
      <div className="border-b p-4 flex items-center gap-3">
        <Avatar src="/default-avatar.png" />
        <div>
          <div className="font-medium">{title}</div>
          <div className="text-xs text-gray-500">Online</div>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto p-4 bg-gray-50">
        {/* messages */}
      </div>

      <div className="border-t p-4">
        <Input placeholder="Type a message..." />
      </div>
    </div>
  );
}
