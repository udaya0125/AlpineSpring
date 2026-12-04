// import { X, Upload, ImageIcon, Trash2 } from "lucide-react";
// import React, { useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import axios from "axios";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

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

// // Strip HTML tags to get the plain text Quill holds
// const getPlainText = (html) =>
//     (html || "")
//         .replace(/<(.|\n)*?>/g, "")
//         .replace(/&nbsp;/g, " ")
//         .trim();

// // Quill returns "<p><br></p>" when empty
// const isQuillEmpty = (html) => getPlainText(html).length === 0;

// const AddRoomForm = ({ showForm, setShowForm, setReloadTrigger }) => {
//     const [previewImages, setPreviewImages] = useState([]);
//     const [submitting, setSubmitting] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//         reset,
//         setValue,
//         watch,
//         control,
//     } = useForm({
//         defaultValues: {
//             title: "",
//             description: "",
//             room_no: "",
//             images: [],
//         },
//     });

//     // Watch form values
//     const formValues = watch();

//     // Handle text input changes through react-hook-form
//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setValue(name, value);
//     };

//     // Handle file input changes
//     const handleFileChange = (e) => {
//         const files = Array.from(e.target.files);

//         if (files.length > 0) {
//             const newImages = files.map((file) => ({
//                 file,
//                 url: URL.createObjectURL(file),
//                 isExisting: false,
//             }));

//             // Update form value
//             const currentImages = formValues.images || [];
//             setValue("images", [...currentImages, ...files]);

//             // Update preview
//             setPreviewImages((prev) => [...prev, ...newImages]);
//         }
//     };

//     // Handle image deletion from preview
//     const handleDeletePreviewImage = (index) => {
//         const imageToDelete = previewImages[index];

//         // Clean up blob URL
//         if (imageToDelete.url.startsWith("blob:")) {
//             URL.revokeObjectURL(imageToDelete.url);
//         }

//         // Update preview
//         setPreviewImages((prev) => prev.filter((_, i) => i !== index));

//         // Update form value
//         const currentImages = formValues.images || [];
//         setValue(
//             "images",
//             currentImages.filter((_, i) => i !== index),
//         );
//     };

//     // Submit Form
//     const onSubmit = async (data) => {
//         const formData = new FormData();
//         formData.append("title", data.title);
//         formData.append(
//             "description",
//             isQuillEmpty(data.description) ? "" : data.description,
//         );
//         formData.append("room_no", data.room_no);

//         // Append new images
//         if (data.images && data.images.length > 0) {
//             data.images.forEach((image) => {
//                 formData.append("images[]", image);
//             });
//         }

//         try {
//             setSubmitting(true);

//             await axios.post(route("ourroom.store"), formData, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             });

//             setReloadTrigger((prev) => !prev);

//             // Clean up and close
//             previewImages.forEach((image) => {
//                 if (image.url.startsWith("blob:")) {
//                     URL.revokeObjectURL(image.url);
//                 }
//             });

//             handleClose();
//         } catch (error) {
//             console.error("Error saving room:", error);
//             alert("Failed to save room. Please try again.");
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     // Close Form + Cleanup
//     const handleClose = () => {
//         // Clean up blob URLs
//         previewImages.forEach((image) => {
//             if (image.url.startsWith("blob:")) {
//                 URL.revokeObjectURL(image.url);
//             }
//         });

//         setPreviewImages([]);
//         setShowForm(false);
//         reset();
//     };

//     return (
//         // No onClick on the backdrop: clicking outside no longer closes the form
//         <div
//             className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300 p-4 ${
//                 showForm
//                     ? "opacity-100 pointer-events-auto"
//                     : "opacity-0 pointer-events-none"
//             }`}
//         >
//             <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
//                 {/* Header */}
//                 <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
//                     <h2 className="text-xl font-semibold text-gray-800">
//                         Add Room
//                     </h2>
//                     <button
//                         type="button"
//                         onClick={handleClose}
//                         className="text-gray-500 hover:text-gray-700 transition-colors p-1"
//                         aria-label="Close form"
//                     >
//                         <X className="h-6 w-6" />
//                     </button>
//                 </div>

//                 {/* Form */}
//                 <form
//                     onSubmit={handleSubmit(onSubmit)}
//                     className="space-y-6 p-6"
//                 >
//                     {/* Room Number */}
//                     <div>
//                         <label
//                             htmlFor="room_no"
//                             className="block text-sm font-medium text-gray-700 mb-1"
//                         >
//                             Room Number *
//                         </label>
//                         <input
//                             type="text"
//                             id="room_no"
//                             {...register("room_no", {
//                                 required: "Room number is required",
//                                 minLength: {
//                                     value: 1,
//                                     message: "Room number is required",
//                                 },
//                             })}
//                             onChange={handleChange}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.room_no
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter room number"
//                         />
//                         {errors.room_no && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.room_no.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Title */}
//                     <div>
//                         <label
//                             htmlFor="title"
//                             className="block text-sm font-medium text-gray-700 mb-1"
//                         >
//                             Title *
//                         </label>
//                         <input
//                             type="text"
//                             id="title"
//                             {...register("title", {
//                                 required: "Title is required",
//                                 minLength: {
//                                     value: 3,
//                                     message:
//                                         "Title must be at least 3 characters long",
//                                 },
//                             })}
//                             onChange={handleChange}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.title
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter room title"
//                         />
//                         {errors.title && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.title.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Description (Rich Text) */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Description *
//                         </label>
//                         <Controller
//                             name="description"
//                             control={control}
//                             rules={{
//                                 // Only "required" remains; length limits removed
//                                 validate: (value) =>
//                                     getPlainText(value).length > 0 ||
//                                     "Description is required",
//                             }}
//                             render={({ field }) => (
//                                 <div
//                                     className={`bg-white rounded-md [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-md [&_.ql-container]:rounded-b-md ${
//                                         errors.description
//                                             ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                             : ""
//                                     }`}
//                                 >
//                                     <ReactQuill
//                                         theme="snow"
//                                         value={field.value}
//                                         onChange={(content) =>
//                                             field.onChange(
//                                                 isQuillEmpty(content)
//                                                     ? ""
//                                                     : content,
//                                             )
//                                         }
//                                         onBlur={field.onBlur}
//                                         modules={quillModules}
//                                         formats={quillFormats}
//                                         placeholder="Enter room description"
//                                     />
//                                 </div>
//                             )}
//                         />
//                         {errors.description && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.description.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Image Upload */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Images
//                         </label>
//                         <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
//                             <input
//                                 type="file"
//                                 id="room-images"
//                                 accept="image/*"
//                                 multiple
//                                 className="hidden"
//                                 onChange={handleFileChange}
//                             />
//                             <label
//                                 htmlFor="room-images"
//                                 className="cursor-pointer block"
//                             >
//                                 <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
//                                 <p className="text-sm text-gray-600 mb-1">
//                                     <span className="font-medium text-indigo-600">
//                                         Click to upload
//                                     </span>{" "}
//                                     or drag and drop
//                                 </p>
//                                 <p className="text-xs text-gray-500">
//                                     PNG, JPG, GIF up to 2MB each (Multiple files
//                                     allowed)
//                                 </p>
//                             </label>
//                         </div>
//                     </div>

//                     {/* Image Previews */}
//                     {previewImages.length > 0 && (
//                         <div>
//                             <h3 className="text-md font-medium text-gray-700 mb-3">
//                                 Image Previews ({previewImages.length} image(s))
//                             </h3>
//                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                                 {previewImages.map((image, index) => (
//                                     <div key={index} className="relative group">
//                                         <img
//                                             src={image.url}
//                                             alt={`Preview ${index + 1}`}
//                                             className="w-full h-24 object-cover rounded-md"
//                                         />
//                                         <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center rounded-md">
//                                             <ImageIcon className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
//                                         </div>
//                                         <button
//                                             type="button"
//                                             onClick={() =>
//                                                 handleDeletePreviewImage(index)
//                                             }
//                                             className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
//                                             title="Remove preview"
//                                         >
//                                             <Trash2 size={14} />
//                                         </button>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}

//                     {/* Submit Buttons */}
//                     <div className="flex justify-end space-x-3 pt-4 border-t">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                             disabled={submitting}
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting ? "Saving..." : "Add Room"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddRoomForm;


import { X, Upload, ImageIcon, Trash2, Plus } from "lucide-react";
import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import axios from "axios";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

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

// Strip HTML tags to get the plain text Quill holds
const getPlainText = (html) =>
    (html || "")
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, " ")
        .trim();

// Quill returns "<p><br></p>" when empty
const isQuillEmpty = (html) => getPlainText(html).length === 0;

// "Deluxe Ocean View!" -> "deluxe-ocean-view"
const slugify = (text) =>
    (text || "")
        .toLowerCase()
        .trim()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");

// Trim, drop empties, remove duplicates
const cleanList = (list) => [
    ...new Set(list.map((item) => item.trim()).filter(Boolean)),
];

const inputClass = (hasError) =>
    `block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
        hasError ? "border-red-500" : "border-gray-300"
    }`;

// Fields that can show a server-side (422) error under the input
const SERVER_ERROR_FIELDS = [
    "title",
    "slug",
    "category",
    "description",
    "size",
    "view",
    "occupancy",
    "bed",
];

// Amenities list box (same UI as the Event form)
const ListBox = ({ title, singular, items, onAdd, onUpdate, onRemove }) => (
    <div className="border border-stone-200 rounded-lg p-4 bg-stone-50">
        <div className="flex justify-between items-center mb-3">
            <label className="block text-xs font-semibold tracking-wide text-stone-500 uppercase">
                {title}
            </label>
            <button
                type="button"
                onClick={onAdd}
                className="flex items-center gap-1 text-xs bg-indigo-600 text-white px-3 py-1.5 rounded-full hover:bg-indigo-700 transition"
            >
                <Plus size={14} />
                Add {singular}
            </button>
        </div>

        <div className="space-y-2 max-h-60 overflow-y-auto pr-1">
            {items.length === 0 ? (
                <p className="text-sm text-stone-400 text-center py-4">
                    No {title.toLowerCase()} added yet. Click "Add {singular}"
                    to create your first one.
                </p>
            ) : (
                items.map((item, index) => (
                    <div
                        key={`${title}-${index}`}
                        className="flex items-center gap-2 bg-white p-2 rounded-lg border border-stone-200"
                    >
                        <input
                            type="text"
                            value={item}
                            autoFocus={item === ""}
                            onChange={(e) => onUpdate(index, e.target.value)}
                            onKeyDown={(e) => {
                                if (e.key === "Enter") {
                                    e.preventDefault();
                                    if (item.trim() !== "") onAdd();
                                }
                            }}
                            placeholder={`${singular} ${index + 1}`}
                            className="flex-1 text-sm border-none focus:ring-0 p-1 bg-transparent"
                        />
                        <button
                            type="button"
                            onClick={() => onRemove(index)}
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
                {cleanList(items).length} {title.toLowerCase()} will be saved
            </p>
        )}
    </div>
);

const AddRoomForm = ({ showForm, setShowForm, setReloadTrigger }) => {
    const [previewImages, setPreviewImages] = useState([]);
    const [amenities, setAmenities] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        getValues,
        setError,
        watch,
        control,
    } = useForm({
        defaultValues: {
            title: "",
            slug: "",
            description: "",
            category: "",
            size: "",
            view: "",
            occupancy: "",
            bed: "",
            images: [],
        },
    });

    // Watch form values
    const formValues = watch();

    // Generate slug from the title (still editable afterwards)
    const handleGenerateSlug = () => {
        setValue("slug", slugify(getValues("title")), {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // ---------- Amenities list helpers ----------
    const listHandlers = (setter) => ({
        onAdd: () => setter((prev) => [...prev, ""]),
        onUpdate: (index, value) =>
            setter((prev) => prev.map((item, i) => (i === index ? value : item))),
        onRemove: (index) =>
            setter((prev) => prev.filter((_, i) => i !== index)),
    });

    // Handle file input changes
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);

        if (files.length > 0) {
            const newImages = files.map((file) => ({
                file,
                url: URL.createObjectURL(file),
                isExisting: false,
            }));

            const currentImages = formValues.images || [];
            setValue("images", [...currentImages, ...files]);

            setPreviewImages((prev) => [...prev, ...newImages]);
        }

        e.target.value = "";
    };

    // Handle image deletion from preview
    const handleDeletePreviewImage = (index) => {
        const imageToDelete = previewImages[index];

        if (imageToDelete.url.startsWith("blob:")) {
            URL.revokeObjectURL(imageToDelete.url);
        }

        setPreviewImages((prev) => prev.filter((_, i) => i !== index));

        const currentImages = formValues.images || [];
        setValue(
            "images",
            currentImages.filter((_, i) => i !== index),
        );
    };

    // Submit Form
    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("slug", data.slug);
        formData.append(
            "description",
            isQuillEmpty(data.description) ? "" : data.description,
        );
        formData.append("category", data.category);
        formData.append("size", data.size || "");
        formData.append("view", data.view || "");
        formData.append("occupancy", data.occupancy || "");
        formData.append("bed", data.bed || "");

        cleanList(amenities).forEach((amenity) => {
            formData.append("amenities[]", amenity);
        });

        if (data.images && data.images.length > 0) {
            data.images.forEach((image) => {
                formData.append("images[]", image);
            });
        }

        try {
            setSubmitting(true);

            await axios.post(route("ourroom.store"), formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setReloadTrigger((prev) => !prev);

            handleClose();
        } catch (error) {
            console.error("Error saving room:", error);

            const serverErrors = error.response?.data?.errors;
            if (serverErrors) {
                let handled = false;
                Object.entries(serverErrors).forEach(([field, messages]) => {
                    if (SERVER_ERROR_FIELDS.includes(field)) {
                        setError(field, {
                            type: "server",
                            message: messages[0],
                        });
                        handled = true;
                    }
                });
                if (handled) return;
            }

            alert("Failed to save room. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    // Close Form + Cleanup
    const handleClose = () => {
        previewImages.forEach((image) => {
            if (image.url.startsWith("blob:")) {
                URL.revokeObjectURL(image.url);
            }
        });

        setPreviewImages([]);
        setAmenities([]);
        setShowForm(false);
        reset();
    };

    return (
        // No onClick on the backdrop: clicking outside no longer closes the form
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300 p-4 ${
                showForm
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
            }`}
        >
            <div className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                {/* Header */}
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Add Room
                    </h2>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors p-1"
                        aria-label="Close form"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Form */}
                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 p-6"
                >
                    {/* Title */}
                    <div>
                        <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title <span className="text-red-500">*</span>
                        </label>
                        <input
                            type="text"
                            id="title"
                            {...register("title", {
                                required: "Title is required",
                                minLength: {
                                    value: 3,
                                    message:
                                        "Title must be at least 3 characters long",
                                },
                            })}
                            className={inputClass(errors.title)}
                            placeholder="Enter room title"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Slug */}
                    <div>
                        <label
                            htmlFor="slug"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Slug <span className="text-red-500">*</span>
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                id="slug"
                                {...register("slug", {
                                    required: "Slug is required",
                                    pattern: {
                                        value: /^[a-z0-9]+(?:-[a-z0-9]+)*$/,
                                        message:
                                            "Use lowercase letters, numbers and hyphens only (e.g. deluxe-ocean-view)",
                                    },
                                })}
                                className={inputClass(errors.slug)}
                                placeholder="e.g. deluxe-ocean-view"
                            />
                            <button
                                type="button"
                                onClick={handleGenerateSlug}
                                className="px-3 whitespace-nowrap bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
                            >
                                Generate
                            </button>
                        </div>
                        {errors.slug && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.slug.message}
                            </p>
                        )}
                    </div>

                    {/* Description (Rich Text) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description <span className="text-red-500">*</span>
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            rules={{
                                validate: (value) =>
                                    getPlainText(value).length > 0 ||
                                    "Description is required",
                            }}
                            render={({ field }) => (
                                <div
                                    className={`bg-white rounded-md [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-md [&_.ql-container]:rounded-b-md ${
                                        errors.description
                                            ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
                                            : ""
                                    }`}
                                >
                                    <ReactQuill
                                        theme="snow"
                                        value={field.value}
                                        onChange={(content) =>
                                            field.onChange(
                                                isQuillEmpty(content)
                                                    ? ""
                                                    : content,
                                            )
                                        }
                                        onBlur={field.onBlur}
                                        modules={quillModules}
                                        formats={quillFormats}
                                        placeholder="Enter room description"
                                    />
                                </div>
                            )}
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Category / Size / View / Occupancy / Bed */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label
                                htmlFor="category"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Category <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                id="category"
                                {...register("category", {
                                    required: "Category is required",
                                })}
                                className={inputClass(errors.category)}
                                placeholder="e.g. Deluxe, Suite"
                            />
                            {errors.category && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.category.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="size"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Size
                            </label>
                            <input
                                type="text"
                                id="size"
                                {...register("size")}
                                className={inputClass(errors.size)}
                                placeholder="e.g. 35 sqm"
                            />
                            {errors.size && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.size.message}
                                </p>
                            )}
                        </div>
                        <div>
                            <label
                                htmlFor="view"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                View
                            </label>
                            <input
                                type="text"
                                id="view"
                                {...register("view")}
                                className={inputClass(errors.view)}
                                placeholder="e.g. Ocean view"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="occupancy"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Occupancy
                            </label>
                            <input
                                type="text"
                                id="occupancy"
                                {...register("occupancy")}
                                className={inputClass(errors.occupancy)}
                                placeholder="e.g. 2 Adults, 1 Child"
                            />
                        </div>
                        <div>
                            <label
                                htmlFor="bed"
                                className="block text-sm font-medium text-gray-700 mb-1"
                            >
                                Bed
                            </label>
                            <input
                                type="text"
                                id="bed"
                                {...register("bed")}
                                className={inputClass(errors.bed)}
                                placeholder="e.g. 1 King Bed"
                            />
                        </div>
                    </div>

                    {/* Amenities */}
                    <ListBox
                        title="Amenities"
                        singular="Amenity"
                        items={amenities}
                        {...listHandlers(setAmenities)}
                    />

                    {/* Image Upload */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Images
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                            <input
                                type="file"
                                id="room-images"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <label
                                htmlFor="room-images"
                                className="cursor-pointer block"
                            >
                                <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                                <p className="text-sm text-gray-600 mb-1">
                                    <span className="font-medium text-indigo-600">
                                        Click to upload
                                    </span>{" "}
                                    or drag and drop
                                </p>
                                <p className="text-xs text-gray-500">
                                    PNG, JPG, WEBP up to 2MB each (Multiple
                                    files allowed)
                                </p>
                            </label>
                        </div>
                    </div>

                    {/* Image Previews */}
                    {previewImages.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Image Previews ({previewImages.length} image(s))
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {previewImages.map((image, index) => (
                                    <div key={index} className="relative group">
                                        <img
                                            src={image.url}
                                            alt={`Preview ${index + 1}`}
                                            className="w-full h-24 object-cover rounded-md"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-opacity flex items-center justify-center rounded-md">
                                            <ImageIcon className="h-6 w-6 text-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                        <button
                                            type="button"
                                            onClick={() =>
                                                handleDeletePreviewImage(index)
                                            }
                                            className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity hover:bg-red-600"
                                            title="Remove preview"
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Submit Buttons */}
                    <div className="flex justify-end space-x-3 pt-4 border-t">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {submitting ? "Saving..." : "Add Room"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddRoomForm;