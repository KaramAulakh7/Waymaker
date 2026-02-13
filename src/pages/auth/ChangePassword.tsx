import { useState } from "react";
import { useSelector } from "react-redux";
import { toast } from "sonner";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Eye, EyeOff, Save } from "lucide-react";
import { useChangePasswordMutation } from "../../Service/authService";

interface AdminFormValues {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}

interface PasswordVisibility {
  current: boolean;
  new: boolean;
  confirm: boolean;
}

export default function ChangePassword() {
  const [adminFormValues, setAdminFormValues] = useState<AdminFormValues>({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [showPassword, setShowPassword] = useState<PasswordVisibility>({
    current: false,
    new: false,
    confirm: false,
  });

  const user = useSelector((state: any) => state.auth.user);
  const [changePassword, { isLoading }] = useChangePasswordMutation();

  const handleAdminChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setAdminFormValues((prev) => ({ ...prev, [name]: value }));
  };

  const togglePassword = (field: keyof PasswordVisibility) => {
    setShowPassword((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  const handleSubmit = async () => {
    const userId = user?.id || user?._id;

    if (!userId) {
      toast.error("User information not found");
      return;
    }

    if (!adminFormValues.currentPassword || !adminFormValues.newPassword) {
      toast.error("Please fill in all required fields");
      return;
    }

    if (adminFormValues.newPassword !== adminFormValues.confirmPassword) {
      toast.error("New password and confirmation do not match");
      return;
    }

    if (adminFormValues.newPassword === adminFormValues.currentPassword) {
      toast.error("New password must be different from current password");
      return;
    }

    try {
      await changePassword({
        id: userId,
        values: {
          password: adminFormValues.currentPassword,
          newPassword: adminFormValues.newPassword,
          confirmPassword: adminFormValues.confirmPassword,
        },
      }).unwrap();

      toast.success("Password updated successfully");
      setAdminFormValues({ currentPassword: "", newPassword: "", confirmPassword: "" });
      setShowPassword({ current: false, new: false, confirm: false });
    } catch (error) {
      console.error("Password update failed", error);
      toast.error("Failed to update password");
    }
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-foreground">Change Password</h1>
        <p className="text-muted-foreground">Update your account credentials</p>
      </div>

      <Card className="w-1/2">
        <CardHeader>
          <CardTitle>Update Account Password</CardTitle>
        </CardHeader>
        <CardContent className="" >
          <div className="grid grid-cols-1 gap-3">
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="currentPassword">Current Password</Label>
                <div className="relative">
                  <Input
                    id="currentPassword"
                    name="currentPassword"
                    type={showPassword.current ? "text" : "password"}
                    value={adminFormValues.currentPassword}
                    onChange={handleAdminChange}
                    className="bg-background border-border w-full pr-10"
                  />
                  <button
                    type="button"
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                    onClick={() => togglePassword("current")}
                  >
                    {showPassword.current ? <EyeOff size={18} /> : <Eye size={18} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="newPassword">New Password</Label>
              <div className="relative">
                <Input
                  id="newPassword"
                  name="newPassword"
                  type={showPassword.new ? "text" : "password"}
                  value={adminFormValues.newPassword}
                  onChange={handleAdminChange}
                  className="bg-background border-border w-full pr-10"
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => togglePassword("new")}
                >
                  {showPassword.new ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="confirmPassword">Confirm New Password</Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  name="confirmPassword"
                  type={showPassword.confirm ? "text" : "password"}
                  value={adminFormValues.confirmPassword}
                  onChange={handleAdminChange}
                  className="bg-background border-border w-full pr-10"
                />
                <button
                  type="button"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-muted-foreground"
                  onClick={() => togglePassword("confirm")}
                >
                  {showPassword.confirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
            </div>

            <div className="flex justify-end pt-2">
              <Button
                disabled={isLoading}
                onClick={handleSubmit}
                className="bg-gradient-primary hover:opacity-90 text-white flex items-center gap-2"
              >
                {isLoading ? (
                   "Updating"
                ) : (
                  <>
                    <Save className="h-4 w-4" />
                     Update Account
                  </>
                )}
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
