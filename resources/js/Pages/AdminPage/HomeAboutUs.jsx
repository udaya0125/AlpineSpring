// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import AddHomeAboutUsForm from "@/AddFormComponents/AddHomeAboutUsForm";
// import EditHomeAboutUsForm from "@/EditFormComponents/EditHomeAboutUsForm";
// import { Check, Edit, Pencil, Plus, Trash2, X } from "lucide-react";
// import axios from "axios";
// import DOMPurify from "dompurify";
// import parse from "html-react-parser";
// import React, { useEffect, useState } from "react";

// const EditableSectionField = ({ value, onSave, multiline, placeholder }) => {
//     const [editing, setEditing] = useState(false);
//     const [draft, setDraft] = useState(value || "");
//     const [saving, setSaving] = useState(false);

//     useEffect(() => setDraft(value || ""), [value]);

//     const save = async () => {
//         try {
//             setSaving(true);
//             await onSave(draft);
//             setEditing(false);
//         } catch (error) {
//             console.error("Error updating Home About Us section", error);
//             alert("Error updating section. Please try again.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (editing) {
//         return (
//             <div className="w-full rounded-lg border border-gray-200 bg-white p-3 shadow-md">
//                 {multiline ? (
//                     <textarea
//                         autoFocus
//                         rows={4}
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 ) : (
//                     <input
//                         autoFocus
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 )}
//                 <div className="mt-2 flex justify-end gap-2">
//                     <button
//                         type="button"
//                         onClick={() => {
//                             setDraft(value || "");
//                             setEditing(false);
//                         }}
//                         disabled={saving}
//                         className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-gray-50"
//                         aria-label="Cancel"
//                     >
//                         <X size={17} />
//                     </button>
//                     <button
//                         type="button"
//                         onClick={save}
//                         disabled={saving}
//                         className="rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
//                         aria-label="Save"
//                     >
//                         <Check size={17} />
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="group">
//             <div className="min-h-6">
//                 {value ? (
//                     multiline ? parse(DOMPurify.sanitize(value)) : value
//                 ) : (
//                     <span className="italic text-gray-400">{placeholder}</span>
//                 )}
//             </div>
//             <button
//                 type="button"
//                 onClick={() => setEditing(true)}
//                 className="mt-1 text-gray-400 hover:text-indigo-600"
//                 title="Edit"
//             >
//                 <Pencil size={17} />
//             </button>
//         </div>
//     );
// };

// const HomeAboutUs = () => {
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
//     const [allAboutus, setAllAboutus] = useState([]);
//     const [editingAboutus, setEditingAboutus] = useState(null);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         axios
//             .get(route("ourhomeaboutus.index"))
//             .then(({ data }) => setAllAboutus(data))
//             .catch((error) =>
//                 console.error("Error fetching Home About Us", error),
//             );
//     }, [reloadTrigger]);

//     const closeForms = () => {
//         setShowAddForm(false);
//         setShowEditForm(false);
//         setEditingAboutus(null);
//     };
//     const remove = async (id) => {
//         if (
//             !confirm(
//                 "Are you sure you want to delete this Home About Us content?",
//             )
//         )
//             return;
//         try {
//             await axios.delete(route("ourhomeaboutus.destroy", { id }));
//             setReloadTrigger((value) => !value);
//         } catch (error) {
//             console.error("Error deleting Home About Us", error);
//             alert("Error deleting content. Please try again.");
//         }
//     };
//     const hasContent = allAboutus.length > 0;

//     const updateSection = async (aboutId, sectionId, field, value) => {
//         const { data } = await axios.put(
//             route("ourhomeaboutus.sections.update", {
//                 id: aboutId,
//                 sectionId,
//             }),
//             { [field]: value },
//         );
//         setAllAboutus((current) =>
//             current.map((about) =>
//                 about.id === aboutId
//                     ? {
//                           ...about,
//                           sections: about.sections.map((section) =>
//                               section.id === sectionId ? data.data : section,
//                           ),
//                       }
//                     : about,
//             ),
//         );
//     };

//     const addSection = async (aboutId) => {
//         try {
//             const { data } = await axios.post(
//                 route("ourhomeaboutus.sections.store", { id: aboutId }),
//             );
//             setAllAboutus((current) =>
//                 current.map((about) => (about.id === aboutId ? data.data : about)),
//             );
//         } catch (error) {
//             alert(error.response?.data?.message || "Could not add a section.");
//         }
//     };

//     return (
//         <AdminWrapper>
//             <div>
//                 <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Home About Us
//                     </h1>
//                     {!hasContent && (
//                         <button
//                             onClick={() => setShowAddForm(true)}
//                             className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                         >
//                             <Plus size={18} className="hidden md:block" />
//                             Create
//                         </button>
//                     )}
//                 </div>
//                 {!hasContent && (
//                     <AddHomeAboutUsForm
//                         showForm={showAddForm}
//                         setShowForm={setShowAddForm}
//                         setReloadTrigger={setReloadTrigger}
//                         onClose={closeForms}
//                     />
//                 )}
//                 <EditHomeAboutUsForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingAboutus={editingAboutus}
//                     setEditingAboutus={setEditingAboutus}
//                     setReloadTrigger={setReloadTrigger}
//                     onClose={closeForms}
//                 />
//                 {allAboutus.map((about) => (
//                     <section key={about.id} className="w-full px-4 py-12">
//                         <div className="flex max-w-4xl mx-auto items-center text-center justify-center gap-8">
//                             <div className="h-0.5 sm:w-3xs bg-black/70" />
//                             <h2 className="text-3xl sm:text-5xl font-light uppercase leading-[0.98] tracking-[-0.035em]">
//                                 {(about.title || "")
//                                     .split("\n")
//                                     .map((line, index, lines) => (
//                                         <React.Fragment key={index}>
//                                             {line}
//                                             {index < lines.length - 1 && (
//                                                 <br className="hidden sm:block" />
//                                             )}
//                                         </React.Fragment>
//                                     ))}
//                             </h2>
//                             <div className="h-0.5 sm:w-3xs bg-black/70" />
//                         </div>
//                         <div className="max-w-3xl mx-auto">
//                             <div className="text-center text-lg mt-8 px-4 leading-[1.55] tracking-[0.01em] text-gray-600 break-words [&_p]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3 [&_a]:text-indigo-600 [&_a]:underline [&_strong]:font-semibold [&_img]:max-w-full [&_img]:mx-auto">
//                                 {about.description &&
//                                     parse(
//                                         DOMPurify.sanitize(about.description),
//                                     )}
//                             </div>
//                             <div className="flex justify-center gap-3 mt-8">
//                                 <button
//                                     onClick={() => {
//                                         setEditingAboutus(about);
//                                         setShowEditForm(true);
//                                     }}
//                                     className="cursor-pointer flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                 >
//                                     <Edit size={16} />
//                                     Edit
//                                 </button>
//                                 <button
//                                     onClick={() => remove(about.id)}
//                                     className="cursor-pointer flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                 >
//                                     <Trash2 size={16} />
//                                     Delete
//                                 </button>
//                             </div>
//                         </div>
//                         <div className="max-w-5xl mx-auto mt-12">
//                             <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">
//                                 {about.image ? (
//                                     <img
//                                         src={`${imgurl}/${about.image}`}
//                                         alt={about.title || "Home about us"}
//                                         className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
//                                     />
//                                 ) : (
//                                     <div className="absolute inset-0 bg-gray-200 flex items-center justify-center text-gray-500">
//                                         No image added
//                                     </div>
//                                 )}
//                             </div>
//                             <div className="mt-8 text-center">
//                                 <h3 className="text-xl font-semibold text-gray-800">
//                                     Home About Us Sections
//                                 </h3>
//                                 {(about.sections?.length || 0) < 3 && (
//                                     <button
//                                         type="button"
//                                         onClick={() => addSection(about.id)}
//                                         className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
//                                     >
//                                         <Plus size={18} /> Add Section
//                                     </button>
//                                 )}
//                             </div>
//                             {about.sections?.length > 0 && (
//                                 <div className="mt-6 grid gap-6 text-left md:grid-cols-3">
//                                     {about.sections.map((section, index) => (
//                                         <article key={section.id} className="rounded-lg border border-gray-200 bg-white p-5">
//                                             <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-gray-400">
//                                                 Section {index + 1}
//                                             </p>
//                                             <div className="mb-3 text-xl font-semibold text-gray-800">
//                                                 <EditableSectionField
//                                                     value={section.title}
//                                                     placeholder="Section title"
//                                                     onSave={(value) => updateSection(about.id, section.id, "title", value)}
//                                                 />
//                                             </div>
//                                             <div className="break-words text-gray-600 [&_p]:mb-3 [&_a]:text-indigo-600 [&_a]:underline">
//                                                 <EditableSectionField
//                                                     value={section.description}
//                                                     multiline
//                                                     placeholder="Section description"
//                                                     onSave={(value) => updateSection(about.id, section.id, "description", value)}
//                                                 />
//                                             </div>
//                                         </article>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     </section>
//                 ))}
//             </div>
//         </AdminWrapper>
//     );
// };

// export default HomeAboutUs;



import AdminWrapper from "@/AdminComponents/AdminWrapper";
import AddHomeAboutUsForm from "@/AddFormComponents/AddHomeAboutUsForm";
import EditHomeAboutUsForm from "@/EditFormComponents/EditHomeAboutUsForm";
import {
    AlertCircle,
    Check,
    Edit,
    ImageIcon,
    Pencil,
    Plus,
    Trash2,
    Upload,
    X,
} from "lucide-react";
import axios from "axios";
import DOMPurify from "dompurify";
import parse from "html-react-parser";
import React, { useEffect, useState } from "react";

const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024; // 2MB
const MAX_IMAGE_SIZE_LABEL = "2MB";
const ALLOWED_IMAGE_TYPES = ["image/jpeg", "image/png"];

const getErrorMessage = (error, fallback) =>
    error.response?.data?.errors
        ? Object.values(error.response.data.errors).flat().join("\n")
        : error.response?.data?.message || fallback;

// Human-readable file size for messages
const formatBytes = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)}MB`;
    return `${Math.round(bytes / 1024)}KB`;
};

// ── Inline-editable text field ──
const EditableField = ({
    value,
    onSave,
    multiline,
    rows = 4,
    placeholder,
    render,
    editorClassName = "",
}) => {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(value || "");
    const [saving, setSaving] = useState(false);

    useEffect(() => setDraft(value || ""), [value]);

    const save = async () => {
        try {
            setSaving(true);
            await onSave(draft);
            setEditing(false);
        } catch (error) {
            console.error("Error updating Home About Us", error);
            alert(getErrorMessage(error, "Error updating. Please try again."));
        } finally {
            setSaving(false);
        }
    };

    if (editing) {
        return (
            <div
                className={`w-full rounded-lg border border-gray-200 bg-white p-3 text-left shadow-md ${editorClassName}`}
            >
                {multiline ? (
                    <textarea
                        autoFocus
                        rows={rows}
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        placeholder={placeholder}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                ) : (
                    <input
                        autoFocus
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        placeholder={placeholder}
                        className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                )}
                <div className="mt-2 flex justify-end gap-2">
                    <button
                        type="button"
                        onClick={() => {
                            setDraft(value || "");
                            setEditing(false);
                        }}
                        disabled={saving}
                        className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-gray-50"
                        aria-label="Cancel"
                    >
                        <X size={17} />
                    </button>
                    <button
                        type="button"
                        onClick={save}
                        disabled={saving}
                        className="rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
                        aria-label="Save"
                    >
                        <Check size={17} />
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="group text-center">
            <div className="min-h-6">
                {value ? (
                    render ? (
                        render(value)
                    ) : multiline ? (
                        parse(DOMPurify.sanitize(value))
                    ) : (
                        value
                    )
                ) : (
                    <span className="italic font-normal text-gray-400">
                        {placeholder}
                    </span>
                )}
            </div>
            <button
                type="button"
                onClick={() => setEditing(true)}
                className="mt-1 text-gray-400 hover:text-indigo-600"
                title="Edit"
            >
                <Pencil size={17} />
            </button>
        </div>
    );
};

// ── Inline-editable image ──
const EditableImage = ({ image, alt, onSave }) => {
    const [editing, setEditing] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Release the blob URL when it changes or the component unmounts
    useEffect(() => {
        return () => {
            if (preview) URL.revokeObjectURL(preview);
        };
    }, [preview]);

    const handleFile = (event) => {
        const selected = event.target.files?.[0];
        // Reset so selecting the same (rejected) file again still fires onChange
        event.target.value = "";

        if (!selected) return;

        if (!ALLOWED_IMAGE_TYPES.includes(selected.type)) {
            setError(`"${selected.name}" is not supported. Please choose a JPG or PNG image.`);
            setFile(null);
            setPreview(null);
            return;
        }

        if (selected.size > MAX_IMAGE_SIZE_BYTES) {
            setError(
                `"${selected.name}" is ${formatBytes(selected.size)}. Please choose an image under ${MAX_IMAGE_SIZE_LABEL}.`,
            );
            setFile(null);
            setPreview(null);
            return;
        }

        setError("");
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    };

    const save = async () => {
        if (!file) return;
        setSaving(true);
        try {
            await onSave(file);
            setEditing(false);
            setFile(null);
            setPreview(null);
            setError("");
        } catch (err) {
            console.error("Error updating Home About Us image", err);
            setError(getErrorMessage(err, "Error updating image. Please try again."));
        } finally {
            setSaving(false);
        }
    };

    const cancel = () => {
        setFile(null);
        setPreview(null);
        setError("");
        setEditing(false);
    };

    return (
        <div className="relative w-full group">
            <div className="overflow-hidden w-full relative rounded-lg">
                {preview || image ? (
                    <img
                        src={preview || `${imgurl}/${image}`}
                        alt={alt}
                        className="w-full object-cover"
                    />
                ) : (
                    <div className="w-full h-[300px] sm:h-[400px] bg-gray-200 flex items-center justify-center text-gray-500">
                        No image added
                    </div>
                )}

                {!editing && (
                    <button
                        type="button"
                        onClick={() => setEditing(true)}
                        className="absolute top-3 right-3 bg-white shadow-md p-2.5 rounded-full hover:bg-gray-50 hover:scale-105 transition-all text-gray-700"
                        title="Edit image"
                    >
                        <Pencil size={16} />
                    </button>
                )}
            </div>

            {editing && (
                <div className="w-full bg-white border border-gray-200 rounded-lg shadow-md p-4 mt-3 flex flex-col gap-3 text-left">
                    <label
                        className={`flex items-center justify-center gap-2 border-2 border-dashed rounded-lg py-6 px-4 cursor-pointer transition-colors ${
                            error
                                ? "border-red-300 bg-red-50/40 hover:border-red-400"
                                : "border-gray-300 hover:border-indigo-500 hover:bg-indigo-50/40 text-gray-500"
                        }`}
                    >
                        <Upload
                            size={18}
                            className={error ? "text-red-400" : ""}
                        />
                        <span
                            className={`text-sm font-medium ${
                                error ? "text-red-500" : ""
                            }`}
                        >
                            {file
                                ? "Choose a different image"
                                : "Click to choose an image"}
                        </span>
                        <input
                            type="file"
                            accept="image/png, image/jpeg"
                            onChange={handleFile}
                            className="hidden"
                        />
                    </label>

                    <p className="text-xs text-gray-400 -mt-1">
                        JPG or PNG · Max file size: {MAX_IMAGE_SIZE_LABEL}
                    </p>

                    {error && (
                        <div className="flex items-start gap-2 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2 whitespace-pre-line">
                            <AlertCircle
                                size={16}
                                className="flex-shrink-0 mt-0.5"
                            />
                            <span>{error}</span>
                        </div>
                    )}

                    {file && !error && (
                        <div className="flex items-center gap-2 text-sm text-gray-700 bg-gray-50 border border-gray-200 rounded-lg px-3 py-2">
                            <ImageIcon
                                size={16}
                                className="text-indigo-600 flex-shrink-0"
                            />
                            <span className="truncate">{file.name}</span>
                            <span className="text-gray-400 flex-shrink-0">
                                ({formatBytes(file.size)})
                            </span>
                        </div>
                    )}

                    <div className="flex items-center gap-2 self-end">
                        <button
                            type="button"
                            onClick={cancel}
                            disabled={saving}
                            className="p-2 rounded-full border border-gray-300 text-gray-600 hover:bg-gray-50 transition"
                            title="Cancel"
                        >
                            <X size={16} />
                        </button>
                        <button
                            type="button"
                            onClick={save}
                            disabled={saving || !file}
                            className="p-2 rounded-full bg-indigo-600 text-white hover:bg-indigo-700 hover:scale-105 transition disabled:opacity-50"
                            title="Save"
                        >
                            <Check size={16} />
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

const HomeAboutUs = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [allAboutus, setAllAboutus] = useState([]);
    const [editingAboutus, setEditingAboutus] = useState(null);
    const [reloadTrigger, setReloadTrigger] = useState(false);

    useEffect(() => {
        axios
            .get(route("ourhomeaboutus.index"))
            .then(({ data }) => setAllAboutus(data))
            .catch((error) =>
                console.error("Error fetching Home About Us", error),
            );
    }, [reloadTrigger]);

    const closeForms = () => {
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingAboutus(null);
    };

    const remove = async (id) => {
        if (
            !confirm(
                "Are you sure you want to delete this Home About Us content?",
            )
        )
            return;
        try {
            await axios.delete(route("ourhomeaboutus.destroy", { id }));
            setReloadTrigger((value) => !value);
        } catch (error) {
            console.error("Error deleting Home About Us", error);
            alert("Error deleting content. Please try again.");
        }
    };
    const hasContent = allAboutus.length > 0;

    // Update a single main field (title, description or image) on its own.
    const updateAbout = async (aboutId, field, value) => {
        const formData = new FormData();
        formData.append("_method", "PUT");
        formData.append(field, value ?? "");

        const { data } = await axios.post(
            route("ourhomeaboutus.update", { id: aboutId }),
            formData,
            { headers: { "Content-Type": "multipart/form-data" } },
        );

        setAllAboutus((current) =>
            current.map((about) =>
                about.id === aboutId ? { ...about, ...data.data } : about,
            ),
        );
    };

    const updateSection = async (aboutId, sectionId, field, value) => {
        const { data } = await axios.put(
            route("ourhomeaboutus.sections.update", {
                id: aboutId,
                sectionId,
            }),
            { [field]: value },
        );
        setAllAboutus((current) =>
            current.map((about) =>
                about.id === aboutId
                    ? {
                          ...about,
                          sections: about.sections.map((section) =>
                              section.id === sectionId ? data.data : section,
                          ),
                      }
                    : about,
            ),
        );
    };

    const addSection = async (aboutId) => {
        try {
            const { data } = await axios.post(
                route("ourhomeaboutus.sections.store", { id: aboutId }),
            );
            setAllAboutus((current) =>
                current.map((about) =>
                    about.id === aboutId ? data.data : about,
                ),
            );
        } catch (error) {
            alert(error.response?.data?.message || "Could not add a section.");
        }
    };

    return (
        <>
            <div className="space-y-10">
                {/* <Hero className="border-b border-slate-200 pb-10" /> */}
                <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Home About Us
                    </h1>
                    {!hasContent && (
                        <button
                            onClick={() => setShowAddForm(true)}
                            className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                        >
                            <Plus size={18} className="hidden md:block" />
                            Create
                        </button>
                    )}
                </div>
                {!hasContent && (
                    <AddHomeAboutUsForm
                        showForm={showAddForm}
                        setShowForm={setShowAddForm}
                        setReloadTrigger={setReloadTrigger}
                        onClose={closeForms}
                    />
                )}
                <EditHomeAboutUsForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingAboutus={editingAboutus}
                    setEditingAboutus={setEditingAboutus}
                    setReloadTrigger={setReloadTrigger}
                    onClose={closeForms}
                />

                {allAboutus.map((about) => (
                    <section key={about.id}>
                        <div className="w-full py-24">
                            {/* Title */}
                            <div className="flex max-w-4xl mx-auto items-center text-center justify-center gap-8">
                                <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
                                <div>
                                    <h1 className="text-3xl sm:text-5xl">
                                        <EditableField
                                            value={about.title}
                                            multiline
                                            rows={2}
                                            placeholder="Title"
                                            editorClassName="min-w-[16rem] sm:min-w-[24rem]"
                                            render={(value) =>
                                                value
                                                    .split("\n")
                                                    .map((line, index, lines) => (
                                                        <React.Fragment
                                                            key={index}
                                                        >
                                                            {line}
                                                            {index <
                                                                lines.length -
                                                                    1 && (
                                                                <br className="hidden sm:block" />
                                                            )}
                                                        </React.Fragment>
                                                    ))
                                            }
                                            onSave={(value) =>
                                                updateAbout(
                                                    about.id,
                                                    "title",
                                                    value,
                                                )
                                            }
                                        />
                                    </h1>
                                </div>
                                <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
                            </div>

                            {/* Description */}
                            <div className="max-w-3xl mx-auto">
                                <div className="text-center text-lg mt-8 px-4 text-gray-600 break-words [&_p]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3 [&_a]:text-indigo-600 [&_a]:underline [&_strong]:font-semibold [&_img]:max-w-full [&_img]:mx-auto">
                                    <EditableField
                                        value={about.description}
                                        multiline
                                        rows={8}
                                        placeholder="Description"
                                        onSave={(value) =>
                                            updateAbout(
                                                about.id,
                                                "description",
                                                value,
                                            )
                                        }
                                    />
                                </div>

                                {/* Admin actions */}
                                {/* <div className="flex justify-center gap-3 mt-8">
                                    <button
                                        onClick={() => {
                                            setEditingAboutus(about);
                                            setShowEditForm(true);
                                        }}
                                        className="cursor-pointer flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
                                    >
                                        <Edit size={16} />
                                        Edit
                                    </button>
                                    <button
                                        onClick={() => remove(about.id)}
                                        className="cursor-pointer flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
                                    >
                                        <Trash2 size={16} />
                                        Delete
                                    </button>
                                </div> */}
                            </div>

                            {/* Image */}
                            <div className="max-w-5xl mx-auto mt-12">
                                <EditableImage
                                    image={about.image}
                                    alt={about.title || "Home about us"}
                                    onSave={(file) =>
                                        updateAbout(about.id, "image", file)
                                    }
                                />
                            </div>

                            {/* Add section (admin only) */}
                            {(about.sections?.length || 0) < 3 && (
                                <div className="max-w-5xl mx-auto mt-10 text-center">
                                    <button
                                        type="button"
                                        onClick={() => addSection(about.id)}
                                        className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
                                    >
                                        <Plus size={18} /> Add Section
                                    </button>
                                </div>
                            )}

                            {/* Sections */}
                            {about.sections?.length > 0 && (
                                <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
                                    {about.sections.map((section) => (
                                        <div key={section.id}>
                                            <h3 className="text-xl font-semibold mb-3">
                                                <EditableField
                                                    value={section.title}
                                                    placeholder="Section title"
                                                    onSave={(value) =>
                                                        updateSection(
                                                            about.id,
                                                            section.id,
                                                            "title",
                                                            value,
                                                        )
                                                    }
                                                />
                                            </h3>
                                            <div className="text-md leading-[1.55] text-gray-600 break-words [&_p]:mb-3 [&_a]:text-indigo-600 [&_a]:underline">
                                                <EditableField
                                                    value={section.description}
                                                    multiline
                                                    placeholder="Section description"
                                                    onSave={(value) =>
                                                        updateSection(
                                                            about.id,
                                                            section.id,
                                                            "description",
                                                            value,
                                                        )
                                                    }
                                                />
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            )}
                        </div>
                    </section>
                ))}
            </div>
        </>
    );
};

export default HomeAboutUs;



// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import AddHomeAboutUsForm from "@/AddFormComponents/AddHomeAboutUsForm";
// import EditHomeAboutUsForm from "@/EditFormComponents/EditHomeAboutUsForm";
// import { Check, Edit, Loader2, Pencil, Plus, Trash2, X } from "lucide-react";
// import axios from "axios";
// import DOMPurify from "dompurify";
// import parse from "html-react-parser";
// import React, { useEffect, useRef, useState } from "react";

// const getErrorMessage = (error, fallback) =>
//     error.response?.data?.errors
//         ? Object.values(error.response.data.errors).flat().join("\n")
//         : error.response?.data?.message || fallback;

// const EditableField = ({
//     value,
//     onSave,
//     multiline,
//     rows = 4,
//     placeholder,
//     render,
//     editorClassName = "",
// }) => {
//     const [editing, setEditing] = useState(false);
//     const [draft, setDraft] = useState(value || "");
//     const [saving, setSaving] = useState(false);

//     useEffect(() => setDraft(value || ""), [value]);

//     const save = async () => {
//         try {
//             setSaving(true);
//             await onSave(draft);
//             setEditing(false);
//         } catch (error) {
//             console.error("Error updating Home About Us", error);
//             alert(getErrorMessage(error, "Error updating. Please try again."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (editing) {
//         return (
//             <div
//                 className={`w-full rounded-lg border border-gray-200 bg-white p-3 text-left shadow-md ${editorClassName}`}
//             >
//                 {multiline ? (
//                     <textarea
//                         autoFocus
//                         rows={rows}
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 ) : (
//                     <input
//                         autoFocus
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 )}
//                 <div className="mt-2 flex justify-end gap-2">
//                     <button
//                         type="button"
//                         onClick={() => {
//                             setDraft(value || "");
//                             setEditing(false);
//                         }}
//                         disabled={saving}
//                         className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-gray-50"
//                         aria-label="Cancel"
//                     >
//                         <X size={17} />
//                     </button>
//                     <button
//                         type="button"
//                         onClick={save}
//                         disabled={saving}
//                         className="rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
//                         aria-label="Save"
//                     >
//                         <Check size={17} />
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="group text-center">
//             <div className="min-h-6">
//                 {value ? (
//                     render ? (
//                         render(value)
//                     ) : multiline ? (
//                         parse(DOMPurify.sanitize(value))
//                     ) : (
//                         value
//                     )
//                 ) : (
//                     <span className="italic font-normal text-gray-400">
//                         {placeholder}
//                     </span>
//                 )}
//             </div>
//             <button
//                 type="button"
//                 onClick={() => setEditing(true)}
//                 className="mt-1 text-gray-400 hover:text-indigo-600"
//                 title="Edit"
//             >
//                 <Pencil size={17} />
//             </button>
//         </div>
//     );
// };

// const EditableImageField = ({ src, alt, onSave }) => {
//     const inputRef = useRef(null);
//     const [saving, setSaving] = useState(false);

//     const handleChange = async (event) => {
//         const file = event.target.files?.[0];
//         event.target.value = "";
//         if (!file) return;

//         if (!["image/jpeg", "image/png"].includes(file.type)) {
//             alert("Only JPG, JPEG or PNG images are allowed.");
//             return;
//         }
//         if (file.size > 2 * 1024 * 1024) {
//             alert("Image must be 2MB or smaller.");
//             return;
//         }

//         try {
//             setSaving(true);
//             await onSave(file);
//         } catch (error) {
//             console.error("Error updating Home About Us image", error);
//             alert(getErrorMessage(error, "Error updating image. Please try again."));
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <div className="relative">
//             {src ? (
//                 <img src={src} alt={alt} className="w-full object-cover" />
//             ) : (
//                 <div className="w-full h-[300px] sm:h-[400px] bg-gray-200 flex items-center justify-center text-gray-500">
//                     No image added
//                 </div>
//             )}

//             <input
//                 ref={inputRef}
//                 type="file"
//                 accept="image/png,image/jpeg"
//                 className="hidden"
//                 onChange={handleChange}
//             />

//             <button
//                 type="button"
//                 onClick={() => inputRef.current?.click()}
//                 disabled={saving}
//                 title="Change image"
//                 aria-label="Change image"
//                 className="absolute right-3 top-3 rounded-full bg-white/90 p-2 text-gray-700 shadow hover:bg-white hover:text-indigo-600 disabled:opacity-50"
//             >
//                 {saving ? (
//                     <Loader2 size={17} className="animate-spin" />
//                 ) : (
//                     <Pencil size={17} />
//                 )}
//             </button>
//         </div>
//     );
// };

// const HomeAboutUs = () => {
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
//     const [allAboutus, setAllAboutus] = useState([]);
//     const [editingAboutus, setEditingAboutus] = useState(null);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         axios
//             .get(route("ourhomeaboutus.index"))
//             .then(({ data }) => setAllAboutus(data))
//             .catch((error) =>
//                 console.error("Error fetching Home About Us", error),
//             );
//     }, [reloadTrigger]);

//     const closeForms = () => {
//         setShowAddForm(false);
//         setShowEditForm(false);
//         setEditingAboutus(null);
//     };

//     const remove = async (id) => {
//         if (
//             !confirm(
//                 "Are you sure you want to delete this Home About Us content?",
//             )
//         )
//             return;
//         try {
//             await axios.delete(route("ourhomeaboutus.destroy", { id }));
//             setReloadTrigger((value) => !value);
//         } catch (error) {
//             console.error("Error deleting Home About Us", error);
//             alert("Error deleting content. Please try again.");
//         }
//     };
//     const hasContent = allAboutus.length > 0;

//     // Update a single main field (title, description or image) on its own.
//     const updateAbout = async (aboutId, field, value) => {
//         const formData = new FormData();
//         formData.append("_method", "PUT");
//         formData.append(field, value ?? "");

//         const { data } = await axios.post(
//             route("ourhomeaboutus.update", { id: aboutId }),
//             formData,
//             { headers: { "Content-Type": "multipart/form-data" } },
//         );

//         setAllAboutus((current) =>
//             current.map((about) =>
//                 about.id === aboutId ? { ...about, ...data.data } : about,
//             ),
//         );
//     };

//     const updateSection = async (aboutId, sectionId, field, value) => {
//         const { data } = await axios.put(
//             route("ourhomeaboutus.sections.update", {
//                 id: aboutId,
//                 sectionId,
//             }),
//             { [field]: value },
//         );
//         setAllAboutus((current) =>
//             current.map((about) =>
//                 about.id === aboutId
//                     ? {
//                           ...about,
//                           sections: about.sections.map((section) =>
//                               section.id === sectionId ? data.data : section,
//                           ),
//                       }
//                     : about,
//             ),
//         );
//     };

//     const addSection = async (aboutId) => {
//         try {
//             const { data } = await axios.post(
//                 route("ourhomeaboutus.sections.store", { id: aboutId }),
//             );
//             setAllAboutus((current) =>
//                 current.map((about) =>
//                     about.id === aboutId ? data.data : about,
//                 ),
//             );
//         } catch (error) {
//             alert(error.response?.data?.message || "Could not add a section.");
//         }
//     };

//     return (
//         <>
//             <div className="space-y-10">
//                 {/* <Hero className="border-b border-slate-200 pb-10" /> */}
//                 <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Home About Us
//                     </h1>
//                     {!hasContent && (
//                         <button
//                             onClick={() => setShowAddForm(true)}
//                             className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                         >
//                             <Plus size={18} className="hidden md:block" />
//                             Create
//                         </button>
//                     )}
//                 </div>
//                 {!hasContent && (
//                     <AddHomeAboutUsForm
//                         showForm={showAddForm}
//                         setShowForm={setShowAddForm}
//                         setReloadTrigger={setReloadTrigger}
//                         onClose={closeForms}
//                     />
//                 )}
//                 <EditHomeAboutUsForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingAboutus={editingAboutus}
//                     setEditingAboutus={setEditingAboutus}
//                     setReloadTrigger={setReloadTrigger}
//                     onClose={closeForms}
//                 />

//                 {allAboutus.map((about) => (
//                     <section key={about.id}>
//                         <div className="w-full py-24">
//                             {/* Title */}
//                             <div className="flex max-w-4xl mx-auto items-center text-center justify-center gap-8">
//                                 <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
//                                 <div>
//                                     <h1 className="text-3xl sm:text-5xl">
//                                         <EditableField
//                                             value={about.title}
//                                             multiline
//                                             rows={2}
//                                             placeholder="Title"
//                                             editorClassName="min-w-[16rem] sm:min-w-[24rem]"
//                                             render={(value) =>
//                                                 value
//                                                     .split("\n")
//                                                     .map((line, index, lines) => (
//                                                         <React.Fragment
//                                                             key={index}
//                                                         >
//                                                             {line}
//                                                             {index <
//                                                                 lines.length -
//                                                                     1 && (
//                                                                 <br className="hidden sm:block" />
//                                                             )}
//                                                         </React.Fragment>
//                                                     ))
//                                             }
//                                             onSave={(value) =>
//                                                 updateAbout(
//                                                     about.id,
//                                                     "title",
//                                                     value,
//                                                 )
//                                             }
//                                         />
//                                     </h1>
//                                 </div>
//                                 <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
//                             </div>

//                             {/* Description */}
//                             <div className="max-w-3xl mx-auto">
//                                 <div className="text-center text-lg mt-8 px-4 text-gray-600 break-words [&_p]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3 [&_a]:text-indigo-600 [&_a]:underline [&_strong]:font-semibold [&_img]:max-w-full [&_img]:mx-auto">
//                                     <EditableField
//                                         value={about.description}
//                                         multiline
//                                         rows={8}
//                                         placeholder="Description"
//                                         onSave={(value) =>
//                                             updateAbout(
//                                                 about.id,
//                                                 "description",
//                                                 value,
//                                             )
//                                         }
//                                     />
//                                 </div>

//                                 {/* Admin actions */}
//                                 {/* <div className="flex justify-center gap-3 mt-8">
//                                     <button
//                                         onClick={() => {
//                                             setEditingAboutus(about);
//                                             setShowEditForm(true);
//                                         }}
//                                         className="cursor-pointer flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                     >
//                                         <Edit size={16} />
//                                         Edit
//                                     </button>
//                                     <button
//                                         onClick={() => remove(about.id)}
//                                         className="cursor-pointer flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                     >
//                                         <Trash2 size={16} />
//                                         Delete
//                                     </button>
//                                 </div> */}
//                             </div>

//                             {/* Image */}
//                             <div className="max-w-5xl mx-auto mt-12">
//                                 <EditableImageField
//                                     src={
//                                         about.image
//                                             ? `${imgurl}/${about.image}`
//                                             : null
//                                     }
//                                     alt={about.title || "Home about us"}
//                                     onSave={(file) =>
//                                         updateAbout(about.id, "image", file)
//                                     }
//                                 />
//                             </div>

//                             {/* Add section (admin only) */}
//                             {(about.sections?.length || 0) < 3 && (
//                                 <div className="max-w-5xl mx-auto mt-10 text-center">
//                                     <button
//                                         type="button"
//                                         onClick={() => addSection(about.id)}
//                                         className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
//                                     >
//                                         <Plus size={18} /> Add Section
//                                     </button>
//                                 </div>
//                             )}

//                             {/* Sections */}
//                             {about.sections?.length > 0 && (
//                                 <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
//                                     {about.sections.map((section) => (
//                                         <div key={section.id}>
//                                             <h3 className="text-xl font-semibold mb-3">
//                                                 <EditableField
//                                                     value={section.title}
//                                                     placeholder="Section title"
//                                                     onSave={(value) =>
//                                                         updateSection(
//                                                             about.id,
//                                                             section.id,
//                                                             "title",
//                                                             value,
//                                                         )
//                                                     }
//                                                 />
//                                             </h3>
//                                             <div className="text-md leading-[1.55] text-gray-600 break-words [&_p]:mb-3 [&_a]:text-indigo-600 [&_a]:underline">
//                                                 <EditableField
//                                                     value={section.description}
//                                                     multiline
//                                                     placeholder="Section description"
//                                                     onSave={(value) =>
//                                                         updateSection(
//                                                             about.id,
//                                                             section.id,
//                                                             "description",
//                                                             value,
//                                                         )
//                                                     }
//                                                 />
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     </section>
//                 ))}
//             </div>
//         </>
//     );
// };

// export default HomeAboutUs;


// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import AddHomeAboutUsForm from "@/AddFormComponents/AddHomeAboutUsForm";
// import EditHomeAboutUsForm from "@/EditFormComponents/EditHomeAboutUsForm";
// import { Check, Edit, Pencil, Plus, Trash2, X } from "lucide-react";
// import axios from "axios";
// import DOMPurify from "dompurify";
// import parse from "html-react-parser";
// import React, { useEffect, useState } from "react";

// const EditableSectionField = ({ value, onSave, multiline, placeholder }) => {
//     const [editing, setEditing] = useState(false);
//     const [draft, setDraft] = useState(value || "");
//     const [saving, setSaving] = useState(false);

//     useEffect(() => setDraft(value || ""), [value]);

//     const save = async () => {
//         try {
//             setSaving(true);
//             await onSave(draft);
//             setEditing(false);
//         } catch (error) {
//             console.error("Error updating Home About Us section", error);
//             alert("Error updating section. Please try again.");
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (editing) {
//         return (
//             <div className="w-full rounded-lg border border-gray-200 bg-white p-3 text-left shadow-md">
//                 {multiline ? (
//                     <textarea
//                         autoFocus
//                         rows={4}
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 ) : (
//                     <input
//                         autoFocus
//                         value={draft}
//                         onChange={(event) => setDraft(event.target.value)}
//                         placeholder={placeholder}
//                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-base font-normal text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                     />
//                 )}
//                 <div className="mt-2 flex justify-end gap-2">
//                     <button
//                         type="button"
//                         onClick={() => {
//                             setDraft(value || "");
//                             setEditing(false);
//                         }}
//                         disabled={saving}
//                         className="rounded-full border border-gray-300 p-2 text-gray-600 hover:bg-gray-50"
//                         aria-label="Cancel"
//                     >
//                         <X size={17} />
//                     </button>
//                     <button
//                         type="button"
//                         onClick={save}
//                         disabled={saving}
//                         className="rounded-full bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
//                         aria-label="Save"
//                     >
//                         <Check size={17} />
//                     </button>
//                 </div>
//             </div>
//         );
//     }

//     return (
//         <div className="group text-center">
//             <div className="min-h-6">
//                 {value ? (
//                     multiline ? parse(DOMPurify.sanitize(value)) : value
//                 ) : (
//                     <span className="italic font-normal text-gray-400">
//                         {placeholder}
//                     </span>
//                 )}
//             </div>
//             <button
//                 type="button"
//                 onClick={() => setEditing(true)}
//                 className="mt-1 text-gray-400 hover:text-indigo-600"
//                 title="Edit"
//             >
//                 <Pencil size={17} />
//             </button>
//         </div>
//     );
// };

// const HomeAboutUs = () => {
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
//     const [allAboutus, setAllAboutus] = useState([]);
//     const [editingAboutus, setEditingAboutus] = useState(null);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         axios
//             .get(route("ourhomeaboutus.index"))
//             .then(({ data }) => setAllAboutus(data))
//             .catch((error) =>
//                 console.error("Error fetching Home About Us", error),
//             );
//     }, [reloadTrigger]);

//     const closeForms = () => {
//         setShowAddForm(false);
//         setShowEditForm(false);
//         setEditingAboutus(null);
//     };

//     const remove = async (id) => {
//         if (
//             !confirm(
//                 "Are you sure you want to delete this Home About Us content?",
//             )
//         )
//             return;
//         try {
//             await axios.delete(route("ourhomeaboutus.destroy", { id }));
//             setReloadTrigger((value) => !value);
//         } catch (error) {
//             console.error("Error deleting Home About Us", error);
//             alert("Error deleting content. Please try again.");
//         }
//     };
//     const hasContent = allAboutus.length > 0;

//     const updateSection = async (aboutId, sectionId, field, value) => {
//         const { data } = await axios.put(
//             route("ourhomeaboutus.sections.update", {
//                 id: aboutId,
//                 sectionId,
//             }),
//             { [field]: value },
//         );
//         setAllAboutus((current) =>
//             current.map((about) =>
//                 about.id === aboutId
//                     ? {
//                           ...about,
//                           sections: about.sections.map((section) =>
//                               section.id === sectionId ? data.data : section,
//                           ),
//                       }
//                     : about,
//             ),
//         );
//     };

//     const addSection = async (aboutId) => {
//         try {
//             const { data } = await axios.post(
//                 route("ourhomeaboutus.sections.store", { id: aboutId }),
//             );
//             setAllAboutus((current) =>
//                 current.map((about) =>
//                     about.id === aboutId ? data.data : about,
//                 ),
//             );
//         } catch (error) {
//             alert(error.response?.data?.message || "Could not add a section.");
//         }
//     };

//     return (
//         <>
//             <div className="space-y-10">
//                 {/* <Hero className="border-b border-slate-200 pb-10" /> */}
//                 <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Home About Us
//                     </h1>
//                     {!hasContent && (
//                         <button
//                             onClick={() => setShowAddForm(true)}
//                             className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                         >
//                             <Plus size={18} className="hidden md:block" />
//                             Create
//                         </button>
//                     )}
//                 </div>
//                 {!hasContent && (
//                     <AddHomeAboutUsForm
//                         showForm={showAddForm}
//                         setShowForm={setShowAddForm}
//                         setReloadTrigger={setReloadTrigger}
//                         onClose={closeForms}
//                     />
//                 )}
//                 <EditHomeAboutUsForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingAboutus={editingAboutus}
//                     setEditingAboutus={setEditingAboutus}
//                     setReloadTrigger={setReloadTrigger}
//                     onClose={closeForms}
//                 />

//                 {allAboutus.map((about) => (
//                     <section key={about.id}>
//                         <div className="w-full py-24">
//                             {/* Title */}
//                             <div className="flex max-w-4xl mx-auto items-center text-center justify-center gap-8">
//                                 <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
//                                 <div>
//                                     <h1 className="text-3xl sm:text-5xl">
//                                         {(about.title || "")
//                                             .split("\n")
//                                             .map((line, index, lines) => (
//                                                 <React.Fragment key={index}>
//                                                     {line}
//                                                     {index < lines.length - 1 && (
//                                                         <br className="hidden sm:block" />
//                                                     )}
//                                                 </React.Fragment>
//                                             ))}
//                                     </h1>
//                                 </div>
//                                 <div className="h-0.5 w-24 sm:w-80 bg-black/70" />
//                             </div>

//                             {/* Description */}
//                             <div className="max-w-3xl mx-auto">
//                                 <div className="text-center text-lg mt-8 px-4 text-gray-600 break-words [&_p]:mb-3 [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-3 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-3 [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3 [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3 [&_a]:text-indigo-600 [&_a]:underline [&_strong]:font-semibold [&_img]:max-w-full [&_img]:mx-auto">
//                                     {about.description &&
//                                         parse(
//                                             DOMPurify.sanitize(
//                                                 about.description,
//                                             ),
//                                         )}
//                                 </div>

//                                 {/* Admin actions */}
//                                 <div className="flex justify-center gap-3 mt-8">
//                                     <button
//                                         onClick={() => {
//                                             setEditingAboutus(about);
//                                             setShowEditForm(true);
//                                         }}
//                                         className="cursor-pointer flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                     >
//                                         <Edit size={16} />
//                                         Edit
//                                     </button>
//                                     <button
//                                         onClick={() => remove(about.id)}
//                                         className="cursor-pointer flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
//                                     >
//                                         <Trash2 size={16} />
//                                         Delete
//                                     </button>
//                                 </div>
//                             </div>

//                             {/* Image */}
//                             <div className="max-w-5xl mx-auto mt-12">
//                                 {about.image ? (
//                                     <img
//                                         src={`${imgurl}/${about.image}`}
//                                         alt={about.title || "Home about us"}
//                                         className="w-full object-cover"
//                                     />
//                                 ) : (
//                                     <div className="w-full h-[300px] sm:h-[400px] bg-gray-200 flex items-center justify-center text-gray-500">
//                                         No image added
//                                     </div>
//                                 )}
//                             </div>

//                             {/* Add section (admin only) */}
//                             {(about.sections?.length || 0) < 3 && (
//                                 <div className="max-w-5xl mx-auto mt-10 text-center">
//                                     <button
//                                         type="button"
//                                         onClick={() => addSection(about.id)}
//                                         className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
//                                     >
//                                         <Plus size={18} /> Add Section
//                                     </button>
//                                 </div>
//                             )}

//                             {/* Sections */}
//                             {about.sections?.length > 0 && (
//                                 <div className="max-w-5xl mx-auto mt-16 grid grid-cols-1 md:grid-cols-3 gap-10 text-center">
//                                     {about.sections.map((section) => (
//                                         <div key={section.id}>
//                                             <h3 className="text-xl font-semibold mb-3">
//                                                 <EditableSectionField
//                                                     value={section.title}
//                                                     placeholder="Section title"
//                                                     onSave={(value) =>
//                                                         updateSection(
//                                                             about.id,
//                                                             section.id,
//                                                             "title",
//                                                             value,
//                                                         )
//                                                     }
//                                                 />
//                                             </h3>
//                                             <div className="text-md leading-[1.55] text-gray-600 break-words [&_p]:mb-3 [&_a]:text-indigo-600 [&_a]:underline">
//                                                 <EditableSectionField
//                                                     value={section.description}
//                                                     multiline
//                                                     placeholder="Section description"
//                                                     onSave={(value) =>
//                                                         updateSection(
//                                                             about.id,
//                                                             section.id,
//                                                             "description",
//                                                             value,
//                                                         )
//                                                     }
//                                                 />
//                                             </div>
//                                         </div>
//                                     ))}
//                                 </div>
//                             )}
//                         </div>
//                     </section>
//                 ))}
//             </div>
//         </>
//     );
// };

// export default HomeAboutUs;
