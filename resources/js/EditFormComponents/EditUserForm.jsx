import { X, User, Mail, Lock, Eye, EyeOff, Upload, Image } from "lucide-react";
import React, { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";

const EditUserForm = ({
    showForm,
    setShowForm,
    editingUser,
    setEditingUser,
    setReloadTrigger,
}) => {
    const [submitting, setSubmitting] = useState(false);
    const [previewImage, setPreviewImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    const {
        register,
        handleSubmit,
        watch,
        reset,
        setValue,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            email: "",
            image: null,
        },
    });

    const watchedImage = watch("image");

    // Use Effect for editing
    useEffect(() => {
        if (editingUser) {
            setValue("name", editingUser.name || "");
            setValue("email", editingUser.email || "");

            // Set preview image if exists
            if (editingUser.image) {
                setPreviewImage(`${imgurl}/${editingUser.image}`);
            } else {
                setPreviewImage(null);
            }
        } else {
            reset();
            setPreviewImage(null);
            setImageFile(null);
        }
    }, [editingUser, reset, setValue]);

    // Handle image preview
    useEffect(() => {
        if (!watchedImage || watchedImage.length === 0) {
            setImageFile(null);
            if (!editingUser || !editingUser.image) {
                setPreviewImage(null);
            }
            return;
        }

        const file = watchedImage[0];
        setImageFile(file);

        const reader = new FileReader();
        reader.onload = (e) => {
            setPreviewImage(e.target.result);
        };
        reader.readAsDataURL(file);
    }, [watchedImage, editingUser]);

    // Handle Update User
    const handleUpdate = async (formData, id) => {
        try {
            formData.append("_method", "PUT");
            const response = await axios.post(
                route("ouruser.update", { id }),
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
            console.log("Error updating user", error);
            throw error;
        }
    };

    // Handle Image Change
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setValue("image", [file]);

            // Create preview
            const imageUrl = URL.createObjectURL(file);
            setPreviewImage(imageUrl);
        }
    };

    const removeImage = () => {
        setValue("image", null);
        setImageFile(null);
        setPreviewImage(null);
    };

    // Handle Form Submit
    const onSubmit = async (data) => {
        const formData = new FormData();

        // Append form data
        formData.append("name", data.name);
        formData.append("email", data.email);

        // Append image if exists
        if (imageFile) {
            formData.append("image", imageFile);
        }

        try {
            setSubmitting(true);
            await handleUpdate(formData, editingUser.id);
            handleCancel();
        } catch (error) {
            console.log("Error saving data", error);
            alert(
                "Error updating user. Please check the form data and try again.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    const handleCancel = () => {
        reset();
        setPreviewImage(null);
        setImageFile(null);
        setEditingUser(null);
        setShowForm(false);

        // Revoke object URL to avoid memory leaks
        if (previewImage && previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }
    };

    if (!showForm || !editingUser) return null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit User
                    </h2>
                    <button
                        onClick={handleCancel}
                        className="text-gray-500 hover:text-gray-700 transition-colors"
                        type="button"
                    >
                        <X size={20} />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    {/* Name Input */}
                    <div>
                        <label
                            htmlFor="name"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Full Name *
                        </label>
                        <div className="relative">
                            <User
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                size={20}
                            />
                            <input
                                type="text"
                                id="name"
                                {...register("name", {
                                    required: "Name is required",
                                })}
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                    errors.name
                                        ? "border-red-500"
                                        : "border-gray-300"
                                }`}
                                placeholder="Enter full name"
                            />
                        </div>
                        {errors.name && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.name.message}
                            </p>
                        )}
                    </div>

                    {/* Email Input */}
                    <div>
                        <label
                            htmlFor="email"
                            className="block text-sm font-medium text-gray-700 mb-2"
                        >
                            Email Address *
                        </label>
                        <div className="relative">
                            <Mail
                                className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                                size={20}
                            />
                            <input
                                type="email"
                                id="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^\S+@\S+$/i,
                                        message: "Invalid email address",
                                    },
                                })}
                                className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
                                    errors.email
                                        ? "border-red-500"
                                        : "border-gray-300"
                                }`}
                                placeholder="Enter email address"
                            />
                        </div>
                        {errors.email && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.email.message}
                            </p>
                        )}
                    </div>

                    {/* Image Upload - Updated to match EditAboutUsForm */}
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-blue-400 transition-colors">
                        <input
                            type="file"
                            id="user-image"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <label htmlFor="user-image" className="cursor-pointer">
                            <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
                            <p className="text-sm text-gray-600 mb-1">
                                <span className="font-medium text-blue-600">
                                    Click to upload
                                </span>{" "}
                                or drag and drop
                            </p>
                            <p className="text-xs text-gray-500">
                                PNG, JPG, WEBP up to 2MB
                            </p>
                            <p className="text-xs text-green-600 mt-1">
                                Leave empty to keep current image
                            </p>
                        </label>
                    </div>

                    {/* Image Preview - Updated to match EditAboutUsForm */}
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
                                        className="w-32 h-32 object-cover rounded-full border-2 border-gray-200"
                                    />
                                    <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-full">
                                        <Image className="h-6 w-6 text-white" />
                                    </div>
                                </div>
                            </div>
                            <div className="flex justify-center mt-3">
                                <button
                                    type="button"
                                    onClick={removeImage}
                                    className="text-sm text-red-600 hover:text-red-800 font-medium"
                                >
                                    Remove image
                                </button>
                            </div>
                        </div>
                    )}

                    {/* Submit Button */}
                    <button
                        type="submit"
                        disabled={submitting}
                        className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors ${
                            submitting
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
                        }`}
                    >
                        {submitting ? "Updating..." : "Update User"}
                    </button>
                </form>
            </div>
        </div>
    );
};

export default EditUserForm;
