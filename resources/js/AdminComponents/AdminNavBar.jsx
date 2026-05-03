import React, { useState, useRef, useEffect } from "react";
import {
    Search,
    Bell,
    User,
    Menu,
    ChevronDown,
    Settings,
    LogOut,
} from "lucide-react";
import { usePage } from "@inertiajs/react";
import axios from "axios";

const AdminNavBar = ({ onMenuToggle }) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const userMenuRef = useRef(null);
    const { auth } = usePage().props;
    const user = auth?.user;

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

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

    const getColorClass = (name) => {
        if (!name) return colors[Math.floor(Math.random() * colors.length)];
        return colors[name.charCodeAt(0) % colors.length];
    };

    const toggleSearch = () => {
        setIsSearchOpen(!isSearchOpen);
    };

    const toggleUserMenu = () => {
        setIsUserMenuOpen(!isUserMenuOpen);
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
                console.error("Logout error:", error);
                window.location.href = "/login";
            });
    };

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                userMenuRef.current &&
                !userMenuRef.current.contains(event.target)
            ) {
                setIsUserMenuOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <nav className="w-[95%] py-2 bg-white shadow-md fixed top-0 right-0 z-30 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between lg:justify-end h-16">
                    {/* Left side: Menu toggle button (visible only on mobile) */}
                    <div className="flex items-center lg:hidden">
                        <button
                            onClick={onMenuToggle}
                            className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors mr-2"
                            aria-label="Toggle menu"
                        >
                            <Menu className="w-5 h-5" />
                        </button>
                    </div>

                    <div className="flex">
                        <div className="relative" ref={userMenuRef}>
                            <button
                                onClick={toggleUserMenu}
                                className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
                                aria-label="User menu"
                                aria-expanded={isUserMenuOpen}
                            >
                                {user?.image ? (
                                    <img
                                        src={`${imgurl}/${user.image}`}
                                        alt={user.name}
                                        className="w-8 h-8 rounded-full object-cover"
                                    />
                                ) : (
                                    <div
                                        className={`w-8 h-8 flex items-center justify-center rounded-full ${getColorClass(
                                            user?.name,
                                        )}`}
                                    >
                                        <span className="font-bold text-sm">
                                            {getInitials(user?.name)}
                                        </span>
                                    </div>
                                )}

                                <span className="hidden sm:block text-sm font-medium text-gray-700">
                                    {user?.name}
                                </span>
                                <ChevronDown
                                    className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
                                        isUserMenuOpen ? "rotate-180" : ""
                                    }`}
                                />
                            </button>

                            {isUserMenuOpen && (
                                <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                                    <div className="px-4 py-3 border-b border-gray-100">
                                        <div className="flex items-center space-x-3">
                                            {user?.image ? (
                                                <img
                                                    src={`${imgurl}/${user.image}`}
                                                    alt={user.name}
                                                    className="w-10 h-10 rounded-full object-cover"
                                                />
                                            ) : (
                                                <div
                                                    className={`w-10 h-10 flex items-center justify-center rounded-full ${getColorClass(
                                                        user?.name,
                                                    )}`}
                                                >
                                                    <span className="font-bold text-sm">
                                                        {getInitials(
                                                            user?.name,
                                                        )}
                                                    </span>
                                                </div>
                                            )}
                                            <div>
                                                <p className="text-sm font-medium text-gray-900">
                                                    {user?.name}
                                                </p>
                                                <p className="text-xs text-gray-500">
                                                    {user?.email}
                                                </p>
                                                <p className="text-xs text-gray-600">
                                                    {user?.role}
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="py-1">
                                        <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                            <User className="w-4 h-4 mr-3 text-gray-400" />
                                            View Profile
                                        </button>

                                        <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                                            <Settings className="w-4 h-4 mr-3 text-gray-400" />
                                            Account Settings
                                        </button>
                                    </div>

                                    <div className="border-t border-gray-100 my-1" />

                                    <div className="py-1">
                                        <button
                                            onClick={handleLogout}
                                            className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
                                        >
                                            <LogOut className="w-4 h-4 mr-3" />
                                            Sign Out
                                        </button>
                                    </div>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </nav>
    );
};

export default AdminNavBar;
