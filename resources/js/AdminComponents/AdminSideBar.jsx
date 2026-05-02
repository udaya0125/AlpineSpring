import React, { useState, useEffect } from "react";
import {
    Home,
    LogOut,
    X,
    Activity,
    Mountain,
    Map,
    Menu,
    ChevronDown,
    ChevronRight,
    Logs,
    User,
    Folder,
    FolderTree,
    DoorClosed,
} from "lucide-react";
import { Link, usePage } from "@inertiajs/react";
import axios from "axios";

const AdminSideBar = ({
    isMobileOpen,
    onMobileToggle,
    collapsed,
    setCollapsed,
}) => {
    const user = usePage().props.auth.user;
    const [toursOpen, setToursOpen] = useState(false);
    const [trekkingOpen, setTrekkingOpen] = useState(false);
    const [pagesOpen, setPagesOpen] = useState(false);
    const imgurl = import.meta.env.VITE_IMAGE_PATH;
    const { url } = usePage();

    const colors = [
        "bg-red-100 text-red-700",
        "bg-green-100 text-green-700",
        "bg-blue-100 text-blue-700",
        "bg-purple-100 text-purple-700",
        "bg-yellow-100 text-yellow-700",
        "bg-pink-100 text-pink-700",
        "bg-indigo-100 text-indigo-700",
        "bg-teal-100 text-teal-700",
    ];

    // Function to get initials from name
    const getInitials = (name) => {
        if (!name) return "?";
        const parts = name.trim().split(" ");
        if (parts.length >= 2) {
            return (
                parts[0].charAt(0).toUpperCase() +
                parts[parts.length - 1].charAt(0).toUpperCase()
            );
        }
        return parts[0].charAt(0).toUpperCase();
    };

    // Deterministic color class for initials based on name's first character
    const getColorClass = (name) => {
        if (!name) return colors[Math.floor(Math.random() * colors.length)];
        return colors[name.charCodeAt(0) % colors.length];
    };

    const handleLogout = () => {
        axios
            .post(route("logout"))
            .then((response) => {
                if (response.data.redirect) {
                    window.location.href = response.data.redirect;
                } else {
                    window.location.href = "/login";
                }
            })
            .catch((error) => {
                console.error("logout error:", error);
                console.error("Failed to logout. Please try again.");
            });
    };

    // Check if a link is active
    const isActive = (path) => {
        return url === path || url.startsWith(path + "/");
    };

    const toggleCollapse = () => {
        setCollapsed(!collapsed);
    };

    useEffect(() => {
        if (collapsed) {
            setToursOpen(false);
            setTrekkingOpen(false);
            setPagesOpen(false);
        }
    }, [collapsed]);

    return (
        <div>
            {isMobileOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-50 z-40 lg:hidden"
                    onClick={onMobileToggle}
                />
            )}

            <div
                className={`
                    fixed top-0 left-0 h-screen bg-slate-50 text-slate-800 flex flex-col shadow-xl transform transition-all duration-300 ease-in-out z-50
                    ${collapsed ? "w-[5%]" : "w-[85%] md:w-[30%] lg:w-[18%]"}
                    ${
                        isMobileOpen
                            ? "translate-x-0"
                            : "-translate-x-full lg:translate-x-0"
                    }
                `}
            >
                <div className="flex h-20 items-center justify-between p-1 border-b border-gray-200 relative">
                    {!collapsed && (
                        <div className="flex items-center gap-2 flex-1 pr-10">
                            <img
                                src="/logo.png"
                                alt="logo"
                                className="w-28 h-20 border border-yellow-400  object-cover"
                            />
                        </div>
                    )}

                    <button
                        onClick={onMobileToggle}
                        className="lg:hidden p-1 rounded-md hover:bg-gray-200 transition-colors"
                        aria-label="Close sidebar"
                    >
                        <X className="w-5 h-5" />
                    </button>

                    <button
                        onClick={toggleCollapse}
                        className="hidden lg:block absolute right-2 top-1/2 transform -translate-y-1/2 p-1 rounded-md hover:bg-gray-200 transition-colors"
                        aria-label={
                            collapsed ? "Expand sidebar" : "Collapse sidebar"
                        }
                    >
                        <Menu className="w-5 h-5" />
                    </button>
                </div>

                <nav className="flex-1 px-2 md:px-4 flex flex-col gap-2 mt-4 overflow-y-auto">
                    <Link
                        href="/home"
                        className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                            isActive("/home")
                                ? "bg-gray-400 text-white  border-gray-600"
                                : "hover:bg-gray-100"
                        }`}
                        onClick={() =>
                            window.innerWidth < 1024 && onMobileToggle()
                        }
                        title="Home"
                    >
                        <Home
                            size={18}
                            className="md:w-5 md:h-5 flex-shrink-0"
                        />
                        {!collapsed && (
                            <span className="font-medium">Home</span>
                        )}
                    </Link>

                    {/*Category*/}
                    {/* <Link
                        href="/banner"
                        className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                            isActive('/banner') 
                                ? "bg-gray-400 text-white  border-gray-600" 
                                : "hover:bg-gray-100"
                        }`}
                        onClick={() =>
                            window.innerWidth < 1024 && onMobileToggle()
                        }
                        title="Banner"
                    >
                        <Folder
                            size={18}
                            className="md:w-5 md:h-5 flex-shrink-0"
                        />
                        {!collapsed && (
                            <span className="font-medium">Banner</span>
                        )}
                    </Link> */}

                    {/*Pages - Updated with dropdown */}
                    <div className="flex flex-col relative group">
                        <button
                            onClick={() => setPagesOpen(!pagesOpen)}
                            className={`flex items-center justify-between px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                                isActive("/pages") ||
                                isActive("/page-categories")
                                    ? "bg-gray-400 text-white border-gray-600"
                                    : "hover:bg-gray-100"
                            }`}
                            title="Pages"
                        >
                            <div className="flex items-center gap-3">
                                <Map
                                    size={18}
                                    className="md:w-5 md:h-5 flex-shrink-0"
                                />
                                {!collapsed && (
                                    <span className="font-medium">Pages</span>
                                )}
                            </div>
                            {!collapsed &&
                                (pagesOpen ? (
                                    <ChevronDown className="w-4 h-4" />
                                ) : (
                                    <ChevronRight className="w-4 h-4" />
                                ))}
                        </button>

                        {/* Submenu for expanded state */}
                        {pagesOpen && !collapsed && (
                            <div className="ml-6 mt-1 flex flex-col gap-1">
                                <Link
                                    href="/about-us"
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                                        isActive("/about-us")
                                            ? "bg-gray-300 text-gray-800"
                                            : "hover:bg-gray-100"
                                    }`}
                                    onClick={() =>
                                        window.innerWidth < 1024 &&
                                        onMobileToggle()
                                    }
                                >
                                    <span>About Us</span>
                                </Link>
                                <Link
                                    href="/gallery"
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                                        isActive("/gallery")
                                            ? "bg-gray-300 text-gray-800"
                                            : "hover:bg-gray-100"
                                    }`}
                                    onClick={() =>
                                        window.innerWidth < 1024 &&
                                        onMobileToggle()
                                    }
                                >
                                    <span>Gallery</span>
                                </Link>
                                <Link
                                    href="/testimonial"
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                                        isActive("/testimonial")
                                            ? "bg-gray-300 text-gray-800"
                                            : "hover:bg-gray-100"
                                    }`}
                                    onClick={() =>
                                        window.innerWidth < 1024 &&
                                        onMobileToggle()
                                    }
                                >
                                    <span>Testimonial</span>
                                </Link>
                                <Link
                                    href="/facility"
                                    className={`flex items-center gap-2 px-3 py-2 rounded-lg transition-all text-sm ${
                                        isActive("/facility")
                                            ? "bg-gray-300 text-gray-800"
                                            : "hover:bg-gray-100"
                                    }`}
                                    onClick={() =>
                                        window.innerWidth < 1024 &&
                                        onMobileToggle()
                                    }
                                >
                                    <span>Facility</span>
                                </Link>
                            </div>
                        )}
                        {collapsed && (
                            <div className="fixed left-full ml-1 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                                <div className="bg-white border border-gray-200 rounded-lg shadow-lg py-2 min-w-[160px] ">
                                    <div className="px-3 py-2 text-sm font-medium text-gray-900 border-b border-gray-100">
                                        Pages
                                    </div>
                                    <Link
                                        href="/about-us"
                                        className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
                                            isActive("/about-us")
                                                ? "bg-gray-100 text-gray-800"
                                                : "hover:bg-gray-50"
                                        }`}
                                        onClick={() =>
                                            window.innerWidth < 1024 &&
                                            onMobileToggle()
                                        }
                                    >
                                        <span>About Us</span>
                                    </Link>
                                    <Link
                                        href="/gallery"
                                        className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
                                            isActive("/gallery")
                                                ? "bg-gray-100 text-gray-800"
                                                : "hover:bg-gray-50"
                                        }`}
                                        onClick={() =>
                                            window.innerWidth < 1024 &&
                                            onMobileToggle()
                                        }
                                    >
                                        <span>Gallery</span>
                                    </Link>
                                    <Link
                                        href="/testimonial"
                                        className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
                                            isActive("/testimonial")
                                                ? "bg-gray-100 text-gray-800"
                                                : "hover:bg-gray-50"
                                        }`}
                                        onClick={() =>
                                            window.innerWidth < 1024 &&
                                            onMobileToggle()
                                        }
                                    >
                                        <span>Testimonial</span>
                                    </Link>
                                    <Link
                                        href="/facility"
                                        className={`flex items-center gap-2 px-3 py-2 text-sm transition-all ${
                                            isActive("/facility")
                                                ? "bg-gray-100 text-gray-800"
                                                : "hover:bg-gray-50"
                                        }`}
                                        onClick={() =>
                                            window.innerWidth < 1024 &&
                                            onMobileToggle()
                                        }
                                    >
                                        <span>Facility</span>
                                    </Link>
                                </div>
                            </div>
                        )}
                    </div>

                    {/*Room*/}
                    <Link
                        href="/room"
                        className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                            isActive("/room")
                                ? "bg-gray-400 text-white  border-gray-600"
                                : "hover:bg-gray-100"
                        }`}
                        onClick={() =>
                            window.innerWidth < 1024 && onMobileToggle()
                        }
                        title="Room"
                    >
                        <DoorClosed
                            size={18}
                            className="md:w-5 md:h-5 flex-shrink-0"
                        />
                        {!collapsed && (
                            <span className="font-medium">Room</span>
                        )}
                    </Link>

                  

                    {/*User */}
                    <Link
                        href="/user"
                        className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                            isActive('/user') 
                                ? "bg-gray-400 text-white  border-gray-600" 
                                : "hover:bg-gray-100"
                        }`}
                        onClick={() =>
                            window.innerWidth < 1024 && onMobileToggle()
                        }
                        title="User Management"
                    >
                        <User
                            size={18}
                            className="md:w-5 md:h-5 flex-shrink-0"
                        />
                        {!collapsed && (
                            <span className="font-medium">User Management</span>
                        )}
                    </Link>
                      {/* Logs */}
                    <Link
                        href="/log"
                        className={`flex items-center gap-3 px-3 py-2 md:px-3 md:py-3 rounded-xl transition-all w-full text-sm md:text-base ${
                            isActive('/log') 
                                ? "bg-gray-400 text-white  border-gray-600" 
                                : "hover:bg-gray-100"
                        }`}
                        onClick={() =>
                            window.innerWidth < 1024 && onMobileToggle()
                        }
                        title="Logs"
                    >
                        <Logs
                            size={18}
                            className="md:w-5 md:h-5 flex-shrink-0"
                        />
                        {!collapsed && (
                            <span className="font-medium">Logs</span>
                        )}
                    </Link>
                </nav>

                {/* <div className="p-4 border-t border-gray-100 bg-gradient-to-r from-gray-50 to-slate-50">
                    {!collapsed ? (
                        <>
                            <div className="flex items-center space-x-3 mb-4 p-3 bg-white rounded-xl shadow-sm">
                                <div className="w-10 h-10 rounded-full overflow-hidden flex-shrink-0">
                                    {user?.image ? (
                                        <img
                                            src={`${imgurl}/${user.image}`}
                                            alt={user.name}
                                            className="w-full h-full object-cover"
                                        />
                                    ) : (
                                        <div
                                            className={`w-full h-full flex items-center justify-center rounded-full ${getColorClass(
                                                user?.name
                                            )}`}
                                        >
                                            <span className="font-bold text-sm">
                                                {getInitials(user?.name)}
                                            </span>
                                        </div>
                                    )}
                                </div>
                                <div className="flex-1 min-w-0">
                                    <p className="text-sm font-semibold text-slate-800 truncate">
                                        {user?.name || "Admin"}
                                    </p>
                                    <p className="text-xs text-slate-500 truncate">
                                        {user?.email || "admin@example.com"}
                                    </p>
                                </div>
                            </div>

                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center space-x-3 p-3 rounded-xl w-full
                                         bg-gradient-to-r from-red-500 to-red-600 text-white
                                         hover:from-red-600 hover:to-red-700 transition-all duration-200
                                         transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                            >
                                <LogOut className="w-4 h-4 flex-shrink-0" />
                                <span className="font-medium text-sm">
                                    Sign Out
                                </span>
                            </button>
                        </>
                    ) : (
                        <div className="flex flex-col items-center space-y-4">
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center shadow-md ${getColorClass(
                                    user?.name
                                )}`}
                            >
                                {user?.image ? (
                                    <img
                                        src={`${imgurl}/${user.image}`}
                                        alt={user.name}
                                        className="w-full h-full object-cover rounded-full"
                                    />
                                ) : (
                                    <span className="text-white text-sm font-bold">
                                        {getInitials(user?.name)}
                                    </span>
                                )}
                            </div>
                            <button
                                onClick={handleLogout}
                                className="flex items-center justify-center p-3 rounded-xl w-full
                                         bg-gradient-to-r from-red-500 to-red-600 text-white
                                         hover:from-red-600 hover:to-red-700 transition-all duration-200
                                         transform hover:scale-[1.02] shadow-lg hover:shadow-xl"
                                title="Sign Out"
                            >
                                <LogOut className="w-4 h-4" />
                            </button>
                        </div>
                    )}
                </div> */}
            </div>
        </div>
    );
};

export default AdminSideBar;
