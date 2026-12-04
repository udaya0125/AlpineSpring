// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { X } from "lucide-react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const emptyForm = {
//     title: "",
//     category: "",
//     location: "",
//     type: "",
//     experience: "",
//     description: "",
//     salary: "",
// };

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

// const isQuillEmpty = (html) =>
//     !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

// const AddCareersForm = ({ showForm, setShowForm, setReloadTrigger }) => {
//     const [submitting, setSubmitting] = useState(false);
//     const [careerForm, setCareerForm] = useState(emptyForm);
//     const [errors, setErrors] = useState({});

//     // Reset form every time the modal opens
//     useEffect(() => {
//         if (showForm) {
//             setCareerForm(emptyForm);
//             setErrors({});
//         }
//     }, [showForm]);

//     const handleCreate = async (payload) => {
//         try {
//             await axios.post(route("ourcareers.store"), payload);
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.error("Error creating career", error);
//             throw error;
//         }
//     };

//     const handleClose = () => {
//         setShowForm(false);
//         setCareerForm(emptyForm);
//         setErrors({});
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setErrors({});

//         const payload = {
//             ...careerForm,
//             salary: careerForm.salary === "" ? null : careerForm.salary,
//             description: isQuillEmpty(careerForm.description)
//                 ? ""
//                 : careerForm.description,
//         };

//         try {
//             setSubmitting(true);
//             await handleCreate(payload);
//             handleClose();
//         } catch (error) {
//             if (error.response?.status === 422) {
//                 setErrors(error.response.data.errors || {});
//             } else {
//                 console.error("Error saving data", error);
//             }
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setCareerForm((prev) => ({ ...prev, [name]: value }));
//     };

//     const handleDescriptionChange = (content) => {
//         setCareerForm((prev) => ({
//             ...prev,
//             description: isQuillEmpty(content) ? "" : content,
//         }));
//     };

//     if (!showForm) return null;

//     const inputClass =
//         "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

//     const renderError = (field) =>
//         errors[field] ? (
//             <p className="text-red-500 text-sm mt-1">{errors[field][0]}</p>
//         ) : null;

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         Add New Career
//                     </h2>
//                     <button
//                         type="button"
//                         onClick={handleClose}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                     >
//                         <X size={24} />
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Title *
//                         </label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={careerForm.title}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Senior Laravel Developer"
//                         />
//                         {renderError("title")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Category *
//                         </label>
//                         <input
//                             type="text"
//                             name="category"
//                             value={careerForm.category}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Engineering"
//                         />
//                         {renderError("category")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Location *
//                         </label>
//                         <input
//                             type="text"
//                             name="location"
//                             value={careerForm.location}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Kathmandu / Remote"
//                         />
//                         {renderError("location")}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Type *
//                             </label>
//                             <select
//                                 name="type"
//                                 value={careerForm.type}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                             >
//                                 <option value="">Select type</option>
//                                 <option value="Full-time">Full-time</option>
//                                 <option value="Part-time">Part-time</option>
//                                 <option value="Contract">Contract</option>
//                                 <option value="Internship">Internship</option>
//                             </select>
//                             {renderError("type")}
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Experience *
//                             </label>
//                             <input
//                                 type="text"
//                                 name="experience"
//                                 value={careerForm.experience}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                                 placeholder="e.g. 2+ years"
//                             />
//                             {renderError("experience")}
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Salary
//                         </label>
//                         <input
//                             type="text"
//                             name="salary"
//                             value={careerForm.salary}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. NPR 60,000 - 80,000"
//                         />
//                         {renderError("salary")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Description *
//                         </label>
//                         <div
//                             className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
//                                 errors.description
//                                     ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                     : ""
//                             }`}
//                         >
//                             <ReactQuill
//                                 theme="snow"
//                                 value={careerForm.description}
//                                 onChange={handleDescriptionChange}
//                                 modules={quillModules}
//                                 formats={quillFormats}
//                                 placeholder="Job description and requirements"
//                             />
//                         </div>
//                         {renderError("description")}
//                     </div>

//                     <div className="flex justify-end gap-3 pt-2">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting ? "Saving..." : "Create Career"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddCareersForm;



import React, { useState, useEffect } from "react";
import axios from "axios";
import { X } from "lucide-react";
import ReactQuill from "react-quill";
import "react-quill/dist/quill.snow.css";

const emptyForm = {
    title: "",
    category: "",
    location: "",
    type: "",
    experience: "",
    description: "",
    salary: "",
};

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

const isQuillEmpty = (html) =>
    !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

const AddCareersForm = ({ showForm, setShowForm, onSuccess }) => {
    const [submitting, setSubmitting] = useState(false);
    const [careerForm, setCareerForm] = useState(emptyForm);
    const [errors, setErrors] = useState({});

    // Reset form every time the modal opens
    useEffect(() => {
        if (showForm) {
            setCareerForm(emptyForm);
            setErrors({});
        }
    }, [showForm]);

    const handleCreate = async (payload) => {
        const response = await axios.post(route("ourcareers.store"), payload);
        return response.data;
    };

    const handleClose = () => {
        setShowForm(false);
        setCareerForm(emptyForm);
        setErrors({});
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setErrors({});

        const payload = {
            ...careerForm,
            salary: careerForm.salary === "" ? null : careerForm.salary,
            description: isQuillEmpty(careerForm.description)
                ? ""
                : careerForm.description,
        };

        try {
            setSubmitting(true);
            await handleCreate(payload);
            // Refresh FIRST (await it), then close
            if (typeof onSuccess === "function") {
                await onSuccess();
            }
            handleClose();
        } catch (error) {
            if (error.response?.status === 422) {
                setErrors(error.response.data.errors || {});
            } else {
                console.error("Error creating career", error);
            }
        } finally {
            setSubmitting(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCareerForm((prev) => ({ ...prev, [name]: value }));
    };

    const handleDescriptionChange = (content) => {
        setCareerForm((prev) => ({
            ...prev,
            description: isQuillEmpty(content) ? "" : content,
        }));
    };

    if (!showForm) return null;

    const inputClass =
        "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

    const renderError = (field) =>
        errors[field] ? (
            <p className="text-red-500 text-sm mt-1">{errors[field][0]}</p>
        ) : null;

    return (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
                <div className="flex justify-between items-center mb-6">
                    <h2 className="text-2xl font-bold text-gray-800">
                        Add New Career
                    </h2>
                    <button
                        type="button"
                        onClick={handleClose}
                        className="p-2 hover:bg-gray-100 rounded-full transition-colors"
                    >
                        <X size={24} />
                    </button>
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Title *
                        </label>
                        <input
                            type="text"
                            name="title"
                            value={careerForm.title}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="e.g. Senior Laravel Developer"
                        />
                        {renderError("title")}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Category *
                        </label>
                        <input
                            type="text"
                            name="category"
                            value={careerForm.category}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="e.g. Engineering"
                        />
                        {renderError("category")}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Location *
                        </label>
                        <input
                            type="text"
                            name="location"
                            value={careerForm.location}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="e.g. Kathmandu / Remote"
                        />
                        {renderError("location")}
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Type *
                            </label>
                            <select
                                name="type"
                                value={careerForm.type}
                                onChange={handleChange}
                                className={inputClass}
                            >
                                <option value="">Select type</option>
                                <option value="Full-time">Full-time</option>
                                <option value="Part-time">Part-time</option>
                                <option value="Contract">Contract</option>
                                <option value="Internship">Internship</option>
                            </select>
                            {renderError("type")}
                        </div>

                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-1">
                                Experience *
                            </label>
                            <input
                                type="text"
                                name="experience"
                                value={careerForm.experience}
                                onChange={handleChange}
                                className={inputClass}
                                placeholder="e.g. 2+ years"
                            />
                            {renderError("experience")}
                        </div>
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Salary
                        </label>
                        <input
                            type="text"
                            name="salary"
                            value={careerForm.salary}
                            onChange={handleChange}
                            className={inputClass}
                            placeholder="e.g. NPR 60,000 - 80,000"
                        />
                        {renderError("salary")}
                    </div>

                    <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                            Description *
                        </label>
                        <div
                            className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
                                errors.description
                                    ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
                                    : ""
                            }`}
                        >
                            <ReactQuill
                                theme="snow"
                                value={careerForm.description}
                                onChange={handleDescriptionChange}
                                modules={quillModules}
                                formats={quillFormats}
                                placeholder="Job description and requirements"
                            />
                        </div>
                        {renderError("description")}
                    </div>

                    <div className="flex justify-end gap-3 pt-2">
                        <button
                            type="button"
                            onClick={handleClose}
                            className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
                        >
                            Cancel
                        </button>
                        <button
                            type="submit"
                            disabled={submitting}
                            className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
                        >
                            {submitting ? "Saving..." : "Create Career"}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AddCareersForm;


// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { X } from "lucide-react";
// import ReactQuill from "react-quill";
// import "react-quill/dist/quill.snow.css";

// const emptyForm = {
//     title: "",
//     category: "",
//     location: "",
//     type: "",
//     experience: "",
//     description: "",
//     salary: "",
// };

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

// // Quill returns "<p><br></p>" when empty
// const isQuillEmpty = (html) =>
//     !html || html.replace(/<(.|\n)*?>/g, "").trim().length === 0;

// const AddCareersForm = ({
//     showForm,
//     setShowForm,
//     setReloadTrigger,
//     editingCareer,
//     setEditingCareer,
//     handleUpdate,
// }) => {
//     const [submitting, setSubmitting] = useState(false);
//     const [careerForm, setCareerForm] = useState(emptyForm);
//     const [errors, setErrors] = useState({});

//     // Populate form when editing, reset otherwise
//     useEffect(() => {
//         if (editingCareer) {
//             setCareerForm({
//                 title: editingCareer.title ?? "",
//                 category: editingCareer.category ?? "",
//                 location: editingCareer.location ?? "",
//                 type: editingCareer.type ?? "",
//                 experience: editingCareer.experience ?? "",
//                 description: editingCareer.description ?? "",
//                 salary: editingCareer.salary ?? "",
//             });
//             setShowForm(true);
//         } else {
//             setCareerForm(emptyForm);
//         }
//         setErrors({});
//     }, [editingCareer]);

//     // Create career
//     const handleCreate = async (payload) => {
//         try {
//             await axios.post(route("ourcareers.store"), payload);
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.error("Error creating career", error);
//             throw error;
//         }
//     };

//     const handleClose = () => {
//         setShowForm(false);
//         setEditingCareer(null);
//         setCareerForm(emptyForm);
//         setErrors({});
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setErrors({});

//         const payload = {
//             ...careerForm,
//             salary: careerForm.salary === "" ? null : careerForm.salary,
//             description: isQuillEmpty(careerForm.description)
//                 ? ""
//                 : careerForm.description,
//         };

//         try {
//             setSubmitting(true);

//             if (editingCareer) {
//                 await handleUpdate(payload, editingCareer.id);
//             } else {
//                 await handleCreate(payload);
//             }

//             handleClose();
//         } catch (error) {
//             if (error.response?.status === 422) {
//                 setErrors(error.response.data.errors || {});
//             } else {
//                 console.error("Error saving data", error);
//             }
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setCareerForm((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     const handleDescriptionChange = (content) => {
//         setCareerForm((prev) => ({
//             ...prev,
//             description: isQuillEmpty(content) ? "" : content,
//         }));
//     };

//     if (!showForm) return null;

//     const inputClass =
//         "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

//     const renderError = (field) =>
//         errors[field] ? (
//             <p className="text-red-500 text-sm mt-1">{errors[field][0]}</p>
//         ) : null;

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl max-w-2xl w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         {editingCareer ? "Edit Career" : "Add New Career"}
//                     </h2>
//                     <button
//                         type="button"
//                         onClick={handleClose}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                     >
//                         <X size={24} />
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Title *
//                         </label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={careerForm.title}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Senior Laravel Developer"
//                         />
//                         {renderError("title")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Category *
//                         </label>
//                         <input
//                             type="text"
//                             name="category"
//                             value={careerForm.category}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Engineering"
//                         />
//                         {renderError("category")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Location *
//                         </label>
//                         <input
//                             type="text"
//                             name="location"
//                             value={careerForm.location}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Kathmandu / Remote"
//                         />
//                         {renderError("location")}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Type *
//                             </label>
//                             <select
//                                 name="type"
//                                 value={careerForm.type}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                             >
//                                 <option value="">Select type</option>
//                                 <option value="Full-time">Full-time</option>
//                                 <option value="Part-time">Part-time</option>
//                                 <option value="Contract">Contract</option>
//                                 <option value="Internship">Internship</option>
//                             </select>
//                             {renderError("type")}
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Experience *
//                             </label>
//                             <input
//                                 type="text"
//                                 name="experience"
//                                 value={careerForm.experience}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                                 placeholder="e.g. 2+ years"
//                             />
//                             {renderError("experience")}
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Salary
//                         </label>
//                         <input
//                             type="text"
//                             name="salary"
//                             value={careerForm.salary}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. NPR 60,000 - 80,000"
//                         />
//                         {renderError("salary")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Description *
//                         </label>
//                         <div
//                             className={`bg-white rounded-lg [&_.ql-editor]:min-h-[160px] [&_.ql-editor]:max-h-[180px] [&_.ql-editor]:overflow-y-auto [&_.ql-toolbar]:rounded-t-lg [&_.ql-container]:rounded-b-lg ${
//                                 errors.description
//                                     ? "[&_.ql-toolbar]:border-red-500 [&_.ql-container]:border-red-500"
//                                     : ""
//                             }`}
//                         >
//                             <ReactQuill
//                                 theme="snow"
//                                 value={careerForm.description}
//                                 onChange={handleDescriptionChange}
//                                 modules={quillModules}
//                                 formats={quillFormats}
//                                 placeholder="Job description and requirements"
//                             />
//                         </div>
//                         {renderError("description")}
//                     </div>

//                     <div className="flex justify-end gap-3 pt-2">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting
//                                 ? "Saving..."
//                                 : editingCareer
//                                   ? "Update Career"
//                                   : "Create Career"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddCareersForm;

// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import { X } from "lucide-react";

// const emptyForm = {
//     title: "",
//     category: "",
//     location: "",
//     type: "",
//     experience: "",
//     description: "",
//     salary: "",
// };

// const AddCareersForm = ({
//     showForm,
//     setShowForm,
//     setReloadTrigger,
//     editingCareer,
//     setEditingCareer,
//     handleUpdate,
// }) => {
//     const [submitting, setSubmitting] = useState(false);
//     const [careerForm, setCareerForm] = useState(emptyForm);
//     const [errors, setErrors] = useState({});

//     // Populate form when editing, reset otherwise
//     useEffect(() => {
//         if (editingCareer) {
//             setCareerForm({
//                 title: editingCareer.title ?? "",
//                 category: editingCareer.category ?? "",
//                 location: editingCareer.location ?? "",
//                 type: editingCareer.type ?? "",
//                 experience: editingCareer.experience ?? "",
//                 description: editingCareer.description ?? "",
//                 salary: editingCareer.salary ?? "",
//             });
//             setShowForm(true);
//         } else {
//             setCareerForm(emptyForm);
//         }
//         setErrors({});
//     }, [editingCareer]);

//     // Create career
//     const handleCreate = async (payload) => {
//         try {
//             await axios.post(route("ourcareers.store"), payload);
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.error("Error creating career", error);
//             throw error;
//         }
//     };

//     const handleClose = () => {
//         setShowForm(false);
//         setEditingCareer(null);
//         setCareerForm(emptyForm);
//         setErrors({});
//     };

//     const handleSubmit = async (e) => {
//         e.preventDefault();
//         setErrors({});

//         const payload = {
//             ...careerForm,
//             salary: careerForm.salary === "" ? null : careerForm.salary,
//         };

//         try {
//             setSubmitting(true);

//             if (editingCareer) {
//                 await handleUpdate(payload, editingCareer.id);
//             } else {
//                 await handleCreate(payload);
//             }

//             handleClose();
//         } catch (error) {
//             if (error.response?.status === 422) {
//                 setErrors(error.response.data.errors || {});
//             } else {
//                 console.error("Error saving data", error);
//             }
//         } finally {
//             setSubmitting(false);
//         }
//     };

//     const handleChange = (e) => {
//         const { name, value } = e.target;
//         setCareerForm((prev) => ({
//             ...prev,
//             [name]: value,
//         }));
//     };

//     if (!showForm) return null;

//     const inputClass =
//         "w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

//     const renderError = (field) =>
//         errors[field] ? (
//             <p className="text-red-500 text-sm mt-1">{errors[field][0]}</p>
//         ) : null;

//     return (
//         <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//             <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                 <div className="flex justify-between items-center mb-6">
//                     <h2 className="text-2xl font-bold text-gray-800">
//                         {editingCareer ? "Edit Career" : "Add New Career"}
//                     </h2>
//                     <button
//                         type="button"
//                         onClick={handleClose}
//                         className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                     >
//                         <X size={24} />
//                     </button>
//                 </div>

//                 <form onSubmit={handleSubmit} className="space-y-4">
//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Title *
//                         </label>
//                         <input
//                             type="text"
//                             name="title"
//                             value={careerForm.title}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Senior Laravel Developer"
//                         />
//                         {renderError("title")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Category *
//                         </label>
//                         <input
//                             type="text"
//                             name="category"
//                             value={careerForm.category}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Engineering"
//                         />
//                         {renderError("category")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Location *
//                         </label>
//                         <input
//                             type="text"
//                             name="location"
//                             value={careerForm.location}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. Kathmandu / Remote"
//                         />
//                         {renderError("location")}
//                     </div>

//                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Type *
//                             </label>
//                             <select
//                                 name="type"
//                                 value={careerForm.type}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                             >
//                                 <option value="">Select type</option>
//                                 <option value="Full-time">Full-time</option>
//                                 <option value="Part-time">Part-time</option>
//                                 <option value="Contract">Contract</option>
//                                 <option value="Internship">Internship</option>
//                             </select>
//                             {renderError("type")}
//                         </div>

//                         <div>
//                             <label className="block text-sm font-medium text-gray-700 mb-1">
//                                 Experience *
//                             </label>
//                             <input
//                                 type="text"
//                                 name="experience"
//                                 value={careerForm.experience}
//                                 onChange={handleChange}
//                                 className={inputClass}
//                                 placeholder="e.g. 2+ years"
//                             />
//                             {renderError("experience")}
//                         </div>
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Salary
//                         </label>
//                         <input
//                             type="text"
//                             name="salary"
//                             value={careerForm.salary}
//                             onChange={handleChange}
//                             className={inputClass}
//                             placeholder="e.g. NPR 60,000 - 80,000"
//                         />
//                         {renderError("salary")}
//                     </div>

//                     <div>
//                         <label className="block text-sm font-medium text-gray-700 mb-1">
//                             Description *
//                         </label>
//                         <textarea
//                             name="description"
//                             value={careerForm.description}
//                             onChange={handleChange}
//                             rows={5}
//                             className={inputClass}
//                             placeholder="Job description and requirements"
//                         />
//                         {renderError("description")}
//                     </div>

//                     <div className="flex justify-end gap-3 pt-2">
//                         <button
//                             type="button"
//                             onClick={handleClose}
//                             className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                         >
//                             Cancel
//                         </button>
//                         <button
//                             type="submit"
//                             disabled={submitting}
//                             className="px-5 py-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition disabled:opacity-50"
//                         >
//                             {submitting
//                                 ? "Saving..."
//                                 : editingCareer
//                                   ? "Update Career"
//                                   : "Create Career"}
//                         </button>
//                     </div>
//                 </form>
//             </div>
//         </div>
//     );
// };

// export default AddCareersForm;
