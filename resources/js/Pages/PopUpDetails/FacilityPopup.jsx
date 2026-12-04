// import React, { useEffect } from "react";
// import { X, Tag } from "lucide-react";

// const imgurl = import.meta.env.VITE_IMAGE_PATH;

// const FacilityPopup = ({ facility, onClose }) => {
//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!facility) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [facility, onClose]);

//     if (!facility) return null;

//     return (
//         <div
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
//             onClick={onClose}
//         >
//             <div
//                 className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 {/* Header */}
//                 <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
//                     <div>
//                         <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
//                             {facility.title}
//                         </h2>
//                         {facility.category && (
//                             <p className="text-xs text-gray-500">
//                                 {facility.category}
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
//                     {/* Image */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Image
//                         </h3>
//                         {facility.image ? (
//                             <img
//                                 src={`${imgurl}/${facility.image}`}
//                                 alt={facility.title}
//                                 className="w-full h-64 lg:h-80 object-cover rounded-xl"
//                             />
//                         ) : (
//                             <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 No image uploaded
//                             </div>
//                         )}
//                     </div>

//                     {/* Category */}
//                     <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
//                         <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
//                             <Tag size={16} />
//                         </div>
//                         <div>
//                             <p className="text-xs text-gray-500">Category</p>
//                             <p className="text-sm font-medium text-gray-800">
//                                 {facility.category || "-"}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Description (scrolls inside its own box) */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Description
//                         </h3>
//                         <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
//                             <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
//                                 {facility.description || "-"}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Timestamps */}
//                     {(facility.created_at || facility.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {facility.created_at && (
//                                 <span>
//                                     Created:{" "}
//                                     {new Date(
//                                         facility.created_at,
//                                     ).toLocaleString()}
//                                 </span>
//                             )}
//                             {facility.updated_at && (
//                                 <span>
//                                     Updated:{" "}
//                                     {new Date(
//                                         facility.updated_at,
//                                     ).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default FacilityPopup;


import React, { useEffect } from "react";
import { X, Tag } from "lucide-react";
import parse from "html-react-parser";
import DOMPurify from "dompurify";

const imgurl = import.meta.env.VITE_IMAGE_PATH;

const FacilityPopup = ({ facility, onClose }) => {
    // Close on Escape + lock background scroll
    useEffect(() => {
        if (!facility) return;

        const onKeyDown = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [facility, onClose]);

    if (!facility) return null;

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
                            {facility.title}
                        </h2>
                        {facility.category && (
                            <p className="text-xs text-gray-500">
                                {facility.category}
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
                    {/* Image */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Image
                        </h3>
                        {facility.image ? (
                            <img
                                src={`${imgurl}/${facility.image}`}
                                alt={facility.title}
                                className="w-full h-64 lg:h-80 object-cover rounded-xl"
                            />
                        ) : (
                            <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                                No image uploaded
                            </div>
                        )}
                    </div>

                    {/* Category */}
                    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
                        <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
                            <Tag size={16} />
                        </div>
                        <div>
                            <p className="text-xs text-gray-500">Category</p>
                            <p className="text-sm font-medium text-gray-800">
                                {facility.category || "-"}
                            </p>
                        </div>
                    </div>

                    {/* Description (rich text, scrolls inside its own box) */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Description
                        </h3>
                        <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
                            {facility.description ? (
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
                                    {parse(
                                        DOMPurify.sanitize(
                                            facility.description,
                                        ),
                                    )}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-600">-</p>
                            )}
                        </div>
                    </div>

                    {/* Timestamps */}
                    {(facility.created_at || facility.updated_at) && (
                        <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
                            {facility.created_at && (
                                <span>
                                    Created:{" "}
                                    {new Date(
                                        facility.created_at,
                                    ).toLocaleString()}
                                </span>
                            )}
                            {facility.updated_at && (
                                <span>
                                    Updated:{" "}
                                    {new Date(
                                        facility.updated_at,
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

export default FacilityPopup;
