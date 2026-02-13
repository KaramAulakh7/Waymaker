import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Mail, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import { Input } from "../../components/ui/input";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../../components/ui/card";
import { useForgotPasswordMutation } from "../../Service/authService";


export function ForgotPassword() {
  const [email, setEmail] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();


  const [forgotPassword] = useForgotPasswordMutation();

  const validateEmail = (email: string): boolean => {
    return /\S+@\S+\.\S+/.test(email);
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!email) {
      setError("Email is required");
      return;
    }

    if (!validateEmail(email)) {
      setError("Please enter a valid email");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const { data } = await forgotPassword({ email });
      if (data?.isSuccess) {
        toast.success("Email Verified");
        // if (data?.data?.isEmailVerified) {
        // console.log('Password reset email sent to:', email);
        navigate("/verify-identity", {
          state: { email, userId: data?.data?.id },
        });
        // }
      } else {
        console.log(data);
      }
    } catch (error) {
      setError("Failed to verify email. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleInputChange = (value: string) => {
    setEmail(value);
    if (error) setError("");
  };

  return (
    <div className="min-h-screen bg-gradient-primary flex items-center justify-center p-4">
      {/* Background decorative elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 rounded-full bg-primary-glow/20 blur-3xl"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 rounded-full bg-secondary/20 blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-primary/10 blur-3xl"></div>
      </div>
      <Card className="w-full max-w-md bg-card/95 backdrop-blur-sm border-0 shadow-glow bg-white">
        <CardHeader className="text-center pb-4">
          <div className="flex items-center justify-between mb-4">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => navigate("/login")}
              className="h-8 w-8 hover:bg-secondary/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <img
              src="/Waymaker.png"
              alt="Waymaker"
              className="h-10"
            />
            <div className="w-8"></div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Forgot Password
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter your email address and we'll send you a verification code
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Email Field */}
            <div className="space-y-2">
              <Label htmlFor="email" className="text-sm font-medium">
                Email Address
              </Label>
              <div className="relative">
                <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  id="email"
                  type="email"
                  placeholder="Enter your email address"
                  value={email}
                  onChange={(e) => handleInputChange(e.target.value)}
                  className="pl-10 h-12 bg-input/50 border-border/50 focus:border-primary transition-smooth"
                  required
                />
                {error && <p className="text-sm text-red-500">{error}</p>}
              </div>
            </div>
            {/* Send Code Button */}
            <Button
              type="submit"
              className="w-full bg-gradient-primary hover:opacity-90 text-white h-11 shadow-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Sending Code...
                </div>
              ) : (
                "Send Verification Code"
              )}
            </Button>
          </form>
          {/* Back to Login */}
          <div className="text-center pt-4">
            <span className="text-sm text-muted-foreground">
              Remember your password? {" "}
              <button
                onClick={() => navigate("/login")}
                className="text-primary hover:underline font-medium transition-smooth"
              >
                Back to Login
              </button>
            </span>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
