import React, { useState } from "react";
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from "./ui/sheet";
import { Button } from "./ui/button";
import { X } from "lucide-react";
import { cn } from "../lib/utils";

interface Notification {
  id: string;
  description: string;
  date: string;
}

interface NotificationsDrawerProps {
  notifications?: Notification[];
  onDelete?: (id: string) => void;
  onClearAll?: () => void;
  children?: React.ReactNode;
}

const mockNotifications: Notification[] = [
  {
    id: "1",
    description: "Your appointment with Karam Singh is scheduled for 2025-12-18 at 13:00:00.",
    date: "12/04/2025, 02:21:52 PM",
  },
];



export default function NotificationsDrawer({
  notifications = mockNotifications,
  onDelete,
  onClearAll,
  children,
}: NotificationsDrawerProps) {
  const [isOpen, setIsOpen] = useState(false);

  const handleDelete = (id: string) => {
    onDelete?.(id);
  };

  const handleClearAll = () => {
    onClearAll?.();
  };

  return (
    <Sheet open={isOpen} onOpenChange={setIsOpen}>
      <SheetTrigger asChild>
        {children}
      </SheetTrigger>
      <SheetContent side="right" className="w-[400px] sm:w-[540px] rounded-l-2xl p-0 bg-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b">
          <h2 className="text-lg font-semibold">Notification</h2>
        </div>

        {/* Notifications List */}
        <div className="p-4 space-y-4">
          {notifications.length === 0 ? (
            <div className="text-center py-8 text-gray-500">
              No notifications
            </div>
          ) : (
            notifications.map((notification) => (
              <div key={notification.id} className="flex items-start gap-3">
                {/* Bullet point */}
                <div className="w-2 h-2 bg-black rounded-full mt-2 flex-shrink-0"></div>
                
                {/* Content */}
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-900 leading-relaxed">
                    {notification.description}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    {notification.date}
                  </p>
                </div>
                
                {/* Delete button */}
                <button
                  onClick={() => handleDelete(notification.id)}
                  className="p-1 hover:bg-gray-100 rounded flex-shrink-0"
                >
                  <X className="h-3 w-3 text-gray-400" />
                </button>
              </div>
            ))
          )}
        </div>
      </SheetContent>
    </Sheet>
  );
}
