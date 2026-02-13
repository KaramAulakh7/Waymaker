import { useEffect, useState } from "react";
import { Button } from "../../components/ui/button";
import { Input } from "../../components/ui/input";
import { Label } from "../../components/ui/label";
import { Card, CardContent, CardHeader, CardTitle } from "../../components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "../../components/ui/avatar";
import { Separator } from "../../components/ui/separator";
import { ScrollArea } from "../../components/ui/scroll-area";
import { Badge } from "../../components/ui/badge";
import { User, Mail, Phone, Calendar, MapPin, Shield } from "lucide-react";
import { toast } from "sonner";
import { useSelector } from "react-redux";
import { format } from "date-fns";
import CountryCodePicker from "../../components/common/CountryCodePicker";
import { CapitalFirstLetter } from "../../lib/utils";
import {
  useGetUserByIdQuery,
  useUpdateUserMutation,
} from "../../Service/userService";

export default function Profile() {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    fullName: "",
    email: "",
    phone: "",
  });
  const [ccCode, setCCCode] = useState("");
  const [ISOCode, setISOCode] = useState("");

  const getUser = useSelector((state: any) => state.auth.user);

  const {
    data: userData,
    isLoading: isUserLoading,
    isError,
    refetch: refetchUser,
  } = useGetUserByIdQuery(getUser?.id, {
    skip: !getUser?.id,
  });

  const user = userData?.data;

  const [updateUser] = useUpdateUserMutation();

  useEffect(() => {
    if (userData && user) {
      setProfileData({
        fullName: user.fullName || user.name || "",
        email: user.email || "",
        phone: user.phone || "",
      });
      if (user.countryCode) {
        setCCCode(user.countryCode);
      }
    }
  }, [userData, user]);

  const handleSave = async () => {
    try {
      if (!user?.id) {
        toast.error("User ID not found");
        return;
      }

      const normalizedName = profileData.fullName?.trim() || "";

      const updatedData = {
        ...profileData,
        fullName: normalizedName,
        name: normalizedName,
        countryCode: ccCode,
        ISOCode,
        updatedAt: new Date().toISOString()
      };

      await updateUser({ id: user.id, values: updatedData }).unwrap();
      await refetchUser();
      toast.success("Profile Updated Successfully");
      setIsEditing(false);
    } catch (error) {
      console.error("Update failed", error);
      toast.error("Failed to update profile");
    }
  };

  const handleInputChange = (field: string, value: string) => {
    setProfileData((prev) => ({ ...prev, [field]: value }));
  };

  if (isUserLoading) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary mx-auto mb-4"></div>
          <p className="text-muted-foreground">Loading profile...</p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex items-center justify-center h-full">
        <div className="text-center">
          <p className="text-destructive mb-4">Failed to load profile</p>
          <Button onClick={() => refetchUser()}>Retry</Button>
        </div>
      </div>
    );
  }

  return (
    <ScrollArea className="h-full">
      <div className=" mx-auto p-6 space-y-6">
        <div>
          <h1 className="text-3xl font-bold text-foreground"> Profile</h1>
          <p className="text-muted-foreground">
             Manage your account information
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Profile Overview */}
          <Card className="lg:col-span-1">
            <CardHeader className="text-center">
              <Avatar className="w-24 h-24 mx-auto">
                <AvatarImage src={user?.imgUrl} alt="Profile" />
                <AvatarFallback className="text-lg">
                  {user?.fullName?.charAt(0)?.toUpperCase()}
                </AvatarFallback>
              </Avatar>
              <CardTitle className="text-xl">
                {CapitalFirstLetter(user?.fullName)}
              </CardTitle>
              <Badge variant="secondary" className="w-fit mx-auto">
                <Shield className="w-3 h-3 mr-1" />
                {CapitalFirstLetter(user?.role)}
              </Badge>
            </CardHeader>
            <CardContent className=" space-y-4">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4" />
                {user?.email || "--"}
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Phone className="w-4 h-4" />
                {ccCode && user?.phone
                  ? `${ccCode} ${user.phone
                    .replace(new RegExp(`^${ccCode.replace("+", "")}`), "")
                    .trim()}`
                  : user?.phone || "--"}
              </div>

              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="w-4 h-4" />
                 Joined{" "}
                {user?.createdAt
                  ? format(new Date(user.createdAt), "yyyy, MMM d")
                  : "--"}
              </div>
            </CardContent>
          </Card>

          {/* Profile Details */}
          <Card className="lg:col-span-2">
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle>  Personal Information</CardTitle>
              <Button
                variant={isEditing ? "default" : "outline"}
                onClick={isEditing ? handleSave : () => setIsEditing(true)}>
                {isEditing ? ("Save Changes") : ("Edit Profile")}
              </Button>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 ">
                <div className="space-y-2">
                  <Label htmlFor="firstName">Full Name</Label>
                  <Input
                    id="fullName"
                    value={profileData.fullName}
                    onChange={(e) =>
                      handleInputChange("fullName", e.target.value)
                    }
                    disabled={!isEditing}
                  />
                </div>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    value={profileData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    disabled={!isEditing}
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="phone"> Phone Number</Label>
                  <CountryCodePicker
                    phone={profileData.phone}
                    countryCode={ccCode}
                    setPhone={(value) => handleInputChange("phone", value)}
                    setCountryCode={setCCCode}
                    setISOCode={setISOCode}
                    disabled={!isEditing}
                    labelClassName={`absolute -top-2 left-3 bg-background px-1 inline-block z-10 text-xs font-medium text-gray-500`}
                  />
                </div>
              </div>

              {isEditing && (
                <div className="flex gap-2 pt-4">
                  <Button onClick={handleSave}> Save Changes</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                     Cancel
                  </Button>
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </ScrollArea>
  );
}
