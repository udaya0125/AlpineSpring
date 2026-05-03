import React, { useState } from "react";
import AdminNavBar from "./AdminNavBar";
import AdminSideBar from "./AdminSideBar";

const AdminWrapper = ({ children }) => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    const toggleMobileSidebar = () => {
        setIsMobileSidebarOpen(!isMobileSidebarOpen);
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <AdminNavBar onMenuToggle={toggleMobileSidebar} />

            <div className="flex">
                {/* Sidebar */}
                <AdminSideBar
                    isMobileOpen={isMobileSidebarOpen}
                    onMobileToggle={toggleMobileSidebar}
                    collapsed={collapsed}
                    setCollapsed={setCollapsed}
                />

                {/* Main Content */}
                <main
                    className={`py-4 md:py-6 w-full px-4 md:px-6 lg:px-12 mt-16 md:mt-0 pt-8 md:pt-24 lg:pt-28 transition-all duration-300 ${
                        collapsed ? "lg:ml-20" : "lg:ml-64"
                    }`}
                >
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminWrapper;
