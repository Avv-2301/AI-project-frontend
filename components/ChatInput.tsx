"use client";

import { Input, Button } from "antd";
import { SendOutlined, PaperClipOutlined } from "@ant-design/icons";
import { useState } from "react";

const { TextArea } = Input;

interface Props {
  onSend: (message: string) => void;
}

export default function ChatInput({ onSend }: Props) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    if (!message.trim()) return;

    onSend(message);
    setMessage("");
  };

  return (
    <div className="w-full">
      <div className="flex items-center gap-2 bg-white border rounded-xl px-3 py-2 shadow-sm">
        {/* Attachment Icon */}
        <PaperClipOutlined className="text-gray-400 text-lg" />

        {/* Input */}
        <TextArea
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Type your message..."
          autoSize={{ minRows: 1, maxRows: 4 }}
          className="flex-1 resize-none"
        />

        {/* Send Button */}
        <Button
          type="primary"
          shape="circle"
          icon={<SendOutlined />}
          onClick={handleSend}
        />
      </div>
    </div>
  );
}
