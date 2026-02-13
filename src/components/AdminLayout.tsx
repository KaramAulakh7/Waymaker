import React, { useCallback } from "react";
import { Header } from "./Header";

interface AdminLayoutProps {
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({ children }) => {
  const handleLogout = useCallback(() => {
    console.log("Admin logout");
  }, []);

  const handleNotificationClick = useCallback(() => {
    console.log("Admin notifications");
  }, []);

  return (
    <div className="min-h-screen bg-gray-50">
      <Header 
        onLogout={handleLogout}
        onNotificationClick={handleNotificationClick}
      />
      <main className="container mx-auto px-4 py-8">
        <div className="bg-white rounded-lg shadow-sm border border-gray-200 p-6">
          {children}
        </div>
      </main>
    </div>
  );
};

export default AdminLayout;
