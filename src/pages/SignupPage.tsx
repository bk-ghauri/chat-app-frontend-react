import BorderAnimatedContainer from "../components/BorderAnimatedContainer";
import { MessageCircleIcon, LockIcon, MailIcon, UserIcon } from "lucide-react";
import { Link, useNavigate } from "react-router";
import type { CreateUserDto } from "@/types/users.types";
import { useSignup } from "@/services/hooks/mutations/auth.mutations";
import type { LoginResponse } from "@/types/auth.types";
import { initSocket } from "@/services/sockets/socket";
import { Button, Form, Input } from "antd";

function SignUpPage() {
  // const [formData, setFormData] = useState({ fullName: "", email: "", password: "" });
  const signupMutation = useSignup();
  const navigate = useNavigate();

  const onFinish = (values: CreateUserDto) => {
    // call the mutation
    signupMutation.mutate(values, {
      onSuccess: (data: LoginResponse) => {
        localStorage.setItem("access_token", data.accessToken);

        // initialize socket connection
        try {
          initSocket();
          navigate("/conversations"); // redirect after signup
        } catch (err) {
          console.warn("socket init failed", err);
        }
      },
      onError: (err: unknown) => {
        // Basic error handling; replace with Ant Design message or UI later
        console.error("Login error:", err);
        alert("Signup failed. Check credentials and try again.");
      },
    });
  };

  return (
    <div className="w-full flex items-center justify-center p-4 bg-slate-900">
      <div className="relative w-full max-w-6xl h-auto md:h-[800px]">
        <BorderAnimatedContainer>
          {/* Ensure this container flexes horizontally on md and above */}
          <div className="flex flex-col md:flex-row w-full h-full">
            {/* LEFT COLUMN (Form) */}
            <div className="flex-1 flex items-center justify-center border-b md:border-b-0 md:border-r border-slate-600/30 p-8">
              <div className="w-full max-w-md">
                {/* Heading */}
                <div className="text-center mb-8">
                  <MessageCircleIcon className="w-12 h-12 mx-auto text-slate-400 mb-4" />
                  <h2 className="text-2xl font-bold text-slate-200 mb-2">
                    Create Account
                  </h2>
                  <p className="text-slate-400">Sign up for a new account</p>
                </div>

                {/* FORM */}
                <Form
                  name="signup"
                  layout="vertical"
                  onFinish={onFinish}
                  requiredMark={false}
                  autoComplete="off"
                >
                  <Form.Item
                    label="Display Name"
                    name="displayName"
                    rules={[
                      { required: true, message: "Please enter your name" },
                    ]}
                  >
                    <Input
                      prefix={
                        <UserIcon size={16} className="text-slate-400 mr-2" />
                      }
                      placeholder="John Doe"
                    />
                  </Form.Item>

                  <Form.Item
                    label="Email"
                    name="email"
                    rules={[
                      { required: true, message: "Please enter your email" },
                      { type: "email", message: "Please enter a valid email" },
                    ]}
                  >
                    <Input
                      prefix={
                        <MailIcon size={16} className="text-slate-400 mr-2" />
                      }
                      placeholder="you@example.com"
                    />
                  </Form.Item>

                  <Form.Item
                    label="Password"
                    name="password"
                    rules={[
                      { required: true, message: "Please enter a password" },
                      {
                        min: 6,
                        message: "Password must be at least 6 characters",
                      },
                    ]}
                  >
                    <Input.Password
                      prefix={
                        <LockIcon size={16} className="text-slate-400 mr-2" />
                      }
                      placeholder="••••••••"
                    />
                  </Form.Item>

                  <Form.Item>
                    <Button
                      type="primary"
                      htmlType="submit"
                      block
                      loading={signupMutation.isPending}
                    >
                      Sign Up
                    </Button>
                  </Form.Item>
                </Form>

                <div className="mt-6 text-center">
                  <Link to="/login" className="auth-link">
                    Already have an account? Login
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </BorderAnimatedContainer>
      </div>
    </div>
  );
}
export default SignUpPage;
