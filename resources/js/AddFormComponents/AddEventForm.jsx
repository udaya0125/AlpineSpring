// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { X, Plus, Trash2 } from "lucide-react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const emptyForm = {
//     title: "",
//     slug: "",
//     description: "",
//     price: "",
//     category: "",
//     capacity: "",
//     size: "",
//     duration: "",
//     hero_image: null,
//     images: [],
//     features: [],
//     amenities: [],
// };

// const quillModules = {
//     toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ list: "ordered" }, { list: "bullet" }],
//         [{ indent: "-1" }, { indent: "+1" }],
//         ["link"],
//         ["clean"],
//     ],
// };

// const quillFormats = [
//     "header",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "list",
//     "bullet",
//     "indent",
//     "link",
// ];

// // Quill returns "<p><br></p>" when empty
// const isQuillEmpty = (html) =>
//     !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

// const slugify = (text) =>
//     text
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const AddEventForm = ({
//     showForm,
//     setShowForm,
//     setReloadTrigger,
//     editingEvent,
//     setEditingEvent,
//     handleUpdate,
// }) => {
//     const [submitting, setSubmitting] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [eventForm, setEventForm] = useState(emptyForm);

//     // Populate the form when editing
//     useEffect(() => {
//         if (editingEvent) {
//             setEventForm({
//                 title: editingEvent.title ?? "",
//                 slug: editingEvent.slug ?? "",
//                 description: editingEvent.description ?? "",
//                 price: editingEvent.price ?? "",
//                 category: editingEvent.category ?? "",
//                 capacity: editingEvent.capacity ?? "",
//                 size: editingEvent.size ?? "",
//                 duration: editingEvent.duration ?? "",
//                 hero_image: null,
//                 images: [],
//                 features: (editingEvent.features || []).map((f) => f.feature),
//                 amenities: (editingEvent.amenities || []).map(
//                     (a) => a.amenity,
//                 ),
//             });
//             setShowForm(true);
//         } else {
//             setEventForm(emptyForm);
//         }
//         setErrors({});
//     }, [editingEvent]);

//     const resetAndClose = () => {
//         setEventForm(emptyForm);
//         setErrors({});
//         setShowForm(false);
//         setEditingEvent(null);
//     };

//     // Create event
//     const handleCreate = async (formData) => {
//         try {
//             await axios.post(route("ourevents.store"), formData, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             });
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Error creating event", error);
//             throw error;
//         }
//     };

//     // Generic input change
//     const handleChange = (e) => {
//         const { name, value, type, files } = e.target;

//         if (type === "file") {
//             if (name === "images") {
//                 setEventForm((prev) => ({
//                     ...prev,
//                     images: Array.from(files),
//                 }));
//             } else {
//                 setEventForm((prev) => ({
//                     ...prev,
//                     [name]: files[0] || null,
//                 }));
//             }
//             return;
//         }

//         setEventForm((prev) => ({ ...prev, [name]: value }));
//     };

//     // Rich text description change
//     const handleDescriptionChange = (content) => {
//         setEventForm((prev) => ({
//             ...prev,
//             description: isQuillEmpty(content) ? "" : content,
//         }));
//     };

//     // Generate slug from the title
//     const handleGenerateSlug = () => {
//         setEventForm((prev) => ({
//             ...prev,
//             slug: slugify(prev.title),
//         }));
//     };

//     // ---------- Features / amenities list helpers ----------

//     const addListItem = (field) => {
//         setEventForm((prev) => ({
//             ...prev,
//             [field]: [...prev[field], ""],
//         }));
//     };

//     const updateListItem = (field, index, value) => {
//         setEventForm((prev) => ({
//             ...prev,
//             [field]: prev[field].map((item, i) =>
//                 i === index ? value : item,
//             ),
//         }));
//     };

//     const removeListItem = (field, index) => {
//         setEventForm((prev) => ({
//             ...prev,
//             [field]: prev[field].filter((_, i) => i !== index),
//         }));
//     };

//     // Drop blank rows, trim, and remove duplicates before sending
//     const cleanList = (list) => [
//         ...new Set(list.map((item) => item.trim()).filter(Boolean)),
//     ];

//     // ---------- Submit ----------

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setErrors({});

//         const formData = new FormData();

//         formData.append("title", eventForm.title);
//         formData.append("slug", eventForm.slug);
//         formData.append(
//             "description",
//             isQuillEmpty(eventForm.description) ? "" : eventForm.description,
//         );
//         formData.append("price", eventForm.price);
//         formData.append("category", eventForm.category);
//         formData.append("capacity", eventForm.capacity);
//         formData.append("size", eventForm.size);
//         formData.append("duration", eventForm.duration);

//         if (eventForm.hero_image instanceof File) {
//             formData.append("hero_image", eventForm.hero_image);
//         }

//         eventForm.images.forEach((file) => {
//             formData.append("images[]", file);
//         });

//         cleanList(eventForm.features).forEach((feature) => {
//             formData.append("features[]", feature);
//         });

//         cleanList(eventForm.amenities).forEach((amenity) => {
//             formData.append("amenities[]", amenity);
//         });

//         try {
//             setSubmitting(true);

//             if (editingEvent) {
//                 // Needed so cleared features/amenities are removed on the server
//                 formData.append("sync_relations", "1");
//                 await handleUpdate(formData, editingEvent.id);
//             } else {
//                 await handleCreate(formData);
//             }

//             resetAndClose();
//         } catch (error) {
//             console.log("Error saving data", error);
//             if (error.response?.status === 422) {
//                 setErrors(error.response.data.errors || {});
//             }
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     if (!showForm) return null;

//     const inputClass =
//         "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";
//     const labelClass = "block text-sm font-medium text-gray-700 mb-1";

//     const fieldError = (name) =>
//         errors[name] ? (
//             <p className="text-red-500 text-xs mt-1">{errors[name][0]}</p>
//         ) : null;

//     // Task-List-style box (features & amenities)
//     const renderListBox = (title, field, singular) => {
//         const items = eventForm[field];

//         return (
//             <div className="border border-stone-200 rounded-lg p-4 bg-stone-50">
//                 <div className="flex justify-between items-center mb-3">
//                     <label className="block text-xs font-semibold tracking-wide text-stone-500 uppercase">
//                         {title}
//                     </label>
//                     <button
//                         type="button"
//                         onClick={() => addListItem(field)}
//                         className="flex items-center gap-1 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-full hover:bg-indigo-700 transition"
//                     >
//                         <Plus size={14} />
//                         Add {singular}
//                     </button>
//                 </div>

//                 <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
//                     {items.length === 0 ? (
//                         <p className="text-sm text-stone-400 text-center py-4">
//                             No {title.toLowerCase()} added yet. Click "Add{" "}
//                             {singular}" to create your first one.
//                         </p>
//                     ) : (
//                         items.map((item, index) => (
//                             <div
//                                 key={`${field}-${index}`}
//                                 className="flex items-center gap-2 bg-white p-2 rounded-lg border border-stone-200"
//                             >
//                                 <input
//                                     type="text"
//                                     value={item}
//                                     autoFocus={item === ""}
//                                     onChange={(e) =>
//                                         updateListItem(
//                                             field,
//                                             index,
//                                             e.target.value,
//                                         )
//                                     }
//                                     onKeyDown={(e) => {
//                                         if (e.key === "Enter") {
//                                             e.preventDefault();
//                                             if (item.trim() !== "") {
//                                                 addListItem(field);
//                                             }
//                                         }
//                                     }}
//                                     placeholder={`${singular} ${index + 1}`}
//                                     className="flex-1 text-sm border-none focus:ring-0 p-1 bg-transparent"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() =>
//                                         removeListItem(field, index)
//                                     }
//                                     className="flex-shrink-0 p-1 hover:bg-red-100 rounded-full text-red-500 transition"
//                                     title="Delete"
//                                 >
//                                     <Trash2 size={16} />
//                                 </button>
//                             </div>
//                         ))
//                     )}
//                 </div>

//                 {items.length > 0 && (
//                     <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-200">
//                         {cleanList(items).length} {title.toLowerCase()} will be
//                         saved
//                     </p>
//                 )}
//             </div>
//         );
//     };

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl max-w-3xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         {editingEvent ? "Edit Event" : "Add New Event"}
//                     </h2>
//                     <button
//                         type="button"
//                         onClick={resetAndClose}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                     >
//                         <X size={24} />
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className={labelClass}>Title</label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={eventForm.title}
//                             onChange={handleChange}
//                             className={inputClass}
//                             required
//                         />
//                         {fieldError("title")}
//                     </div>

//                     <div>
//                         <label className={labelClass}>Slug</label>
//                         <div className="flex gap-2">
//                             <input
//                                 type="text"
//                                 name="slug"
//                                 value={eventForm.slug}
//                                 onChange={handleChange}
//                                 placeholder="my-event-slug"
//                                 className={inputClass}
//                                 required
//                             />
//                             <button
//                                 type="button"
//                                 onClick={handleGenerateSlug}
//                                 className="px-3 whitespace-nowrap bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
//                             >
//                                 Generate
//                             </button>
//                         </div>
//                         {fieldError("slug")}
//                     </div>

//                     <div>
//                         <label className={labelClass}>Description</label>
//                         <div
//                             className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
//                                 errors.description
//                                     ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                     : ""
//                             }`}
//                         >
//                             <ReactQuill
//                                 theme="snow"
//                                 value={eventForm.description}
//                                 onChange={handleDescriptionChange}
//                                 modules={quillModules}
//                                 formats={quillFormats}
//                                 placeholder="Event description"
//                             />
//                         </div>
//                         {fieldError("description")}
//                     </div>

//                     <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
//                         <div>
//                             <label className={labelClass}>Price</label>
//                             <input
//                                 type="text"
//                                 name="price"
//                                 value={eventForm.price}
//                                 onChange={handleChange}
//                                 placeholder="e.g. 50 /Day"
//                                 className={inputClass}
//                                 required
//                             />
//                             {fieldError("price")}
//                         </div>

//                         <div>
//                             <label className={labelClass}>Category</label>
//                             <input
//                                 type="text"
//                                 name="category"
//                                 value={eventForm.category}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                                 required
//                             />
//                             {fieldError("category")}
//                         </div>

//                         <div>
//                             <label className={labelClass}>Capacity</label>
//                             <input
//                                 type="text"
//                                 name="capacity"
//                                 value={eventForm.capacity}
//                                 onChange={handleChange}
//                                 placeholder="e.g. 100 guests"
//                                 className={inputClass}
//                             />
//                             {fieldError("capacity")}
//                         </div>

//                         <div>
//                             <label className={labelClass}>Size</label>
//                             <input
//                                 type="text"
//                                 name="size"
//                                 value={eventForm.size}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                             />
//                             {fieldError("size")}
//                         </div>

//                         <div className="md:col-span-2">
//                             <label className={labelClass}>Duration</label>
//                             <input
//                                 type="text"
//                                 name="duration"
//                                 value={eventForm.duration}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                             />
//                             {fieldError("duration")}
//                         </div>
//                     </div>

//                     {/* Hero image */}
//                     <div>
//                         <label className={labelClass}>Hero Image</label>
//                         {editingEvent?.hero_image && !eventForm.hero_image && (
//                             <img
//                                 src={`/storage/${editingEvent.hero_image}`}
//                                 alt="Current hero"
//                                 className="w-32 h-24 object-cover rounded mb-2"
//                             />
//                         )}
//                         <input
//                             type="file"
//                             name="hero_image"
//                             accept="image/*"
//                             onChange={handleChange}
//                             className={inputClass}
//                         />
//                         {fieldError("hero_image")}
//                     </div>

//                     {/* Gallery images */}
//                     <div>
//                         <label className={labelClass}>Gallery Images</label>
//                         {editingEvent?.images?.length > 0 &&
//                             eventForm.images.length === 0 && (
//                                 <div className="flex flex-wrap gap-2 mb-2">
//                                     {editingEvent.images.map((img) => (
//                                         <img
//                                             key={img.id}
//                                             src={`/storage/${img.image}`}
//                                             alt="Gallery"
//                                             className="w-20 h-16 object-cover rounded"
//                                         />
//                                     ))}
//                                 </div>
//                             )}
//                         <input
//                             type="file"
//                             name="images"
//                             accept="image/*"
//                             multiple
//                             onChange={handleChange}
//                             className={inputClass}
//                         />
//                         {editingEvent && (
//                             <p className="text-xs text-gray-500 mt-1">
//                                 Selecting new images replaces the existing
//                                 gallery.
//                             </p>
//                         )}
//                         {eventForm.images.length > 0 && (
//                             <p className="text-xs text-gray-500 mt-1">
//                                 {eventForm.images.length} file(s) selected
//                             </p>
//                         )}
//                         {fieldError("images")}
//                     </div>

//                     {/* Features & Amenities (Task List style, stacked) */}
//                     {renderListBox("Features", "features", "Feature")}
//                     {renderListBox("Amenities", "amenities", "Amenity")}

//                     <div className="flex justify-end gap-3 pt-4">
//                         <button
//                             type="button"
//                             onClick={resetAndClose}
//                             className="px-4 py-2 rounded-full border text-gray-600 hover:bg-gray-50 transition"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting
//                                 ? "Saving..."
//                                 : editingEvent
//                                   ? "Update Event"
//                                   : "Create Event"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddEventForm;



import React, { useEffect, useState } from "react";
import axios from "axios";
import { X, Plus, Trash2 } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const emptyForm = {
    title: "",
    slug: "",
    description: "",
    price: "",
    category: "",
    capacity: "",
    size: "",
    duration: "",
    hero_image: null,
    images: [],
    features: [],
    amenities: [],
};

const quillModules = {
    toolbar: [
        [{ header: [1, 2, 3, false] }],
        ["bold", "italic", "underline", "strike"],
        [{ list: "ordered" }, { list: "bullet" }],
        [{ indent: "-1" }, { indent: "+1" }],
        ["link"],
        ["clean"],
    ],
};

const quillFormats = [
    "header",
    "bold",
    "italic",
    "underline",
    "strike",
    "list",
    "bullet",
    "indent",
    "link",
];

const isQuillEmpty = (html) =>
    !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

const slugify = (text) =>
    text
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9\s-]/g, "")
        .replace(/\s+/g, "-")
        .replace(/-+/g, "-");

const cleanList = (list) => [
    ...new Set(list.map((item) => item.trim()).filter(Boolean)),
];

const AddEventForm = ({ showForm, setShowForm, onSuccess }) => {
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [eventForm, setEventForm] = useState(emptyForm);

    // Reset form every time the modal opens
    useEffect(() => {
        if (showForm) {
            setEventForm(emptyForm);
            setErrors({});
        }
    }, [showForm]);

    const resetAndClose = () => {
        setEventForm(emptyForm);
        setErrors({});
        setShowForm(false);
    };

    const handleCreate = async (formData) => {
        await axios.post(route("ourevents.store"), formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    };

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;

        if (type === "file") {
            if (name === "images") {
                setEventForm((prev) => ({
                    ...prev,
                    images: Array.from(files),
                }));
            } else {
                setEventForm((prev) => ({
                    ...prev,
                    [name]: files[0] || null,
                }));
            }
            return;
        }

        setEventForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleDescriptionChange = (content) => {
        setEventForm((prev) => ({
            ...prev,
            description: isQuillEmpty(content) ? "" : content,
        }));
    };

    const handleGenerateSlug = () => {
        setEventForm((prev) => ({ ...prev, slug: slugify(prev.title) }));
    };

    // ---------- Features / amenities list helpers ----------
    const addListItem = (field) => {
        setEventForm((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
    };

    const updateListItem = (field, index, value) => {
        setEventForm((prev) => ({
            ...prev,
            [field]: prev[field].map((item, i) =>
                i === index ? value : item,
            ),
        }));
    };

    const removeListItem = (field, index) => {
        setEventForm((prev) => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index),
        }));
    };

    // ---------- Submit ----------
    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        const formData = new FormData();

        formData.append("title", eventForm.title);
        formData.append("slug", eventForm.slug);
        formData.append(
            "description",
            isQuillEmpty(eventForm.description) ? "" : eventForm.description,
        );
        formData.append("price", eventForm.price);
        formData.append("category", eventForm.category);
        formData.append("capacity", eventForm.capacity);
        formData.append("size", eventForm.size);
        formData.append("duration", eventForm.duration);

        if (eventForm.hero_image instanceof File) {
            formData.append("hero_image", eventForm.hero_image);
        }

        eventForm.images.forEach((file) => {
            formData.append("images[]", file);
        });

        cleanList(eventForm.features).forEach((feature) => {
            formData.append("features[]", feature);
        });

        cleanList(eventForm.amenities).forEach((amenity) => {
            formData.append("amenities[]", amenity);
        });

        try {
            setSubmitting(true);
            await handleCreate(formData);
            await onSuccess(); // 🔑 refresh before closing
            resetAndClose();
        } catch (error) {
            console.log("Error saving data", error);
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            }
        } finally {
            setSubmitting(false);
        }
    };

    if (!showForm) return null;

    const inputClass =
        "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";
    const labelClass = "block text-sm font-medium text-gray-700 mb-1";

    const fieldError = (name) =>
        errors[name] ? (
            <p className="text-red-500 text-xs mt-1">{errors[name][0]}</p>
        ) : null;

    const renderListBox = (title, field, singular) => {
        const items = eventForm[field];

        return (
            <div className="border border-stone-200 rounded-lg p-4 bg-stone-50">
                <div className="flex justify-between items-center mb-3">
                    <label className="block text-xs font-semibold tracking-wide text-stone-500 uppercase">
                        {title}
                    </label>
                    <button
                        type="button"
                        onClick={() => addListItem(field)}
                        className="flex items-center gap-1 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-full hover:bg-indigo-700 transition"
                    >
                        <Plus size={14} />
                        Add {singular}
                    </button>
                </div>

                <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
                    {items.length === 0 ? (
                        <p className="text-sm text-stone-400 text-center py-4">
                            No {title.toLowerCase()} added yet. Click "Add{" "}
                            {singular}" to create your first one.
                        </p>
                    ) : (
                        items.map((item, index) => (
                            <div
                                key={`${field}-${index}`}
                                className="flex items-center gap-2 bg-white p-2 rounded-lg border border-stone-200"
                            >
                                <input
                                    type="text"
                                    value={item}
                                    autoFocus={item === ""}
                                    onChange={(e) =>
                                        updateListItem(
                                            field,
                                            index,
                                            e.target.value,
                                        )
                                    }
                                    onKeyDown={(e) => {
                                        if (e.key === "Enter") {
                                            e.preventDefault();
                                            if (item.trim() !== "") {
                                                addListItem(field);
                                            }
                                        }
                                    }}
                                    placeholder={`${singular} ${index + 1}`}
                                    className="flex-1 text-sm border-none focus:ring-0 p-1 bg-transparent"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        removeListItem(field, index)
                                    }
                                    className="flex-shrink-0 p-1 hover:bg-red-100 rounded-full text-red-500 transition"
                                    title="Delete"
                                >
                                    <Trash2 size={16} />
                                </button>
                            </div>
                        ))
                    )}
                </div>

                {items.length > 0 && (
                    <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-200">
                        {cleanList(items).length} {title.toLowerCase()} will be
                        saved
                    </p>
                )}
            </div>
        );
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-3xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Add New Event
                    </h2>
                    <button
                        type="button"
                        onClick={resetAndClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className={labelClass}>Title</label>
                        <input
                            type="text"
                            name="title"
                            value={eventForm.title}
                            onChange={handleChange}
                            className={inputClass}
                            required
                        />
                        {fieldError("title")}
                    </div>

                    <div>
                        <label className={labelClass}>Slug</label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                name="slug"
                                value={eventForm.slug}
                                onChange={handleChange}
                                placeholder="my-event-slug"
                                className={inputClass}
                                required
                            />
                            <button
                                type="button"
                                onClick={handleGenerateSlug}
                                className="px-3 whitespace-nowrap bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
                            >
                                Generate
                            </button>
                        </div>
                        {fieldError("slug")}
                    </div>

                    <div>
                        <label className={labelClass}>Description</label>
                        <div
                            className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
                                errors.description
                                    ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
                                    : ""
                            }`}
                        >
                            <ReactQuill
                                theme="snow"
                                value={eventForm.description}
                                onChange={handleDescriptionChange}
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="Event description"
                            />
                        </div>
                        {fieldError("description")}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>Price</label>
                            <input
                                type="text"
                                name="price"
                                value={eventForm.price}
                                onChange={handleChange}
                                placeholder="e.g. 50 /Day"
                                className={inputClass}
                                required
                            />
                            {fieldError("price")}
                        </div>

                        <div>
                            <label className={labelClass}>Category</label>
                            <input
                                type="text"
                                name="category"
                                value={eventForm.category}
                                onChange={handleChange}
                                className={inputClass}
                                required
                            />
                            {fieldError("category")}
                        </div>

                        <div>
                            <label className={labelClass}>Capacity</label>
                            <input
                                type="text"
                                name="capacity"
                                value={eventForm.capacity}
                                onChange={handleChange}
                                placeholder="e.g. 100 guests"
                                className={inputClass}
                            />
                            {fieldError("capacity")}
                        </div>

                        <div>
                            <label className={labelClass}>Size</label>
                            <input
                                type="text"
                                name="size"
                                value={eventForm.size}
                                onChange={handleChange}
                                className={inputClass}
                            />
                            {fieldError("size")}
                        </div>

                        <div className="md:col-span-2">
                            <label className={labelClass}>Duration</label>
                            <input
                                type="text"
                                name="duration"
                                value={eventForm.duration}
                                onChange={handleChange}
                                className={inputClass}
                            />
                            {fieldError("duration")}
                        </div>
                    </div>

                    <div>
                        <label className={labelClass}>Hero Image</label>
                        <input
                            type="file"
                            name="hero_image"
                            accept="image/*"
                            onChange={handleChange}
                            className={inputClass}
                        />
                        {fieldError("hero_image")}
                    </div>

                    <div>
                        <label className={labelClass}>Gallery Images</label>
                        <input
                            type="file"
                            name="images"
                            accept="image/*"
                            multiple
                            onChange={handleChange}
                            className={inputClass}
                        />
                        {eventForm.images.length > 0 && (
                            <p className="text-xs text-gray-500 mt-1">
                                {eventForm.images.length} file(s) selected
                            </p>
                        )}
                        {fieldError("images")}
                    </div>

                    {renderListBox("Features", "features", "Feature")}
                    {renderListBox("Amenities", "amenities", "Amenity")}

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={resetAndClose}
                            className="px-4 py-2 rounded-full border text-gray-600 hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {submitting ? "Saving..." : "Create Event"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddEventForm;