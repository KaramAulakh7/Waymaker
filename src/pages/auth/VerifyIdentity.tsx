import { useNavigate, useLocation } from "react-router-dom";
import { Button } from "../../components/ui/button";
import { Label } from "../../components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../components/ui/card";
import { ArrowLeft } from "lucide-react";
import { useState } from "react";
import {
  useResendCodeMutation,
  useVerifyCodeMutation,
} from "../../Service/authService";
import { toast } from "sonner";
import { Input } from "../../components/ui/input";
export function VerifyOTP() {
  const location = useLocation();
  const email = location.state?.email;
  const userId = location.state?.userId;
  const [otp, setOtp] = useState(["", "", "", ""]);
  const [error, setError] = useState("");
  const [deviceId, setDeviceId] = useState("str");
  const [isLoading, setIsLoading] = useState(false);
  const [resendLoading, setResendLoading] = useState(false);
  const [isResending, setIsResending] = useState(false);
  const navigate = useNavigate();

  const [verifyCode] = useVerifyCodeMutation();
  const [resendCode] = useResendCodeMutation();

  const handleOtpChange = (index, value) => {
    if (value.length > 1) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);

    if (error) setError("");

    // Auto-focus next input (changed to 3 since we have 4 digits now)
    if (value && index < 3) {
      const nextInput = document.getElementById(`otp-${index + 1}`);
      if (nextInput) nextInput.focus();
    }
  };

  const handleKeyDown = (index, e) => {
    if (e.key === "Backspace" && !otp[index] && index > 0) {
      const prevInput = document.getElementById(`otp-${index - 1}`);
      if (prevInput) prevInput.focus();
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const otpString = otp.join("");
    if (otpString.length !== 4) {
      // Changed to 4
      setError("Please enter the complete 4-digit code");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      const response = await verifyCode({
        activationCode: otpString,
        deviceId,
        deviceType: "web",
        userId,
      });
      if (response?.data?.isSuccess) {
        console.log("Verification successful", response.data);
        toast.success("Verification successful");
        navigate("/set-new-password", {
          state: { userId, token: response?.data?.data?.session?.accessToken },
        });
      }
    } catch (error) {
      setError("Invalid verification code. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleResend = async () => {
    setResendLoading(true);
    try {
      const { data } = await resendCode({ userId, email });
      if (!data?.isSuccess) {
        toast.error(data?.message || "Failed to resend code");
        return;
      }
      setOtp(["", "", "", ""]);
      toast.success("Verification code sent again");
    } catch (error) {
      setError("Failed to resend code. Please try again.");
    } finally {
      setResendLoading(false);
    }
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
              onClick={() => navigate("/forgot-password")}
              className="h-8 w-8 hover:bg-secondary/10"
            >
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <img src="/Waymaker.png" alt="Waymaker" className="h-10" />
            <div className="w-8"></div>
          </div>
          <CardTitle className="text-2xl font-bold bg-gradient-primary bg-clip-text text-transparent">
            Verify Code
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            Enter the 4-digit code sent to {email}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* OTP Field */}
            <div className="space-y-4">
              <Label className="text-sm font-medium text-center block">
                Verification Code
              </Label>
              <div className="flex gap-3 justify-center">
                {otp.map((digit, index) => (
                  <Input
                    key={index}
                    id={`otp-${index}`}
                    type="text"
                    value={digit}
                    onChange={(e) => handleOtpChange(index, e.target.value)}
                    onKeyDown={(e) => handleKeyDown(index, e)}
                    className="w-12 h-12 text-center text-lg font-semibold bg-background border-border"
                    maxLength={1}
                  />
                ))}
              </div>
              {error && (
                <p className="text-sm text-red-500 text-center">{error}</p>
              )}
            </div>
            {/* Verify Button */}
            <Button
              type="submit"
              onClick={handleSubmit}
              className="w-full bg-gradient-primary hover:opacity-90 text-white h-11 shadow-primary"
              disabled={isLoading}
            >
              {isLoading ? (
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Verifying...
                </div>
              ) : (
                "Verify Code"
              )}
            </Button>
          </form>
          {/* Resend Code */}
          <div className="text-center space-y-2">
            <p className="text-sm text-muted-foreground">
              Didn't receive the code?
            </p>
            <button
              onClick={handleResend}
              disabled={resendLoading}
              className="text-sm text-primary hover:underline disabled:opacity-50"
            >
              {resendLoading ? "Sending..." : "Resend Code"}
            </button>
          </div>
          <div className="flex justify-start">
            <button
              onClick={() => navigate("/forgot-password")}
              className="text-sm text-muted-foreground hover:underline flex items-center gap-2"
            >
              <ArrowLeft className="h-4 w-4" />
              Back to Email
            </button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
