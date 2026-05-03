import { X, Upload, Image } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const AddGalleryForm = ({
    showForm,
    setShowForm,
    reloadTrigger,
    setReloadTrigger,
}) => {
    const [previewImages, setPreviewImages] = useState([]);
    const [submitting, setSubmitting] = useState(false);
    const [galleryForm, setGalleryForm] = useState({
        images: null,
    });
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setError,
        clearErrors,
    } = useForm();

    // Handle image change for preview
    const handleImageChange = (e) => {
        const files = e.target.files;
        if (!files || files.length === 0) return;

        // Clear previous previews
        previewImages.forEach((url) => URL.revokeObjectURL(url));

        // Create new preview URLs
        const newPreviewUrls = Array.from(files).map((file) =>
            URL.createObjectURL(file),
        );
        setPreviewImages(newPreviewUrls);

        // Update form state
        setGalleryForm((prev) => ({
            ...prev,
            images: files,
        }));

        // Clear errors when files are selected
        clearErrors("images");
    };

    // Handle Create Gallery
    const handleCreate = async (formData) => {
        try {
            await axios.post(route("ourgallery.store"), formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setReloadTrigger((prev) => !prev);
            return true;
        } catch (error) {
            console.log("Error creating gallery", error);
            throw error;
        }
    };

    const onSubmit = async (data) => {
        if (!galleryForm.images || galleryForm.images.length === 0) {
            setError("images", { message: "Please select at least one image" });
            return;
        }

        setSubmitting(true);
        try {
            const formData = new FormData();

            // Append all images
            Array.from(galleryForm.images).forEach((image, index) => {
                formData.append(`images[${index}]`, image);
            });

            await handleCreate(formData);
            handleClose();
        } catch (error) {
            console.error("Submission error:", error);
            setError("images", {
                message:
                    error.response?.data?.message || "Failed to upload images",
            });
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        setShowForm(false);
        reset();

        // Revoke object URLs to avoid memory leaks
        previewImages.forEach((url) => URL.revokeObjectURL(url));
        setPreviewImages([]);
        setGalleryForm({ images: null });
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
                        Add Images to Gallery
                    </h2>
                    <button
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
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            type="file"
                            id="gallery-images"
                            multiple
                            accept="image/*"
                            className="hidden"
                            {...register("images", {
                                required: "Please select at least one image",
                                validate: {
                                    lessThan5MB: (files) => {
                                        if (!files || files.length === 0)
                                            return true;
                                        return (
                                            Array.from(files).every(
                                                (file) =>
                                                    file.size <=
                                                    2 * 1024 * 1024,
                                            ) ||
                                            "Some images are larger than 2MB"
                                        );
                                    },
                                    isImage: (files) => {
                                        if (!files || files.length === 0)
                                            return true;
                                        return (
                                            Array.from(files).every((file) =>
                                                file.type.startsWith("image/"),
                                            ) ||
                                            "Please select only image files"
                                        );
                                    },
                                },
                            })}
                            onChange={handleImageChange}
                        />
                        <label
                            htmlFor="gallery-images"
                            className="cursor-pointer"
                        >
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
                        </label>
                        {errors.images && (
                            <p className="text-red-500 text-sm mt-3">
                                {errors.images.message}
                            </p>
                        )}
                    </div>

                    {previewImages.length > 0 && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Preview
                            </h3>
                            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
                                {previewImages.map((src, index) => (
                                    <div key={index} className="relative group">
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
                            <p className="text-sm text-gray-500 mt-2">
                                {previewImages.length} image
                                {previewImages.length !== 1 ? "s" : ""} selected
                            </p>
                        </div>
                    )}

                    <div className="flex justify-end space-x-3 pt-4">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={previewImages.length === 0 || submitting}
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-md transition-colors disabled:cursor-not-allowed"
                        >
                            {submitting ? "Uploading..." : "Upload Images"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddGalleryForm;
