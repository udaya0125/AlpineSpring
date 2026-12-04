// import { X, Upload, Image } from "lucide-react";
// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";

// const AddHomeForm = ({ showForm, setShowForm, onSuccess, onClose }) => {
//     const [previewImages, setPreviewImages] = useState([]);
//     const [selectedFiles, setSelectedFiles] = useState([]);
//     const [submitting, setSubmitting] = useState(false);

//     const {
//         register,
//         formState: { errors },
//         reset,
//         setError,
//         clearErrors,
//         handleSubmit: rhfHandleSubmit,
//         setValue,
//     } = useForm();

//     // Reset form when component mounts or showForm changes
//     useEffect(() => {
//         if (!showForm) {
//             resetForm();
//         }
//     }, [showForm]);

//     const resetForm = () => {
//         setPreviewImages([]);
//         setSelectedFiles([]);
//         reset();
//         // Revoke preview URLs to prevent memory leaks
//         previewImages.forEach((url) => URL.revokeObjectURL(url));
//     };

//     // Handle Create
//     const handleCreate = async (formData) => {
//         try {
//             await axios.post(route("ourhome.store"), formData);
//         } catch (error) {
//             console.log("Error creating image", error);
//             throw error;
//         }
//     };

//     // Handle Form Submit
//     const onSubmit = async (data) => {
//         if (selectedFiles.length === 0) {
//             setError("images", {
//                 type: "manual",
//                 message: "Please select at least one image",
//             });
//             return;
//         }

//         const formData = new FormData();

//         // Append CSRF Token
//         const csrfToken = document
//             .querySelector('meta[name="csrf-token"]')
//             ?.getAttribute("content");
//         if (csrfToken) {
//             formData.append("_token", csrfToken);
//         }

//         // Append multiple images
//         selectedFiles.forEach((file) => {
//             formData.append("images[]", file);
//         });

//         try {
//             setSubmitting(true);
//             await handleCreate(formData);

//             // Notify parent component of success
//             onSuccess();
//             resetForm();
//         } catch (error) {
//             console.log("Error saving data", error);
//             setError("images", {
//                 type: "manual",
//                 message: "Failed to upload images. Please try again.",
//             });
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     // Handle Image Selection
//     const handleImageChange = (e) => {
//         const files = e.target.files;
//         clearErrors("images");

//         if (!files || files.length === 0) {
//             setError("images", {
//                 type: "manual",
//                 message: "Please select at least one image",
//             });
//             setValue("images", null);
//             return;
//         }

//         const validFiles = [];
//         const invalidFiles = [];

//         Array.from(files).forEach((file) => {
//             if (!file.type.startsWith("image/")) {
//                 invalidFiles.push(file.name);
//             } else if (file.size > 2 * 1024 * 1024) {
//                 invalidFiles.push(`${file.name} (too large)`);
//             } else {
//                 validFiles.push(file);
//             }
//         });

//         if (invalidFiles.length > 0) {
//             setError("images", {
//                 type: "manual",
//                 message: `Some files were invalid: ${invalidFiles.join(", ")}`,
//             });
//         }

//         if (validFiles.length > 0) {
//             const previewUrls = validFiles.map((file) =>
//                 URL.createObjectURL(file),
//             );
//             setPreviewImages(previewUrls);
//             setSelectedFiles(validFiles);

//             setValue("images", validFiles, {
//                 shouldValidate: true,
//                 shouldDirty: true,
//             });
//         } else {
//             setValue("images", null);
//             setSelectedFiles([]);
//         }
//     };

//     // Handle Modal Close
//     const handleClose = () => {
//         resetForm();
//         onClose();
//     };

//     return (
//         <div
//             className={`min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300 ${
//                 showForm
//                     ? "opacity-100 pointer-events-auto"
//                     : "opacity-0 pointer-events-none"
//             }`}
//             onClick={handleClose}
//         >
//             <div
//                 className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
//                     <h2 className="text-xl font-semibold text-gray-800">
//                         Add Home Images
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
//                     onSubmit={rhfHandleSubmit(onSubmit)}
//                     className="space-y-6 p-6"
//                 >
//                     <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
//                         <input
//                             type="file"
//                             id="home-images"
//                             multiple={true}
//                             accept="image/*"
//                             className="hidden"
//                             {...register("images")}
//                             onChange={handleImageChange}
//                         />
//                         <label htmlFor="home-images" className="cursor-pointer">
//                             <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
//                             <p className="text-sm text-gray-600 mb-1">
//                                 <span className="font-medium text-indigo-600">
//                                     Click to upload
//                                 </span>{" "}
//                                 or drag and drop
//                             </p>
//                             <p className="text-xs text-gray-500">
//                                 PNG, JPG, GIF up to 2MB (Multiple images
//                                 allowed)
//                             </p>
//                         </label>
//                         {errors.images && (
//                             <p className="text-red-500 text-sm mt-3">
//                                 {errors.images.message}
//                             </p>
//                         )}
//                     </div>

//                     {previewImages.length > 0 && (
//                         <div>
//                             <h3 className="text-md font-medium text-gray-700 mb-3">
//                                 Preview ({previewImages.length} images)
//                             </h3>
//                             <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
//                                 {previewImages.map((src, index) => (
//                                     <div key={index} className="relative group">
//                                         <img
//                                             src={src}
//                                             alt={`Preview ${index + 1}`}
//                                             className="w-full h-24 object-cover rounded-md"
//                                         />
//                                         <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
//                                             <Image className="h-6 w-6 text-white" />
//                                         </div>
//                                     </div>
//                                 ))}
//                             </div>
//                         </div>
//                     )}

//                     <div className="flex justify-end space-x-3 pt-4">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting || previewImages.length === 0}
//                             className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-md transition-colors disabled:cursor-not-allowed"
//                         >
//                             {submitting ? "Uploading..." : "Upload Images"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddHomeForm;


import { X, Upload, Image } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const MAX_SIZE = 2 * 1024 * 1024;

const AddHomeForm = ({ showForm, onSuccess, onClose }) => {
    const [previewImages, setPreviewImages] = useState([]);
    const [selectedFiles, setSelectedFiles] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);

    // Reset whenever the modal closes
    useEffect(() => {
        if (!showForm) {
            resetForm();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showForm]);

    const revokePreviews = (urls) => {
        urls.forEach((url) => URL.revokeObjectURL(url));
    };

    const resetForm = () => {
        revokePreviews(previewImages);
        setPreviewImages([]);
        setSelectedFiles([]);
        setError("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        if (selectedFiles.length === 0) {
            setError("Please select at least one image");
            return;
        }

        const formData = new FormData();
        selectedFiles.forEach((file) => {
            formData.append("images[]", file);
        });

        try {
            setSubmitting(true);
            setError("");
            await axios.post(route("ourhome.store"), formData);

            onSuccess();
            resetForm();
        } catch (err) {
            console.log("Error saving data", err);
            const serverErrors = err.response?.data?.errors;
            const firstError = serverErrors
                ? Object.values(serverErrors).flat()[0]
                : null;
            setError(
                firstError ||
                    err.response?.data?.message ||
                    "Failed to upload images. Please try again.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleImageChange = (e) => {
        const files = Array.from(e.target.files || []);
        setError("");

        // Clear previous previews
        revokePreviews(previewImages);

        if (files.length === 0) {
            setPreviewImages([]);
            setSelectedFiles([]);
            return;
        }

        const validFiles = [];
        const invalidFiles = [];

        files.forEach((file) => {
            if (!file.type.startsWith("image/")) {
                invalidFiles.push(file.name);
            } else if (file.size > MAX_SIZE) {
                invalidFiles.push(`${file.name} (too large)`);
            } else {
                validFiles.push(file);
            }
        });

        if (invalidFiles.length > 0) {
            setError(`Some files were skipped: ${invalidFiles.join(", ")}`);
        }

        setSelectedFiles(validFiles);
        setPreviewImages(validFiles.map((file) => URL.createObjectURL(file)));
    };

    const handleClose = () => {
        resetForm();
        onClose();
    };

    return (
        <div
            className={`min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300 ${
                showForm
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
            }`}
            onClick={handleClose}
        >
            <div
                className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Add Home Images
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

                <form onSubmit={onSubmit} className="space-y-6 p-6">
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            ref={fileInputRef}
                            type="file"
                            id="home-images"
                            multiple
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <label htmlFor="home-images" className="cursor-pointer">
                            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                            <p className="text-sm text-gray-600 mb-1">
                                <span className="font-medium text-indigo-600">
                                    Click to upload
                                </span>{" "}
                                or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                                PNG, JPG, GIF, WEBP up to 2MB (Multiple images
                                allowed)
                            </p>
                        </label>
                        {error && (
                            <p className="text-red-500 text-sm mt-3">{error}</p>
                        )}
                    </div>

                    {previewImages.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Preview ({previewImages.length} images)
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {previewImages.map((src, index) => (
                                    <div key={src} className="relative group">
                                        <img
                                            src={src}
                                            alt={`Preview ${index + 1}`}
                                            className="w-full h-24 object-cover rounded-md"
                                        />
                                        <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
                                            <Image className="h-6 w-6 text-white" />
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting || selectedFiles.length === 0}
                            className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {submitting ? "Uploading..." : "Upload Images"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddHomeForm;
