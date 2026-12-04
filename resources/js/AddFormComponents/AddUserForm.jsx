// import { X, User, Mail, Lock, Eye, EyeOff, Upload } from "lucide-react";
// import React, { useState, useEffect } from "react";
// import { useForm } from "react-hook-form";
// import axios from "axios";

// const AddUserForm = ({ 
//     showForm, 
//     setShowForm, 
//     setReloadTrigger 
// }) => {
//     const [showPassword, setShowPassword] = useState(false);
//     const [submitting, setSubmitting] = useState(false);
//     const [imagePreview, setImagePreview] = useState(null);
//     const [imageFile, setImageFile] = useState(null);

//     const {
//         register,
//         handleSubmit,
//         watch,
//         reset,
//         setValue,
//         formState: { errors },
//     } = useForm({
//         defaultValues: {
//             name: "",
//             email: "",
//             password: "",
//             image: null,
//         },
//     });

//     const watchedImage = watch("image");

//     // Handle image preview
//     useEffect(() => {
//         if (!watchedImage || watchedImage.length === 0) {
//             setImageFile(null);
//             setImagePreview(null);
//             return;
//         }

//         const file = watchedImage[0];
//         setImageFile(file);

//         const reader = new FileReader();
//         reader.onload = (e) => {
//             setImagePreview(e.target.result);
//         };
//         reader.readAsDataURL(file);
//     }, [watchedImage]);

//     // Handle Create User
//     const handleCreate = async (formData) => {
//         try {
//             await axios.post(route("ouruser.store"), formData, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             });
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Error creating user", error);
//             throw error;
//         }
//     };

//     const removeImage = () => {
//         setValue("image", null);
//         setImageFile(null);
//         setImagePreview(null);
//     };

//     // Handle Form Submit
//     const onSubmit = async (data) => {
//         const formData = new FormData();
        
//         // Append form data
//         formData.append("name", data.name);
//         formData.append("email", data.email);
//         formData.append("password", data.password);
//         formData.append("password_confirmation", data.password);
        
//         // Append image if exists
//         if (imageFile) {
//             formData.append("image", imageFile);
//         }

//         try {
//             setSubmitting(true);
//             await handleCreate(formData);
//             handleCancel();
//         } catch (error) {
//             console.log("Error saving data", error);
//             alert("Error creating user. Please check the form data and try again.");
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleCancel = () => {
//         reset();
//         setImagePreview(null);
//         setImageFile(null);
//         setShowForm(false);

//         // Revoke object URL to avoid memory leaks
//         if (imagePreview && imagePreview.startsWith('blob:')) {
//             URL.revokeObjectURL(imagePreview);
//         }
//     };

//     if (!showForm) return null;

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-lg shadow-xl p-6 w-full max-w-md max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-xl font-semibold text-gray-800">
//                         Add New User
//                     </h2>
//                     <button
//                         onClick={handleCancel}
//                         className="text-gray-500 hover:text-gray-700 transition-colors"
//                         type="button"
//                     >
//                         <X size={20} />
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
//                     {/* Name Input */}
//                     <div>
//                         <label
//                             htmlFor="name"
//                             className="block text-sm font-medium text-gray-700 mb-2"
//                         >
//                             Full Name *
//                         </label>
//                         <div className="relative">
//                             <User
//                                 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                                 size={20}
//                             />
//                             <input
//                                 type="text"
//                                 id="name"
//                                 {...register("name", { required: "Name is required" })}
//                                 className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
//                                     errors.name
//                                         ? "border-red-500"
//                                         : "border-gray-300"
//                                 }`}
//                                 placeholder="Enter full name"
//                             />
//                         </div>
//                         {errors.name && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.name.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Email Input */}
//                     <div>
//                         <label
//                             htmlFor="email"
//                             className="block text-sm font-medium text-gray-700 mb-2"
//                         >
//                             Email Address *
//                         </label>
//                         <div className="relative">
//                             <Mail
//                                 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                                 size={20}
//                             />
//                             <input
//                                 type="email"
//                                 id="email"
//                                 {...register("email", { 
//                                     required: "Email is required",
//                                     pattern: {
//                                         value: /^\S+@\S+$/i,
//                                         message: "Invalid email address"
//                                     }
//                                 })}
//                                 className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
//                                     errors.email
//                                         ? "border-red-500"
//                                         : "border-gray-300"
//                                 }`}
//                                 placeholder="Enter email address"
//                             />
//                         </div>
//                         {errors.email && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.email.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Password Input */}
//                     <div>
//                         <label
//                             htmlFor="password"
//                             className="block text-sm font-medium text-gray-700 mb-2"
//                         >
//                             Password *
//                         </label>
//                         <div className="relative">
//                             <Lock
//                                 className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
//                                 size={20}
//                             />
//                             <input
//                                 type={showPassword ? "text" : "password"}
//                                 id="password"
//                                 {...register("password", { 
//                                     required: "Password is required",
//                                     minLength: {
//                                         value: 8,
//                                         message: "Password must be at least 8 characters"
//                                     }
//                                 })}
//                                 className={`w-full pl-10 pr-12 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-colors ${
//                                     errors.password
//                                         ? "border-red-500"
//                                         : "border-gray-300"
//                                 }`}
//                                 placeholder="Enter password"
//                                 autoComplete="new-password"
//                             />
//                             <button
//                                 type="button"
//                                 onClick={() => setShowPassword(!showPassword)}
//                                 className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
//                             >
//                                 {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
//                             </button>
//                         </div>
//                         {errors.password && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.password.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Image Upload */}
//                     <div>
//                         <label htmlFor="image" className="block text-sm font-medium text-gray-700 mb-2">
//                             Profile Image
//                         </label>
//                         <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 text-center hover:border-blue-400 transition-colors">
//                             <input
//                                 type="file"
//                                 id="image"
//                                 accept="image/*"
//                                 {...register("image")}
//                                 className="hidden"
//                             />
//                             <label htmlFor="image" className="cursor-pointer">
//                                 <Upload className="mx-auto h-8 w-8 text-gray-400 mb-2" />
//                                 <p className="text-sm text-gray-600">
//                                     <span className="font-medium text-blue-600">
//                                         Click to upload
//                                     </span>{" "}
//                                     or drag and drop
//                                 </p>
//                                 <p className="text-xs text-gray-500 mt-1">
//                                     PNG, JPG, WEBP up to 2MB
//                                 </p>
//                             </label>
//                         </div>
                        
//                         {imagePreview && (
//                             <div className="mt-4 flex flex-col items-center">
//                                 <div className="relative">
//                                     <img
//                                         src={imagePreview}
//                                         alt="Preview"
//                                         className="w-20 h-20 object-cover rounded-full border-2 border-gray-200"
//                                     />
//                                     <button
//                                         type="button"
//                                         onClick={removeImage}
//                                         className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
//                                     >
//                                         <X size={14} />
//                                     </button>
//                                 </div>
//                                 <button
//                                     type="button"
//                                     onClick={removeImage}
//                                     className="mt-2 text-sm text-red-600 hover:text-red-800"
//                                 >
//                                     Remove image
//                                 </button>
//                             </div>
//                         )}
//                     </div>

//                     {/* Submit Button */}
//                     <button
//                         type="submit"
//                         disabled={submitting}
//                         className={`w-full py-3 px-6 rounded-lg font-medium text-white transition-colors ${
//                             submitting
//                                 ? "bg-gray-400 cursor-not-allowed"
//                                 : "bg-blue-600 hover:bg-blue-700 active:bg-blue-800"
//                         }`}
//                     >
//                         {submitting ? "Creating..." : "Register User"}
//                     </button>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddUserForm;


import axios from "axios";
import { Camera, Eye, EyeOff, X } from "lucide-react";
import React, { useEffect, useState } from "react";
import { useForm } from "react-hook-form";

const AddUserForm = ({ showForm, setShowForm, setReloadTrigger }) => {
    const [submitting, setSubmitting] = useState(false);
    const [imagePreview, setImagePreview] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const {
        handleSubmit,
        register,
        reset,
        setError,
        clearErrors,
        formState: { errors },
    } = useForm({
        defaultValues: {
            name: "",
            email: "",
            password: "",
            password_confirmation: "",
        },
    });

    // Lock body scroll while modal is open
    useEffect(() => {
        if (!showForm) return undefined;

        const originalOverflow = document.body.style.overflow;
        const originalPosition = document.body.style.position;
        const originalWidth = document.body.style.width;

        document.body.style.overflow = "hidden";
        document.body.style.position = "fixed";
        document.body.style.width = "100%";

        return () => {
            document.body.style.overflow = originalOverflow;
            document.body.style.position = originalPosition;
            document.body.style.width = originalWidth;
        };
    }, [showForm]);

    // Revoke blob URL on unmount / change
    useEffect(() => {
        return () => {
            if (imagePreview?.startsWith("blob:")) {
                URL.revokeObjectURL(imagePreview);
            }
        };
    }, [imagePreview]);

    const closeForm = () => {
        reset();
        setImageFile(null);
        setImagePreview(null);
        setShowPassword(false);
        setShowConfirmPassword(false);
        clearErrors();
        setShowForm(false);
    };

    const handleImageChange = (event) => {
        const file = event.target.files?.[0];
        if (!file) return;

        setImageFile(file);
        setImagePreview(URL.createObjectURL(file));
        event.target.value = "";
    };

    const onSubmit = async (data) => {
        if (data.password !== data.password_confirmation) {
            setError("password_confirmation", {
                type: "manual",
                message: "Passwords do not match",
            });
            return;
        }

        const formData = new FormData();
        formData.append("name", data.name);
        formData.append("email", data.email);
        formData.append("password", data.password);
        formData.append("password_confirmation", data.password_confirmation);

        if (imageFile) {
            formData.append("image", imageFile);
        }

        try {
            setSubmitting(true);
            await axios.post(route("ouruser.store"), formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setReloadTrigger((prev) => !prev);
            closeForm();
        } catch (error) {
            console.error("Error saving user:", error);
            alert(
                error.response?.data?.message ||
                    "Error creating user. Please check the form data and try again.",
            );
        } finally {
            setSubmitting(false);
        }
    };

    if (!showForm) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <div className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-xl bg-white px-6 py-6 shadow-2xl">
                <div className="sticky top-0 z-10 mb-6 flex items-center justify-between border-b bg-white pb-4">
                    <h2 className="text-2xl font-bold text-gray-900">
                        Add New User
                    </h2>
                    <button
                        type="button"
                        onClick={closeForm}
                        className="rounded-full p-2 transition-colors hover:bg-gray-100"
                        disabled={submitting}
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="flex flex-col items-center">
                        <div className="relative mb-4">
                            <div className="flex h-32 w-32 items-center justify-center overflow-hidden rounded-full border-4 border-white bg-gray-100 shadow-lg">
                                {imagePreview ? (
                                    <img
                                        src={imagePreview}
                                        alt="Profile preview"
                                        className="h-full w-full object-cover"
                                    />
                                ) : (
                                    <div className="text-center text-gray-400">
                                        <Camera className="mx-auto mb-2 h-12 w-12" />
                                        <span className="block text-xs">
                                            Add Photo
                                        </span>
                                    </div>
                                )}
                            </div>
                            <label
                                htmlFor="add-user-image-upload"
                                className="absolute bottom-0 right-0 cursor-pointer rounded-full bg-blue-600 p-2 text-white shadow-lg transition-colors hover:bg-blue-700"
                            >
                                <Camera className="h-5 w-5" />
                            </label>
                            <input
                                id="add-user-image-upload"
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                                disabled={submitting}
                            />
                        </div>
                        <p className="text-sm text-gray-500">
                            Click the camera icon to upload a profile picture
                        </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Name <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="text"
                                {...register("name", {
                                    required: "Name is required",
                                })}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                disabled={submitting}
                            />
                            {errors.name && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.name.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Email <span className="text-red-500">*</span>
                            </label>
                            <input
                                type="email"
                                {...register("email", {
                                    required: "Email is required",
                                    pattern: {
                                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                                        message:
                                            "Please enter a valid email address",
                                    },
                                })}
                                className="w-full rounded-lg border border-gray-300 px-3 py-2 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                disabled={submitting}
                            />
                            {errors.email && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.email.message}
                                </p>
                            )}
                        </div>


                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Password <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={showPassword ? "text" : "password"}
                                    {...register("password", {
                                        required: "Password is required",
                                        minLength: {
                                            value: 8,
                                            message:
                                                "Password must be at least 8 characters long",
                                        },
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    disabled={submitting}
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowPassword((current) => !current)
                                    }
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                                    disabled={submitting}
                                >
                                    {showPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                            {errors.password && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password.message}
                                </p>
                            )}
                        </div>

                        <div>
                            <label className="mb-1 block text-sm font-medium text-gray-700">
                                Confirm Password{" "}
                                <span className="text-red-500">*</span>
                            </label>
                            <div className="relative">
                                <input
                                    type={
                                        showConfirmPassword
                                            ? "text"
                                            : "password"
                                    }
                                    {...register("password_confirmation", {
                                        required:
                                            "Password confirmation is required",
                                    })}
                                    className="w-full rounded-lg border border-gray-300 px-3 py-2 pr-10 focus:border-blue-500 focus:ring-2 focus:ring-blue-500"
                                    disabled={submitting}
                                    autoComplete="new-password"
                                />
                                <button
                                    type="button"
                                    onClick={() =>
                                        setShowConfirmPassword(
                                            (current) => !current,
                                        )
                                    }
                                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-500 hover:text-gray-700"
                                    disabled={submitting}
                                >
                                    {showConfirmPassword ? (
                                        <EyeOff size={20} />
                                    ) : (
                                        <Eye size={20} />
                                    )}
                                </button>
                            </div>
                            {errors.password_confirmation && (
                                <p className="mt-1 text-sm text-red-600">
                                    {errors.password_confirmation.message}
                                </p>
                            )}
                        </div>
                    </div>

                    <div className="flex justify-end space-x-3 border-t border-gray-200 pt-4">
                        <button
                            type="button"
                            onClick={closeForm}
                            className="rounded-full border border-gray-300 px-4 py-2 text-gray-700 transition-colors hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={submitting}
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            className="flex items-center rounded-full bg-indigo-600 px-4 py-2 text-white transition-colors hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50"
                            disabled={submitting}
                        >
                            {submitting ? (
                                <span className="flex items-center">
                                    <svg
                                        className="-ml-1 mr-2 h-4 w-4 animate-spin text-white"
                                        fill="none"
                                        viewBox="0 0 24 24"
                                    >
                                        <circle
                                            className="opacity-25"
                                            cx="12"
                                            cy="12"
                                            r="10"
                                            stroke="currentColor"
                                            strokeWidth="4"
                                        />
                                        <path
                                            className="opacity-75"
                                            fill="currentColor"
                                            d="M4 12a8 8 0 0 1 8-8V0C5.373 0 0 5.373 0 12h4z"
                                        />
                                    </svg>
                                    Creating...
                                </span>
                            ) : (
                                <span>Create User</span>
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddUserForm;