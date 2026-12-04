// import { X, Upload, Image } from "lucide-react";
// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";

// const EditAboutUsForm = ({
//     showForm,
//     setShowForm,
//     editingAboutus,
//     setEditingAboutus,
//     setReloadTrigger,
//     onClose,
// }) => {
//     const [previewImage, setPreviewImage] = useState(null);
//     const [submitting, setSubmitting] = useState(false);
//     const [imageFile, setImageFile] = useState(null);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//         reset,
//         setValue,
//         watch,
//         trigger,
//     } = useForm({
//         mode: "onChange",
//         defaultValues: {
//             title: "",
//             description: "",
//             image: null,
//         },
//     });

//     // Watch form values to update local state
//     const watchTitle = watch("title");
//     const watchDescription = watch("description");

//     // Use Effect for editing
//     useEffect(() => {
//         if (editingAboutus) {
//             setValue("title", editingAboutus.title || "");
//             setValue("description", editingAboutus.description || "");
//             setImageFile(null);

//             // Set preview image if exists
//             if (editingAboutus.image) {
//                 setPreviewImage(`${imgurl}/${editingAboutus.image}`);
//             } else {
//                 setPreviewImage(null);
//             }
//         }
//     }, [editingAboutus, setValue, imgurl]);

//     // Handle Update AboutUs
//     const handleUpdate = async (formDataToSend, id) => {
//         try {
//             formDataToSend.append("_method", "PUT");
//             await axios.post(
//                 route("ouraboutus.update", { id }),
//                 formDataToSend,
//                 {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                     },
//                 },
//             );
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Error updating about us", error);
//             throw error;
//         }
//     };

//     // Handle Image Change
//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setImageFile(file);

//             // Create preview
//             const imageUrl = URL.createObjectURL(file);
//             setPreviewImage(imageUrl);
//         }
//     };

//     // Handle Form Submit
//     const onSubmit = async (data) => {
//         if (!editingAboutus) return;

//         const formDataToSend = new FormData();

//         // Append form data
//         formDataToSend.append("title", data.title);
//         formDataToSend.append("description", data.description);

//         // Append image if exists
//         if (imageFile instanceof File) {
//             formDataToSend.append("image", imageFile);
//         }

//         try {
//             setSubmitting(true);
//             await handleUpdate(formDataToSend, editingAboutus.id);

//             // Reset form
//             handleClose();
//         } catch (error) {
//             console.log("Error updating data", error);
//             alert("Error updating content. Please try again.");
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleClose = () => {
//         setImageFile(null);
//         setPreviewImage(null);
//         setEditingAboutus(null);
//         reset();
//         setShowForm(false);
//         onClose();

//         // Revoke object URL to avoid memory leaks
//         if (previewImage && previewImage.startsWith("blob:")) {
//             URL.revokeObjectURL(previewImage);
//         }
//     };

//     if (!showForm || !editingAboutus) return null;

//     return (
//         <div className="min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//             <div
//                 className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
//                     <h2 className="text-xl font-semibold text-gray-800">
//                         Edit About Us Content
//                     </h2>
//                     <button
//                         onClick={handleClose}
//                         className="text-gray-500 hover:text-gray-700 transition-colors"
//                         aria-label="Close form"
//                     >
//                         <X className="h-6 w-6" />
//                     </button>
//                 </div>

//                 <form
//                     onSubmit={handleSubmit(onSubmit)}
//                     className="space-y-6 p-6"
//                 >
//                     {/* Title Field */}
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
//                                     value: 2,
//                                     message:
//                                         "Title must be at least 2 characters long",
//                                 },
//                                 maxLength: {
//                                     value: 255,
//                                     message:
//                                         "Title must be less than 255 characters",
//                                 },
//                             })}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.title
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter title"
//                         />
//                         {errors.title && (
//                             <p className="text-red-500 text-sm mt-1">
//                                 {errors.title.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Description Field */}
//                     <div>
//                         <label
//                             htmlFor="description"
//                             className="block text-sm font-medium text-gray-700 mb-1"
//                         >
//                             Description *
//                         </label>
//                         <textarea
//                             id="description"
//                             rows={4}
//                             {...register("description", {
//                                 required: "Description is required",
//                                 minLength: {
//                                     value: 10,
//                                     message:
//                                         "Description must be at least 10 characters long",
//                                 },
//                                 maxLength: {
//                                     value: 2000,
//                                     message:
//                                         "Description must be less than 2000 characters",
//                                 },
//                             })}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.description
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter description"
//                         />
//                         {errors.description && (
//                             <p className="text-red-500 text-sm mt-1">
//                                 {errors.description.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Image Field */}
//                     <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
//                         <input
//                             type="file"
//                             id="about-image"
//                             accept="image/*"
//                             className="hidden"
//                             onChange={handleImageChange}
//                         />
//                         <label htmlFor="about-image" className="cursor-pointer">
//                             <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
//                             <p className="text-sm text-gray-600 mb-1">
//                                 <span className="font-medium text-indigo-600">
//                                     Click to upload
//                                 </span>{" "}
//                                 or drag and drop
//                             </p>
//                             <p className="text-xs text-gray-500">
//                                 PNG, JPG, GIF up to 2MB
//                             </p>
//                             <p className="text-xs text-green-600 mt-1">
//                                 Leave empty to keep current image
//                             </p>
//                         </label>
//                     </div>

//                     {previewImage && (
//                         <div>
//                             <h3 className="text-md font-medium text-gray-700 mb-3">
//                                 {imageFile instanceof File
//                                     ? "New Image Preview"
//                                     : "Current Image"}
//                             </h3>
//                             <div className="flex justify-center">
//                                 <div className="relative group">
//                                     <img
//                                         src={previewImage}
//                                         alt="Preview"
//                                         className="w-full max-w-xs h-48 object-cover rounded-md"
//                                     />
//                                     <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
//                                         <Image className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     <div className="flex justify-end space-x-3 pt-4">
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
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                             disabled={submitting}
//                         >
//                             {submitting ? "Updating..." : "Update Content"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default EditAboutUsForm;



import { X, Upload, Image } from "lucide-react";
import React, { useState, useEffect } from "react";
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

const EditAboutUsForm = ({
    showForm,
    setShowForm,
    editingAboutus,
    setEditingAboutus,
    setReloadTrigger,
    onClose,
}) => {
    const [previewImage, setPreviewImage] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [imageFile, setImageFile] = useState(null);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        watch,
        trigger,
        control,
    } = useForm({
        mode: "onChange",
        defaultValues: {
            title: "",
            description: "",
            image: null,
        },
    });

    // Watch form values to update local state
    const watchTitle = watch("title");
    const watchDescription = watch("description");

    // Use Effect for editing
    useEffect(() => {
        if (editingAboutus) {
            setValue("title", editingAboutus.title || "");
            setValue("description", editingAboutus.description || "");
            setImageFile(null);

            // Set preview image if exists
            if (editingAboutus.image) {
                setPreviewImage(`${imgurl}/${editingAboutus.image}`);
            } else {
                setPreviewImage(null);
            }
        }
    }, [editingAboutus, setValue, imgurl]);

    // Handle Update AboutUs
    const handleUpdate = async (formDataToSend, id) => {
        try {
            formDataToSend.append("_method", "PUT");
            await axios.post(
                route("ouraboutus.update", { id }),
                formDataToSend,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                },
            );
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.log("Error updating about us", error);
            throw error;
        }
    };

    // Handle Image Change
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setImageFile(file);

            // Create preview
            const imageUrl = URL.createObjectURL(file);
            setPreviewImage(imageUrl);
        }
    };

    // Handle Form Submit
    const onSubmit = async (data) => {
        if (!editingAboutus) return;

        const formDataToSend = new FormData();

        // Append form data
        formDataToSend.append("title", data.title);
        formDataToSend.append(
            "description",
            isQuillEmpty(data.description) ? "" : data.description,
        );

        // Append image if exists
        if (imageFile instanceof File) {
            formDataToSend.append("image", imageFile);
        }

        try {
            setSubmitting(true);
            await handleUpdate(formDataToSend, editingAboutus.id);

            // Reset form
            handleClose();
        } catch (error) {
            console.log("Error updating data", error);
            alert("Error updating content. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        setImageFile(null);
        setPreviewImage(null);
        setEditingAboutus(null);
        reset();
        setShowForm(false);
        onClose?.();

        // Revoke object URL to avoid memory leaks
        if (previewImage && previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }
    };

    if (!showForm || !editingAboutus) return null;

    return (
        // Backdrop has no onClick: clicking outside does not close the form
        <div className="min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit About Us Content
                    </h2>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                        aria-label="Close form"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                <form
                    onSubmit={handleSubmit(onSubmit)}
                    className="space-y-6 p-6"
                >
                    {/* Title Field */}
                    <div>
                        <label
                            htmlFor="title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title *
                        </label>
                        <input
                            type="text"
                            id="title"
                            {...register("title", {
                                required: "Title is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "Title must be at least 2 characters long",
                                },
                                maxLength: {
                                    value: 255,
                                    message:
                                        "Title must be less than 255 characters",
                                },
                            })}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.title
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter title"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Description Field (Rich Text) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            rules={{
                                // Only "required" remains; min/max limits removed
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
                                        placeholder="Enter description"
                                    />
                                </div>
                            )}
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Image Field */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            type="file"
                            id="about-image"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <label htmlFor="about-image" className="cursor-pointer">
                            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                            <p className="text-sm text-gray-600 mb-1">
                                <span className="font-medium text-indigo-600">
                                    Click to upload
                                </span>{" "}
                                or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                                PNG, JPG, GIF up to 2MB
                            </p>
                            <p className="text-xs text-green-600 mt-1">
                                Leave empty to keep current image
                            </p>
                        </label>
                    </div>

                    {previewImage && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                {imageFile instanceof File
                                    ? "New Image Preview"
                                    : "Current Image"}
                            </h3>
                            <div className="flex justify-center">
                                <div className="relative group">
                                    <img
                                        src={previewImage}
                                        alt="Preview"
                                        className="w-full max-w-xs h-48 object-cover rounded-md"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                                        <Image className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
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
                            className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
                            disabled={submitting}
                        >
                            {submitting ? "Updating..." : "Update Content"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditAboutUsForm;
