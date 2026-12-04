// import React, { useEffect, useState } from "react";
// import {
//     X,
//     Hash,
//     ImageIcon,
//     Trash2,
//     ChevronLeft,
//     ChevronRight,
// } from "lucide-react";

// const imgurl = import.meta.env.VITE_IMAGE_PATH;

// // index() already returns full URLs, but handle plain paths too
// const getImageUrl = (path) =>
//     path ? (path.startsWith("http") ? path : `${imgurl}/${path}`) : null;

// const RoomPopup = ({ room, onClose, onDeleteImage }) => {
//     const [activeIndex, setActiveIndex] = useState(0);

//     // Start at the first image whenever a different room is opened
//     useEffect(() => {
//         setActiveIndex(0);
//     }, [room?.id]);

//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!room) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [room, onClose]);

//     if (!room) return null;

//     const images = room.images || [];

//     // Keep the index valid after an image is deleted
//     const safeIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
//     const currentImage = images[safeIndex];

//     const prev = () =>
//         setActiveIndex(safeIndex === 0 ? images.length - 1 : safeIndex - 1);
//     const next = () =>
//         setActiveIndex(safeIndex === images.length - 1 ? 0 : safeIndex + 1);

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
//                             {room.title}
//                         </h2>
//                         {room.slug && (
//                             <p className="text-xs text-gray-500">
//                                 /{room.slug}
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
//                     {/* Images */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Images
//                             {images.length > 0 && (
//                                 <span className="ml-2 text-xs font-normal text-gray-400">
//                                     ({images.length})
//                                 </span>
//                             )}
//                         </h3>

//                         {images.length > 0 ? (
//                             <div className="space-y-3">
//                                 <div className="relative">
//                                     <img
//                                         src={getImageUrl(currentImage?.image_path)}
//                                         alt={`Room ${room.room_no} - Image ${safeIndex + 1}`}
//                                         className="w-full h-64 lg:h-80 object-cover rounded-xl"
//                                     />
//                                     {images.length > 1 && (
//                                         <>
//                                             <button
//                                                 onClick={prev}
//                                                 className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Previous image"
//                                             >
//                                                 <ChevronLeft size={22} />
//                                             </button>
//                                             <button
//                                                 onClick={next}
//                                                 className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Next image"
//                                             >
//                                                 <ChevronRight size={22} />
//                                             </button>
//                                         </>
//                                     )}
//                                 </div>

//                                 {/* Counter + delete */}
//                                 <div className="flex items-center justify-between text-sm">
//                                     <span className="text-gray-500">
//                                         Image {safeIndex + 1} of {images.length}
//                                     </span>
//                                     {onDeleteImage && (
//                                         <button
//                                             onClick={() =>
//                                                 onDeleteImage(
//                                                     room.id,
//                                                     currentImage.id,
//                                                 )
//                                             }
//                                             className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
//                                         >
//                                             <Trash2 size={16} />
//                                             Delete Image
//                                         </button>
//                                     )}
//                                 </div>

//                                 {/* Thumbnails */}
//                                 {images.length > 1 && (
//                                     <div className="flex gap-2 overflow-x-auto pb-1">
//                                         {images.map((image, index) => (
//                                             <img
//                                                 key={image.id}
//                                                 src={getImageUrl(image.image_path)}
//                                                 alt=""
//                                                 onClick={() => setActiveIndex(index)}
//                                                 className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
//                                                     index === safeIndex
//                                                         ? "border-indigo-600"
//                                                         : "border-transparent opacity-70 hover:opacity-100"
//                                                 }`}
//                                             />
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <div className="flex h-40 flex-col items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 <ImageIcon size={32} className="mb-2" />
//                                 No images available for this room
//                             </div>
//                         )}
//                     </div>

//                     {/* Room number */}
//                     <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 sm:max-w-xs">
//                         <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
//                             <Hash size={16} />
//                         </div>
//                         <div>
//                             <p className="text-xs text-gray-500">Room No</p>
//                             <p className="text-sm font-medium text-gray-800">
//                                 {room.room_no || "-"}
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
//                                 {room.description || "-"}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Timestamps */}
//                     {(room.created_at || room.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {room.created_at && (
//                                 <span>
//                                     Created:{" "}
//                                     {new Date(room.created_at).toLocaleString()}
//                                 </span>
//                             )}
//                             {room.updated_at && (
//                                 <span>
//                                     Updated:{" "}
//                                     {new Date(room.updated_at).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RoomPopup;



import React, { useEffect, useState } from "react";
import {
    X,
    Tag,
    Eye,
    Users,
    Ruler,
    BedDouble,
    CheckCircle2,
    ImageIcon,
    Trash2,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import parse from "html-react-parser";
import DOMPurify from "dompurify";

const imgurl = import.meta.env.VITE_IMAGE_PATH;

// Works for full URLs (any host), "/storage/..." paths, and plain "rooms/x.jpg" paths.
// The host from the API is ignored, so VITE_IMAGE_PATH is always the base.
const getImageUrl = (path) => {
    if (!path) return null;

    const relative = path
        .replace(/^https?:\/\/[^/]+/, "") // drop host
        .replace(/^\/?storage\//, "") // drop leading storage/
        .replace(/^\//, ""); // drop leading slash

    return `${imgurl}/${relative}`;
};

const InfoItem = ({ icon: Icon, label, value }) => (
    <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3">
        <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
            <Icon size={16} />
        </div>
        <div>
            <p className="text-xs text-gray-500">{label}</p>
            <p className="text-sm font-medium text-gray-800">{value || "-"}</p>
        </div>
    </div>
);

const RoomPopup = ({ room, onClose, onDeleteImage }) => {
    const [activeIndex, setActiveIndex] = useState(0);

    // Start at the first image whenever a different room is opened
    useEffect(() => {
        setActiveIndex(0);
    }, [room?.id]);

    // Close on Escape + lock background scroll
    useEffect(() => {
        if (!room) return;

        const onKeyDown = (e) => e.key === "Escape" && onClose();
        document.addEventListener("keydown", onKeyDown);
        document.body.style.overflow = "hidden";

        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.body.style.overflow = "";
        };
    }, [room, onClose]);

    if (!room) return null;

    const images = room.images || [];

    // Keep the index valid after an image is deleted
    const safeIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
    const currentImage = images[safeIndex];

    const prev = () =>
        setActiveIndex(safeIndex === 0 ? images.length - 1 : safeIndex - 1);
    const next = () =>
        setActiveIndex(safeIndex === images.length - 1 ? 0 : safeIndex + 1);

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
                            {room.title}
                        </h2>
                        {room.slug && (
                            <p className="text-xs text-gray-500">
                                /{room.slug}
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
                    {/* Images */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Images
                            {images.length > 0 && (
                                <span className="ml-2 text-xs font-normal text-gray-400">
                                    ({images.length})
                                </span>
                            )}
                        </h3>

                        {images.length > 0 ? (
                            <div className="space-y-3">
                                <div className="relative">
                                    <img
                                        src={getImageUrl(currentImage?.image_path)}
                                        alt={`${room.title} - Image ${safeIndex + 1}`}
                                        className="w-full h-64 lg:h-80 object-cover rounded-xl"
                                    />
                                    {images.length > 1 && (
                                        <>
                                            <button
                                                onClick={prev}
                                                className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
                                                title="Previous image"
                                            >
                                                <ChevronLeft size={22} />
                                            </button>
                                            <button
                                                onClick={next}
                                                className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
                                                title="Next image"
                                            >
                                                <ChevronRight size={22} />
                                            </button>
                                        </>
                                    )}
                                </div>

                                {/* Counter + delete */}
                                <div className="flex items-center justify-between text-sm">
                                    <span className="text-gray-500">
                                        Image {safeIndex + 1} of {images.length}
                                    </span>
                                    {onDeleteImage && (
                                        <button
                                            onClick={() =>
                                                onDeleteImage(
                                                    room.id,
                                                    currentImage.id,
                                                )
                                            }
                                            className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
                                        >
                                            <Trash2 size={16} />
                                            Delete Image
                                        </button>
                                    )}
                                </div>

                                {/* Thumbnails */}
                                {images.length > 1 && (
                                    <div className="flex gap-2 overflow-x-auto pb-1">
                                        {images.map((image, index) => (
                                            <img
                                                key={image.id}
                                                src={getImageUrl(image.image_path)}
                                                alt=""
                                                onClick={() => setActiveIndex(index)}
                                                className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
                                                    index === safeIndex
                                                        ? "border-indigo-600"
                                                        : "border-transparent opacity-70 hover:opacity-100"
                                                }`}
                                            />
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="flex h-40 flex-col items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
                                <ImageIcon size={32} className="mb-2" />
                                No images available for this room
                            </div>
                        )}
                    </div>

                    {/* Quick info */}
                    <div className="grid grid-cols-2 lg:grid-cols-3 gap-3">
                        <InfoItem icon={Tag} label="Category" value={room.category} />
                        <InfoItem icon={Ruler} label="Size" value={room.size} />
                        <InfoItem icon={Eye} label="View" value={room.view} />
                        <InfoItem icon={Users} label="Occupancy" value={room.occupancy} />
                        <InfoItem icon={BedDouble} label="Bed" value={room.bed} />
                    </div>

                    {/* Description (rich text, scrolls inside its own box) */}
                    <div>
                        <h3 className="mb-2 text-base font-semibold text-gray-800">
                            Description
                        </h3>
                        <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
                            {room.description ? (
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
                                    {parse(DOMPurify.sanitize(room.description))}
                                </div>
                            ) : (
                                <p className="text-sm text-gray-600">-</p>
                            )}
                        </div>
                    </div>

                    {/* Amenities */}
                    <div>
                        <h3 className="mb-2 flex items-center gap-2 text-base font-semibold text-gray-800">
                            <CheckCircle2 size={16} className="text-indigo-600" />
                            Amenities
                            {room.amenities?.length > 0 && (
                                <span className="text-xs font-normal text-gray-400">
                                    ({room.amenities.length})
                                </span>
                            )}
                        </h3>
                        {room.amenities?.length ? (
                            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5">
                                {room.amenities.map((a) => (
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

                    {/* Timestamps */}
                    {(room.created_at || room.updated_at) && (
                        <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
                            {room.created_at && (
                                <span>
                                    Created:{" "}
                                    {new Date(room.created_at).toLocaleString()}
                                </span>
                            )}
                            {room.updated_at && (
                                <span>
                                    Updated:{" "}
                                    {new Date(room.updated_at).toLocaleString()}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default RoomPopup;


// import React, { useEffect, useState } from "react";
// import {
//     X,
//     Hash,
//     ImageIcon,
//     Trash2,
//     ChevronLeft,
//     ChevronRight,
// } from "lucide-react";
// import parse from "html-react-parser";
// import DOMPurify from "dompurify";

// const imgurl = import.meta.env.VITE_IMAGE_PATH;

// // Works for full URLs (any host), "/storage/..." paths, and plain "rooms/x.jpg" paths.
// // The host from the API is ignored, so VITE_IMAGE_PATH is always the base.
// const getImageUrl = (path) => {
//     if (!path) return null;

//     const relative = path
//         .replace(/^https?:\/\/[^/]+/, "") // drop host
//         .replace(/^\/?storage\//, "") // drop leading storage/
//         .replace(/^\//, ""); // drop leading slash

//     return `${imgurl}/${relative}`;
// };

// const RoomPopup = ({ room, onClose, onDeleteImage }) => {
//     const [activeIndex, setActiveIndex] = useState(0);

//     // Start at the first image whenever a different room is opened
//     useEffect(() => {
//         setActiveIndex(0);
//     }, [room?.id]);

//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!room) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [room, onClose]);

//     if (!room) return null;

//     const images = room.images || [];

//     // Keep the index valid after an image is deleted
//     const safeIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
//     const currentImage = images[safeIndex];

//     const prev = () =>
//         setActiveIndex(safeIndex === 0 ? images.length - 1 : safeIndex - 1);
//     const next = () =>
//         setActiveIndex(safeIndex === images.length - 1 ? 0 : safeIndex + 1);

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
//                             {room.title}
//                         </h2>
//                         {room.slug && (
//                             <p className="text-xs text-gray-500">
//                                 /{room.slug}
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
//                     {/* Images */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Images
//                             {images.length > 0 && (
//                                 <span className="ml-2 text-xs font-normal text-gray-400">
//                                     ({images.length})
//                                 </span>
//                             )}
//                         </h3>

//                         {images.length > 0 ? (
//                             <div className="space-y-3">
//                                 <div className="relative">
//                                     <img
//                                         src={getImageUrl(currentImage?.image_path)}
//                                         alt={`Room ${room.room_no} - Image ${safeIndex + 1}`}
//                                         className="w-full h-64 lg:h-80 object-cover rounded-xl"
//                                     />
//                                     {images.length > 1 && (
//                                         <>
//                                             <button
//                                                 onClick={prev}
//                                                 className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Previous image"
//                                             >
//                                                 <ChevronLeft size={22} />
//                                             </button>
//                                             <button
//                                                 onClick={next}
//                                                 className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Next image"
//                                             >
//                                                 <ChevronRight size={22} />
//                                             </button>
//                                         </>
//                                     )}
//                                 </div>

//                                 {/* Counter + delete */}
//                                 <div className="flex items-center justify-between text-sm">
//                                     <span className="text-gray-500">
//                                         Image {safeIndex + 1} of {images.length}
//                                     </span>
//                                     {onDeleteImage && (
//                                         <button
//                                             onClick={() =>
//                                                 onDeleteImage(
//                                                     room.id,
//                                                     currentImage.id,
//                                                 )
//                                             }
//                                             className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
//                                         >
//                                             <Trash2 size={16} />
//                                             Delete Image
//                                         </button>
//                                     )}
//                                 </div>

//                                 {/* Thumbnails */}
//                                 {images.length > 1 && (
//                                     <div className="flex gap-2 overflow-x-auto pb-1">
//                                         {images.map((image, index) => (
//                                             <img
//                                                 key={image.id}
//                                                 src={getImageUrl(image.image_path)}
//                                                 alt=""
//                                                 onClick={() => setActiveIndex(index)}
//                                                 className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
//                                                     index === safeIndex
//                                                         ? "border-indigo-600"
//                                                         : "border-transparent opacity-70 hover:opacity-100"
//                                                 }`}
//                                             />
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <div className="flex h-40 flex-col items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 <ImageIcon size={32} className="mb-2" />
//                                 No images available for this room
//                             </div>
//                         )}
//                     </div>

//                     {/* Room number */}
//                     <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 sm:max-w-xs">
//                         <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
//                             <Hash size={16} />
//                         </div>
//                         <div>
//                             <p className="text-xs text-gray-500">Room No</p>
//                             <p className="text-sm font-medium text-gray-800">
//                                 {room.room_no || "-"}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Description (rich text, scrolls inside its own box) */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Description
//                         </h3>
//                         <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
//                             {room.description ? (
//                                 <div
//                                     className="break-words text-sm leading-relaxed text-gray-600
//                                         [&_p]:mb-2
//                                         [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-2
//                                         [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mb-2
//                                         [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-2
//                                         [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2
//                                         [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2
//                                         [&_a]:text-indigo-600 [&_a]:underline
//                                         [&_strong]:font-semibold
//                                         [&_img]:max-w-full [&_img]:rounded-lg"
//                                 >
//                                     {parse(DOMPurify.sanitize(room.description))}
//                                 </div>
//                             ) : (
//                                 <p className="text-sm text-gray-600">-</p>
//                             )}
//                         </div>
//                     </div>

//                     {/* Timestamps */}
//                     {(room.created_at || room.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {room.created_at && (
//                                 <span>
//                                     Created:{" "}
//                                     {new Date(room.created_at).toLocaleString()}
//                                 </span>
//                             )}
//                             {room.updated_at && (
//                                 <span>
//                                     Updated:{" "}
//                                     {new Date(room.updated_at).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RoomPopup;


// import React, { useEffect, useState } from "react";
// import {
//     X,
//     Hash,
//     ImageIcon,
//     Trash2,
//     ChevronLeft,
//     ChevronRight,
// } from "lucide-react";
// import parse from "html-react-parser";
// import DOMPurify from "dompurify";

// const imgurl = import.meta.env.VITE_IMAGE_PATH;

// // index() already returns full URLs, but handle plain paths too
// const getImageUrl = (path) =>
//     path ? (path.startsWith("http") ? path : `${imgurl}/${path}`) : null;

// const RoomPopup = ({ room, onClose, onDeleteImage }) => {
//     const [activeIndex, setActiveIndex] = useState(0);

//     // Start at the first image whenever a different room is opened
//     useEffect(() => {
//         setActiveIndex(0);
//     }, [room?.id]);

//     // Close on Escape + lock background scroll
//     useEffect(() => {
//         if (!room) return;

//         const onKeyDown = (e) => e.key === "Escape" && onClose();
//         document.addEventListener("keydown", onKeyDown);
//         document.body.style.overflow = "hidden";

//         return () => {
//             document.removeEventListener("keydown", onKeyDown);
//             document.body.style.overflow = "";
//         };
//     }, [room, onClose]);

//     if (!room) return null;

//     const images = room.images || [];

//     // Keep the index valid after an image is deleted
//     const safeIndex = Math.min(activeIndex, Math.max(images.length - 1, 0));
//     const currentImage = images[safeIndex];

//     const prev = () =>
//         setActiveIndex(safeIndex === 0 ? images.length - 1 : safeIndex - 1);
//     const next = () =>
//         setActiveIndex(safeIndex === images.length - 1 ? 0 : safeIndex + 1);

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
//                             {room.title}
//                         </h2>
//                         {room.slug && (
//                             <p className="text-xs text-gray-500">
//                                 /{room.slug}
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
//                     {/* Images */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Images
//                             {images.length > 0 && (
//                                 <span className="ml-2 text-xs font-normal text-gray-400">
//                                     ({images.length})
//                                 </span>
//                             )}
//                         </h3>

//                         {images.length > 0 ? (
//                             <div className="space-y-3">
//                                 <div className="relative">
//                                     <img
//                                         src={getImageUrl(currentImage?.image_path)}
//                                         alt={`Room ${room.room_no} - Image ${safeIndex + 1}`}
//                                         className="w-full h-64 lg:h-80 object-cover rounded-xl"
//                                     />
//                                     {images.length > 1 && (
//                                         <>
//                                             <button
//                                                 onClick={prev}
//                                                 className="absolute left-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Previous image"
//                                             >
//                                                 <ChevronLeft size={22} />
//                                             </button>
//                                             <button
//                                                 onClick={next}
//                                                 className="absolute right-2 top-1/2 -translate-y-1/2 rounded-full bg-black/50 p-2 text-white hover:bg-black/70 transition"
//                                                 title="Next image"
//                                             >
//                                                 <ChevronRight size={22} />
//                                             </button>
//                                         </>
//                                     )}
//                                 </div>

//                                 {/* Counter + delete */}
//                                 <div className="flex items-center justify-between text-sm">
//                                     <span className="text-gray-500">
//                                         Image {safeIndex + 1} of {images.length}
//                                     </span>
//                                     {onDeleteImage && (
//                                         <button
//                                             onClick={() =>
//                                                 onDeleteImage(
//                                                     room.id,
//                                                     currentImage.id,
//                                                 )
//                                             }
//                                             className="flex items-center gap-1 text-red-600 hover:text-red-800 transition"
//                                         >
//                                             <Trash2 size={16} />
//                                             Delete Image
//                                         </button>
//                                     )}
//                                 </div>

//                                 {/* Thumbnails */}
//                                 {images.length > 1 && (
//                                     <div className="flex gap-2 overflow-x-auto pb-1">
//                                         {images.map((image, index) => (
//                                             <img
//                                                 key={image.id}
//                                                 src={getImageUrl(image.image_path)}
//                                                 alt=""
//                                                 onClick={() => setActiveIndex(index)}
//                                                 className={`w-20 h-16 shrink-0 object-cover rounded-lg cursor-pointer border-2 transition ${
//                                                     index === safeIndex
//                                                         ? "border-indigo-600"
//                                                         : "border-transparent opacity-70 hover:opacity-100"
//                                                 }`}
//                                             />
//                                         ))}
//                                     </div>
//                                 )}
//                             </div>
//                         ) : (
//                             <div className="flex h-40 flex-col items-center justify-center rounded-xl bg-gray-100 text-sm text-gray-400">
//                                 <ImageIcon size={32} className="mb-2" />
//                                 No images available for this room
//                             </div>
//                         )}
//                     </div>

//                     {/* Room number */}
//                     <div className="flex items-start gap-3 rounded-xl border border-gray-100 bg-gray-50 p-3 sm:max-w-xs">
//                         <div className="p-2 rounded-lg bg-indigo-100 text-indigo-600">
//                             <Hash size={16} />
//                         </div>
//                         <div>
//                             <p className="text-xs text-gray-500">Room No</p>
//                             <p className="text-sm font-medium text-gray-800">
//                                 {room.room_no || "-"}
//                             </p>
//                         </div>
//                     </div>

//                     {/* Description (rich text, scrolls inside its own box) */}
//                     <div>
//                         <h3 className="mb-2 text-base font-semibold text-gray-800">
//                             Description
//                         </h3>
//                         <div className="max-h-48 overflow-y-auto rounded-xl border border-gray-100 bg-gray-50 p-4">
//                             {room.description ? (
//                                 <div
//                                     className="break-words text-sm leading-relaxed text-gray-600
//                                         [&_p]:mb-2
//                                         [&_h1]:text-xl [&_h1]:font-bold [&_h1]:mb-2
//                                         [&_h2]:text-lg [&_h2]:font-bold [&_h2]:mb-2
//                                         [&_h3]:text-base [&_h3]:font-semibold [&_h3]:mb-2
//                                         [&_ul]:list-disc [&_ul]:pl-5 [&_ul]:mb-2
//                                         [&_ol]:list-decimal [&_ol]:pl-5 [&_ol]:mb-2
//                                         [&_a]:text-indigo-600 [&_a]:underline
//                                         [&_strong]:font-semibold
//                                         [&_img]:max-w-full [&_img]:rounded-lg"
//                                 >
//                                     {parse(DOMPurify.sanitize(room.description))}
//                                 </div>
//                             ) : (
//                                 <p className="text-sm text-gray-600">-</p>
//                             )}
//                         </div>
//                     </div>

//                     {/* Timestamps */}
//                     {(room.created_at || room.updated_at) && (
//                         <div className="flex flex-wrap gap-4 border-t pt-4 text-xs text-gray-400">
//                             {room.created_at && (
//                                 <span>
//                                     Created:{" "}
//                                     {new Date(room.created_at).toLocaleString()}
//                                 </span>
//                             )}
//                             {room.updated_at && (
//                                 <span>
//                                     Updated:{" "}
//                                     {new Date(room.updated_at).toLocaleString()}
//                                 </span>
//                             )}
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </div>
//     );
// };

// export default RoomPopup;

