// import React, { useState, useRef, useEffect } from "react";
// import {
//     Search,
//     Bell,
//     User,
//     Menu,
//     ChevronDown,
//     Settings,
//     LogOut,
// } from "lucide-react";
// import { usePage } from "@inertiajs/react";
// import axios from "axios";

// const AdminNavBar = ({ onMenuToggle }) => {
//     const [isSearchOpen, setIsSearchOpen] = useState(false);
//     const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
//     const userMenuRef = useRef(null);
//     const { auth } = usePage().props;
//     const user = auth?.user;

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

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

//     const getColorClass = (name) => {
//         if (!name) return colors[Math.floor(Math.random() * colors.length)];
//         return colors[name.charCodeAt(0) % colors.length];
//     };

//     const toggleSearch = () => {
//         setIsSearchOpen(!isSearchOpen);
//     };

//     const toggleUserMenu = () => {
//         setIsUserMenuOpen(!isUserMenuOpen);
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
//                 console.error("Logout error:", error);
//                 window.location.href = "/login";
//             });
//     };

//     useEffect(() => {
//         const handleClickOutside = (event) => {
//             if (
//                 userMenuRef.current &&
//                 !userMenuRef.current.contains(event.target)
//             ) {
//                 setIsUserMenuOpen(false);
//             }
//         };

//         document.addEventListener("mousedown", handleClickOutside);
//         return () => {
//             document.removeEventListener("mousedown", handleClickOutside);
//         };
//     }, []);

//     return (
//         <nav className="w-[95%] py-2 bg-white shadow-md fixed top-0 right-0 z-30 transition-all duration-300">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//                 <div className="flex items-center justify-between lg:justify-end h-16">
//                     {/* Left side: Menu toggle button (visible only on mobile) */}
//                     <div className="flex items-center lg:hidden">
//                         <button
//                             onClick={onMenuToggle}
//                             className="p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors mr-2"
//                             aria-label="Toggle menu"
//                         >
//                             <Menu className="w-5 h-5" />
//                         </button>
//                     </div>

//                     <div className="flex">
//                         <div className="relative" ref={userMenuRef}>
//                             <button
//                                 onClick={toggleUserMenu}
//                                 className="flex items-center space-x-2 p-2 rounded-lg hover:bg-gray-100 transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500"
//                                 aria-label="User menu"
//                                 aria-expanded={isUserMenuOpen}
//                             >
//                                 {user?.image ? (
//                                     <img
//                                         src={`${imgurl}/${user.image}`}
//                                         alt={user.name}
//                                         className="w-8 h-8 rounded-full object-cover"
//                                     />
//                                 ) : (
//                                     <div
//                                         className={`w-8 h-8 flex items-center justify-center rounded-full ${getColorClass(
//                                             user?.name,
//                                         )}`}
//                                     >
//                                         <span className="font-bold text-sm">
//                                             {getInitials(user?.name)}
//                                         </span>
//                                     </div>
//                                 )}

//                                 <span className="hidden sm:block text-sm font-medium text-gray-700">
//                                     {user?.name}
//                                 </span>
//                                 <ChevronDown
//                                     className={`w-4 h-4 text-gray-400 transition-transform duration-200 ${
//                                         isUserMenuOpen ? "rotate-180" : ""
//                                     }`}
//                                 />
//                             </button>

//                             {isUserMenuOpen && (
//                                 <div className="absolute right-0 mt-2 w-56 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
//                                     <div className="px-4 py-3 border-b border-gray-100">
//                                         <div className="flex items-center space-x-3">
//                                             {user?.image ? (
//                                                 <img
//                                                     src={`${imgurl}/${user.image}`}
//                                                     alt={user.name}
//                                                     className="w-10 h-10 rounded-full object-cover"
//                                                 />
//                                             ) : (
//                                                 <div
//                                                     className={`w-10 h-10 flex items-center justify-center rounded-full ${getColorClass(
//                                                         user?.name,
//                                                     )}`}
//                                                 >
//                                                     <span className="font-bold text-sm">
//                                                         {getInitials(
//                                                             user?.name,
//                                                         )}
//                                                     </span>
//                                                 </div>
//                                             )}
//                                             <div>
//                                                 <p className="text-sm font-medium text-gray-900">
//                                                     {user?.name}
//                                                 </p>
//                                                 <p className="text-xs text-gray-500">
//                                                     {user?.email}
//                                                 </p>
//                                                 <p className="text-xs text-gray-600">
//                                                     {user?.role}
//                                                 </p>
//                                             </div>
//                                         </div>
//                                     </div>

//                                     <div className="py-1">
//                                         <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
//                                             <User className="w-4 h-4 mr-3 text-gray-400" />
//                                             View Profile
//                                         </button>

//                                         <button className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-50 transition-colors">
//                                             <Settings className="w-4 h-4 mr-3 text-gray-400" />
//                                             Account Settings
//                                         </button>
//                                     </div>

//                                     <div className="border-t border-gray-100 my-1" />

//                                     <div className="py-1">
//                                         <button
//                                             onClick={handleLogout}
//                                             className="flex items-center w-full px-4 py-2 text-sm text-red-600 hover:bg-red-50 transition-colors"
//                                         >
//                                             <LogOut className="w-4 h-4 mr-3" />
//                                             Sign Out
//                                         </button>
//                                     </div>
//                                 </div>
//                             )}
//                         </div>
//                     </div>
//                 </div>
//             </div>
//         </nav>
//     );
// };

// export default AdminNavBar;

import React, { useState, useRef, useEffect } from "react";
import {
    Search,
    Bell,
    User,
    Menu,
    ChevronDown,
    ChevronRight,
    Settings,
    LogOut,
    X,
} from "lucide-react";
import { usePage } from "@inertiajs/react";
import axios from "axios";

const AVATAR_COLORS = [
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

// Deterministic: same name → same color, no flicker between renders
const getColorClass = (name) => {
    if (!name) return AVATAR_COLORS[0];
    return AVATAR_COLORS[name.charCodeAt(0) % AVATAR_COLORS.length];
};

// "/user/create" → ["User", "Create"]
const getCrumbs = (url) => {
    const segments = url
        .split("?")[0]
        .split("/")
        .filter(Boolean)
        .filter((segment) => isNaN(Number(segment))); // hide numeric ids

    if (segments.length === 0) return ["Home"];

    return segments.map((segment) =>
        segment
            .replace(/[-_]/g, " ")
            .replace(/\b\w/g, (char) => char.toUpperCase()),
    );
};

const Avatar = ({ user, imgurl, size = "h-9 w-9" }) =>
    user?.image ? (
        <img
            src={`${imgurl}/${user.image}`}
            alt={user.name}
            className={`${size} rounded-full object-cover ring-2 ring-white`}
        />
    ) : (
        <div
            className={`${size} flex items-center justify-center rounded-full ring-2 ring-white ${getColorClass(
                user?.name,
            )}`}
        >
            <span className="text-sm font-bold">{getInitials(user?.name)}</span>
        </div>
    );

const AdminNavBar = ({ onMenuToggle, collapsed = false, onSearch }) => {
    const [isSearchOpen, setIsSearchOpen] = useState(false);
    const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
    const [query, setQuery] = useState("");
    const userMenuRef = useRef(null);
    const { auth } = usePage().props;
    const { url } = usePage();
    const user = auth?.user;

    const imgurl = import.meta.env.VITE_IMAGE_PATH;
    const crumbs = getCrumbs(url);

    const handleSearchSubmit = (event) => {
        event.preventDefault();
        if (onSearch) onSearch(query.trim());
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
        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setIsUserMenuOpen(false);
                setIsSearchOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        document.addEventListener("keydown", handleEscape);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
            document.removeEventListener("keydown", handleEscape);
        };
    }, []);

    // Close the menu after navigating
    useEffect(() => {
        setIsUserMenuOpen(false);
    }, [url]);

    const iconButton =
        "rounded-lg p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600";

    return (
        <header
            className={`fixed right-0 top-0 z-30 border-b border-slate-200/80 bg-white/85 backdrop-blur-md transition-[left] duration-300 ease-in-out left-0 ${
                collapsed ? "lg:left-[76px]" : "lg:left-64"
            }`}
        >
            <div className="flex h-16 items-center justify-between gap-4 px-4 md:px-6 lg:px-10">
                {/* Left: menu toggle (mobile) + breadcrumb */}
                <div className="flex min-w-0 items-center gap-2">
                    <button
                        onClick={onMenuToggle}
                        className={`${iconButton} lg:hidden`}
                        aria-label="Toggle menu"
                    >
                        <Menu className="h-5 w-5" />
                    </button>

                    {/* <nav
                        aria-label="Breadcrumb"
                        className="flex min-w-0 items-center gap-1.5 text-sm"
                    >
                        {crumbs.map((crumb, index) => {
                            const isLast = index === crumbs.length - 1;
                            return (
                                <React.Fragment key={`${crumb}-${index}`}>
                                    {index > 0 && (
                                        <ChevronRight className="h-4 w-4 flex-shrink-0 text-slate-300" />
                                    )}
                                    <span
                                        className={`truncate ${
                                            isLast
                                                ? "font-semibold text-slate-900"
                                                : "hidden text-slate-500 sm:inline"
                                        }`}
                                    >
                                        {crumb}
                                    </span>
                                </React.Fragment>
                            );
                        })}
                    </nav> */}
                </div>

                {/* Right: search, notifications, user */}
                <div className="flex items-center gap-1.5 sm:gap-2">
                    {/* Desktop search */}
                    {/* <form
                        onSubmit={handleSearchSubmit}
                        className="relative hidden md:block"
                    >
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search"
                            aria-label="Search"
                            className="h-10 w-56 rounded-lg border border-transparent bg-slate-100 pl-9 pr-3 text-sm text-slate-800 placeholder-slate-400 transition-all focus:w-72 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                        />
                    </form> */}

                    {/* Mobile search toggle */}
                    {/* <button
                        onClick={() => setIsSearchOpen((prev) => !prev)}
                        className={`${iconButton} md:hidden`}
                        aria-label={isSearchOpen ? "Close search" : "Open search"}
                    >
                        {isSearchOpen ? (
                            <X className="h-5 w-5" />
                        ) : (
                            <Search className="h-5 w-5" />
                        )}
                    </button> */}

{/* 
                    <div className="mx-1 hidden h-6 w-px bg-slate-200 sm:block" /> */}

                    {/* User menu */}
                    <div className="relative" ref={userMenuRef}>
                        <button
                            onClick={() => setIsUserMenuOpen((prev) => !prev)}
                            className="flex items-center gap-2 rounded-full py-1 pl-1 pr-2 transition-colors hover:bg-slate-100 focus:outline-none focus-visible:ring-2 focus-visible:ring-emerald-600 sm:pr-3"
                            aria-label="User menu"
                            aria-expanded={isUserMenuOpen}
                            aria-haspopup="menu"
                        >
                            <Avatar user={user} imgurl={imgurl} />
                            <span className="hidden text-left sm:block">
                                <span className="block text-sm font-medium leading-tight text-slate-800">
                                    {user?.name}
                                </span>
                                {user?.role && (
                                    <span className="block text-xs capitalize leading-tight text-slate-500">
                                        {user.role}
                                    </span>
                                )}
                            </span>
                            <ChevronDown
                                className={`hidden h-4 w-4 text-slate-400 transition-transform duration-200 sm:block ${
                                    isUserMenuOpen ? "rotate-180" : ""
                                }`}
                            />
                        </button>

                        {isUserMenuOpen && (
                            <div
                                role="menu"
                                className="absolute right-0 z-50 mt-2 w-64 overflow-hidden rounded-xl bg-white shadow-xl ring-1 ring-slate-200"
                            >
                                <div className="flex items-center gap-3 bg-[#0F2A27] px-4 py-4">
                                    <Avatar
                                        user={user}
                                        imgurl={imgurl}
                                        size="h-11 w-11"
                                    />
                                    <div className="min-w-0">
                                        <p className="truncate text-sm font-semibold text-white">
                                            {user?.name}
                                        </p>
                                        <p className="truncate text-xs text-emerald-100/70">
                                            {user?.email}
                                        </p>
                                        {user?.role && (
                                            <span className="mt-1.5 inline-block rounded-full bg-amber-400 px-2 py-0.5 text-[11px] font-semibold capitalize text-[#0F2A27]">
                                                {user.role}
                                            </span>
                                        )}
                                    </div>
                                </div>

                                

                                <div className="border-t border-slate-100 p-1.5">
                                    <button
                                        role="menuitem"
                                        onClick={handleLogout}
                                        className="flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm text-red-600 transition-colors hover:bg-red-50"
                                    >
                                        <LogOut className="h-4 w-4" />
                                        Sign out
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>

            {/* Mobile search bar */}
            {/* {isSearchOpen && (
                <form
                    onSubmit={handleSearchSubmit}
                    className="border-t border-slate-100 px-4 py-3 md:hidden"
                >
                    <div className="relative">
                        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                        <input
                            autoFocus
                            type="search"
                            value={query}
                            onChange={(e) => setQuery(e.target.value)}
                            placeholder="Search"
                            aria-label="Search"
                            className="h-10 w-full rounded-lg border border-transparent bg-slate-100 pl-9 pr-3 text-sm placeholder-slate-400 focus:border-emerald-600 focus:bg-white focus:outline-none focus:ring-2 focus:ring-emerald-600/20"
                        />
                    </div>
                </form>
            )} */}
        </header>
    );
};

export default AdminNavBar;
