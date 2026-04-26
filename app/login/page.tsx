"use client";

import { Form, Input, Button, Typography, message } from "antd";
import { MailOutlined, LockOutlined } from "@ant-design/icons";
import Link from "next/link";
import { api } from "@/helper/api";
import { useState } from "react";

const { Title, Text } = Typography;

export default function LoginPage() {
  const [form] = Form.useForm();

  const [loading, setLoading] = useState(false);

  const onFinish = async (values: any) => {
    setLoading(true);

    try {
      const data = await api("/api/auth/login", {
        method: "POST",
        body: {
          email: values.email,
          password: values.password,
        },
      });

      message.success("Login successful!");

      if (data.user) {
        localStorage.setItem("user", JSON.stringify(data.user));
      }

      console.log("Login success:", data);

      window.location.href = "/";
    } catch (error: any) {
      console.error("Error:", error.message);

      message.error(error.message || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50">
      <div className="w-full max-w-[400px] flex flex-col items-center">
        {/* Logo Area */}
        <div className="mb-10 text-center">
          <Title level={3}>Lumina AI</Title>
          <Text type="secondary">Intelligence focused on clarity.</Text>
        </div>

        {/* Card */}
        <div className="w-full bg-white rounded-xl shadow-md border p-8">
          <Title level={4} className="mb-6">
            Welcome back
          </Title>

          {/* Form */}
          <Form form={form} layout="vertical" onFinish={onFinish}>
            {/* Email */}
            <Form.Item
              label="Email Address"
              name="email"
              rules={[
                { required: true, message: "Email is required" },
                { type: "email", message: "Enter valid email" },
              ]}
            >
              <Input
                size="large"
                placeholder="name@example.com"
                prefix={<MailOutlined />}
              />
            </Form.Item>

            {/* Password */}
            <Form.Item
              label={
                <div className="flex justify-between w-full">
                  <span>Password</span>
                  <Link href="#" className="text-blue-600 text-sm ml-2">
                    Forgot?
                  </Link>
                </div>
              }
              name="password"
              rules={[{ required: true, message: "Password is required" }]}
            >
              <Input.Password
                size="large"
                placeholder="••••••••"
                prefix={<LockOutlined />}
              />
            </Form.Item>

            {/* Button */}
            <Form.Item className="pt-2">
              <Button type="primary" htmlType="submit" block size="large">
                Login to Lumina
              </Button>
            </Form.Item>
          </Form>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t text-center">
            <Text type="secondary">Don’t have an account?</Text>
            <br />
            <Link href="/register" className="text-blue-600 font-semibold">
              Sign up
            </Link>
          </div>
        </div>

        {/* Bottom Links */}
        <div className="mt-8 text-center text-xs text-gray-500 flex gap-4">
          <a href="#">Privacy Policy</a>
          <span>•</span>
          <a href="#">Terms of Service</a>
        </div>
      </div>
    </div>
  );
}
