// import React, { useEffect } from "react";
// import {
//     X,
//     Tag,
//     MapPin,
//     Briefcase,
//     GraduationCap,
//     Banknote,
//     CheckCircle2,
// } from "lucide-react";

// // Fields shown explicitly, or never shown
// const KNOWN_KEYS = [
//     "title",
//     "category",
//     "location",
//     "type",
//     "experience",
//     "salary",
// ];
// const HIDDEN_KEYS = ["id", "created_at", "updated_at", "deleted_at"];

// const formatLabel = (key) =>
//     key
//         .replace(/_/g, " ")
//         .replace(/\b\w/g, (char) => char.toUpperCase());

// const isLongText = (value) =>
//     typeof value === "string" && (value.length > 80 || value.includes("\n"));

// // Turn an array item (string or related-model object) into display text
// const itemText = (item) => {
//     if (typeof item === "string" || typeof item === "number") return item;
//     if (item && typeof item === "object") {
//         const entry = Object.entries(item).find(
//             ([key, val]) =>
//                 typeof val === "string" &&
//                 !HIDDEN_KEYS.includes(key) &&
//                 !key.endsWith("_id"),
//         );
//         return entry ? entry[1] : "";
//     }
//     return "";
// };

// const InfoItem = ({ icon: Icon, label, value }) => (
//     <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
//         <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
//             <Icon size={16} />
//         </div>
//         <div>
//             <p className="text-xs text-gray-500">{label}</p>
//             <p className="text-sm font-medium text-gray-800">
//                 {value || "-"}
//             </p>
//         </div>
//     </div>
// );

// const CareerPopup = ({ career, onClose }) => {
//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!career) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [career, onClose]);

//     if (!career) return null;

//     // Any extra fields beyond the known ones
//     const extraEntries = Object.entries(career).filter(
//         ([key, value]) =>
//             !KNOWN_KEYS.includes(key) &&
//             !HIDDEN_KEYS.includes(key) &&
//             value !== null &&
//             value !== "" &&
//             typeof value !== "boolean" &&
//             !(Array.isArray(value) && value.length === 0),
//     );

//     const shortFields = extraEntries.filter(
//         ([, value]) =>
//             (typeof value === "string" && !isLongText(value)) ||
//             typeof value === "number",
//     );
//     const longFields = extraEntries.filter(([, value]) => isLongText(value));
//     const listFields = extraEntries.filter(([, value]) => Array.isArray(value));

//     return (
//         <div
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
//             onClick={onClose}
//         >
//             <div
//                 className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 {/* Header */}
//                 <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
//                     <div>
//                         <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
//                             {career.title}
//                         </h2>
//                         {career.category && (
//                             <p className="text-xs text-gray-500">
//                                 {career.category}
//                             </p>
//                         )}
//                     </div>
//                     <button
//                         onClick={onClose}
//                         className="p-2 rounded-full text-gray-500 hover:bg-gray-100 transition"
//                         title="Close"
//                     >
//                         <X size={20} />
//                     </button>
//                 </div>

//                 <div className="space-y-6 p-6">
//                     {/* Quick info */}
//                     <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
//                         <InfoItem icon={Tag} label="Category" value={career.category} />
//                         <InfoItem icon={MapPin} label="Location" value={career.location} />
//                         <InfoItem icon={Briefcase} label="Type" value={career.type} />
//                         <InfoItem
//                             icon={GraduationCap}
//                             label="Experience"
//                             value={career.experience}
//                         />
//                         <InfoItem icon={Banknote} label="Salary" value={career.salary} />
//                         {shortFields.map(([key, value]) => (
//                             <InfoItem
//                                 key={key}
//                                 icon={Tag}
//                                 label={formatLabel(key)}
//                                 value={String(value)}
//                             />
//                         ))}
//                     </div>

//                     {/* Long text fields (description, etc.) */}
//                     {/* {longFields.map(([key, value]) => (
//                         <div key={key}>
//                             <h3 className="mb-2 text-base font-semibold text-gray-800">
//                                 {formatLabel(key)}
//                             </h3>
//                             <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
//                                 {value}
//                             </p>
//                         </div>
//                     ))} */}

//                     {/* Long text fields (description, etc.) */}
// {longFields.map(([key, value]) => (
//     <div key={key}>
//         <h3 className="mb-2 text-base font-semibold text-gray-800">
//             {formatLabel(key)}
//         </h3>
//         <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
//             <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
//                 {value}
//             </p>
//         </div>
//     </div>
// ))}

//                     {/* List fields (requirements, responsibilities, etc.) */}
//                     {listFields.length > 0 && (
//                         <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                             {listFields.map(([key, value]) => (
//                                 <div key={key}>
//                                     <h3 className="mb-2 text-base font-semibold text-gray-800">
//                                         {formatLabel(key)}
//                                     </h3>
//                                     <ul className="space-y-1.5">
//                                         {value.map((item, index) => (
//                                             <li
//                                                 key={item?.id ?? index}
//                                                 className="flex items-center gap-2 text-sm text-gray-600"
//                                             >
//                                                 <CheckCircle2
//                                                     size={14}
//                                                     className="shrink-0 text-green-600"
//                                                 />
//                                                 {itemText(item)}
//                                             </li>
//                                         ))}
//                                     </ul>
//                                 </div>
//                             ))}
//                         </div>
//                     )}

//                     {/* Timestamps */}
//                     {(career.created_at || career.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {career.created_at && (
//                                 <span>
//                                     Created:{" "}
//                                     {new Date(career.created_at).toLocaleString()}
//                                 </span>
//                             )}
//                             {career.updated_at && (
//                                 <span>
//                                     Updated:{" "}
//                                     {new Date(career.updated_at).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default CareerPopup;



import React, { useEffect } from "react";
import {
    X,
    Tag,
    MapPin,
    Briefcase,
    GraduationCap,
    Banknote,
    CheckCircle2,
} from "lucide-react";
import parse from "html-react-parser";
import DOMPurify from "dompurify";

// Fields shown explicitly, or never shown
const KNOWN_KEYS = [
    "title",
    "category",
    "location",
    "type",
    "experience",
    "salary",
];
const HIDDEN_KEYS = ["id", "created_at", "updated_at", "deleted_at"];

const formatLabel = (key) =>
    key
        .replace(/_/g, " ")
        .replace(/\b\w/g, (char) => char.toUpperCase());

// Detect rich text editor output (contains HTML tags)
const hasHtml = (value) =>
    typeof value === "string" && /<\/?[a-z][\s\S]*?>/i.test(value);

// HTML content always counts as long text so it never lands in an info card
const isLongText = (value) =>
    typeof value === "string" &&
    (value.length > 80 || value.includes("\n") || hasHtml(value));

// Turn an array item (string or related-model object) into display text
const itemText = (item) => {
    if (typeof item === "string" || typeof item === "number") return item;
    if (item && typeof item === "object") {
        const entry = Object.entries(item).find(
            ([key, val]) =>
                typeof val === "string" &&
                !HIDDEN_KEYS.includes(key) &&
                !key.endsWith("_id"),
        );
        return entry ? entry[1] : "";
    }
    return "";
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
        <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
            <Icon size={16} />
        </div>
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-sm font-medium text-gray-800">
                {value || "-"}
            </p>
        </div>
    </div>
);

// Renders rich text (sanitized) or plain text with line breaks preserved
const RichText = ({ value }) => {
    if (!hasHtml(value)) {
        return (
            <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
                {value}
            </p>
        );
    }

    return (
        <div
            className="break-words text-sm leading-relaxed text-gray-600
                [&_p]:mb-2
                [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-2
                [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mb-2
                [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-2
                [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2
                [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2
                [&_a]:text-indigo-600 [&_a]:underline
                [&_strong]:font-semibold
                [&_img]:max-w-full [&_img]:rounded-lg"
        >
            {parse(DOMPurify.sanitize(value))}
        </div>
    );
};

const CareerPopup = ({ career, onClose }) => {
    // Close on Escape + lock background scroll
    useEffect(() => {
        if (!career) return;

        const onKeyDown = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [career, onClose]);

    if (!career) return null;

    // Any extra fields beyond the known ones
    const extraEntries = Object.entries(career).filter(
        ([key, value]) =>
            !KNOWN_KEYS.includes(key) &&
            !HIDDEN_KEYS.includes(key) &&
            value !== null &&
            value !== "" &&
            typeof value !== "boolean" &&
            !(Array.isArray(value) && value.length === 0),
    );

    const shortFields = extraEntries.filter(
        ([, value]) =>
            (typeof value === "string" && !isLongText(value)) ||
            typeof value === "number",
    );
    const longFields = extraEntries.filter(([, value]) => isLongText(value));
    const listFields = extraEntries.filter(([, value]) => Array.isArray(value));

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
                    <div>
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
                            {career.title}
                        </h2>
                        {career.category && (
                            <p className="text-xs text-gray-500">
                                {career.category}
                            </p>
                        )}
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
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <InfoItem icon={Tag} label="Category" value={career.category} />
                        <InfoItem icon={MapPin} label="Location" value={career.location} />
                        <InfoItem icon={Briefcase} label="Type" value={career.type} />
                        <InfoItem
                            icon={GraduationCap}
                            label="Experience"
                            value={career.experience}
                        />
                        <InfoItem icon={Banknote} label="Salary" value={career.salary} />
                        {shortFields.map(([key, value]) => (
                            <InfoItem
                                key={key}
                                icon={Tag}
                                label={formatLabel(key)}
                                value={String(value)}
                            />
                        ))}
                    </div>

                    {/* Long text fields (description, etc.), rich text supported */}
                    {longFields.map(([key, value]) => (
                        <div key={key}>
                            <h3 className="mb-2 text-base font-semibold text-gray-800">
                                {formatLabel(key)}
                            </h3>
                            <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
                                <RichText value={value} />
                            </div>
                        </div>
                    ))}

                    {/* List fields (requirements, responsibilities, etc.) */}
                    {listFields.length > 0 && (
                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                            {listFields.map(([key, value]) => (
                                <div key={key}>
                                    <h3 className="mb-2 text-base font-semibold text-gray-800">
                                        {formatLabel(key)}
                                    </h3>
                                    <ul className="space-y-1.5">
                                        {value.map((item, index) => (
                                            <li
                                                key={item?.id ?? index}
                                                className="flex items-center gap-2 text-sm text-gray-600"
                                            >
                                                <CheckCircle2
                                                    size={14}
                                                    className="shrink-0 text-green-600"
                                                />
                                                {itemText(item)}
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            ))}
                        </div>
                    )}

                    {/* Timestamps */}
                    {(career.created_at || career.updated_at) && (
                        <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
                            {career.created_at && (
                                <span>
                                    Created:{" "}
                                    {new Date(career.created_at).toLocaleString()}
                                </span>
                            )}
                            {career.updated_at && (
                                <span>
                                    Updated:{" "}
                                    {new Date(career.updated_at).toLocaleString()}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default CareerPopup;

