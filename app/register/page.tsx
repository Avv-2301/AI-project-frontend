"use client";

import { Form, Input, Button, Typography } from "antd";
import Link from "next/link";
import { api } from "@/helper/api";

const { Title, Text } = Typography;

export default function RegisterPage() {
  const [form] = Form.useForm();

  const onFinish = async (values: any) => {
    try {
      const data = await api("/api/auth/register", {
        method: "POST",
        body: {
          name: values.name,
          email: values.email,
          password: values.password,
        },
      });
      console.log("success", data);
      window.location.href = "/login";
    } catch (error: any) {
      console.error("Error:", error.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center px-6 bg-gray-50">
      <div className="w-full max-w-[400px] flex flex-col items-center">
        {/* Logo Section (same as login) */}
        <div className="mb-10 text-center">
          <Title level={3} className="!text-gray-900">
            Lumina AI
          </Title>
          <Text className="!text-gray-500">
            Intelligence focused on clarity.
          </Text>
        </div>

        {/* Card */}
        <div className="w-full bg-white rounded-xl shadow-md border p-8">
          <Title level={4} className="mb-6 !text-gray-900">
            Create Account
          </Title>

          {/* Form */}
          <Form form={form} layout="vertical" onFinish={onFinish}>
            {/* Full Name */}
            <Form.Item
              label="Full Name"
              name="name"
              rules={[{ required: true, message: "Please enter your name" }]}
            >
              <Input size="large" placeholder="Jane Doe" />
            </Form.Item>

            {/* Email */}
            <Form.Item
              label="Email Address"
              name="email"
              rules={[
                { required: true, message: "Email is required" },
                { type: "email", message: "Enter valid email" },
              ]}
            >
              <Input size="large" placeholder="jane@example.com" />
            </Form.Item>

            {/* Password */}
            <Form.Item
              label="Password"
              name="password"
              rules={[
                { required: true, message: "Password is required" },
                { min: 6, message: "Minimum 6 characters" },
              ]}
            >
              <Input.Password size="large" placeholder="••••••••" />
            </Form.Item>

            {/* Confirm Password */}
            <Form.Item
              label="Confirm Password"
              name="confirmPassword"
              dependencies={["password"]}
              rules={[
                { required: true, message: "Confirm your password" },
                ({ getFieldValue }) => ({
                  validator(_, value) {
                    if (!value || getFieldValue("password") === value) {
                      return Promise.resolve();
                    }
                    return Promise.reject(new Error("Passwords do not match"));
                  },
                }),
              ]}
            >
              <Input.Password size="large" placeholder="••••••••" />
            </Form.Item>

            {/* Button */}
            <Form.Item className="pt-2">
              <Button type="primary" htmlType="submit" block size="large">
                Create Account
              </Button>
            </Form.Item>
          </Form>

          {/* Footer */}
          <div className="mt-6 pt-6 border-t text-center">
            <Text className="!text-gray-500">Already have an account?</Text>
            <br />
            <Link href="/login" className="text-blue-600 font-semibold">
              Login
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
