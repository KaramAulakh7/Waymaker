import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { Button } from "./ui/button";
import {
    Home,
    Briefcase,
    FolderOpen,
    Info,
    Bell,
    LogOut,
    Menu,
    X,
    Calendar,
    MessageCircleMore,
    User,
    Lock,
} from "lucide-react";
import React, { useEffect, useRef } from "react";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { Sheet, SheetContent } from "./ui/sheet";
import type { StoreModel } from "../state/store";
import { useGetUserByIdQuery } from "../Service/userService";
import { toast } from "./ui/sonner";
import { setLogout } from "../state/slices/auth.slice";
import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuTrigger,
    DropdownMenuSeparator,
} from "../components/ui/dropdown-menu";
import { CapitalFirstLetter } from "../lib/utils";
import NotificationsDrawer from "./NotificationsDrawer";

interface HeaderProps {
    onLogout: () => void;
    onBellClick?: () => void;
    onNotificationClick: () => void;
    onProfileClick?: () => void;
    notificationCount?: number;
}

export function Header({ onLogout, onBellClick, onNotificationClick, notificationCount }: HeaderProps) {
    const navigate = useNavigate();
    const dispatch = useDispatch();
    const [profileDropdownOpen, setProfileDropdownOpen] = React.useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = React.useState(false);
    const profileRef = React.useRef<HTMLDivElement>(null);
    const mobileMenuRef = React.useRef<HTMLDivElement>(null);
    const [mobileProfileSheetOpen, setMobileProfileSheetOpen] =
        React.useState(false);
    const authUser = useSelector((state: any) => state.auth.user || null);

    const { data: userData } = useGetUserByIdQuery(authUser?.id, {
        skip: !authUser?.id,
    });


    const handleLogout = () => {
        try {
            dispatch(setLogout());
            toast.success("Logged out successfully");
            navigate("/login");
        } catch (error) {
            console.error("Logout error:", error);
            toast.error("Error during logout");
        }
    };

    const isNewMessage = useSelector(
        (state: StoreModel) => state.notify.isNewMessage
    );

    const toggleProfileDropdown = (e: React.MouseEvent) => {
        e.stopPropagation();
        setProfileDropdownOpen(!profileDropdownOpen);
    };

    const handleMobileProfileClick = () => {
        setMobileProfileSheetOpen(true);
    }

    const toggleMobileMenu = (e?: React.MouseEvent) => {
        if (e) e.stopPropagation();
        setMobileMenuOpen(!mobileMenuOpen);
    };

    const isActive = (path: string) => {
        return location.pathname === path;
    };

    useEffect(() => {
        const handleClickOutside = (event: MouseEvent) => {
            if (mobileMenuOpen && mobileMenuRef.current &&
                !mobileMenuRef.current.contains(event.target as Node)) {
                setMobileMenuOpen(false);
            }
        };

        document.addEventListener('click', handleClickOutside);
        return () => document.removeEventListener('click', handleClickOutside);
    }, [mobileMenuOpen]); 

    const user = userData?.data ?? authUser;

    const displayName =
        CapitalFirstLetter(user?.fullName || user?.name || "") || "Admin";
    const displayEmail = user?.email || "--";

    return (
        <>
            <header className="sticky top-0 z-10 bg-gradient-primary border-b border-border/20">
                <div className="mx-4 pt-2 pb-1">
                    <div className="flex items-center justify-between px-4 py-2">
                        {/* Left - Logo and Mobile Menu Button */}
                        <div className="flex items-center justify-start">
                            <div className="flex items-center">
                                <div onClick={(e) => toggleMobileMenu(e)}>
                                    <Button
                                        className="md:hidden text-white hover:text-primary-foreground/80 transition-colors"
                                    >
                                        {mobileMenuOpen ? (
                                            <X className="h-6 w-6" />
                                        ) : (
                                            <Menu className="h-5 w-5" />
                                        )}
                                    </Button>
                                </div>
                                <div className="hidden md:block p-1.5">
                                    <img
                                        src="/Waymaker.png"
                                        alt="Waymaker"
                                        className="h-10 w-10 mr-5 sm:h-14 sm:w-14"
                                    />
                                </div>
                            </div>

                            {/* Mobile Menu */}
                            {mobileMenuOpen && (
                                <div
                                    ref={mobileMenuRef}
                                    className="md:hidden absolute top-20 left-0 right-0 bg-white shadow-lg rounded-b-lg z-20"
                                >
                                    <div className="flex flex-col space-y-2 p-4">
                                        <Button
                                            className={`w-full justify-start transition-smooth ${isActive("/dashboard")
                                                ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                                : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            asChild
                                        >
                                            <Link to="/dashboard">
                                                <Home className="h-4 w-4" />
                                                <span>Home</span>
                                            </Link>
                                        </Button>
                                        <Button
                                            className={`w-full justify-start transition-smooth ${isActive("/services")
                                                ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                                : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            asChild
                                        >
                                            <Link to="/services">
                                                <Briefcase className="h-4 w-4" />
                                                <span>Services</span>
                                            </Link>
                                        </Button>
                                        <Button
                                            className={`w-full justify-start transition-smooth ${isActive("/portfolio")
                                                ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                                : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            asChild
                                        >
                                            <Link to="/portfolio">
                                                <FolderOpen className="h-4 w-4" />
                                                <span>Portfolio</span>
                                            </Link>
                                        </Button>
                                        <Button
                                            className={`w-full justify-start transition-smooth ${isActive("/about")
                                                ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                                : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                                }`}
                                            onClick={() => setMobileMenuOpen(false)}
                                            asChild
                                        >
                                            <Link to="/about">
                                                <Info className="h-4 w-4" />
                                                <span>About</span>
                                            </Link>
                                        </Button>
                                    </div>
                                </div>
                            )}

                            {/* Desktop Nav */}
                            <div className="hidden md:flex items-center space-x-6">
                                <Button
                                    className={`transition-smooth ${isActive("/dashboard")
                                        ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                        : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                        }`}
                                    asChild
                                >
                                    <Link to="/dashboard">
                                        <Home className="h-4 w-4" />
                                        <span>Home</span>
                                    </Link>
                                </Button>
                                <Button
                                    className={`transition-smooth ${isActive("/services")
                                        ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                        : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                        }`}
                                    asChild
                                >
                                    <Link to="/services">
                                        <Briefcase className="h-4 w-4" />
                                        <span>Services</span>
                                    </Link>
                                </Button>
                                <Button
                                    className={`transition-smooth ${isActive("/portfolio")
                                        ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                        : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                        }`}
                                    asChild
                                >
                                    <Link to="/portfolio">
                                        <FolderOpen className="h-4 w-4 mr-2" />
                                        <span>Portfolio</span>
                                    </Link>
                                </Button>
                                <Button
                                    className={`transition-smooth ${isActive("/bookings")
                                        ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                        : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                        }`}
                                    asChild
                                >
                                    <Link to="/bookings">
                                        <Calendar className="h-4 w-4 mr-2" />
                                        <span>Bookings</span>
                                    </Link>
                                </Button>
                                {/* <Button
                                    className={`transition-smooth ${isActive("/about")
                                        ? "text-purple-50 bg-gray-700 hover:bg-gray-800"
                                        : "text-gray-600 bg-purple-50 hover:bg-gray-200"
                                        }`}
                                    asChild
                                >
                                    <Link to="/about">
                                        <Info className="h-4 w-4 " />
                                        <span>About</span>
                                    </Link>
                                </Button> */}
                            </div>
                        </div>

                        {/* Right - Bell Icon */}
                        <div className="relative flex items-center space-x-3">
                            <button
                                className="bg-purple-50 p-2.5 rounded-md"
                                onClick={() => {
                                    onNotificationClick();
                                    if (onBellClick) onBellClick();
                                }}
                            >
                                <MessageCircleMore
                                    fill="grey"
                                    stroke="grey"
                                    className="h-5 w-5 text-gray-600"
                                />
                            </button>
                            <NotificationsDrawer>
                                <button
                                    className="bg-purple-50 p-2.5 rounded-md relative"
                                    onClick={() => {
                                        onNotificationClick();
                                        if (onBellClick) onBellClick();
                                    }}
                                >
                                    <Bell
                                        fill="grey"
                                        stroke="grey"
                                        className="h-5 w-5 text-gray-600"
                                    />
                                    {notificationCount > 0 && (
                                        <span className="absolute -top-1 -right-1 h-3 w-3 rounded-full bg-red-500 border-2 border-white"></span>
                                    )}
                                </button>
                            </NotificationsDrawer>

                            {/* Logout Button */}

                            <DropdownMenu>
                                <DropdownMenuTrigger asChild>
                                    <Button
                                        variant="default"
                                        size="sm"
                                        className="flex items-center"
                                    >
                                        <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center">
                                            <User className="h-8 w-8 text-black" />
                                        </div>
                                        <div className="">
                                            <span className="hidden md:block text-start font-medium">
                                                {/* {displayName} */} Admin
                                            </span>
                                            <span>
                                                {/* {displayEmail} */}
                                                Admin@yopmail.com
                                            </span>
                                        </div>
                                    </Button>
                                </DropdownMenuTrigger>
                                <DropdownMenuContent
                                    align="end"
                                    className="w-48 bg-white border-gray-200"
                                >
                                    <DropdownMenuItem
                                        onClick={() => navigate("/profile")}
                                        className="hover:bg-gray-50"
                                    >
                                        <User className="mr-2 h-4 w-4" />
                                        Profile
                                    </DropdownMenuItem>
                                    <DropdownMenuItem
                                        onClick={() => navigate("/change-password")}
                                        className="hover:bg-gray-50"
                                    >
                                        <Lock className="mr-2 h-4 w-4" />
                                        Change Password
                                    </DropdownMenuItem>
                                    <DropdownMenuSeparator />
                                    <DropdownMenuItem
                                        onClick={handleLogout}
                                        className="text-destructive hover:bg-destructive/10"
                                    >
                                        <LogOut className="mr-2 h-4 w-4" />
                                        Log Out
                                    </DropdownMenuItem>
                                </DropdownMenuContent>
                            </DropdownMenu>
                        </div>
                    </div>
                </div>
            </header>

            {/* Mobile Profile Sheet */}
            <Sheet
                open={mobileProfileSheetOpen}
                onOpenChange={setMobileProfileSheetOpen}
            >
                {/* <SheetContent className="w-full sm:w-[95%] z-50 sm:max-w-md p-0 overflow-y-auto">
            <ProfilePage onClose={() => setMobileProfileSheetOpen(false)} />
        </SheetContent> */}
            </Sheet>
        </>
    );
}

