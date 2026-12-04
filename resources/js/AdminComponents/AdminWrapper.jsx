// import React, { useState } from "react";
// import AdminNavBar from "./AdminNavBar";
// import AdminSideBar from "./AdminSideBar";

// const AdminWrapper = ({ children }) => {
//     const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
//     const [collapsed, setCollapsed] = useState(false);

//     const toggleMobileSidebar = () => {
//         setIsMobileSidebarOpen(!isMobileSidebarOpen);
//     };

//     return (
//         <div className="min-h-screen bg-gray-50">
//             {/* Navbar */}
//             <AdminNavBar onMenuToggle={toggleMobileSidebar} />

//             <div className="flex">
//                 {/* Sidebar */}
//                 <AdminSideBar
//                     isMobileOpen={isMobileSidebarOpen}
//                     onMobileToggle={toggleMobileSidebar}
//                     collapsed={collapsed}
//                     setCollapsed={setCollapsed}
//                 />

//                 {/* Main Content */}
//                 <main
//                     className={`py-4 md:py-6 w-full px-4 md:px-6 lg:px-12 mt-16 md:mt-0 pt-8 md:pt-24 lg:pt-28 transition-all duration-300 ${
//                         collapsed ? "lg:ml-20" : "lg:ml-64"
//                     }`}
//                 >
//                     {children}
//                 </main>
//             </div>
//         </div>
//     );
// };

// export default AdminWrapper;

import React, { useState } from "react";
import AdminNavBar from "./AdminNavBar";
import AdminSideBar from "./AdminSideBar";

const AdminWrapper = ({ children }) => {
    const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
    const [collapsed, setCollapsed] = useState(false);

    const toggleMobileSidebar = () => {
        setIsMobileSidebarOpen((prev) => !prev);
    };

    return (
        <div className="min-h-screen bg-[#F2F5F4] text-slate-800">
            <AdminSideBar
                isMobileOpen={isMobileSidebarOpen}
                onMobileToggle={toggleMobileSidebar}
                collapsed={collapsed}
                setCollapsed={setCollapsed}
            />

            {/* Everything to the right of the sidebar shares one offset */}
            <div
                className={`min-h-screen transition-[margin] duration-300 ease-in-out ${
                    collapsed ? "lg:ml-[76px]" : "lg:ml-64"
                }`}
            >
                <AdminNavBar
                    onMenuToggle={toggleMobileSidebar}
                    collapsed={collapsed}
                />

                <main className="px-4 pb-10 pt-24 md:px-6 lg:px-10">
                    <div className="mx-auto w-full">{children}</div>
                </main>
            </div>
        </div>
    );
};

export default AdminWrapper;
