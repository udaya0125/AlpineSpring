import { X, Upload, ImageIcon, Trash2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const EditRoomForm = ({
    showForm,
    setShowForm,
    editingRoom,
    setEditingRoom,
    setReloadTrigger,
    handleUpdate,
    handleDeleteImage,
}) => {
    const [previewImages, setPreviewImages] = useState([]);
    const [existingImages, setExistingImages] = useState([]);
    const [newImages, setNewImages] = useState([]);
    const [submitting, setSubmitting] = useState(false);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // React Hook Form setup
    const {
        register,
        handleSubmit: rhfHandleSubmit,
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

    // Populate form when editingRoom changes
    useEffect(() => {
        if (editingRoom) {
            setValue("title", editingRoom.title || "");
            setValue("description", editingRoom.description || "");
            setValue("room_no", editingRoom.room_no || "");
            setValue("images", []);

            if (editingRoom.images && editingRoom.images.length > 0) {
                const imageUrls = editingRoom.images.map((image) => ({
                    id: image.id,
                    url: image.image_path.startsWith("http")
                        ? image.image_path
                        : `${imgurl}/${image.image_path}`,
                    isExisting: true,
                }));
                setExistingImages(imageUrls);
                setPreviewImages(imageUrls);
            } else {
                setExistingImages([]);
                setPreviewImages([]);
            }

            // Clear any existing new images when switching rooms
            setNewImages([]);
        }
    }, [editingRoom, setValue]);

    const handleFileChange = (e) => {
        const files = Array.from(e.target.files);
        if (files.length > 0) {
            const newImagePreviews = files.map((file) => ({
                file,
                url: URL.createObjectURL(file),
                isExisting: false,
            }));

            // Update new images state (array of files)
            setNewImages((prev) => [...prev, ...files]);

            // Update preview images (array of objects with metadata)
            setPreviewImages((prev) => [...prev, ...newImagePreviews]);

            // Also update react-hook-form images field
            setValue("images", [...formValues.images, ...files]);
        }

        // Reset file input to allow selecting same files again
        e.target.value = "";
    };

    const handleDeletePreviewImage = (index) => {
        const imageToDelete = previewImages[index];

        if (imageToDelete.isExisting && editingRoom) {
            // Delete from server
            handleDeleteImage(editingRoom.id, imageToDelete.id)
                .then(() => {
                    setPreviewImages((prev) =>
                        prev.filter((_, i) => i !== index),
                    );
                    setExistingImages((prev) =>
                        prev.filter((img) => img.id !== imageToDelete.id),
                    );
                })
                .catch((error) => {
                    console.error("Error deleting image:", error);
                    alert("Failed to delete image. Please try again.");
                });
        } else {
            // It's a new image (not yet saved)
            if (imageToDelete.url.startsWith("blob:")) {
                URL.revokeObjectURL(imageToDelete.url);
            }

            // Remove from preview images
            setPreviewImages((prev) => prev.filter((_, i) => i !== index));

            // Remove from newImages array
            // Find the correct index in newImages array
            const newImageIndex = previewImages
                .slice(0, index)
                .filter((img) => !img.isExisting).length;

            setNewImages((prev) => prev.filter((_, i) => i !== newImageIndex));

            // Remove from react-hook-form images field
            const updatedImages = formValues.images.filter(
                (_, i) => i !== newImageIndex,
            );
            setValue("images", updatedImages);
        }
    };

    // Room details form submission
    const onSubmitRoomDetails = async (data) => {
        if (!data.room_no || !data.title || !data.description) {
            alert("Please fill in all required fields");
            return;
        }

        const formData = new FormData();
        formData.append("title", data.title);
        formData.append("description", data.description);
        formData.append("room_no", data.room_no);

        // Add new images if any
        newImages.forEach((image) => {
            formData.append("images[]", image);
        });

        try {
            setSubmitting(true);
            await handleUpdate(formData, editingRoom.id);

            // Clean up blob URLs for new images
            previewImages.forEach((image) => {
                if (!image.isExisting && image.url.startsWith("blob:")) {
                    URL.revokeObjectURL(image.url);
                }
            });

            // Show success message
            alert("Room details updated successfully!");

            // Trigger reload to refresh the room list
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.error("Error updating room:", error);
            alert("Failed to update room. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleImageSubmit = async (e) => {
        e.preventDefault();

        // Check if there are new images to upload
        if (newImages.length === 0) {
            alert("No new images to upload.");
            return;
        }

        const formData = new FormData();

        // Add room_id to the form data (required by backend)
        formData.append("room_id", editingRoom.id);

        // Add all new images
        newImages.forEach((image) => {
            formData.append("images[]", image);
        });

        try {
            setSubmitting(true);
            await axios.post(route("ourrooms.imageStore"), formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });

            setReloadTrigger((prev) => !prev);

            // Clean up blob URLs for new images
            newImages.forEach((image, index) => {
                const correspondingPreview = previewImages.find(
                    (preview, i) => !preview.isExisting && i === index,
                );
                if (
                    correspondingPreview &&
                    correspondingPreview.url.startsWith("blob:")
                ) {
                    URL.revokeObjectURL(correspondingPreview.url);
                }
            });

            // Clear only new images, keep existing ones
            setNewImages([]);

            // Update preview images to only show existing ones (new ones are now on server)
            setPreviewImages(existingImages);

            // Clear react-hook-form images field
            setValue("images", []);

            alert("Images added successfully!");
        } catch (error) {
            console.error("Error saving images:", error);
            if (error.response && error.response.data.errors) {
                alert(
                    `Failed to save images: ${Object.values(error.response.data.errors).join(", ")}`,
                );
            } else {
                alert("Failed to save images. Please try again.");
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        // Clean up blob URLs for new images
        previewImages.forEach((image) => {
            if (!image.isExisting && image.url.startsWith("blob:")) {
                URL.revokeObjectURL(image.url);
            }
        });

        setPreviewImages([]);
        setExistingImages([]);
        setNewImages([]);
        setShowForm(false);
        setEditingRoom(null);
        reset();
    };

    if (!editingRoom) return null;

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
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit Room - {editingRoom.title}
                    </h2>
                    <button
                        onClick={handleClose}
                        className="text-gray-500 hover:text-gray-700 transition-colors p-1"
                        aria-label="Close form"
                    >
                        <X className="h-6 w-6" />
                    </button>
                </div>

                {/* Room Details Form */}
                <form
                    onSubmit={rhfHandleSubmit(onSubmitRoomDetails)}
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
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.room_no
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room number"
                            {...register("room_no", {
                                required: "Room number is required",
                                minLength: {
                                    value: 1,
                                    message: "Room number is required",
                                },
                            })}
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
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.title
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room title"
                            {...register("title", {
                                required: "Title is required",
                                minLength: {
                                    value: 3,
                                    message:
                                        "Title must be at least 3 characters long",
                                },
                            })}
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
                            rows={4}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.description
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter room description"
                            {...register("description", {
                                required: "Description is required",
                                minLength: {
                                    value: 10,
                                    message:
                                        "Description must be at least 10 characters long",
                                },
                            })}
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Submit Button for Room Details */}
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
                            {submitting ? "Updating..." : "Update Room Details"}
                        </button>
                    </div>
                </form>

                {/* Separate Form for Image Upload */}
                <form onSubmit={handleImageSubmit} className="p-6 border-t">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Images (Add new images)
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                            <input
                                type="file"
                                id="new-room-images"
                                accept="image/*"
                                multiple
                                className="hidden"
                                onChange={handleFileChange}
                            />
                            <label
                                htmlFor="new-room-images"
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

                        {/* Show count of new images ready to upload */}
                        {newImages.length > 0 && (
                            <p className="text-sm text-green-600 mt-2">
                                {newImages.length} new image(s) ready to upload
                            </p>
                        )}
                    </div>

                    {/* Image Previews */}
                    {previewImages.length > 0 && (
                        <div className="mt-6">
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Current Images ({previewImages.length})
                                {existingImages.length > 0 && (
                                    <span className="text-sm text-gray-500 ml-2">
                                        ({existingImages.length} existing,{" "}
                                        {newImages.length} new)
                                    </span>
                                )}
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
                                            title={
                                                image.isExisting
                                                    ? "Delete from server"
                                                    : "Remove preview"
                                            }
                                        >
                                            <Trash2 size={14} />
                                        </button>
                                        {!image.isExisting && (
                                            <span className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-1 rounded">
                                                New
                                            </span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Submit Button for Images */}
                    <div className="flex justify-end space-x-3 pt-4 border-t mt-6">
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
                            disabled={submitting || newImages.length === 0}
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-300 rounded-md transition-colors disabled:cursor-not-allowed"
                        >
                            {submitting
                                ? "Uploading..."
                                : `Upload ${newImages.length} Image(s)`}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditRoomForm;
