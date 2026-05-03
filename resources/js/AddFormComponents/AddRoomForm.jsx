import { X, Upload, ImageIcon, Trash2 } from "lucide-react";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const AddRoomForm = ({ showForm, setShowForm, setReloadTrigger }) => {
    const [previewImages, setPreviewImages] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        watch,
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            room_no: "",
            images: [],
        },
    });

    // Watch form values
    const formValues = watch();

    // Handle text input changes through react-hook-form
    const handleChange = (e) => {
        const { name, value } = e.target;
        setValue(name, value);
    };

    // Handle file input changes
    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);

        if (files.length > 0) {
            const newImages = files.map((file) => ({
                file,
                url: URL.createObjectURL(file),
                isExisting: false,
            }));

            // Update form value
            const currentImages = formValues.images || [];
            setValue("images", [...currentImages, ...files]);

            // Update preview
            setPreviewImages((prev) => [...prev, ...newImages]);
        }
    };

    // Handle image deletion from preview
    const handleDeletePreviewImage = (index) => {
        const imageToDelete = previewImages[index];

        // Clean up blob URL
        if (imageToDelete.url.startsWith("blob:")) {
            URL.revokeObjectURL(imageToDelete.url);
        }

        // Update preview
        setPreviewImages((prev) => prev.filter((_, i) => i !== index));

        // Update form value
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
        formData.append("description", data.description);
        formData.append("room_no", data.room_no);

        // Append new images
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

            // Clean up and close
            previewImages.forEach((image) => {
                if (image.url.startsWith("blob:")) {
                    URL.revokeObjectURL(image.url);
                }
            });

            handleClose();
        } catch (error) {
            console.error("Error saving room:", error);
            alert("Failed to save room. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    // Close Form + Cleanup
    const handleClose = () => {
        // Clean up blob URLs
        previewImages.forEach((image) => {
            if (image.url.startsWith("blob:")) {
                URL.revokeObjectURL(image.url);
            }
        });

        setPreviewImages([]);
        setShowForm(false);
        reset();
    };

    return (
        <div
            className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 transition-opacity duration-300 p-4 ${
                showForm
                    ? "opacity-100 pointer-events-auto"
                    : "opacity-0 pointer-events-none"
            }`}
            onClick={handleClose}
        >
            <div
                className="bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                {/* Header */}
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Add Room
                    </h2>
                    <button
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
                    {/* Room Number */}
                    <div>
                        <label
                            htmlFor="room_no"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Room Number *
                        </label>
                        <input
                            type="text"
                            id="room_no"
                            {...register("room_no", {
                                required: "Room number is required",
                                minLength: {
                                    value: 1,
                                    message: "Room number is required",
                                },
                            })}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.room_no
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room number"
                        />
                        {errors.room_no && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.room_no.message}
                            </p>
                        )}
                    </div>

                    {/* Title */}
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
                                    value: 3,
                                    message:
                                        "Title must be at least 3 characters long",
                                },
                            })}
                            onChange={handleChange}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.title
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room title"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Description */}
                    <div>
                        <label
                            htmlFor="description"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Description *
                        </label>
                        <textarea
                            id="description"
                            {...register("description", {
                                required: "Description is required",
                                minLength: {
                                    value: 10,
                                    message:
                                        "Description must be at least 10 characters long",
                                },
                            })}
                            onChange={handleChange}
                            rows={4}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.description
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room description"
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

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
                                    PNG, JPG, GIF up to 2MB each (Multiple files
                                    allowed)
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
                            className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-100 hover:bg-gray-200 rounded-md transition-colors"
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-md transition-colors disabled:cursor-not-allowed"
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
