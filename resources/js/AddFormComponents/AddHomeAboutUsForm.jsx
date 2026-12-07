import { Image, Upload, X } from "lucide-react";
import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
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
const getPlainText = (html) =>
    (html || "")
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, " ")
        .trim();
const isQuillEmpty = (html) => getPlainText(html).length === 0;

const AddHomeAboutUsForm = ({
    showForm,
    setShowForm,
    setReloadTrigger,
    onClose,
}) => {
    const [previewImage, setPreviewImage] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        control,
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            image: null,
        },
    });

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (!file) return;
        setValue("image", file);
        setPreviewImage(URL.createObjectURL(file));
    };
    const handleClose = () => {
        if (previewImage?.startsWith("blob:"))
            URL.revokeObjectURL(previewImage);
        reset();
        setPreviewImage(null);
        setShowForm(false);
        onClose?.();
    };
    const onSubmit = async (data) => {
        const formData = new FormData();
        formData.append("title", data.title);
        formData.append(
            "description",
            isQuillEmpty(data.description) ? "" : data.description,
        );
        if (data.image instanceof File) formData.append("image", data.image);
        try {
            setSubmitting(true);
            await axios.post(route("ourhomeaboutus.store"), formData, {
                headers: { "Content-Type": "multipart/form-data" },
            });
            setReloadTrigger((previous) => !previous);
            handleClose();
        } catch (error) {
            console.error("Error creating Home About Us", error);
            alert("Error creating content. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (!showForm) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center sm:p-6">
            <div className="relative my-auto w-full max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg bg-white shadow-xl sm:max-h-[calc(100dvh-3rem)]">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Add Home About Us Content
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
                    className="space-y-6 p-4 sm:p-6"
                >
                    <div>
                        <label
                            htmlFor="home-about-title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title
                        </label>
                        <input
                            type="text"
                            id="home-about-title"
                            {...register("title", {
                                required: "Title is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "Title must be at least 2 characters",
                                },
                            })}
                            className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                            placeholder="Enter title"
                        />
                        {errors.title && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.title.message}
                            </p>
                        )}
                    </div>
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            rules={{
                                validate: (value) =>
                                    getPlainText(value).length > 0 ||
                                    "Description is required",
                            }}
                            render={({ field }) => (
                                <>
                                    <div
                                        className={`overflow-hidden rounded-md bg-white [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:overflow-x-auto ${errors.description ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500" : ""}`}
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
                                    {errors.description && (
                                        <p className="text-red-500 text-sm mt-1">
                                            {errors.description.message}
                                        </p>
                                    )}
                                </>
                            )}
                        />
                    </div>
                    <div>
                        <label
                            htmlFor="home-about-image"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Image
                        </label>
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                            <input
                                type="file"
                                id="home-about-image"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                            <label
                                htmlFor="home-about-image"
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
                        </div>
                    </div>
                    {previewImage && (
                        <div>
                            <h3 className="text-md font-medium text-gray-700 mb-3">
                                Image Preview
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
                    <div className="flex flex-wrap justify-end gap-3 pt-4">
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
                            {submitting ? "Creating..." : "Create Content"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddHomeAboutUsForm;
