import { Image, Upload, X } from "lucide-react";
import React, { useEffect, useState } from "react";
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

const SectionEditor = ({ aboutusId, section, setReloadTrigger }) => {
    const [saving, setSaving] = useState(false);
    const {
        register,
        handleSubmit,
        control,
        reset,
        formState: { errors },
    } = useForm({
        defaultValues: {
            title: section.title || "",
            description: section.description || "",
        },
    });

    useEffect(() => {
        reset({
            title: section.title || "",
            description: section.description || "",
        });
    }, [section, reset]);

    const onSubmit = async (data) => {
        try {
            setSaving(true);
            await axios.put(
                route("ourhomeaboutus.sections.update", {
                    id: aboutusId,
                    sectionId: section.id,
                }),
                {
                    title: data.title,
                    description: isQuillEmpty(data.description)
                        ? ""
                        : data.description,
                },
            );
            setReloadTrigger((previous) => !previous);
        } catch (error) {
            console.error("Error updating Home About Us section", error);
            alert("Error updating section. Please try again.");
        } finally {
            setSaving(false);
        }
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="rounded-lg border border-gray-200 p-4 space-y-4"
        >
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Section title
                </label>
                <input
                    type="text"
                    {...register("title", {
                        required: "Section title is required",
                        maxLength: 255,
                    })}
                    className="block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500"
                />
                {errors.title && (
                    <p className="text-red-500 text-sm mt-1">
                        {errors.title.message}
                    </p>
                )}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    Section description
                </label>
                <Controller
                    name="description"
                    control={control}
                    render={({ field }) => (
                        <div className="bg-white rounded-md [&_.ql-editor]:min-h-[120px] [&_.ql-editor]:max-h-[160px] [&_.ql-editor]:overflow-y-auto">
                            <ReactQuill
                                theme="snow"
                                value={field.value || ""}
                                onChange={field.onChange}
                                onBlur={field.onBlur}
                                modules={quillModules}
                                formats={quillFormats}
                            />
                        </div>
                    )}
                />
            </div>
            <div className="flex justify-end">
                <button
                    type="submit"
                    disabled={saving}
                    className="px-4 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
                >
                    {saving ? "Saving..." : "Save This Section"}
                </button>
            </div>
        </form>
    );
};

const EditHomeAboutUsForm = ({
    showForm,
    setShowForm,
    editingAboutus,
    setEditingAboutus,
    setReloadTrigger,
    onClose,
}) => {
    const [previewImage, setPreviewImage] = useState(null);
    const [imageFile, setImageFile] = useState(null);
    const [submitting, setSubmitting] = useState(false);
    const imgurl = import.meta.env.VITE_IMAGE_PATH;
    const {
        register,
        handleSubmit,
        formState: { errors },
        reset,
        setValue,
        control,
    } = useForm({
        mode: "onChange",
        defaultValues: { title: "", description: "", image: null },
    });

    useEffect(() => {
        if (!editingAboutus) return;
        setValue("title", editingAboutus.title || "");
        setValue("description", editingAboutus.description || "");
        setImageFile(null);
        setPreviewImage(
            editingAboutus.image ? `${imgurl}/${editingAboutus.image}` : null,
        );
    }, [editingAboutus, imgurl, setValue]);

    const handleImageChange = (event) => {
        const file = event.target.files[0];
        if (file) {
            setImageFile(file);
            setPreviewImage(URL.createObjectURL(file));
        }
    };
    const handleClose = () => {
        if (previewImage?.startsWith("blob:"))
            URL.revokeObjectURL(previewImage);
        setImageFile(null);
        setPreviewImage(null);
        setEditingAboutus(null);
        reset();
        setShowForm(false);
        onClose?.();
    };
    const onSubmit = async (data) => {
        if (!editingAboutus) return;
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append("title", data.title);
        formData.append(
            "description",
            isQuillEmpty(data.description) ? "" : data.description,
        );
        if (imageFile instanceof File) formData.append("image", imageFile);
        try {
            setSubmitting(true);
            await axios.post(
                route("ourhomeaboutus.update", { id: editingAboutus.id }),
                formData,
                { headers: { "Content-Type": "multipart/form-data" } },
            );
            setReloadTrigger((previous) => !previous);
            handleClose();
        } catch (error) {
            console.error("Error updating Home About Us", error);
            alert("Error updating content. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    if (!showForm || !editingAboutus) return null;
    return (
        <div className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-black/50 p-4 sm:items-center sm:p-6">
            <div className="relative my-auto w-full max-w-3xl max-h-[calc(100dvh-2rem)] overflow-y-auto rounded-lg bg-white shadow-xl sm:max-h-[calc(100dvh-3rem)]">
                <div className="sticky top-0 z-10 flex items-center justify-between border-b bg-white p-4">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Edit Home About Us Content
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
                            htmlFor="edit-home-about-title"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Title *
                        </label>
                        <input
                            type="text"
                            id="edit-home-about-title"
                            {...register("title", {
                                required: "Title is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "Title must be at least 2 characters long",
                                },
                                maxLength: {
                                    value: 255,
                                    message:
                                        "Title must be less than 255 characters",
                                },
                            })}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${errors.title ? "border-red-500" : "border-gray-300"}`}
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
                            Description *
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
                    <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-indigo-400 transition-colors">
                        <input
                            type="file"
                            id="edit-home-about-image"
                            accept="image/*"
                            className="hidden"
                            onChange={handleImageChange}
                        />
                        <label
                            htmlFor="edit-home-about-image"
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
                            <p className="text-xs text-green-600 mt-1">
                                Leave empty to keep current image
                            </p>
                        </label>
                    </div>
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
                            {submitting ? "Updating..." : "Update Content"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default EditHomeAboutUsForm;
