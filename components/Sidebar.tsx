"use client";
import { useState, useEffect } from "react";
import { Layout, Menu, Button, Avatar } from "antd";
import type { MenuProps } from "antd";
import {
  MessageOutlined,
  ExperimentOutlined,
  CodeOutlined,
  HistoryOutlined,
  SettingOutlined,
  LogoutOutlined,
  StarOutlined,
  BulbOutlined,
} from "@ant-design/icons";

const { Sider } = Layout;

const menuItems: MenuProps["items"] = [
  {
    key: "chat",
    icon: <MessageOutlined />,
    label: "Today's Chat",
  },
  {
    key: "research",
    icon: <ExperimentOutlined />,
    label: "Research Project",
  },
  {
    key: "code",
    icon: <CodeOutlined />,
    label: "Code Review",
  },
  {
    key: "history",
    icon: <HistoryOutlined />,
    label: "History",
  },
];

type User = {
  name: string;
  email:string
};

export default function Sidebar() {
  const [collapsed, setCollapsed] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const triggerCollapse = (value: boolean) => {
    setCollapsed(value);
  };

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        console.error("Invalid user data");
      }
    }
  }, []);
  return (
    <Sider
      width={280}
      className="min-h-screen border-r flex flex-col bg-transparent"
      collapsible
      collapsed={collapsed}
      onCollapse={triggerCollapse}
    >
      <div className="flex flex-col h-full p-4">
        {/* Top Section */}
        <div className="mb-6">
          <div className="flex items-center gap-3 mb-2">
            <div className="w-10 h-10 flex items-center justify-center rounded-xl bg-blue-600 text-white">
              <BulbOutlined />
            </div>
            <div>
              <div className="font-semibold text-white">Workspace</div>
              <div className="text-xs text-white">PERSONAL ACCOUNT</div>
            </div>
          </div>
        </div>

        {/* Menu */}
        <Menu
          mode="inline"
          defaultSelectedKeys={["chat"]}
          items={menuItems}
          className="bg-transparent border"
        />

        {/* Spacer */}
        <div className="flex-1" />

        {/* Upgrade Button */}
        <Button
          type="primary"
          icon={<StarOutlined />}
          size="large"
          className="mb-4 rounded-xl h-12"
          block
        >
          Upgrade to Plus
        </Button>

        {/* Bottom Menu */}
        <div className="space-y-2">
          <Button
            icon={<LogoutOutlined />}
            type="text"
            danger
            block
            className="text-left"
          >
            Log out
          </Button>
        </div>

        {/* User Profile */}
        <div className="mt-6 flex items-center gap-3 p-3 rounded-lg bg-gray-100 cursor-pointer">
          <Avatar src="https://i.pravatar.cc/40" />
          <div className="flex-1">
            <div className="text-sm font-medium">{user?.name}</div>
            <div className="text-xs text-gray-500">{user?.email}</div>
          </div>
        </div>
      </div>
    </Sider>
  );
}
