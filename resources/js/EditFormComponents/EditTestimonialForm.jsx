import { X } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const EditTestimonialForm = ({
    showForm,
    setShowForm,
    editingReview,
    setEditingReview,
    setReloadTrigger,
}) => {
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
    } = useForm();

    const [submitting, setSubmitting] = useState(false);

    // Use Effect to populate form when editingReview changes
    useEffect(() => {
        if (editingReview) {
            setValue("name", editingReview.name || "");
            setValue("title", editingReview.title || "");
            setValue("description", editingReview.description || "");
        }
    }, [editingReview, setValue]);

    // Handle Update Testimonial
    const handleUpdate = async (formData, id) => {
        try {
            formData.append("_method", "PUT");
            const response = await axios.post(
                route("ourtest.update", { id }),
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                },
            );
            setReloadTrigger((prev) => !prev);
            return response.data;
        } catch (error) {
            console.log("Error updating testimonial", error);
            throw error;
        }
    };

    // Handle Submit
    const onSubmit = async (data) => {
        if (!editingReview) return;

        const formData = new FormData();

        // Append form data
        formData.append("name", data.name);
        formData.append("title", data.title);
        formData.append("description", data.description);

        try {
            setSubmitting(true);
            await handleUpdate(formData, editingReview.id);

            // Reset form and close
            reset();
            setShowForm(false);
            setEditingReview(null);

            // Show success message
            alert("Testimonial updated successfully!");
        } catch (error) {
            console.log("Error updating data", error);
            alert("Error updating testimonial. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        setShowForm(false);
        setEditingReview(null);
        reset();
    };

    if (!showForm || !editingReview) return null;

    return (
        <div
            className="min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
            onClick={handleClose}
        >
            <div
                className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
                onClick={(e) => e.stopPropagation()}
            >
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit Testimonial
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
                    {/* Name Field */}
                    <div>
                        <label
                            htmlFor="edit-name"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Name
                        </label>
                        <input
                            type="text"
                            id="edit-name"
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Enter full name"
                            {...register("name", {
                                required: "Name is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "Name must be at least 2 characters",
                                },
                            })}
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* Title Field */}
                    <div>
                        <label
                            htmlFor="edit-title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            User Type / Title
                        </label>
                        <input
                            type="text"
                            id="edit-title"
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="e.g., Business Traveler, Family Vacationer, etc."
                            {...register("title", {
                                required: "User title is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "User type must be at least 2 characters",
                                },
                            })}
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Description Field */}
                    <div>
                        <label
                            htmlFor="edit-description"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Testimonial
                        </label>
                        <textarea
                            id="edit-description"
                            rows={5}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Share your experience..."
                            {...register("description", {
                                required: "Testimonial is required",
                                minLength: {
                                    value: 10,
                                    message:
                                        "Testimonial must be at least 10 characters",
                                },
                                maxLength: {
                                    value: 500,
                                    message:
                                        "Testimonial must be less than 500 characters",
                                },
                            })}
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    <div className="flex justify-end space-x-3 pt-4">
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
                            className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700 rounded-md transition-colors disabled:opacity-50"
                            disabled={submitting}
                        >
                            {submitting ? "Updating..." : "Update Testimonial"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditTestimonialForm;
