// import React, { useState, useEffect } from "react";
// import {
//     Home,
//     LogOut,
//     X,
//     Activity,
//     Mountain,
//     Map,
//     Menu,
//     ChevronDown,
//     ChevronRight,
//     Logs,
//     User,
//     Folder,
//     FolderTree,
//     DoorClosed,
// } from "lucide-react";
// import { Link, usePage } from "@inertiajs/react";
// import axios from "axios";

// const AdminSideBar = ({
//     isMobileOpen,
//     onMobileToggle,
//     collapsed,
//     setCollapsed,
// }) => {
//     const user = usePage().props.auth.user;
//     const [toursOpen, setToursOpen] = useState(false);
//     const [trekkingOpen, setTrekkingOpen] = useState(false);
//     const [pagesOpen, setPagesOpen] = useState(false);
//     const imgurl = import.meta.env.VITE_IMAGE_PATH;
//     const { url } = usePage();

//     const colors = [
//         "bg-red-100 text-red-700",
//         "bg-green-100 text-green-700",
//         "bg-blue-100 text-blue-700",
//         "bg-purple-100 text-purple-700",
//         "bg-yellow-100 text-yellow-700",
//         "bg-pink-100 text-pink-700",
//         "bg-indigo-100 text-indigo-700",
//         "bg-teal-100 text-teal-700",
//     ];

//     // Function to get initials from name
//     const getInitials = (name) => {
//         if (!name) return "?";
//         const parts = name.trim().split(" ");
//         if (parts.length >= 2) {
//             return (
//                 parts[0].charAt(0).toUpperCase() +
//                 parts[parts.length - 1].charAt(0).toUpperCase()
//             );
//         }
//         return parts[0].charAt(0).toUpperCase();
//     };

//     // Deterministic color class for initials based on name's first character
//     const getColorClass = (name) => {
//         if (!name) return colors[Math.floor(Math.random() * colors.length)];
//         return colors[name.charCodeAt(0) % colors.length];
//     };

//     const handleLogout = () => {
//         axios
//             .post(route("logout"))
//             .then((response) => {
//                 if (response.data.redirect) {
//                     window.location.href = response.data.redirect;
//                 } else {
//                     window.location.href = "/login";
//                 }
//             })
//             .catch((error) => {
//                 console.error("logout error:", error);
//                 console.error("Failed to logout. Please try again.");
//             });
//     };

//     // Check if a link is active
//     const isActive = (path) => {
//         return url === path || url.startsWith(path + "/");
//     };

//     const toggleCollapse = () => {
//         setCollapsed(!collapsed);
//     };

//     useEffect(() => {
//         if (collapsed) {
//             setToursOpen(false);
//             setTrekkingOpen(false);
//             setPagesOpen(false);
//         }
//     }, [collapsed]);

//     return (
//         <div>
//             {isMobileOpen && (
//                 <div
//                     className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
//                     onClick={onMobileToggle}
//                 />
//             )}

//             <div
//                 className={`
//                     fixed top-0 left-0 h-screen bg-slate-50 text-slate-800 flex flex-col shadow-xl transform transition-all duration-300 ease-in-out z-50
//                     ${collapsed ? "w-[5%]" : "w-[85%] md:w-[30%] lg:w-[18%]"}
//                     ${
//                         isMobileOpen
//                             ? "translate-x-0"
//                             : "-translate-x-full lg:translate-x-0"
//                     }
//                 `}
//             >
//                 <div className="flex h-20 items-center justify-between p-1 border-b border-gray-200 relative">
//                     {!collapsed && (
//                         <div className="flex items-center gap-2 flex-1 pr-10">
//                             <img
//                                 src="/logo.png"
//                                 alt="logo"
//                                 className="w-28 h-20 border border-yellow-400  object-cover"
//                             />
//                         </div>
//                     )}

//                     <button
//                         onClick={onMobileToggle}
//                         className="lg:hidden p-1 rounded-md hover:bg-gray-200 transition-colors"
//                         aria-label="Close sidebar"
//                     >
//                         <X className="w-5 h-5" />
//                     </button>

//                     <button
//                         onClick={toggleCollapse}
//                         className="hidden lg:block absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-md hover:bg-gray-200 transition-colors"
//                         aria-label={
//                             collapsed ? "Expand sidebar" : "Collapse sidebar"
//                         }
//                     >
//                         <Menu className="w-5 h-5" />
//                     </button>
//                 </div>

//                 <nav className="flex-1 px-2 md:px-4 flex flex-col gap-2 mt-4 overflow-y-auto">
//                     <Link
//                         href="/home"
//                         className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                             isActive("/home")
//                                 ? "bg-gray-400 text-white  border-gray-600"
//                                 : "hover:bg-gray-100"
//                         }`}
//                         onClick={() =>
//                             window.innerWidth < 1024 && onMobileToggle()
//                         }
//                         title="Home"
//                     >
//                         <Home
//                             size={18}
//                             className="md:w-5 md:h-5 flex-shrink-0"
//                         />
//                         {!collapsed && (
//                             <span className="font-medium">Home</span>
//                         )}
//                     </Link>

//                     {/*Category*/}
//                     {/* <Link
//                         href="/banner"
//                         className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                             isActive('/banner') 
//                                 ? "bg-gray-400 text-white  border-gray-600" 
//                                 : "hover:bg-gray-100"
//                         }`}
//                         onClick={() =>
//                             window.innerWidth < 1024 && onMobileToggle()
//                         }
//                         title="Banner"
//                     >
//                         <Folder
//                             size={18}
//                             className="md:w-5 md:h-5 flex-shrink-0"
//                         />
//                         {!collapsed && (
//                             <span className="font-medium">Banner</span>
//                         )}
//                     </Link> */}

//                     {/*Pages - Updated with dropdown */}
//                     <div className="flex flex-col relative group">
//                         <button
//                             onClick={() => setPagesOpen(!pagesOpen)}
//                             className={`flex items-center justify-between px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                                 isActive("/pages") ||
//                                 isActive("/page-categories")
//                                     ? "bg-gray-400 text-white border-gray-600"
//                                     : "hover:bg-gray-100"
//                             }`}
//                             title="Pages"
//                         >
//                             <div className="flex items-center gap-3">
//                                 <Map
//                                     size={18}
//                                     className="md:w-5 md:h-5 flex-shrink-0"
//                                 />
//                                 {!collapsed && (
//                                     <span className="font-medium">Pages</span>
//                                 )}
//                             </div>
//                             {!collapsed &&
//                                 (pagesOpen ? (
//                                     <ChevronDown className="w-4 h-4" />
//                                 ) : (
//                                     <ChevronRight className="w-4 h-4" />
//                                 ))}
//                         </button>

//                         {/* Submenu for expanded state */}
//                         {pagesOpen && !collapsed && (
//                             <div className="ml-6 mt-1 flex flex-col gap-1">
//                                 <Link
//                                     href="/about-us"
//                                     className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
//                                         isActive("/about-us")
//                                             ? "bg-gray-300 text-gray-800"
//                                             : "hover:bg-gray-100"
//                                     }`}
//                                     onClick={() =>
//                                         window.innerWidth < 1024 &&
//                                         onMobileToggle()
//                                     }
//                                 >
//                                     <span>About Us</span>
//                                 </Link>
//                                 <Link
//                                     href="/gallery"
//                                     className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
//                                         isActive("/gallery")
//                                             ? "bg-gray-300 text-gray-800"
//                                             : "hover:bg-gray-100"
//                                     }`}
//                                     onClick={() =>
//                                         window.innerWidth < 1024 &&
//                                         onMobileToggle()
//                                     }
//                                 >
//                                     <span>Gallery</span>
//                                 </Link>
//                                 <Link
//                                     href="/testimonial"
//                                     className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
//                                         isActive("/testimonial")
//                                             ? "bg-gray-300 text-gray-800"
//                                             : "hover:bg-gray-100"
//                                     }`}
//                                     onClick={() =>
//                                         window.innerWidth < 1024 &&
//                                         onMobileToggle()
//                                     }
//                                 >
//                                     <span>Testimonial</span>
//                                 </Link>
//                                 <Link
//                                     href="/facility"
//                                     className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
//                                         isActive("/facility")
//                                             ? "bg-gray-300 text-gray-800"
//                                             : "hover:bg-gray-100"
//                                     }`}
//                                     onClick={() =>
//                                         window.innerWidth < 1024 &&
//                                         onMobileToggle()
//                                     }
//                                 >
//                                     <span>Facility</span>
//                                 </Link>
//                             </div>
//                         )}
//                         {collapsed && (
//                             <div className="fixed left-full ml-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
//                                 <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[160px] ">
//                                     <div className="px-3 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
//                                         Pages
//                                     </div>
//                                     <Link
//                                         href="/about-us"
//                                         className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
//                                             isActive("/about-us")
//                                                 ? "bg-gray-100 text-gray-800"
//                                                 : "hover:bg-gray-50"
//                                         }`}
//                                         onClick={() =>
//                                             window.innerWidth < 1024 &&
//                                             onMobileToggle()
//                                         }
//                                     >
//                                         <span>About Us</span>
//                                     </Link>
//                                     <Link
//                                         href="/gallery"
//                                         className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
//                                             isActive("/gallery")
//                                                 ? "bg-gray-100 text-gray-800"
//                                                 : "hover:bg-gray-50"
//                                         }`}
//                                         onClick={() =>
//                                             window.innerWidth < 1024 &&
//                                             onMobileToggle()
//                                         }
//                                     >
//                                         <span>Gallery</span>
//                                     </Link>
//                                     <Link
//                                         href="/testimonial"
//                                         className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
//                                             isActive("/testimonial")
//                                                 ? "bg-gray-100 text-gray-800"
//                                                 : "hover:bg-gray-50"
//                                         }`}
//                                         onClick={() =>
//                                             window.innerWidth < 1024 &&
//                                             onMobileToggle()
//                                         }
//                                     >
//                                         <span>Testimonial</span>
//                                     </Link>
//                                     <Link
//                                         href="/facility"
//                                         className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
//                                             isActive("/facility")
//                                                 ? "bg-gray-100 text-gray-800"
//                                                 : "hover:bg-gray-50"
//                                         }`}
//                                         onClick={() =>
//                                             window.innerWidth < 1024 &&
//                                             onMobileToggle()
//                                         }
//                                     >
//                                         <span>Facility</span>
//                                     </Link>
//                                 </div>
//                             </div>
//                         )}
//                     </div>

//                     {/*Room*/}
//                     <Link
//                         href="/room"
//                         className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                             isActive("/room")
//                                 ? "bg-gray-400 text-white  border-gray-600"
//                                 : "hover:bg-gray-100"
//                         }`}
//                         onClick={() =>
//                             window.innerWidth < 1024 && onMobileToggle()
//                         }
//                         title="Room"
//                     >
//                         <DoorClosed
//                             size={18}
//                             className="md:w-5 md:h-5 flex-shrink-0"
//                         />
//                         {!collapsed && (
//                             <span className="font-medium">Room</span>
//                         )}
//                     </Link>

//                     {/*User */}
//                     <Link
//                         href="/user"
//                         className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                             isActive("/user")
//                                 ? "bg-gray-400 text-white  border-gray-600"
//                                 : "hover:bg-gray-100"
//                         }`}
//                         onClick={() =>
//                             window.innerWidth < 1024 && onMobileToggle()
//                         }
//                         title="User Management"
//                     >
//                         <User
//                             size={18}
//                             className="md:w-5 md:h-5 flex-shrink-0"
//                         />
//                         {!collapsed && (
//                             <span className="font-medium">User Management</span>
//                         )}
//                     </Link>
//                     {/* Logs */}
//                     <Link
//                         href="/log"
//                         className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
//                             isActive("/log")
//                                 ? "bg-gray-400 text-white  border-gray-600"
//                                 : "hover:bg-gray-100"
//                         }`}
//                         onClick={() =>
//                             window.innerWidth < 1024 && onMobileToggle()
//                         }
//                         title="Logs"
//                     >
//                         <Logs
//                             size={18}
//                             className="md:w-5 md:h-5 flex-shrink-0"
//                         />
//                         {!collapsed && (
//                             <span className="font-medium">Logs</span>
//                         )}
//                     </Link>
//                 </nav>

//                 {/* <div className="p-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-slate-50">
//                     {!collapsed ? (
//                         <>
//                             <div className="flex items-center space-x-3 mb-4 p-3 bg-white rounded-xl shadow-sm">
//                                 <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
//                                     {user?.image ? (
//                                         <img
//                                             src={`${imgurl}/${user.image}`}
//                                             alt={user.name}
//                                             className="w-full h-full object-cover"
//                                         />
//                                     ) : (
//                                         <div
//                                             className={`w-full h-full flex items-center justify-center rounded-full ${getColorClass(
//                                                 user?.name
//                                             )}`}
//                                         >
//                                             <span className="font-bold text-sm">
//                                                 {getInitials(user?.name)}
//                                             </span>
//                                         </div>
//                                     )}
//                                 </div>
//                                 <div className="flex-1 min-w-0">
//                                     <p className="text-sm font-semibold text-slate-800 truncate">
//                                         {user?.name || "Admin"}
//                                     </p>
//                                     <p className="text-xs text-slate-500 truncate">
//                                         {user?.email || "admin@example.com"}
//                                     </p>
//                                 </div>
//                             </div>

//                             <button
//                                 onClick={handleLogout}
//                                 className="flex items-center justify-center space-x-3 p-3 rounded-xl w-full
//                                          bg-gradient-to-r from-red-500 to-red-600 text-white
//                                          hover:from-red-600 hover:to-red-700 transition-all duration-200
//                                          transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
//                             >
//                                 <LogOut className="w-4 h-4 flex-shrink-0" />
//                                 <span className="font-medium text-sm">
//                                     Sign Out
//                                 </span>
//                             </button>
//                         </>
//                     ) : (
//                         <div className="flex flex-col items-center space-y-4">
//                             <div
//                                 className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${getColorClass(
//                                     user?.name
//                                 )}`}
//                             >
//                                 {user?.image ? (
//                                     <img
//                                         src={`${imgurl}/${user.image}`}
//                                         alt={user.name}
//                                         className="w-full h-full object-cover rounded-full"
//                                     />
//                                 ) : (
//                                     <span className="text-white text-sm font-bold">
//                                         {getInitials(user?.name)}
//                                     </span>
//                                 )}
//                             </div>
//                             <button
//                                 onClick={handleLogout}
//                                 className="flex items-center justify-center p-3 rounded-xl w-full
//                                          bg-gradient-to-r from-red-500 to-red-600 text-white
//                                          hover:from-red-600 hover:to-red-700 transition-all duration-200
//                                          transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
//                                 title="Sign Out"
//                             >
//                                 <LogOut className="w-4 h-4" />
//                             </button>
//                         </div>
//                     )}
//                 </div> */}
//             </div>
//         </div>
//     );
// };

// export default AdminSideBar;


import React, { useState, useEffect } from "react";
import {
    Home,
    LayoutDashboard,
    FileText,
    Briefcase,
    ClipboardList,
    Compass,
    CalendarDays,
    DoorClosed,
    Users,
    ScrollText,
    ChevronDown,
    X,
    PanelLeftClose,
    PanelLeftOpen,
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";

/**
 * Navigation config — add or reorder items here, the markup below stays the same.
 * type "link"  → single link
 * type "group" → expandable parent with children
 */
const NAV_SECTIONS = [
    {
        label: "Content",
        items: [
            // { type: "link", label: "Home", href: "/home", icon: Home },
            {
                type: "link",
                label: "Dashboard",
                href: "/",
                icon: LayoutDashboard,
            },
             {
                type: "link",
                label: "Home About Us",
                href: "/home-about-us",
                icon: FileText,
            },
            // {
            //     type: "group",
            //     key: "pages",
            //     label: "Pages",
            //     icon: FileText,
            //     children: [
            //         { label: "About Us", href: "/about-us" },
            //         { label: "Gallery", href: "/gallery" },
            //         { label: "Testimonial", href: "/testimonial" },
            //         { label: "Facility", href: "/facility" },
            //     ],
            // },

             {
                type: "group",
                key: "pages",
                label: "Pages",
                icon: FileText,
                children: [
                    { label: "About Us", href: "/about-us" },
                    { label: "Careers", href: "/carrers" },
                    { label: "Recreation", href: "/experiences" },
                    { label: "Events", href: "/events-and-conferences" },
                    {label: "Room", href: "/room" },
                ],
            },
            // {
            //     type: "link",
            //     label: "Careers",
            //     href: "/carrers",
            //     icon: Briefcase,
            // },
            {
                type: "link",
                label: "Careers Form",
                href: "/carrers-form",
                icon: ClipboardList,
            },
            // {
            //     type: "link",
            //     label: "Recreation",
            //     href: "/experiences",
            //     icon: Compass,
            // },
            // {
            //     type: "link",
            //     label: "Events",
            //     href: "/events-and-conferences",
            //     icon: CalendarDays,
            // },
            // { type: "link", label: "Room", href: "/room", icon: DoorClosed },
        ],
    },
    {
        label: "Manage",
        items: [
            {
                type: "link",
                label: "User Management",
                href: "/user",
                icon: Users,
            },
            { type: "link", label: "Logs", href: "/log", icon: ScrollText },
        ],
    },
];

const AdminSideBar = ({
    isMobileOpen,
    onMobileToggle,
    collapsed,
    setCollapsed,
}) => {
    const { url } = usePage();
    const [openGroup, setOpenGroup] = useState(null);

    // Ignore query strings so /room?page=2 still highlights Room
    const currentPath = url.split("?")[0];
    const isActive = (path) =>
        currentPath === path || currentPath.startsWith(path + "/");

    // On desktop-collapsed, text is hidden. On mobile the drawer is always full width.
    const hideWhenCollapsed = collapsed ? "lg:hidden" : "";

    const closeOnMobile = () => {
        if (window.innerWidth < 1024) onMobileToggle();
    };

    // Open the group that contains the current page; close all while collapsed
    useEffect(() => {
        if (collapsed) {
            setOpenGroup(null);
            return;
        }
        for (const section of NAV_SECTIONS) {
            for (const item of section.items) {
                if (
                    item.type === "group" &&
                    item.children.some((child) => isActive(child.href))
                ) {
                    setOpenGroup(item.key);
                    return;
                }
            }
        }
    }, [collapsed, currentPath]);

    const itemBase =
        "relative flex h-10 w-full items-center gap-3 rounded-lg px-3 text-sm font-medium transition-colors duration-150 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400";
    const itemActive = "bg-white/10 text-white";
    const itemIdle = "text-emerald-50/70 hover:bg-white/5 hover:text-white";

    const ActiveBar = () => (
        <span className="absolute -left-3 bottom-2 top-2 w-1 rounded-r-full bg-amber-400" />
    );

    const Tooltip = ({ children }) =>
        collapsed ? (
            <span className="pointer-events-none absolute left-full z-50 ml-3 hidden whitespace-nowrap rounded-md bg-slate-900 px-2.5 py-1.5 text-xs font-medium text-white shadow-lg lg:group-hover/item:block">
                {children}
            </span>
        ) : null;

    const renderLink = (item) => {
        const Icon = item.icon;
        const active = isActive(item.href);
        return (
            <Link
                key={item.href}
                href={item.href}
                onClick={closeOnMobile}
                title={collapsed ? undefined : item.label}
                className={`group/item ${itemBase} ${
                    active ? itemActive : itemIdle
                }`}
                aria-current={active ? "page" : undefined}
            >
                {active && <ActiveBar />}
                <Icon size={18} className="flex-shrink-0" />
                <span className={`truncate ${hideWhenCollapsed}`}>
                    {item.label}
                </span>
                <Tooltip>{item.label}</Tooltip>
            </Link>
        );
    };

    const renderGroup = (item) => {
        const Icon = item.icon;
        const isOpen = openGroup === item.key;
        const groupActive = item.children.some((child) =>
            isActive(child.href),
        );

        return (
            <div key={item.key} className="group/flyout relative">
                <button
                    type="button"
                    onClick={() => setOpenGroup(isOpen ? null : item.key)}
                    aria-expanded={isOpen}
                    className={`${itemBase} justify-between ${
                        groupActive ? itemActive : itemIdle
                    }`}
                >
                    {groupActive && <ActiveBar />}
                    <span className="flex items-center gap-3">
                        <Icon size={18} className="flex-shrink-0" />
                        <span className={hideWhenCollapsed}>{item.label}</span>
                    </span>
                    <ChevronDown
                        size={16}
                        className={`transition-transform duration-200 ${
                            isOpen ? "rotate-180" : ""
                        } ${hideWhenCollapsed}`}
                    />
                </button>

                {/* Expanded submenu */}
                <div
                    className={`grid transition-all duration-200 ease-in-out ${hideWhenCollapsed} ${
                        isOpen
                            ? "grid-rows-[1fr] opacity-100"
                            : "grid-rows-[0fr] opacity-0"
                    }`}
                >
                    <div className="overflow-hidden">
                        <div className="ml-[21px] mt-1 flex flex-col gap-0.5 border-l border-white/10 pl-3">
                            {item.children.map((child) => {
                                const active = isActive(child.href);
                                return (
                                    <Link
                                        key={child.href}
                                        href={child.href}
                                        onClick={closeOnMobile}
                                        tabIndex={isOpen ? 0 : -1}
                                        className={`rounded-md px-3 py-2 text-sm transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400 ${
                                            active
                                                ? "bg-white/10 font-medium text-amber-300"
                                                : "text-emerald-50/60 hover:bg-white/5 hover:text-white"
                                        }`}
                                    >
                                        {child.label}
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Hover flyout while the sidebar is collapsed (desktop) */}
                {collapsed && (
                    <div className="absolute left-full top-0 z-50 hidden pl-3 lg:group-hover/flyout:block">
                        <div className="min-w-[180px] rounded-xl bg-white py-2 shadow-xl ring-1 ring-slate-200">
                            <p className="px-4 pb-2 pt-1 text-sm font-semibold text-slate-900">
                                {item.label}
                            </p>
                            {item.children.map((child) => (
                                <Link
                                    key={child.href}
                                    href={child.href}
                                    className={`block px-4 py-2 text-sm transition-colors ${
                                        isActive(child.href)
                                            ? "bg-amber-50 font-medium text-amber-800"
                                            : "text-slate-600 hover:bg-slate-50"
                                    }`}
                                >
                                    {child.label}
                                </Link>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        );
    };

    return (
        <>
            {/* Mobile backdrop */}
            <div
                className={`fixed inset-0 z-40 bg-slate-900/50 backdrop-blur-sm transition-opacity duration-300 lg:hidden ${
                    isMobileOpen
                        ? "opacity-100"
                        : "pointer-events-none opacity-0"
                }`}
                onClick={onMobileToggle}
                aria-hidden="true"
            />

            <aside
                className={`fixed left-0 top-0 z-50 flex h-screen w-72 max-w-[85vw] flex-col bg-[#0F2A27] text-white shadow-2xl transition-all duration-300 ease-in-out ${
                    collapsed ? "lg:w-[76px]" : "lg:w-64"
                } ${
                    isMobileOpen
                        ? "translate-x-0"
                        : "-translate-x-full lg:translate-x-0"
                }`}
                aria-label="Sidebar"
            >
                {/* Brand */}
                <div className="flex h-16 flex-shrink-0 items-center justify-between border-b border-white/10 px-4">
                    <Link
                        href="/"
                        className={`flex items-center gap-3 ${
                            collapsed ? "lg:mx-auto" : ""
                        }`}
                        onClick={closeOnMobile}
                    >
                        <img
                            src="/Images/logo4.png"
                            alt="logo"
                            className="h-10 w-full bg-white object-contain"
                        />
                    </Link>

                    <button
                        onClick={onMobileToggle}
                        className="rounded-md p-1.5 text-emerald-50/70 transition-colors hover:bg-white/10 hover:text-white lg:hidden"
                        aria-label="Close sidebar"
                    >
                        <X className="h-5 w-5" />
                    </button>
                </div>

                {/* Navigation — overflow must be visible when collapsed so flyouts/tooltips can escape */}
                <nav
                    className={`flex flex-1 flex-col gap-5 px-3 py-5 ${
                        collapsed
                            ? "lg:overflow-visible overflow-y-auto"
                            : "overflow-y-auto"
                    }`}
                >
                    {NAV_SECTIONS.map((section, index) => (
                        <div key={section.label} className="flex flex-col gap-1">
                            {/* Section heading, or a divider when collapsed */}
                            <p
                                className={`mb-1 px-3 text-xs font-medium text-emerald-100/40 ${hideWhenCollapsed}`}
                            >
                                {section.label}
                            </p>
                            {collapsed && index > 0 && (
                                <div className="mx-3 mb-2 hidden border-t border-white/10 lg:block" />
                            )}

                            {section.items.map((item) =>
                                item.type === "group"
                                    ? renderGroup(item)
                                    : renderLink(item),
                            )}
                        </div>
                    ))}
                </nav>

                {/* Collapse control (desktop only) */}
                <div className="hidden flex-shrink-0 border-t border-white/10 p-3 lg:block">
                    <button
                        onClick={() => setCollapsed(!collapsed)}
                        className={`${itemBase} ${itemIdle}`}
                        aria-label={
                            collapsed ? "Expand sidebar" : "Collapse sidebar"
                        }
                    >
                        {collapsed ? (
                            <PanelLeftOpen
                                size={18}
                                className="mx-auto flex-shrink-0"
                            />
                        ) : (
                            <>
                                <PanelLeftClose
                                    size={18}
                                    className="flex-shrink-0"
                                />
                                <span>Collapse</span>
                            </>
                        )}
                    </button>
                </div>
            </aside>
        </>
    );
};

export default AdminSideBar;
