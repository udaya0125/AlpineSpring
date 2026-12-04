import { X, Upload } from "lucide-react";
import React, { useState, useEffect, useRef } from "react";

const MAX_SIZE = 2 * 1024 * 1024;

const EditHomeForm = ({
    showForm,
    editingImage,
    setEditingImage,
    onUpdate,
    onClose,
}) => {
    const [previewImage, setPreviewImage] = useState("");
    const [selectedFile, setSelectedFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const [currentImage, setCurrentImage] = useState("");
    const [error, setError] = useState("");
    const fileInputRef = useRef(null);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Load the current image when the modal opens
    useEffect(() => {
        if (editingImage && showForm) {
            const path = editingImage.image_path || "";
            setCurrentImage(path.startsWith("/") ? path.substring(1) : path);
        }
    }, [editingImage, showForm]);

    // Reset whenever the modal closes
    useEffect(() => {
        if (!showForm) {
            resetForm();
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [showForm]);

    const revokePreview = () => {
        if (previewImage) {
            URL.revokeObjectURL(previewImage);
        }
    };

    const resetForm = () => {
        revokePreview();
        setPreviewImage("");
        setSelectedFile(null);
        setCurrentImage("");
        setError("");
        setEditingImage(null);
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
    };

    const onSubmit = async (e) => {
        e.preventDefault();

        // Nothing new selected, so there is nothing to update
        if (!selectedFile) {
            handleClose();
            return;
        }

        const formData = new FormData();
        formData.append("image", selectedFile);

        try {
            setSubmitting(true);
            setError("");
            await onUpdate(formData, editingImage.id);
            resetForm();
        } catch (err) {
            console.log("Error updating data", err);
            setError(
                err.response?.data?.errors?.image?.[0] ||
                    err.response?.data?.message ||
                    "Failed to update image. Please try again.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleImageChange = (e) => {
        const file = e.target.files?.[0];
        setError("");

        if (!file) {
            removeSelectedImage();
            return;
        }

        if (!file.type.startsWith("image/")) {
            setError("Please select a valid image file");
            e.target.value = "";
            return;
        }

        if (file.size > MAX_SIZE) {
            setError("Image size must be less than 2MB");
            e.target.value = "";
            return;
        }

        revokePreview();
        setPreviewImage(URL.createObjectURL(file));
        setSelectedFile(file);
    };

    const removeSelectedImage = () => {
        revokePreview();
        setPreviewImage("");
        setSelectedFile(null);
        setError("");
        if (fileInputRef.current) {
            fileInputRef.current.value = "";
        }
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
                className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit Image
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
                    {/* Current Image */}
                    {currentImage && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Current Image
                            </h3>
                            <img
                                src={`${imgurl}/${currentImage}`}
                                alt="Current"
                                className="w-48 h-32 object-cover rounded-md"
                            />
                        </div>
                    )}

                    {/* Image Upload */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            ref={fileInputRef}
                            type="file"
                            id="edit-home-image"
                            accept="image/*"
                            className="hidden"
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
                                PNG, JPG, GIF, WEBP up to 2MB (Leave empty to
                                keep current image)
                            </p>
                        </label>
                        {error && (
                            <p className="text-red-500 text-sm mt-3">{error}</p>
                        )}
                    </div>

                    {/* New Image Preview */}
                    {previewImage && (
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
                                    aria-label="Remove selected image"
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
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting || !selectedFile}
                            className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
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

