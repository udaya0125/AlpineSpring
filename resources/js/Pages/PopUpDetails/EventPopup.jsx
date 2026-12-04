// import React, { useEffect, useState } from "react";
// import {
//     X,
//     Tag,
//     Users,
//     Ruler,
//     Clock,
//     Banknote,
//     CheckCircle2,
//     Sparkles,
// } from "lucide-react";

// const storageUrl = (path) => (path ? `/storage/${path}` : null);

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

// const EventPopup = ({ event, onClose }) => {
//     const [activeImage, setActiveImage] = useState(null);

//     // Reset the main gallery image whenever a different event is opened
//     useEffect(() => {
//         setActiveImage(null);
//     }, [event]);

//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!event) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [event, onClose]);

//     if (!event) return null;

//     const heroUrl = storageUrl(event.hero_image);

//     // Gallery images only (hero image is shown separately)
//     const galleryUrls = [
//         ...new Set(
//             (event.images || [])
//                 .map((img) => storageUrl(img.image))
//                 .filter(Boolean),
//         ),
//     ];

//     const currentImage = activeImage || galleryUrls[0];

//     return (
//         <div
//             className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
//             onClick={onClose}
//         >
//             <div
//                 className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 {/* Header */}
//                 <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
//                     <div>
//                         <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
//                             {event.title}
//                         </h2>
//                         <p className="text-xs text-gray-500">/{event.slug}</p>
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
//                     {/* Gallery: main image + thumbnails */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Gallery Images
//                             {galleryUrls.length > 0 && (
//                                 <span className="ml-2 text-xs font-normal text-gray-400">
//                                     ({galleryUrls.length})
//                                 </span>
//                             )}
//                         </h3>
//                         {galleryUrls.length > 0 ? (
//                             <div className="space-y-3">
//                                 <img
//                                     src={currentImage}
//                                     alt={event.title}
//                                     className="w-full h-64 lg:h-80 object-cover rounded-xl"
//                                 />
//                                 {galleryUrls.length > 1 && (
//                                     <div className="flex gap-2 overflow-x-auto pb-1">
//                                         {galleryUrls.map((url) => (
//                                             <img
//                                                 key={url}
//                                                 src={url}
//                                                 alt=""
//                                                 onClick={() => setActiveImage(url)}
//                                                 className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
//                                                     currentImage === url
//                                                         ? "border-indigo-600"
//                                                         : "border-transparent opacity-70 hover:opacity-100"
//                                                 }`}
//                                             />
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 No gallery images uploaded
//                             </div>
//                         )}
//                     </div>

//                     {/* Quick info */}
//                     <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
//                         <InfoItem icon={Tag} label="Category" value={event.category} />
//                         <InfoItem icon={Banknote} label="Price" value={event.price} />
//                         <InfoItem icon={Users} label="Capacity" value={event.capacity} />
//                         <InfoItem icon={Ruler} label="Size" value={event.size} />
//                         <InfoItem icon={Clock} label="Duration" value={event.duration} />
//                     </div>

//                     {/* Description */}
//                     {/* <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Description
//                         </h3>
//                         <p className="whitespace-pre-line text-sm leading-relaxed text-gray-600">
//                             {event.description || "-"}
//                         </p>
//                     </div> */}
//                     {/* Description */}
// <div>
//     <h3 className="mb-2 text-base font-semibold text-gray-800">
//         Description
//     </h3>
//     <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
//         <p className="whitespace-pre-line break-words text-sm leading-relaxed text-gray-600">
//             {event.description || "-"}
//         </p>
//     </div>
// </div>

//                     {/* Hero image (separate, in the middle) */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Hero Image
//                         </h3>
//                         {heroUrl ? (
//                             <img
//                                 src={heroUrl}
//                                 alt={`${event.title} hero`}
//                                 className="w-full h-56 lg:h-72 object-cover rounded-xl"
//                             />
//                         ) : (
//                             <div className="flex h-32 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 No hero image uploaded
//                             </div>
//                         )}
//                     </div>

//                     {/* Features & Amenities */}
//                     <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
//                         <div>
//                             <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-800">
//                                 <Sparkles size={16} className="text-indigo-600" />
//                                 Features
//                             </h3>
//                             {event.features?.length ? (
//                                 <ul className="space-y-1.5">
//                                     {event.features.map((f) => (
//                                         <li
//                                             key={f.id}
//                                             className="flex items-center gap-2 text-sm text-gray-600"
//                                         >
//                                             <CheckCircle2 size={14} className="text-green-600" />
//                                             {f.feature}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             ) : (
//                                 <p className="text-sm text-gray-400">No features added.</p>
//                             )}
//                         </div>

//                         <div>
//                             <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-800">
//                                 <CheckCircle2 size={16} className="text-indigo-600" />
//                                 Amenities
//                             </h3>
//                             {event.amenities?.length ? (
//                                 <ul className="space-y-1.5">
//                                     {event.amenities.map((a) => (
//                                         <li
//                                             key={a.id}
//                                             className="flex items-center gap-2 text-sm text-gray-600"
//                                         >
//                                             <CheckCircle2 size={14} className="text-green-600" />
//                                             {a.amenity}
//                                         </li>
//                                     ))}
//                                 </ul>
//                             ) : (
//                                 <p className="text-sm text-gray-400">No amenities added.</p>
//                             )}
//                         </div>
//                     </div>

//                     {/* Timestamps */}
//                     {(event.created_at || event.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {event.created_at && (
//                                 <span>
//                                     Created: {new Date(event.created_at).toLocaleString()}
//                                 </span>
//                             )}
//                             {event.updated_at && (
//                                 <span>
//                                     Updated: {new Date(event.updated_at).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default EventPopup;



import React, { useEffect, useState } from "react";
import {
    X,
    Tag,
    Users,
    Ruler,
    Clock,
    Banknote,
    CheckCircle2,
    Sparkles,
} from "lucide-react";
import parse from "html-react-parser";
import DOMPurify from "dompurify";


const imgurl = import.meta.env.VITE_IMAGE_PATH;
const storageUrl = (path) => (path ? `${imgurl}/${path}` : null);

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

const EventPopup = ({ event, onClose }) => {
    const [activeImage, setActiveImage] = useState(null);

    // Reset the main gallery image whenever a different event is opened
    useEffect(() => {
        setActiveImage(null);
    }, [event]);

    // Close on Escape + lock background scroll
    useEffect(() => {
        if (!event) return;

        const onKeyDown = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [event, onClose]);

    if (!event) return null;

    const heroUrl = storageUrl(event.hero_image);

    // Gallery images only (hero image is shown separately)
    const galleryUrls = [
        ...new Set(
            (event.images || [])
                .map((img) => storageUrl(img.image))
                .filter(Boolean),
        ),
    ];

    const currentImage = activeImage || galleryUrls[0];

    return (
        <div
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4"
            onClick={onClose}
        >
            <div
                className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-white shadow-xl"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 z-10 flex items-start justify-between gap-4 border-b bg-white px-6 py-4">
                    <div>
                        <h2 className="text-xl lg:text-2xl font-bold text-gray-800">
                            {event.title}
                        </h2>
                        <p className="text-xs text-gray-500">/{event.slug}</p>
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
                    {/* Gallery: main image + thumbnails */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Gallery Images
                            {galleryUrls.length > 0 && (
                                <span className="ml-2 text-xs font-normal text-gray-400">
                                    ({galleryUrls.length})
                                </span>
                            )}
                        </h3>
                        {galleryUrls.length > 0 ? (
                            <div className="space-y-3">
                                <img
                                    src={currentImage}
                                    alt={event.title}
                                    className="w-full h-64 lg:h-80 object-cover rounded-xl"
                                />
                                {galleryUrls.length > 1 && (
                                    <div className="flex gap-2 overflow-x-auto pb-1">
                                        {galleryUrls.map((url) => (
                                            <img
                                                key={url}
                                                src={url}
                                                alt=""
                                                onClick={() => setActiveImage(url)}
                                                className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
                                                    currentImage === url
                                                        ? "border-indigo-600"
                                                        : "border-transparent opacity-70 hover:opacity-100"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex h-40 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                                No gallery images uploaded
                            </div>
                        )}
                    </div>

                    {/* Quick info */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <InfoItem icon={Tag} label="Category" value={event.category} />
                        <InfoItem icon={Banknote} label="Price" value={event.price} />
                        <InfoItem icon={Users} label="Capacity" value={event.capacity} />
                        <InfoItem icon={Ruler} label="Size" value={event.size} />
                        <InfoItem icon={Clock} label="Duration" value={event.duration} />
                    </div>

                    {/* Description (rich text, scrolls inside its own box) */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Description
                        </h3>
                        <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
                            {event.description ? (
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
                                    {parse(DOMPurify.sanitize(event.description))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-600">-</p>
                            )}
                        </div>
                    </div>

                    {/* Hero image (separate, in the middle) */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Hero Image
                        </h3>
                        {heroUrl ? (
                            <img
                                src={heroUrl}
                                alt={`${event.title} hero`}
                                className="w-full h-56 lg:h-72 object-cover rounded-xl"
                            />
                        ) : (
                            <div className="flex h-32 items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                                No hero image uploaded
                            </div>
                        )}
                    </div>

                    {/* Features & Amenities */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        <div>
                            <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-800">
                                <Sparkles size={16} className="text-indigo-600" />
                                Features
                            </h3>
                            {event.features?.length ? (
                                <ul className="space-y-1.5">
                                    {event.features.map((f) => (
                                        <li
                                            key={f.id}
                                            className="flex items-center gap-2 text-sm text-gray-600"
                                        >
                                            <CheckCircle2 size={14} className="text-green-600" />
                                            {f.feature}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-400">No features added.</p>
                            )}
                        </div>

                        <div>
                            <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-800">
                                <CheckCircle2 size={16} className="text-indigo-600" />
                                Amenities
                            </h3>
                            {event.amenities?.length ? (
                                <ul className="space-y-1.5">
                                    {event.amenities.map((a) => (
                                        <li
                                            key={a.id}
                                            className="flex items-center gap-2 text-sm text-gray-600"
                                        >
                                            <CheckCircle2 size={14} className="text-green-600" />
                                            {a.amenity}
                                        </li>
                                    ))}
                                </ul>
                            ) : (
                                <p className="text-sm text-gray-400">No amenities added.</p>
                            )}
                        </div>
                    </div>

                    {/* Timestamps */}
                    {(event.created_at || event.updated_at) && (
                        <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
                            {event.created_at && (
                                <span>
                                    Created: {new Date(event.created_at).toLocaleString()}
                                </span>
                            )}
                            {event.updated_at && (
                                <span>
                                    Updated: {new Date(event.updated_at).toLocaleString()}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default EventPopup;

