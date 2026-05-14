"use client";

import {
  ArrowRight,
  Shield,
  Zap,
  Users,
  Mail,
  Lock,
  EyeOff,
  Eye,
} from "lucide-react";
import { Button } from "../../components/ui/button";
import { useEffect, useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Label } from "recharts";
import { Input } from "../../components/ui/input";
import { FcGoogle } from "react-icons/fc";
import { setCookie } from "../../lib/cookies";
import { useRouter } from "next/navigation";

interface LandingSectionProps {
  onNavigate?: () => void;
}

export function LoginSection({ onNavigate }: LandingSectionProps) {
  const [isVisible, setIsVisible] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    console.log('trigger')
    e.preventDefault();
    setIsLoading(true);

    // Simulate login process
    setTimeout(() => {
      localStorage.setItem("isAuthenticated", "true");
      localStorage.setItem("userEmail", email);
      setCookie("isAuthenticated", "true", 7); // Set cookie for middleware
      setIsLoading(false);
      router.replace("/dashboard");
    }, 1500);
  };

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const features = [
    {
      icon: Shield,
      title: "Secure & Reliable",
      description: "Enterprise-grade security with 99.9% uptime guarantee",
    },
    {
      icon: Zap,
      title: "Lightning Fast",
      description: "Optimized performance with global CDN coverage",
    },
    {
      icon: Users,
      title: "Team Collaboration",
      description: "Real-time collaboration tools for your entire team",
    },
  ];

  return (
    <div className="w-full h-full p-3 flex items-center justify-center">
      <Card className="shadow-[0_0px_40px_-12px_rgba(0,0,0,0.25)] border-0 bg-white/80 backdrop-blur-sm">
        <CardHeader className="space-y-1 text-center pb-8">
          <CardTitle className="text-2xl font-bold text-slate-900">
            Welcome To CRM
          </CardTitle>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleLogin} className="space-y-6">
            <div className="space-y-2">
              <Label
                className="text-sm font-medium text-slate-700"
              >
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter your email"
                  className="pl-10 h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <Label
                className="text-sm font-medium text-slate-700"
              >
                Password
              </Label>
              <div className="relative">
                <Lock className="absolute left-3 top-1/2 transform -translate-y-1/2 text-slate-400 w-5 h-5" />
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  className="pl-10 pr-10 h-12 border-slate-200 focus:border-blue-500 focus:ring-blue-500"
                  required
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            <Button
              type="submit"
              className="w-full h-12 bg-blue-600 hover:bg-blue-700 text-white font-medium transition-all duration-200 transform hover:scale-[1.02]"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center space-x-2">
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  <span>Signing in...</span>
                </div>
              ) : (
                "Sign In"
              )}
            </Button>
            <div className="flex items-center">
              <div className="flex-grow border-t border-gray-300"></div>
              <span className="mx-3 text-sm text-gray-500">or</span>
              <div className="flex-grow border-t border-gray-300"></div>
            </div>
            <p className="text-xs text-gray-500 text-center">
              To connect a sign in method, the email must match the one on your
              account.
            </p>
            <Button
              // type="submit"
              className="w-full flex gap-4 h-12 bg-white border border-blue-600 hover:bg-white hover:border border-blue-700 text-inherit font-medium transition-all duration-200 transform hover:scale-[1.02] rounded-2xl"
              // disabled={isLoading}
            >
              <FcGoogle size="20" /> Continue with Google
            </Button>
          </form>

          <div className="mt-6 text-center">
            {/* <a
                href="#"
                className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
              >
                Forgot your password?
              </a> */}
            <a
              href="#"
              className="text-sm text-blue-600 hover:text-blue-800 transition-colors"
            >
              Need an account ? Sign Up
            </a>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
