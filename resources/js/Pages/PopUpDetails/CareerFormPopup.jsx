import React, { useEffect } from "react";
import {
    X,
    Mail,
    Phone,
    Briefcase,
    GraduationCap,
    FileText,
    ClipboardCheck,
} from "lucide-react";

const InfoItem = ({ icon: Icon, label, value, children }) => (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
        <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
            <Icon size={16} />
        </div>
        <div className="min-w-0">
            <p className="text-xs text-gray-500">{label}</p>
            {children ?? (
                <p className="break-words text-sm font-medium text-gray-800">
                    {value || "-"}
                </p>
            )}
        </div>
    </div>
);

const CareerFormPopup = ({
    application,
    onClose,
    statusControl,
    resumeUrl,
}) => {
    // Close on Escape + lock background scroll
    useEffect(() => {
        if (!application) return;

        const onKeyDown = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [application, onClose]);

    if (!application) return null;

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
                    <div>
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
                            {application.full_name}
                        </h2>
                        <p className="text-xs text-gray-500">
                            Application for{" "}
                            {application.career?.title || "-"}
                        </p>
                    </div>
                    <button
                        onClick={onClose}
                        className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition"
                        title="Close"
                    >
                        <X size={20} />
                    </button>
                </div>

                <div className="space-y-6 p-6">
                    {/* Quick info */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <InfoItem
                            icon={Mail}
                            label="Email"
                            value={application.email}
                        />
                        <InfoItem
                            icon={Phone}
                            label="Phone"
                            value={application.phone_number}
                        />
                        <InfoItem
                            icon={Briefcase}
                            label="Applied For"
                            value={application.career?.title}
                        />
                        <InfoItem
                            icon={GraduationCap}
                            label="Experience"
                            value={application.experience}
                        />
                        <InfoItem icon={ClipboardCheck} label="Status">
                            <div className="mt-1">{statusControl}</div>
                        </InfoItem>
                        <InfoItem icon={FileText} label="Resume">
                            {application.resume ? (
                                <a
                                    href={resumeUrl(application.resume)}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="text-sm font-medium text-indigo-600 hover:underline"
                                >
                                    Open resume
                                </a>
                            ) : (
                                <p className="text-sm font-medium text-gray-800">
                                    -
                                </p>
                            )}
                        </InfoItem>
                    </div>

                    {/* Cover letter (scrolls inside its own box) */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Cover Letter
                        </h3>
                        <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
                            <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
                                {application.cover_letter || "-"}
                            </p>
                        </div>
                    </div>

                    {/* Timestamps */}
                    {(application.created_at || application.updated_at) && (
                        <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
                            {application.created_at && (
                                <span>
                                    Applied:{" "}
                                    {new Date(
                                        application.created_at,
                                    ).toLocaleString()}
                                </span>
                            )}
                            {application.updated_at && (
                                <span>
                                    Updated:{" "}
                                    {new Date(
                                        application.updated_at,
                                    ).toLocaleString()}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CareerFormPopup;