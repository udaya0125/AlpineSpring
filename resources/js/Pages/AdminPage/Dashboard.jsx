import AdminWrapper from "@/AdminComponents/AdminWrapper";
import { Link, usePage } from "@inertiajs/react";
import axios from "axios";
import {
    ArrowUpRight,
    BedDouble,
    Briefcase,
    CalendarCheck2,
    CalendarDays,
    CircleCheck,
    ClipboardList,
    Compass,
    DoorOpen,
    LayoutDashboard,
    Leaf,
    Mail,
    Plus,
    RefreshCw,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";

const getCollection = (response, keys = []) => {
    const payload = response?.data;
    for (const key of keys)
        if (Array.isArray(payload?.[key])) return payload[key];
    if (Array.isArray(payload)) return payload;
    return Array.isArray(payload?.data) ? payload.data : [];
};

const Dashboard = () => {
    const { auth } = usePage().props;
    const firstName = auth?.user?.name?.split(" ")[0] || "Admin";
    const [now, setNow] = useState(new Date());
    const [loadingStats, setLoadingStats] = useState(true);
    const [stats, setStats] = useState({
        rooms: 0,
        events: 0,
        recreation: 0,
        careers: 0,
    });

    useEffect(() => {
        const timer = setInterval(() => setNow(new Date()), 1000);
        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const fetchStats = async () => {
            const [rooms, events, recreation, careers] =
                await Promise.allSettled([
                    axios.get(route("ourroom.index")),
                    axios.get(route("ourevents.index")),
                    axios.get(route("ourexperiences.index")),
                    axios.get(route("ourcareers.index")),
                ]);
            const count = (result, keys) =>
                result.status === "fulfilled"
                    ? getCollection(result.value, keys).length
                    : 0;
            setStats({
                rooms: count(rooms, ["rooms"]),
                events: count(events, ["events"]),
                recreation: count(recreation, ["experiences"]),
                careers: count(careers, ["careers"]),
            });
            setLoadingStats(false);
        };
        fetchStats();
    }, []);

    const greeting = useMemo(() => {
        const hour = now.getHours();
        return hour < 12
            ? "Good morning"
            : hour < 17
              ? "Good afternoon"
              : "Good evening";
    }, [now]);

    const time = now.toLocaleTimeString("en-US", {
        hour: "numeric",
        minute: "2-digit",
        hour12: true,
    });
    const date = now.toLocaleDateString("en-US", {
        weekday: "long",
        month: "short",
        day: "numeric",
        year: "numeric",
    });
    const secondProgress = `${((now.getSeconds() + 1) / 60) * 360}deg`;

    const metricCards = [
        {
            label: "Rooms",
            value: stats.rooms,
            helper: "Rooms ready to manage",
            href: "/room",
            icon: BedDouble,
            theme: "bg-rose-50 text-rose-500",
        },
        {
            label: "Events",
            value: stats.events,
            helper: "Events and conferences to manage",
            href: "/events-and-conferences",
            icon: CalendarDays,
            theme: "bg-amber-50 text-amber-500",
        },
        {
            label: "Recreation",
            value: stats.recreation,
            helper: "Experiences available to guests",
            href: "/experiences",
            icon: Compass,
            theme: "bg-sky-50 text-sky-500",
        },
        {
            label: "Careers",
            value: stats.careers,
            helper: "Open roles and opportunities",
            href: "/carrers",
            icon: Briefcase,
            theme: "bg-violet-50 text-violet-500",
        },
    ];

    const quickActions = [
        {
            label: "Add a room",
            href: "/room",
            icon: Plus,
            description: "Create a new room listing",
        },
        {
            label: "Manage events",
            href: "/events-and-conferences",
            icon: CalendarDays,
            description: "Plan upcoming events and conferences",
        },
        {
            label: "Manage recreation",
            href: "/experiences",
            icon: Compass,
            description: "Keep guest experiences up to date",
        },
        {
            label: "Manage careers",
            href: "/carrers",
            icon: Briefcase,
            description: "Manage open roles and opportunities",
        },
    ];

    const workflowTasks = [
        {
            icon: Mail,
            label: "Check new enquiries",
            desc: "Reply while a guest's interest is fresh",
        },
        {
            icon: CalendarCheck2,
            label: "Confirm reservations",
            desc: "Verify arrival dates and guest details",
        },
        {
            icon: DoorOpen,
            label: "Review room availability",
            desc: "Keep room information accurate for guests",
        },
    ];

    return (
        <AdminWrapper>
            <div className="space-y-5">
                <section className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#153d36] via-[#216453] to-[#43a77e] px-7 py-8 text-white shadow-lg shadow-emerald-950/20 md:px-10 md:py-9">
                    <div className="pointer-events-none absolute -right-20 -top-24 h-72 w-72 rounded-full bg-white/[0.08] blur-2xl" />
                    <div className="pointer-events-none absolute -bottom-24 right-10 h-56 w-56 rounded-full bg-black/[0.12] blur-2xl" />
                    <svg
                        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.07]"
                        aria-hidden="true"
                    >
                        <defs>
                            <pattern
                                id="hotelDotGrid"
                                width="22"
                                height="22"
                                patternUnits="userSpaceOnUse"
                            >
                                <circle cx="2" cy="2" r="1.4" fill="white" />
                            </pattern>
                        </defs>
                        <rect
                            width="100%"
                            height="100%"
                            fill="url(#hotelDotGrid)"
                        />
                    </svg>
                    <div className="relative z-10 flex flex-col justify-between gap-8 md:flex-row md:items-center">
                        <div>
                            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-xs font-medium backdrop-blur-sm">
                                <LayoutDashboard size={13} /> Hotel Sunlight
                                Dashboard{" "}
                                <span className="ml-1 h-1.5 w-1.5 rounded-full bg-emerald-300 shadow-[0_0_6px_2px_rgba(110,231,183,0.6)]" />
                            </div>
                            <h1 className="text-3xl font-semibold tracking-tight md:text-[2.1rem]">
                                {greeting}, {firstName}.
                            </h1>
                            <p className="mt-2.5 max-w-md text-sm leading-relaxed text-green-100/80 md:text-[0.925rem]">
                                Here is your space to manage rooms, hotel
                                services and the experience guests see online.
                            </p>
                        </div>
                        <div className="flex items-center gap-5 rounded-3xl border border-white/10 bg-white/[0.07] px-5 py-4 backdrop-blur-sm">
                            <div
                                className="relative grid h-[92px] w-[92px] place-items-center rounded-full"
                                style={{
                                    background: `conic-gradient(#a7f3d0 ${secondProgress}, rgba(255,255,255,.16) 0)`,
                                }}
                            >
                                <div className="grid h-[82px] w-[82px] place-items-center rounded-full bg-[#226452]">
                                    <div className="text-center">
                                        <span className="block text-[10px] font-semibold tracking-[0.18em] text-emerald-200">
                                            LIVE
                                        </span>
                                        <span className="text-xl font-bold tabular-nums">
                                            {String(now.getSeconds()).padStart(
                                                2,
                                                "0",
                                            )}
                                        </span>
                                    </div>
                                </div>
                            </div>
                            <div>
                                <p className="text-3xl font-bold tracking-tight md:text-4xl">
                                    {time}
                                </p>
                                <p className="mt-1 text-sm text-green-100/80">
                                    {date}
                                </p>
                                <p className="mt-1 text-xs text-emerald-200/70">
                                    Hotel Sunlight operations
                                </p>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                    {metricCards.map((card) => {
                        const Icon = card.icon;
                        return (
                            <Link
                                key={card.label}
                                href={card.href}
                                className="group rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm transition-all duration-150 hover:-translate-y-0.5 hover:border-emerald-200 hover:shadow-md"
                            >
                                <div className="flex items-start justify-between">
                                    <div
                                        className={`flex h-10 w-10 items-center justify-center rounded-xl ${card.theme}`}
                                    >
                                        <Icon size={19} />
                                    </div>
                                    <ArrowUpRight
                                        size={16}
                                        className="text-gray-300 transition-colors group-hover:text-emerald-500"
                                    />
                                </div>
                                <div className="mt-5">
                                    {loadingStats ? (
                                        <span className="block h-9 w-14 animate-pulse rounded-lg bg-gray-100" />
                                    ) : (
                                        <p className="text-4xl font-bold leading-none tracking-tight text-gray-900">
                                            {card.value}
                                        </p>
                                    )}
                                    <p className="mt-2.5 text-sm font-semibold text-gray-700">
                                        {card.label}
                                    </p>
                                    <p className="mt-0.5 text-xs text-gray-400">
                                        {card.helper}
                                    </p>
                                </div>
                            </Link>
                        );
                    })}
                </section>

                <section className="grid grid-cols-1 gap-4 ">
                    <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm xl:col-span-2">
                        <div className="mb-5 flex items-center justify-between">
                            <div>
                                <h2 className="text-[15px] font-bold text-gray-900">
                                    Quick Access
                                </h2>
                                <p className="mt-0.5 text-xs text-gray-400">
                                    Jump into the most common hotel admin
                                    sections.
                                </p>
                            </div>
                            <RefreshCw
                                size={16}
                                className={
                                    loadingStats
                                        ? "animate-spin text-emerald-400"
                                        : "text-gray-300"
                                }
                            />
                        </div>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                            {quickActions.map((action) => {
                                const Icon = action.icon;
                                return (
                                    <Link
                                        key={action.label}
                                        href={action.href}
                                        className="group flex items-center gap-3.5 rounded-xl border border-gray-100 p-3.5 transition-all hover:border-emerald-100 hover:bg-emerald-50/50"
                                    >
                                        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gray-50 text-gray-400 transition-all group-hover:bg-white group-hover:text-emerald-600">
                                            <Icon size={17} />
                                        </div>
                                        <div className="min-w-0 flex-1">
                                            <p className="text-sm font-semibold text-gray-800">
                                                {action.label}
                                            </p>
                                            <p className="mt-0.5 truncate text-[11px] text-gray-400">
                                                {action.description}
                                            </p>
                                        </div>
                                        <ArrowUpRight
                                            size={15}
                                            className="shrink-0 text-gray-300 group-hover:text-emerald-500"
                                        />
                                    </Link>
                                );
                            })}
                        </div>
                    </div>
                    {/* <div className="rounded-2xl border border-gray-200/80 bg-white p-5 shadow-sm">
                        <div className="mb-4">
                            <span className="mb-2.5 inline-flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-wide text-emerald-600">
                                <ClipboardList size={11} /> Daily workflow
                            </span>
                            <h2 className="text-[15px] font-bold text-gray-900">
                                Keep every stay exceptional
                            </h2>
                            <p className="mt-0.5 text-xs text-gray-400">
                                Your checklist for a productive day.
                            </p>
                        </div>
                        <div className="my-3.5 h-px bg-gray-100" />
                        <div className="divide-y divide-gray-50">
                            {workflowTasks.map((task) => {
                                const Icon = task.icon;
                                return (
                                    <div
                                        key={task.label}
                                        className="flex items-start gap-3 py-2.5"
                                    >
                                        <div className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50 text-emerald-600">
                                            <Icon size={14} />
                                        </div>
                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">
                                                {task.label}
                                            </p>
                                            <p className="mt-0.5 text-[11px] leading-relaxed text-gray-400">
                                                {task.desc}
                                            </p>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>
                        <div className="mt-3.5 flex items-start gap-2.5 rounded-xl border border-emerald-100 bg-emerald-50 px-3.5 py-3">
                            <Leaf
                                size={14}
                                className="mt-0.5 shrink-0 text-emerald-600"
                            />
                            <p className="text-[11px] leading-relaxed text-emerald-800">
                                <span className="font-semibold text-emerald-900">
                                    Guest-first service
                                </span>{" "}
                                — Accurate room details and prompt responses
                                create stays worth remembering.
                            </p>
                        </div>
                    </div> */}
                </section>
            </div>
        </AdminWrapper>
    );
};

export default Dashboard;
