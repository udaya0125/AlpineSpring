import React, { useEffect, useState } from "react";
import axios from "axios";
import { X, Plus, Trash2 } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const emptyForm = {
    title: "",
    slug: "",
    description: "",
    hero_image: null,
    images: [],
    category: "",
    capacity: "",
    is_bar: "No",
    is_roof_top: "No",
    amenities: [],
    features: [],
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

const RequiredMark = () => <span className="text-red-500 ml-0.5">*</span>;

const AddExperienceForm = ({ showForm, setShowForm, onSuccess }) => {
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState({});
    const [experienceForm, setExperienceForm] = useState(emptyForm);

    // Reset form every time the modal opens
    useEffect(() => {
        if (showForm) {
            setExperienceForm(emptyForm);
            setErrors({});
        }
    }, [showForm]);

    const resetAndClose = () => {
        setExperienceForm(emptyForm);
        setErrors({});
        setShowForm(false);
    };

    const handleCreate = async (formData) => {
        await axios.post(route("ourexperiences.store"), formData, {
            headers: { "Content-Type": "multipart/form-data" },
        });
    };

    const handleChange = (e) => {
        const { name, value, type, files } = e.target;
        setExperienceForm((prev) => ({
            ...prev,
            [name]: type === "file" ? files[0] || null : value,
        }));
    };

    // Yes / No toggle: checked = "Yes", unchecked = "No"
    const handleToggleChange = (name) => (e) => {
        const checked = e.target.checked;
        setExperienceForm((prev) => ({
            ...prev,
            [name]: checked ? "Yes" : "No",
        }));
    };

    // Multiple gallery images: append picked files to the existing selection
    const handleImagesChange = (e) => {
        const picked = Array.from(e.target.files || []);
        if (picked.length) {
            setExperienceForm((prev) => ({
                ...prev,
                images: [...prev.images, ...picked],
            }));
        }
        // allow re-picking the same file again
        e.target.value = "";
    };

    const removeNewImage = (index) => {
        setExperienceForm((prev) => ({
            ...prev,
            images: prev.images.filter((_, i) => i !== index),
        }));
    };

    const handleDescriptionChange = (content) => {
        setExperienceForm((prev) => ({
            ...prev,
            description: isQuillEmpty(content) ? "" : content,
        }));
    };

    const addListItem = (field) => {
        setExperienceForm((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
    };

    const updateListItem = (field, index, value) => {
        setExperienceForm((prev) => ({
            ...prev,
            [field]: prev[field].map((item, i) => (i === index ? value : item)),
        }));
    };

    const removeListItem = (field, index) => {
        setExperienceForm((prev) => ({
            ...prev,
            [field]: prev[field].filter((_, i) => i !== index),
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        const formData = new FormData();

        [
            "title",
            "slug",
            "description",
            "category",
            "capacity",
            "is_bar",
            "is_roof_top",
        ].forEach((key) => {
            const value =
                key === "description" && isQuillEmpty(experienceForm[key])
                    ? ""
                    : experienceForm[key];
            formData.append(key, value);
        });

        if (experienceForm.hero_image instanceof File) {
            formData.append("hero_image", experienceForm.hero_image);
        }

        experienceForm.images.forEach((file) => {
            if (file instanceof File) {
                formData.append("images[]", file);
            }
        });

        cleanList(experienceForm.features).forEach((feature) => {
            formData.append("features[]", feature);
        });
        cleanList(experienceForm.amenities).forEach((amenity) => {
            formData.append("amenities[]", amenity);
        });

        try {
            setSubmitting(true);
            await handleCreate(formData);
            await onSuccess(); // 🔑 refresh before closing
            resetAndClose();
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors ?? {});
            }
            console.log("Error saving data", error);
        } finally {
            setSubmitting(false);
        }
    };

    if (!showForm) return null;

    const inputClass =
        "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500";
    const labelClass = "block text-sm font-medium text-gray-700 mb-1";

    const fieldError = (name) =>
        errors[name] ? (
            <p className="text-red-500 text-xs mt-1">{errors[name][0]}</p>
        ) : null;

    // Errors for "images" and "images.0", "images.1", ...
    const imagesErrors = [
        ...new Set(
            Object.keys(errors)
                .filter((key) => key === "images" || key.startsWith("images."))
                .map((key) => errors[key][0]),
        ),
    ];

    const renderListBox = (title, field, singular) => {
        const items = experienceForm[field];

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

                {fieldError(field)}
                {fieldError(`${field}.0`)}
            </div>
        );
    };

    // Hero image: single file input + preview
    const renderHeroImageField = () => (
        <div>
            <label className={labelClass}>Hero Image</label>
            <input
                type="file"
                name="hero_image"
                accept="image/png,image/jpeg,image/webp"
                onChange={handleChange}
                className="w-full text-sm file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            {experienceForm.hero_image instanceof File && (
                <img
                    src={URL.createObjectURL(experienceForm.hero_image)}
                    alt="Preview"
                    className="mt-2 w-24 h-24 object-cover rounded-lg"
                />
            )}
            {fieldError("hero_image")}
        </div>
    );

    // Multiple gallery images
    const renderGalleryField = () => (
        <div className="border border-stone-200 rounded-lg p-4 bg-stone-50">
            <label className={labelClass}>Gallery Images</label>
            <input
                type="file"
                multiple
                accept="image/png,image/jpeg,image/webp"
                onChange={handleImagesChange}
                className="w-full text-sm file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
            />
            <p className="text-xs text-stone-400 mt-1">
                You can select multiple images, and add more at any time.
            </p>

            {experienceForm.images.length > 0 && (
                <>
                    <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-3">
                        {experienceForm.images.map((file, index) => (
                            <div
                                key={`${file.name}-${file.size}-${index}`}
                                className="relative group"
                            >
                                <img
                                    src={URL.createObjectURL(file)}
                                    alt={`New ${index + 1}`}
                                    className="w-full h-24 object-cover rounded-lg border border-stone-200"
                                />
                                <button
                                    type="button"
                                    onClick={() => removeNewImage(index)}
                                    className="absolute top-1 right-1 p-1 bg-white/90 hover:bg-red-100 rounded-full text-red-500 shadow transition"
                                    title="Remove"
                                >
                                    <X size={14} />
                                </button>
                            </div>
                        ))}
                    </div>
                    <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-200">
                        {experienceForm.images.length} image
                        {experienceForm.images.length > 1 ? "s" : ""} will be
                        uploaded
                    </p>
                </>
            )}

            {imagesErrors.map((message) => (
                <p key={message} className="text-red-500 text-xs mt-1">
                    {message}
                </p>
            ))}
        </div>
    );

    // Yes / No toggle switch (defaults to "No")
    const renderYesNoToggle = (label, name) => (
        <div>
            <span className={labelClass}>{label}</span>
            <label className="relative inline-flex items-center cursor-pointer">
                <input
                    className="sr-only peer"
                    type="checkbox"
                    name={name}
                    checked={experienceForm[name] === "Yes"}
                    onChange={handleToggleChange(name)}
                />
                <div className="peer rounded-full outline-none duration-100 after:duration-500 w-16 h-8 bg-blue-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 after:content-['No'] after:absolute after:outline-none after:rounded-full after:h-6 after:w-6 after:bg-white after:top-1 after:left-1 after:flex after:justify-center after:items-center after:text-sky-800 after:font-bold after:text-[10px] peer-checked:after:translate-x-8 peer-checked:after:content-['Yes'] peer-checked:after:border-white"></div>
            </label>
            {fieldError(name)}
        </div>
    );

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-3xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Add New Recreation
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
                        <label className={labelClass}>
                            Title
                            <RequiredMark />
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={experienceForm.title}
                            onChange={handleChange}
                            required
                            className={inputClass}
                        />
                        {fieldError("title")}
                    </div>

                    <div>
                        <label className={labelClass}>
                            Slug
                            <RequiredMark />
                        </label>
                        <div className="flex gap-2">
                            <input
                                type="text"
                                name="slug"
                                value={experienceForm.slug}
                                onChange={handleChange}
                                required
                                placeholder="e.g. sunset-boat-ride"
                                className={inputClass}
                            />
                            <button
                                type="button"
                                onClick={() =>
                                    setExperienceForm((prev) => ({
                                        ...prev,
                                        slug: slugify(prev.title),
                                    }))
                                }
                                className="px-3 whitespace-nowrap bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
                            >
                                Generate
                            </button>
                        </div>
                        {fieldError("slug")}
                    </div>

                    <div>
                        <label className={labelClass}>
                            Description
                            <RequiredMark />
                        </label>
                        <div
                            className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
                                errors.description
                                    ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
                                    : ""
                            }`}
                        >
                            <ReactQuill
                                theme="snow"
                                value={experienceForm.description}
                                onChange={handleDescriptionChange}
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="Experience description"
                            />
                        </div>
                        {fieldError("description")}
                    </div>

                    {renderHeroImageField()}

                    {renderGalleryField()}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className={labelClass}>
                                Category
                                <RequiredMark />
                            </label>
                            <input
                                type="text"
                                name="category"
                                value={experienceForm.category}
                                onChange={handleChange}
                                required
                                className={inputClass}
                            />
                            {fieldError("category")}
                        </div>
                        <div>
                            <label className={labelClass}>
                                Capacity
                                <RequiredMark />
                            </label>
                            <input
                                type="text"
                                name="capacity"
                                value={experienceForm.capacity}
                                onChange={handleChange}
                                required
                                placeholder="e.g. 10 or 10 - 15 people"
                                className={inputClass}
                            />
                            {fieldError("capacity")}
                        </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        {renderYesNoToggle("Is Bar", "is_bar")}
                        {renderYesNoToggle("Is Roof Top", "is_roof_top")}
                    </div>

                    {renderListBox("Features", "features", "Feature")}
                    {renderListBox("Amenities", "amenities", "Amenity")}

                    <div className="flex justify-end gap-3 pt-4">
                        <button
                            type="button"
                            onClick={resetAndClose}
                            className="px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {submitting ? "Saving..." : "Create Experience"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddExperienceForm;


// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { X, Plus, Trash2 } from "lucide-react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const emptyForm = {
//     title: "",
//     slug: "",
//     description: "",
//     hero_image: null,
//     images: [],
//     category: "",
//     capacity: "",
//     amenities: [],
//     features: [],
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

// const isQuillEmpty = (html) =>
//     !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

// const slugify = (text) =>
//     text
//         .toLowerCase()
//         .trim()
//         .replace(/[^a-z0-9\s-]/g, "")
//         .replace(/\s+/g, "-")
//         .replace(/-+/g, "-");

// const cleanList = (list) => [
//     ...new Set(list.map((item) => item.trim()).filter(Boolean)),
// ];

// const RequiredMark = () => <span className="text-red-500 ml-0.5">*</span>;

// const AddExperienceForm = ({ showForm, setShowForm, onSuccess }) => {
//     const [submitting, setSubmitting] = useState(false);
//     const [errors, setErrors] = useState({});
//     const [experienceForm, setExperienceForm] = useState(emptyForm);

//     // Reset form every time the modal opens
//     useEffect(() => {
//         if (showForm) {
//             setExperienceForm(emptyForm);
//             setErrors({});
//         }
//     }, [showForm]);

//     const resetAndClose = () => {
//         setExperienceForm(emptyForm);
//         setErrors({});
//         setShowForm(false);
//     };

//     const handleCreate = async (formData) => {
//         await axios.post(route("ourexperiences.store"), formData, {
//             headers: { "Content-Type": "multipart/form-data" },
//         });
//     };

//     const handleChange = (e) => {
//         const { name, value, type, files } = e.target;
//         setExperienceForm((prev) => ({
//             ...prev,
//             [name]: type === "file" ? files[0] || null : value,
//         }));
//     };

//     // Multiple gallery images: append picked files to the existing selection
//     const handleImagesChange = (e) => {
//         const picked = Array.from(e.target.files || []);
//         if (picked.length) {
//             setExperienceForm((prev) => ({
//                 ...prev,
//                 images: [...prev.images, ...picked],
//             }));
//         }
//         // allow re-picking the same file again
//         e.target.value = "";
//     };

//     const removeNewImage = (index) => {
//         setExperienceForm((prev) => ({
//             ...prev,
//             images: prev.images.filter((_, i) => i !== index),
//         }));
//     };

//     const handleDescriptionChange = (content) => {
//         setExperienceForm((prev) => ({
//             ...prev,
//             description: isQuillEmpty(content) ? "" : content,
//         }));
//     };

//     const addListItem = (field) => {
//         setExperienceForm((prev) => ({ ...prev, [field]: [...prev[field], ""] }));
//     };

//     const updateListItem = (field, index, value) => {
//         setExperienceForm((prev) => ({
//             ...prev,
//             [field]: prev[field].map((item, i) => (i === index ? value : item)),
//         }));
//     };

//     const removeListItem = (field, index) => {
//         setExperienceForm((prev) => ({
//             ...prev,
//             [field]: prev[field].filter((_, i) => i !== index),
//         }));
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setErrors({});

//         const formData = new FormData();

//         ["title", "slug", "description", "category", "capacity"].forEach(
//             (key) => {
//                 const value =
//                     key === "description" && isQuillEmpty(experienceForm[key])
//                         ? ""
//                         : experienceForm[key];
//                 formData.append(key, value);
//             },
//         );

//         if (experienceForm.hero_image instanceof File) {
//             formData.append("hero_image", experienceForm.hero_image);
//         }

//         experienceForm.images.forEach((file) => {
//             if (file instanceof File) {
//                 formData.append("images[]", file);
//             }
//         });

//         cleanList(experienceForm.features).forEach((feature) => {
//             formData.append("features[]", feature);
//         });
//         cleanList(experienceForm.amenities).forEach((amenity) => {
//             formData.append("amenities[]", amenity);
//         });

//         try {
//             setSubmitting(true);
//             await handleCreate(formData);
//             await onSuccess(); // 🔑 refresh before closing
//             resetAndClose();
//         } catch (error) {
//             if (error.response?.status === 422) {
//                 setErrors(error.response.data.errors ?? {});
//             }
//             console.log("Error saving data", error);
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     if (!showForm) return null;

//     const inputClass =
//         "w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-indigo-500";
//     const labelClass = "block text-sm font-medium text-gray-700 mb-1";

//     const fieldError = (name) =>
//         errors[name] ? (
//             <p className="text-red-500 text-xs mt-1">{errors[name][0]}</p>
//         ) : null;

//     // Errors for "images" and "images.0", "images.1", ...
//     const imagesErrors = [
//         ...new Set(
//             Object.keys(errors)
//                 .filter((key) => key === "images" || key.startsWith("images."))
//                 .map((key) => errors[key][0]),
//         ),
//     ];

//     const renderListBox = (title, field, singular) => {
//         const items = experienceForm[field];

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

//                 {fieldError(field)}
//                 {fieldError(`${field}.0`)}
//             </div>
//         );
//     };

//     // Hero image: single file input + preview
//     const renderHeroImageField = () => (
//         <div>
//             <label className={labelClass}>Hero Image</label>
//             <input
//                 type="file"
//                 name="hero_image"
//                 accept="image/png,image/jpeg,image/webp"
//                 onChange={handleChange}
//                 className="w-full text-sm file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
//             />
//             {experienceForm.hero_image instanceof File && (
//                 <img
//                     src={URL.createObjectURL(experienceForm.hero_image)}
//                     alt="Preview"
//                     className="mt-2 w-24 h-24 object-cover rounded-lg"
//                 />
//             )}
//             {fieldError("hero_image")}
//         </div>
//     );

//     // Multiple gallery images
//     const renderGalleryField = () => (
//         <div className="border border-stone-200 rounded-lg p-4 bg-stone-50">
//             <label className={labelClass}>Gallery Images</label>
//             <input
//                 type="file"
//                 multiple
//                 accept="image/png,image/jpeg,image/webp"
//                 onChange={handleImagesChange}
//                 className="w-full text-sm file:mr-3 file:px-3 file:py-2 file:rounded-lg file:border-0 file:bg-indigo-50 file:text-indigo-700 hover:file:bg-indigo-100"
//             />
//             <p className="text-xs text-stone-400 mt-1">
//                 You can select multiple images, and add more at any time.
//             </p>

//             {experienceForm.images.length > 0 && (
//                 <>
//                     <div className="mt-3 grid grid-cols-3 sm:grid-cols-4 gap-3">
//                         {experienceForm.images.map((file, index) => (
//                             <div
//                                 key={`${file.name}-${file.size}-${index}`}
//                                 className="relative group"
//                             >
//                                 <img
//                                     src={URL.createObjectURL(file)}
//                                     alt={`New ${index + 1}`}
//                                     className="w-full h-24 object-cover rounded-lg border border-stone-200"
//                                 />
//                                 <button
//                                     type="button"
//                                     onClick={() => removeNewImage(index)}
//                                     className="absolute top-1 right-1 p-1 bg-white/90 hover:bg-red-100 rounded-full text-red-500 shadow transition"
//                                     title="Remove"
//                                 >
//                                     <X size={14} />
//                                 </button>
//                             </div>
//                         ))}
//                     </div>
//                     <p className="text-xs text-stone-400 mt-3 pt-3 border-t border-stone-200">
//                         {experienceForm.images.length} image
//                         {experienceForm.images.length > 1 ? "s" : ""} will be
//                         uploaded
//                     </p>
//                 </>
//             )}

//             {imagesErrors.map((message) => (
//                 <p key={message} className="text-red-500 text-xs mt-1">
//                     {message}
//                 </p>
//             ))}
//         </div>
//     );

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl max-w-3xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         Add New Recreation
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
//                         <label className={labelClass}>
//                             Title
//                             <RequiredMark />
//                         </label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={experienceForm.title}
//                             onChange={handleChange}
//                             required
//                             className={inputClass}
//                         />
//                         {fieldError("title")}
//                     </div>

//                     <div>
//                         <label className={labelClass}>
//                             Slug
//                             <RequiredMark />
//                         </label>
//                         <div className="flex gap-2">
//                             <input
//                                 type="text"
//                                 name="slug"
//                                 value={experienceForm.slug}
//                                 onChange={handleChange}
//                                 required
//                                 placeholder="e.g. sunset-boat-ride"
//                                 className={inputClass}
//                             />
//                             <button
//                                 type="button"
//                                 onClick={() =>
//                                     setExperienceForm((prev) => ({
//                                         ...prev,
//                                         slug: slugify(prev.title),
//                                     }))
//                                 }
//                                 className="px-3 whitespace-nowrap bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-sm"
//                             >
//                                 Generate
//                             </button>
//                         </div>
//                         {fieldError("slug")}
//                     </div>

//                     <div>
//                         <label className={labelClass}>
//                             Description
//                             <RequiredMark />
//                         </label>
//                         <div
//                             className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
//                                 errors.description
//                                     ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                     : ""
//                             }`}
//                         >
//                             <ReactQuill
//                                 theme="snow"
//                                 value={experienceForm.description}
//                                 onChange={handleDescriptionChange}
//                                 modules={quillModules}
//                                 formats={quillFormats}
//                                 placeholder="Experience description"
//                             />
//                         </div>
//                         {fieldError("description")}
//                     </div>

//                     {renderHeroImageField()}

//                     {renderGalleryField()}

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                             <label className={labelClass}>
//                                 Category
//                                 <RequiredMark />
//                             </label>
//                             <input
//                                 type="text"
//                                 name="category"
//                                 value={experienceForm.category}
//                                 onChange={handleChange}
//                                 required
//                                 className={inputClass}
//                             />
//                             {fieldError("category")}
//                         </div>
//                         <div>
//                             <label className={labelClass}>
//                                 Capacity
//                                 <RequiredMark />
//                             </label>
//                             <input
//                                 type="text"
//                                 name="capacity"
//                                 value={experienceForm.capacity}
//                                 onChange={handleChange}
//                                 required
//                                 placeholder="e.g. 10 or 10 - 15 people"
//                                 className={inputClass}
//                             />
//                             {fieldError("capacity")}
//                         </div>
//                     </div>

//                     {renderListBox("Features", "features", "Feature")}
//                     {renderListBox("Amenities", "amenities", "Amenity")}

//                     <div className="flex justify-end gap-3 pt-4">
//                         <button
//                             type="button"
//                             onClick={resetAndClose}
//                             className="px-4 py-2 rounded-full border border-gray-300 text-gray-700 hover:bg-gray-50 transition"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting ? "Saving..." : "Create Experience"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddExperienceForm;
