"use client";

import { Layout } from "antd";
import Sidebar from "@/components/Sidebar";
import ChatInput from "@/components/ChatInput";
import { useState } from "react";
import { api } from "@/helper/api";

const { Content } = Layout;

interface Message {
  text: String;
  sender: "user" | "assistant";
}

export default function ChatPage() {
  const [messages, setMessages] = useState<Message[]>([]);

  const handleSend = async (msg: string) => {
    setMessages((prev) => [...prev, { text: msg, sender: "user" }]);

    try {
      const res = await api("/api/chat/chat", {
        method: "POST",
        body: {
          question: msg,
        },
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        { text: data.answer, sender: "assistant" },
      ]);
    } catch (error: unknown) {
      console.error(error);
    }
  };
  return (
    <Layout className="min-h-screen">
      <Sidebar />

      <Layout>
        <Content className="flex flex-col justify-between p-6">
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto mb-4 space-y-2">
            {messages.length === 0 ? (
              <div className="text-center mt-20">Start a conversation...</div>
            ) : (
              messages.map((msg, index) => (
                <div
                  key={index}
                  className={`p-2 rounded-lg max-w-md ${
                    msg.sender === "user"
                      ? "bg-blue-500 text-white ml-auto"
                      : "bg-gray-200 text-black"
                  }`}
                >
                  {msg.text}
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <ChatInput onSend={handleSend} />
        </Content>
      </Layout>
    </Layout>
  );
}
