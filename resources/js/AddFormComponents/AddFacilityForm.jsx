import React, { useState } from "react";
import { useForm, Controller } from "react-hook-form";
import { X, Upload, Image } from "lucide-react";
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

// Strip HTML tags to get the plain text Quill holds
const getPlainText = (html) =>
    (html || "")
        .replace(/<(.|\n)*?>/g, "")
        .replace(/&nbsp;/g, " ")
        .trim();

// Quill returns "<p><br></p>" when empty
const isQuillEmpty = (html) => getPlainText(html).length === 0;

const AddFacilityForm = ({
    showForm,
    setShowForm,
    handleCreate,
    onSuccess,
}) => {
    const [previewImage, setPreviewImage] = useState(null);
    const [submitting, setSubmitting] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        watch,
        reset,
        trigger,
        control,
    } = useForm({
        defaultValues: {
            title: "",
            description: "",
            category: "",
            image: null,
        },
    });

    const watchImage = watch("image");

    // Handle image change with preview
    const handleImageChange = (e) => {
        const file = e.target.files[0];
        if (file) {
            setValue("image", file);

            // Create preview
            const imageUrl = URL.createObjectURL(file);
            setPreviewImage(imageUrl);
        }
    };

    // Handle Submit
    const onSubmit = async (data) => {
        if (!data.image) {
            alert("Please upload an image");
            return;
        }

        const formData = new FormData();
        formData.append("title", data.title);
        formData.append(
            "description",
            isQuillEmpty(data.description) ? "" : data.description,
        );
        formData.append("category", data.category);
        formData.append("image", data.image);

        try {
            setSubmitting(true);
            await handleCreate(formData);
            handleClose();
            if (onSuccess) onSuccess();
        } catch (error) {
            console.log("Error creating facility", error);
            alert("Error creating facility. Please try again.");
        } finally {
            setSubmitting(false);
        }
    };

    const handleClose = () => {
        setShowForm(false);
        reset();
        setPreviewImage(null);

        // Clean up preview URL
        if (previewImage && previewImage.startsWith("blob:")) {
            URL.revokeObjectURL(previewImage);
        }
    };

    // Validate form before submit to show all errors
    const handleFormSubmit = async (e) => {
        e.preventDefault();
        const isValid = await trigger();
        if (isValid) {
            handleSubmit(onSubmit)();
        }
    };

    if (!showForm) return null;

    return (
        // No onClick on the backdrop: clicking outside no longer closes the form
        <div className="min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
            <div className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
                    <h2 className="text-xl font-semibold text-gray-800">
                        Add Facility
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
                    onSubmit={handleFormSubmit}
                    className="space-y-6 p-6"
                    noValidate
                >
                    {/* Title Field */}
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
                                    value: 2,
                                    message:
                                        "Title must be at least 2 characters",
                                },
                                maxLength: {
                                    value: 100,
                                    message:
                                        "Title must be less than 100 characters",
                                },
                            })}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.title
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter facility title"
                        />
                        {errors.title && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.title.message}
                            </p>
                        )}
                    </div>

                    {/* Category Field */}
                    <div>
                        <label
                            htmlFor="category"
                            className="block text-sm font-medium text-gray-700 mb-1"
                        >
                            Category *
                        </label>
                        <input
                            type="text"
                            id="category"
                            {...register("category", {
                                required: "Category is required",
                                minLength: {
                                    value: 2,
                                    message:
                                        "Category must be at least 2 characters",
                                },
                                maxLength: {
                                    value: 100,
                                    message:
                                        "Category must be less than 100 characters",
                                },
                            })}
                            className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
                                errors.category
                                    ? "border-red-500"
                                    : "border-gray-300"
                            }`}
                            placeholder="Enter facility category (e.g., Sports, Accommodation, Dining)"
                        />
                        {errors.category && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.category.message}
                            </p>
                        )}
                    </div>

                    {/* Description Field (Rich Text) */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                        </label>
                        <Controller
                            name="description"
                            control={control}
                            rules={{
                                // Only "required" remains; min/max limits removed
                                validate: (value) =>
                                    getPlainText(value).length > 0 ||
                                    "Description is required",
                            }}
                            render={({ field }) => (
                                <div
                                    className={`bg-white rounded-md [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-md [&_.ql-container]:rounded-b-md ${
                                        errors.description
                                            ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
                                            : ""
                                    }`}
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
                                        placeholder="Enter facility description"
                                    />
                                </div>
                            )}
                        />
                        {errors.description && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.description.message}
                            </p>
                        )}
                    </div>

                    {/* Image Field */}
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Image *
                        </label>
                        <div
                            className={`border-2 border-dashed rounded-lg p-6 text-center hover:border-indigo-400 transition-colors ${
                                errors.image
                                    ? "border-red-500 bg-red-50"
                                    : "border-gray-300"
                            }`}
                        >
                            <input
                                type="file"
                                id="facility-image"
                                accept="image/*"
                                className="hidden"
                                onChange={handleImageChange}
                            />
                            <label
                                htmlFor="facility-image"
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
                                    PNG, JPG, GIF up to 2MB
                                </p>
                            </label>
                        </div>
                        {errors.image && (
                            <p className="mt-1 text-sm text-red-600">
                                {errors.image.message}
                            </p>
                        )}
                        {!watchImage && !errors.image && (
                            <p className="mt-1 text-sm text-red-600">
                                Image is required
                            </p>
                        )}
                    </div>

                    {/* Image Preview */}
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

                    <div className="flex justify-end space-x-3 pt-4">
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
                            {submitting ? "Creating..." : "Add Facility"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddFacilityForm;


// import React, { useState } from "react";
// import { useForm, Controller } from "react-hook-form";
// import { X, Upload, Image } from "lucide-react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const quillModules = {
//     toolbar: [
//         [{ header: [1, 2, 3, false] }],
//         ["bold", "italic", "underline", "strike"],
//         [{ list: "ordered" }, { list: "bullet" }],
//         [{ indent: "-1" }, { indent: "+1" }],
//         ["link"],
//         ["clean"],
//     ],
// };

// const quillFormats = [
//     "header",
//     "bold",
//     "italic",
//     "underline",
//     "strike",
//     "list",
//     "bullet",
//     "indent",
//     "link",
// ];

// // Strip HTML tags to get the plain text Quill holds
// const getPlainText = (html) =>
//     (html || "")
//         .replace(/<(.|\n)*?>/g, "")
//         .replace(/&nbsp;/g, " ")
//         .trim();

// // Quill returns "<p><br></p>" when empty
// const isQuillEmpty = (html) => getPlainText(html).length === 0;

// const AddFacilityForm = ({
//     showForm,
//     setShowForm,
//     handleCreate,
//     onSuccess,
// }) => {
//     const [previewImage, setPreviewImage] = useState(null);
//     const [submitting, setSubmitting] = useState(false);

//     const {
//         register,
//         handleSubmit,
//         formState: { errors },
//         setValue,
//         watch,
//         reset,
//         trigger,
//         control,
//     } = useForm({
//         defaultValues: {
//             title: "",
//             description: "",
//             category: "",
//             image: null,
//         },
//     });

//     const watchImage = watch("image");

//     // Handle image change with preview
//     const handleImageChange = (e) => {
//         const file = e.target.files[0];
//         if (file) {
//             setValue("image", file);

//             // Create preview
//             const imageUrl = URL.createObjectURL(file);
//             setPreviewImage(imageUrl);
//         }
//     };

//     // Handle Submit
//     const onSubmit = async (data) => {
//         if (!data.image) {
//             alert("Please upload an image");
//             return;
//         }

//         const formData = new FormData();
//         formData.append("title", data.title);
//         formData.append(
//             "description",
//             isQuillEmpty(data.description) ? "" : data.description,
//         );
//         formData.append("category", data.category);
//         formData.append("image", data.image);

//         try {
//             setSubmitting(true);
//             await handleCreate(formData);
//             handleClose();
//             if (onSuccess) onSuccess();
//         } catch (error) {
//             console.log("Error creating facility", error);
//             alert("Error creating facility. Please try again.");
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleClose = () => {
//         setShowForm(false);
//         reset();
//         setPreviewImage(null);

//         // Clean up preview URL
//         if (previewImage && previewImage.startsWith("blob:")) {
//             URL.revokeObjectURL(previewImage);
//         }
//     };

//     // Validate form before submit to show all errors
//     const handleFormSubmit = async (e) => {
//         e.preventDefault();
//         const isValid = await trigger();
//         if (isValid) {
//             handleSubmit(onSubmit)();
//         }
//     };

//     if (!showForm) return null;

//     return (
//         <div
//             className="min-h-screen py-12 px-4 fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
//             onClick={handleClose}
//         >
//             <div
//                 className="mx-auto relative bg-white rounded-lg shadow-xl w-full max-w-3xl max-h-[90vh] overflow-y-auto"
//                 onClick={(e) => e.stopPropagation()}
//             >
//                 <div className="sticky top-0 bg-white z-10 flex items-center justify-between p-4 border-b">
//                     <h2 className="text-xl font-semibold text-gray-800">
//                         Add Facility
//                     </h2>
//                     <button
//                         onClick={handleClose}
//                         className="text-gray-500 hover:text-gray-700 transition-colors"
//                         aria-label="Close form"
//                     >
//                         <X className="h-6 w-6" />
//                     </button>
//                 </div>

//                 <form
//                     onSubmit={handleFormSubmit}
//                     className="space-y-6 p-6"
//                     noValidate
//                 >
//                     {/* Title Field */}
//                     <div>
//                         <label
//                             htmlFor="title"
//                             className="block text-sm font-medium text-gray-700 mb-1"
//                         >
//                             Title *
//                         </label>
//                         <input
//                             type="text"
//                             id="title"
//                             {...register("title", {
//                                 required: "Title is required",
//                                 minLength: {
//                                     value: 2,
//                                     message:
//                                         "Title must be at least 2 characters",
//                                 },
//                                 maxLength: {
//                                     value: 100,
//                                     message:
//                                         "Title must be less than 100 characters",
//                                 },
//                             })}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.title
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter facility title"
//                         />
//                         {errors.title && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.title.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Category Field */}
//                     <div>
//                         <label
//                             htmlFor="category"
//                             className="block text-sm font-medium text-gray-700 mb-1"
//                         >
//                             Category *
//                         </label>
//                         <input
//                             type="text"
//                             id="category"
//                             {...register("category", {
//                                 required: "Category is required",
//                                 minLength: {
//                                     value: 2,
//                                     message:
//                                         "Category must be at least 2 characters",
//                                 },
//                                 maxLength: {
//                                     value: 100,
//                                     message:
//                                         "Category must be less than 100 characters",
//                                 },
//                             })}
//                             className={`block w-full px-3 py-2 border rounded-md shadow-sm focus:outline-none focus:ring-indigo-500 focus:border-indigo-500 ${
//                                 errors.category
//                                     ? "border-red-500"
//                                     : "border-gray-300"
//                             }`}
//                             placeholder="Enter facility category (e.g., Sports, Accommodation, Dining)"
//                         />
//                         {errors.category && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.category.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Description Field (Rich Text) */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Description *
//                         </label>
//                         <Controller
//                             name="description"
//                             control={control}
//                             rules={{
//                                 validate: (value) => {
//                                     const text = getPlainText(value);
//                                     if (text.length === 0)
//                                         return "Description is required";
//                                     if (text.length < 10)
//                                         return "Description must be at least 10 characters";
//                                     if (text.length > 500)
//                                         return "Description must be less than 500 characters";
//                                     return true;
//                                 },
//                             }}
//                             render={({ field }) => (
//                                 <div
//                                     className={`bg-white rounded-md [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-md [&_.ql-container]:rounded-b-md ${
//                                         errors.description
//                                             ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                             : ""
//                                     }`}
//                                 >
//                                     <ReactQuill
//                                         theme="snow"
//                                         value={field.value}
//                                         onChange={(content) =>
//                                             field.onChange(
//                                                 isQuillEmpty(content)
//                                                     ? ""
//                                                     : content,
//                                             )
//                                         }
//                                         onBlur={field.onBlur}
//                                         modules={quillModules}
//                                         formats={quillFormats}
//                                         placeholder="Enter facility description"
//                                     />
//                                 </div>
//                             )}
//                         />
//                         {errors.description && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.description.message}
//                             </p>
//                         )}
//                     </div>

//                     {/* Image Field */}
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Image *
//                         </label>
//                         <div
//                             className={`border-2 border-dashed rounded-lg p-6 text-center hover:border-indigo-400 transition-colors ${
//                                 errors.image
//                                     ? "border-red-500 bg-red-50"
//                                     : "border-gray-300"
//                             }`}
//                         >
//                             <input
//                                 type="file"
//                                 id="facility-image"
//                                 accept="image/*"
//                                 className="hidden"
//                                 onChange={handleImageChange}
//                             />
//                             <label
//                                 htmlFor="facility-image"
//                                 className="cursor-pointer block"
//                             >
//                                 <Upload className="mx-auto h-12 w-12 text-gray-400 mb-3" />
//                                 <p className="text-sm text-gray-600 mb-1">
//                                     <span className="font-medium text-indigo-600">
//                                         Click to upload
//                                     </span>{" "}
//                                     or drag and drop
//                                 </p>
//                                 <p className="text-xs text-gray-500">
//                                     PNG, JPG, GIF up to 2MB
//                                 </p>
//                             </label>
//                         </div>
//                         {errors.image && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 {errors.image.message}
//                             </p>
//                         )}
//                         {!watchImage && !errors.image && (
//                             <p className="mt-1 text-sm text-red-600">
//                                 Image is required
//                             </p>
//                         )}
//                     </div>

//                     {/* Image Preview */}
//                     {previewImage && (
//                         <div>
//                             <h3 className="text-md font-medium text-gray-700 mb-3">
//                                 Image Preview
//                             </h3>
//                             <div className="flex justify-center">
//                                 <div className="relative group">
//                                     <img
//                                         src={previewImage}
//                                         alt="Preview"
//                                         className="w-full max-w-xs h-48 object-cover rounded-md"
//                                     />
//                                     <div className="absolute inset-0 bg-black bg-opacity-40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center rounded-md">
//                                         <Image className="h-6 w-6 text-white" />
//                                     </div>
//                                 </div>
//                             </div>
//                         </div>
//                     )}

//                     <div className="flex justify-end space-x-3 pt-4">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                             disabled={submitting}
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                             disabled={submitting}
//                         >
//                             {submitting ? "Creating..." : "Add Facility"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddFacilityForm;
