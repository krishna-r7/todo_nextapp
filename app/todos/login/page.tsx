"use client";

import { useState, useEffect } from "react";
import { Card, Form, Input, Button, Typography } from "antd";
import useAuthSubmit from "@/hooks/AuthSubmit";

const { Title, Text } = Typography;

export default function AuthPage() {
  const [isLogin, setIsLogin] = useState(true);
  const [mounted, setMounted] = useState(false);
  const authSubmit = useAuthSubmit();

  useEffect(() => {
    setMounted(true);
  }, []);

const onFinish = async (values: any) => {
  try {
    if (isLogin) {
      await authSubmit.login(values);
    } else {
      await authSubmit.signup(values);
    }
  } catch (error) {
    console.log(error);
  }
};

  return (
    <div className="min-h-screen flex justify-center items-center bg-black px-4">
      <Card
        className="w-full max-w-md rounded-2xl border border-gray-800"
        styles={{
          body: {
            background: "#111827",
            borderRadius: "16px",
            padding: "30px",
          },
        }}
      >
        <Title level={2} style={{ color: "white", textAlign: "center" }}>
          {isLogin ? "Login" : "Register"}
        </Title>

        {mounted && (
          <Form layout="vertical" onFinish={onFinish}>
            <Form.Item
              label={<span className="text-gray-300">Email</span>}
              name="email"
              rules={[{ required: true, message: "Enter email" }]}
            >
              <Input
                size="large"
                placeholder="Enter email"
                className="bg-gray-800 text-white"
              />
            </Form.Item>

            <Form.Item
              label={<span className="text-gray-300">Password</span>}
              name="password"
              rules={[{ required: true, message: "Enter password" }]}
            >
              <Input.Password
                size="large"
                placeholder="Enter password"
                className="bg-gray-800 text-white"
              />
            </Form.Item>

            
            <Button type="primary" htmlType="submit" size="large" block>
              {isLogin ? "Login" : "Register"}
            </Button>
          </Form>
        )}

        <div className="text-center mt-5">
          {isLogin ? (
            <Text style={{ color: "#9ca3af" }}>
              Don't have an account?{" "}
              <span
                className="text-blue-400 cursor-pointer"
                onClick={() => setIsLogin(false)}
              >
                Register
              </span>
            </Text>
          ) : (
            <Text style={{ color: "#9ca3af" }}>
              Already have an account?{" "}
              <span
                className="text-blue-400 cursor-pointer"
                onClick={() => setIsLogin(true)}
              >
                Login
              </span>
            </Text>
          )}
        </div>
      </Card>
    </div>
  );
}