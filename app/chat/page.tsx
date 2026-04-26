"use client";

import { Layout } from "antd";
import Sidebar from "@/components/Sidebar";
import ChatInput from "@/components/ChatInput";

const { Content } = Layout;

export default function ChatPage() {
  return (
    <Layout className="min-h-screen">
      
      {/* Sidebar */}
      <Sidebar />

      {/* Main Area */}
      <Layout>
        <Content className="flex flex-col justify-between p-6">
          
          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto mb-4">
            <div className=" text-center mt-20">
              Start a conversation...
            </div>
          </div>

          {/* Chat Input */}
          <ChatInput />

        </Content>
      </Layout>
    </Layout>
  );
}