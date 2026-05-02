import { X, Upload, Image } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const EditHomeForm = ({
    showForm,
    setShowForm,
    editingImage,
    setEditingImage,
    onUpdate,
    onClose,
}) => {
    const [previewImage, setPreviewImage] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [currentImage, setCurrentImage] = useState("");

    const {
        register,
        formState: { errors },
        reset,
        setError,
        clearErrors,
        handleSubmit: rhfHandleSubmit,
        setValue,
    } = useForm();

    // Sync form when editingImage changes
    useEffect(() => {
        if (editingImage && showForm) {
            setCurrentImage(editingImage.image_path);

            // Set preview for existing image
            if (editingImage.image_path) {
                const path = editingImage.image_path.startsWith("/")
                    ? editingImage.image_path.substring(1)
                    : editingImage.image_path;
                setPreviewImage(`/storage/${path}`);
            }
        }
    }, [editingImage, showForm]);

    // Reset form when component closes
    useEffect(() => {
        if (!showForm) {
            resetForm();
        }
    }, [showForm]);

    const resetForm = () => {
        setPreviewImage("");
        setSelectedFile(null);
        setCurrentImage("");
        setEditingImage(null);
        reset();
        // Revoke preview URL to prevent memory leaks
        if (previewImage && previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }
    };

    // Handle Form Submit
    const onSubmit = async (data) => {
        // If no new file selected and we're editing, allow submission (keeping existing image)
        if (!selectedFile && !currentImage) {
            setError("image", {
                type: "manual",
                message: "Please select an image or keep the existing one",
            });
            return;
        }

        const formData = new FormData();

        // Append CSRF Token
        const csrfToken = document
            .querySelector('meta[name="csrf-token"]')
            ?.getAttribute("content");
        if (csrfToken) {
            formData.append("_token", csrfToken);
        }

        // Append new image if selected
        if (selectedFile) {
            formData.append("image", selectedFile);
        }

        try {
            setSubmitting(true);
            await onUpdate(formData, editingImage.id);
            resetForm();
        } catch (error) {
            console.log("Error updating data", error);
            setError("image", {
                type: "manual",
                message: "Failed to update image. Please try again.",
            });
        } finally {
            setSubmitting(false);
        }
    };

    // Handle Image Selection
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        clearErrors("image");

        if (!file) {
            setError("image", {
                type: "manual",
                message: "Please select an image",
            });
            setValue("image", null);
            return;
        }

        if (!file.type.startsWith("image/")) {
            setError("image", {
                type: "manual",
                message: "Please select a valid image file",
            });
            return;
        }

        if (file.size > 2 * 1024 * 1024) {
            setError("image", {
                type: "manual",
                message: "Image size must be less than 2MB",
            });
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setPreviewImage(previewUrl);
        setSelectedFile(file);

        setValue("image", file, {
            shouldValidate: true,
            shouldDirty: true,
        });
    };

    // Handle Modal Close
    const handleClose = () => {
        resetForm();
        onClose();
    };

    const removeSelectedImage = () => {
        if (previewImage && previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }
        setPreviewImage(currentImage ? `/storage/${currentImage}` : "");
        setSelectedFile(null);
        setValue("image", null);
        clearErrors("image");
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
                className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit Image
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
                    onSubmit={rhfHandleSubmit(onSubmit)}
                    className="space-y-6 p-6"
                >
                    {/* Current Image Preview */}
                    {currentImage && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Current Image
                            </h3>
                            <div className="relative inline-block">
                                <img
                                    src={`/storage/${currentImage}`}
                                    alt="Current"
                                    className="w-48 h-32 object-cover rounded-md"
                                />
                            </div>
                        </div>
                    )}

                    {/* Image Upload */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            type="file"
                            id="edit-home-image"
                            accept="image/*"
                            className="hidden"
                            {...register("image")}
                            onChange={handleImageChange}
                        />
                        <label
                            htmlFor="edit-home-image"
                            className="cursor-pointer"
                        >
                            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                            <p className="text-sm text-gray-600 mb-1">
                                <span className="font-medium text-indigo-600">
                                    Click to upload new image
                                </span>{" "}
                                or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                                PNG, JPG, GIF up to 2MB (Leave empty to keep
                                current image)
                            </p>
                        </label>
                        {errors.image && (
                            <p className="text-red-500 text-sm mt-3">
                                {errors.image.message}
                            </p>
                        )}
                    </div>

                    {/* New Image Preview */}
                    {previewImage && previewImage.startsWith("blob:") && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                New Image Preview
                            </h3>
                            <div className="relative inline-block">
                                <img
                                    src={previewImage}
                                    alt="New preview"
                                    className="w-48 h-32 object-cover rounded-md"
                                />
                                <button
                                    type="button"
                                    onClick={removeSelectedImage}
                                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600"
                                >
                                    <X className="h-4 w-4" />
                                </button>
                            </div>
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
                            disabled={submitting}
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-md transition-colors disabled:cursor-not-allowed"
                        >
                            {submitting ? "Updating..." : "Update Image"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditHomeForm;
