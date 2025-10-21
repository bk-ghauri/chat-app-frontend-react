import { Form, Input, Button, Typography } from "antd";
import { useLogin } from "@/services/hooks/mutations/auth.mutations";
import { initSocket } from "@/services/sockets/socket";
import { type LoginDto, type LoginResponse } from "@/types/auth.types"; // adjust path if different
import { useNavigate } from "react-router-dom";

const { Title, Text } = Typography;

export default function LoginPage() {
  const loginMutation = useLogin();
  const navigate = useNavigate();

  const onFinish = (values: LoginDto) => {
    // call the mutation
    loginMutation.mutate(values, {
      onSuccess: (data: LoginResponse) => {
        localStorage.setItem("access_token", data.accessToken);

        // initialize socket connection
        try {
          initSocket();
          navigate("/conversations"); // redirect after login
        } catch (err) {
          console.warn("socket init failed", err);
        }
      },
      onError: (err: unknown) => {
        // Basic error handling; replace with Ant Design message or UI later
        console.error("Login error:", err);
        alert("Login failed. Check credentials and try again.");
      },
    });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-white">
      <div className="w-full max-w-md bg-white p-6 rounded-lg shadow">
        <Title level={3} className="text-center">
          Sign in
        </Title>
        <Text type="secondary" className="block text-center mb-4">
          Enter your email and password
        </Text>

        <Form
          name="login"
          layout="vertical"
          onFinish={onFinish}
          requiredMark={false}
          style={{ minWidth: 400 }}
          initialValues={{ remember: true }}
        >
          <Form.Item
            label="Email"
            name="email"
            rules={[
              { required: true, message: "Please input your email" },
              { type: "email", message: "Please enter a valid email" },
            ]}
          >
            <Input placeholder="you@example.com" />
          </Form.Item>

          <Form.Item
            label="Password"
            name="password"
            rules={[{ required: true, message: "Please input your password" }]}
          >
            <Input.Password placeholder="Your password" />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              loading={loginMutation.isPending}
            >
              Sign in
            </Button>
          </Form.Item>
        </Form>
      </div>
    </div>
  );
}
