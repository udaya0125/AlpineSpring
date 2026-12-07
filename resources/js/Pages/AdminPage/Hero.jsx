// import React, { useEffect, useState } from "react";
// import axios from "axios";
// import { Check, ImagePlus, Pencil, Plus, Trash2, Upload, X } from "lucide-react";

// const MAX_ICONS = 5;
// const newIcon = () => ({ icon_name: "", link: "", icon: null, preview: null });
// const imgurl = import.meta.env.VITE_IMAGE_PATH;

// const EditableText = ({ value, onSave, placeholder = "Not set", type = "text", className = "" }) => {
//     const [editing, setEditing] = useState(false);
//     const [draft, setDraft] = useState(value || "");
//     const [saving, setSaving] = useState(false);

//     useEffect(() => setDraft(value || ""), [value]);

//     const save = async () => {
//         setSaving(true);
//         try {
//             await onSave(draft);
//             setEditing(false);
//         } finally {
//             setSaving(false);
//         }
//     };

//     if (editing) {
//         return (
//             <div className="flex w-full gap-2">
//                 <input
//                     autoFocus
//                     type={type}
//                     value={draft}
//                     onChange={(event) => setDraft(event.target.value)}
//                     className="min-w-0 flex-1 rounded-lg border border-indigo-300 px-2 py-1 text-sm focus:outline-none focus:ring-1 focus:ring-indigo-500"
//                 />
//                 <button
//                     type="button"
//                     onClick={() => { setDraft(value || ""); setEditing(false); }}
//                     disabled={saving}
//                     className="rounded p-1 text-gray-500 hover:bg-gray-100"
//                     aria-label="Cancel"
//                 >
//                     <X size={16} />
//                 </button>
//                 <button
//                     type="button"
//                     onClick={save}
//                     disabled={saving}
//                     className="rounded bg-indigo-600 p-1 text-white hover:bg-indigo-700 disabled:opacity-50"
//                     aria-label="Save"
//                 >
//                     <Check size={16} />
//                 </button>
//             </div>
//         );
//     }

//     return (
//         <div className="flex min-w-0 items-center gap-1">
//             <span className={`truncate text-sm ${value ? "text-gray-700" : "italic text-gray-400"} ${className}`}>
//                 {value || placeholder}
//             </span>
//             <button
//                 type="button"
//                 onClick={() => setEditing(true)}
//                 className="shrink-0 rounded p-1 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600"
//                 aria-label="Edit"
//             >
//                 <Pencil size={14} />
//             </button>
//         </div>
//     );
// };

// const EditableImage = ({
//     src,
//     alt,
//     onSave,
//     className,
//     wrapperClass = "",
//     icon = false,
//     buttonPosition = "right-2 top-2",
// }) => {
//     const [editing, setEditing] = useState(false);
//     const [file, setFile] = useState(null);
//     const [preview, setPreview] = useState(null);
//     const [saving, setSaving] = useState(false);

//     const cancel = () => { setFile(null); setPreview(null); setEditing(false); };
//     const save = async () => {
//         if (!file) return;
//         setSaving(true);
//         try { await onSave(file); cancel(); } finally { setSaving(false); }
//     };

//     return (
//         <div className={`relative ${wrapperClass}`}>
//             <img src={preview || src} alt={alt} className={className} />
//             {!editing ? (
//                 <button
//                     type="button"
//                     onClick={() => setEditing(true)}
//                     className={`absolute ${buttonPosition} z-10 rounded-full bg-white p-1.5 text-gray-700 shadow hover:text-indigo-600`}
//                     aria-label={`Edit ${alt}`}
//                 >
//                     <Pencil size={icon ? 12 : 16} />
//                 </button>
//             ) : (
//                 <div className="absolute inset-0 z-10 flex flex-col items-center justify-center gap-2 bg-slate-900/70 p-2">
//                     <label className="cursor-pointer rounded bg-white px-2 py-1 text-xs font-medium text-gray-700">
//                         <Upload size={13} className="mr-1 inline" />Choose
//                         <input
//                             type="file"
//                             accept="image/png,image/jpeg,image/webp"
//                             className="hidden"
//                             onChange={(event) => {
//                                 const selected = event.target.files[0];
//                                 if (selected) {
//                                     setFile(selected);
//                                     setPreview(URL.createObjectURL(selected));
//                                 }
//                             }}
//                         />
//                     </label>
//                     <div className="flex gap-2">
//                         <button type="button" onClick={cancel} disabled={saving} className="rounded bg-white p-1 text-gray-600">
//                             <X size={14} />
//                         </button>
//                         <button type="button" onClick={save} disabled={!file || saving} className="rounded bg-indigo-600 p-1 text-white disabled:opacity-50">
//                             <Check size={14} />
//                         </button>
//                     </div>
//                 </div>
//             )}
//         </div>
//     );
// };

// function HeroForm({ hero, onClose, onSaved }) {
//     const [image, setImage] = useState(null);
//     const [preview, setPreview] = useState(null);
//     const [icons, setIcons] = useState([newIcon()]);
//     const [errors, setErrors] = useState({});
//     const [saving, setSaving] = useState(false);
//     const editing = Boolean(hero);

//     useEffect(() => {
//         setImage(null);
//         setPreview(hero?.image ? `${imgurl}/${hero.image}` : null);
//         setIcons(
//             hero?.icons?.length
//                 ? hero.icons.map((icon) => ({
//                       id: icon.id,
//                       icon_name: icon.icon_name || "",
//                       link: icon.link || "",
//                       icon: null,
//                       preview: `${imgurl}/${icon.icon}`,
//                   }))
//                 : [newIcon()],
//         );
//         setErrors({});
//     }, [hero]);

//     const updateIcon = (index, values) =>
//         setIcons((current) =>
//             current.map((icon, i) => (i === index ? { ...icon, ...values } : icon)),
//         );
//     const removeIcon = (index) =>
//         setIcons((current) =>
//             current.length === 1 ? [newIcon()] : current.filter((_, i) => i !== index),
//         );

//     const submit = async (event) => {
//         event.preventDefault();
//         setSaving(true);
//         setErrors({});
//         const data = new FormData();
//         if (image) data.append("image", image);
//         if (editing) {
//             data.append("_method", "PUT");
//             data.append("sync_icons", "1");
//         }
//         icons
//             .filter((icon) => icon.id || icon.icon_name || icon.icon)
//             .forEach((icon, index) => {
//                 if (icon.id) data.append(`icons[${index}][id]`, icon.id);
//                 data.append(`icons[${index}][icon_name]`, icon.icon_name);
//                 data.append(`icons[${index}][link]`, icon.link || "");
//                 if (icon.icon instanceof File)
//                     data.append(`icons[${index}][icon]`, icon.icon);
//             });
//         try {
//             const response = editing
//                 ? await axios.post(route("ourheroes.update", { id: hero.id }), data, {
//                       headers: { "Content-Type": "multipart/form-data" },
//                   })
//                 : await axios.post(route("ourheroes.store"), data, {
//                       headers: { "Content-Type": "multipart/form-data" },
//                   });
//             onSaved(response.data.data);
//             onClose();
//         } catch (error) {
//             setErrors(
//                 error.response?.data?.errors || {
//                     general: error.response?.data?.message || "Unable to save the hero.",
//                 },
//             );
//         } finally {
//             setSaving(false);
//         }
//     };

//     return (
//         <div className="fixed inset-0 z-50 flex items-start justify-center overflow-y-auto  bg-slate-950/60 p-4 sm:items-center">
//             <form onSubmit={submit} className="my-4 w-full max-w-4xl rounded-2xl max-h-[90vh] overflow-y-auto  bg-white shadow-2xl">
//                 <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-7">
//                     <div>
//                         <h2 className="text-xl font-bold text-gray-900">
//                             {editing ? "Edit Hero" : "Add Hero"}
//                         </h2>
//                         <p className="mt-1 text-sm text-gray-500">
//                             Add up to {MAX_ICONS} icon images and labels.
//                         </p>
//                     </div>
//                     <button
//                         type="button"
//                         onClick={onClose}
//                         className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
//                         aria-label="Close"
//                     >
//                         <X size={20} />
//                     </button>
//                 </div>
//                 <div className="space-y-6 p-5 sm:p-7">
//                     {errors.general && (
//                         <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{errors.general}</p>
//                     )}
//                     <div>
//                         <label className="mb-2 block text-sm font-semibold text-gray-700">Hero image</label>
//                         <label className="flex min-h-48 cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed border-gray-300 bg-gray-50 hover:border-indigo-400">
//                             {preview ? (
//                                 <img src={preview} alt="Hero preview" className="h-64 w-full object-cover" />
//                             ) : (
//                                 <span className="flex flex-col items-center gap-2 text-sm text-gray-500">
//                                     <ImagePlus size={28} /> Choose hero image
//                                 </span>
//                             )}
//                             <input
//                                 type="file"
//                                 accept="image/png,image/jpeg,image/webp"
//                                 className="hidden"
//                                 onChange={(event) => {
//                                     const file = event.target.files[0];
//                                     if (file) {
//                                         setImage(file);
//                                         setPreview(URL.createObjectURL(file));
//                                     }
//                                 }}
//                             />
//                         </label>
//                         {errors.image && (
//                             <p className="mt-1 text-sm text-red-600">{errors.image[0]}</p>
//                         )}
//                     </div>
//                     <div>
//                         <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
//                             <div>
//                                 <h3 className="font-semibold text-gray-800">Icons</h3>
//                                 <p className="text-sm text-gray-500">Each icon is an image with its name.</p>
//                             </div>
//                             {icons.length < MAX_ICONS && (
//                                 <button
//                                     type="button"
//                                     onClick={() => setIcons((current) => [...current, newIcon()])}
//                                     className="inline-flex items-center gap-2 rounded-lg border border-indigo-600 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
//                                 >
//                                     <Plus size={16} /> Add icon
//                                 </button>
//                             )}
//                         </div>
//                         <div className="grid gap-4 sm:grid-cols-2">
//                             {icons.map((icon, index) => (
//                                 <div key={icon.id || index} className="relative rounded-xl border border-gray-200 p-4">
//                                     <button
//                                         type="button"
//                                         onClick={() => removeIcon(index)}
//                                         className="absolute right-2 top-2 rounded-full p-1.5 text-red-500 hover:bg-red-50"
//                                         aria-label="Remove icon"
//                                     >
//                                         <Trash2 size={16} />
//                                     </button>
//                                     <label className="mb-3 flex h-24 cursor-pointer items-center justify-center overflow-hidden rounded-lg border border-dashed border-gray-300 bg-gray-50 hover:border-indigo-400">
//                                         {icon.preview ? (
//                                             <img
//                                                 src={icon.preview}
//                                                 alt={icon.icon_name || "Icon preview"}
//                                                 className="h-full w-full object-contain p-2"
//                                             />
//                                         ) : (
//                                             <span className="flex items-center gap-2 text-sm text-gray-500">
//                                                 <Upload size={16} /> Icon image
//                                             </span>
//                                         )}
//                                         <input
//                                             type="file"
//                                             accept="image/png,image/jpeg,image/webp"
//                                             className="hidden"
//                                             onChange={(event) => {
//                                                 const file = event.target.files[0];
//                                                 if (file)
//                                                     updateIcon(index, {
//                                                         icon: file,
//                                                         preview: URL.createObjectURL(file),
//                                                     });
//                                             }}
//                                         />
//                                     </label>
//                                     <input
//                                         value={icon.icon_name}
//                                         onChange={(event) => updateIcon(index, { icon_name: event.target.value })}
//                                         placeholder="Icon name"
//                                         className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
//                                     />
//                                     <input
//                                         type="url"
//                                         value={icon.link}
//                                         onChange={(event) => updateIcon(index, { link: event.target.value })}
//                                         placeholder="Link (optional)"
//                                         className="mt-2 w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
//                                     />
//                                     {(errors[`icons.${index}.icon`] ||
//                                         errors[`icons.${index}.icon_name`] ||
//                                         errors[`icons.${index}.link`]) && (
//                                         <p className="mt-1 text-sm text-red-600">
//                                             {errors[`icons.${index}.icon`]?.[0] ||
//                                                 errors[`icons.${index}.icon_name`]?.[0] ||
//                                                 errors[`icons.${index}.link`]?.[0]}
//                                         </p>
//                                     )}
//                                 </div>
//                             ))}
//                         </div>
//                     </div>
//                 </div>
//                 <div className="flex justify-end gap-3 border-t border-gray-200 px-5 py-4 sm:px-7">
//                     <button
//                         type="button"
//                         onClick={onClose}
//                         disabled={saving}
//                         className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
//                     >
//                         Cancel
//                     </button>
//                     <button
//                         type="submit"
//                         disabled={saving}
//                         className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
//                     >
//                         {saving ? "Saving..." : editing ? "Save changes" : "Create hero"}
//                     </button>
//                 </div>
//             </form>
//         </div>
//     );
// }

// const IconItem = ({ item, onImageSave, onNameSave, onLinkSave }) => (
//     <div className="flex flex-col items-center gap-3 rounded-xl border border-gray-200 bg-white p-4">
//         {/* Icon image */}
//         <div className="h-28 w-28 overflow-hidden rounded-lg border border-dashed border-gray-300 bg-gray-50">
//             <EditableImage
//                 src={`${imgurl}/${item.icon}`}
//                 alt={`${item.icon_name || "Icon"} image`}
//                 icon
//                 onSave={onImageSave}
//                 wrapperClass="h-full w-full"
//                 className="h-full w-full object-contain p-2"
//             />
//         </div>

//         {/* Name + link */}
//         <div className="w-full space-y-2">
//             <div>
//                 <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">Name</p>
//                 <EditableText
//                     value={item.icon_name}
//                     placeholder="Icon name"
//                     className="font-semibold"
//                     onSave={onNameSave}
//                 />
//             </div>
//             <div>
//                 <p className="text-[11px] font-semibold uppercase tracking-wide text-gray-400">Link</p>
//                 <EditableText
//                     value={item.link}
//                     placeholder="Link (optional)"
//                     type="url"
//                     onSave={onLinkSave}
//                 />
//             </div>
//         </div>
//     </div>
// );

// const HeroPreview = ({ hero, onUpdate, onDelete }) => {
//     const navItems = hero.icons || [];

//     return (
//         <section className="w-full overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
//             {/* Hero image (fixed height, image only) */}
//             <div className="relative h-[320px] w-full sm:h-[400px]">
//                 <EditableImage
//                     src={`${imgurl}/${hero.image}`}
//                     alt="Hero image"
//                     wrapperClass="h-full w-full"
//                     className="h-full w-full object-cover"
//                     buttonPosition="left-4 top-4"
//                     onSave={(image) => onUpdate({ image })}
//                 />
//                 <button
//                     onClick={onDelete}
//                     className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-red-600 shadow hover:bg-red-50"
//                 >
//                     <Trash2 size={16} /> Delete
//                 </button>
//             </div>

//             {/* Icons below the image: no fixed height, so nothing gets clipped */}
//             <div className="p-4 sm:p-6">
//                 <h3 className="mb-4 font-semibold text-gray-800">
//                     Icons ({navItems.length}/{MAX_ICONS})
//                 </h3>
//                 {navItems.length === 0 ? (
//                     <p className="text-sm text-gray-500">No icons added.</p>
//                 ) : (
//                     <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
//                         {navItems.map((item, index) => (
//                             <IconItem
//                                 key={item.id || index}
//                                 item={item}
//                                 onImageSave={(icon) => onUpdate({ iconId: item.id, icon })}
//                                 onNameSave={(icon_name) => onUpdate({ iconId: item.id, icon_name })}
//                                 onLinkSave={(link) => onUpdate({ iconId: item.id, link })}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </div>
//         </section>
//     );
// };

// const Hero = ({ className = "" }) => {
//     const [heroes, setHeroes] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [formHero, setFormHero] = useState(undefined);

//     const fetchHeroes = async () => {
//         setLoading(true);
//         try {
//             const response = await axios.get(route("ourheroes.index"));
//             setHeroes(response.data.data || []);
//         } finally {
//             setLoading(false);
//         }
//     };

//     useEffect(() => {
//         fetchHeroes();
//     }, []);

//     const saveHero = (savedHero) =>
//         setHeroes((current) =>
//             current.some((hero) => hero.id === savedHero.id)
//                 ? current.map((hero) => (hero.id === savedHero.id ? savedHero : hero))
//                 : [savedHero, ...current],
//         );

//     const saveIndividualChange = async (hero, change) => {
//         const data = new FormData();
//         data.append("_method", "PUT");
//         data.append("sync_icons", "1");
//         if (change.image) data.append("image", change.image);

//         (hero.icons || []).forEach((icon, index) => {
//             const updatedIcon = icon.id === change.iconId ? { ...icon, ...change } : icon;
//             data.append(`icons[${index}][id]`, updatedIcon.id);
//             data.append(`icons[${index}][icon_name]`, updatedIcon.icon_name || "");
//             data.append(`icons[${index}][link]`, updatedIcon.link || "");
//             if (updatedIcon.icon instanceof File)
//                 data.append(`icons[${index}][icon]`, updatedIcon.icon);
//         });

//         const response = await axios.post(
//             route("ourheroes.update", { id: hero.id }),
//             data,
//             { headers: { "Content-Type": "multipart/form-data" } },
//         );
//         saveHero(response.data.data);
//     };

//     const deleteHero = async (id) => {
//         if (!window.confirm("Delete this hero and its icons?")) return;
//         await axios.delete(route("ourheroes.destroy", { id }));
//         setHeroes((current) => current.filter((hero) => hero.id !== id));
//     };

//     return (
//         <>
//             <section className={`w-full ${className}`}>
//                 <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
//                     <div>
//                         <h2 className="text-2xl font-bold text-gray-900">Hero Management</h2>
//                         <p className="mt-1 text-gray-500">Manage hero images and their icon images.</p>
//                     </div>
//                     {!loading && heroes.length === 0 && (
//                         <button
//                             onClick={() => setFormHero(null)}
//                             className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-700"
//                         >
//                             <Plus size={18} /> Add Hero
//                         </button>
//                     )}
//                 </div>
//                 {loading ? (
//                     <div className="py-16 text-center text-gray-500">Loading heroes...</div>
//                 ) : heroes.length === 0 ? (
//                     <div className="rounded-2xl border-2 border-dashed border-gray-200 py-16 text-center text-gray-500">
//                         No hero has been added yet.
//                     </div>
//                 ) : (
//                     <div className="grid gap-6">
//                         {heroes.map((hero) => (
//                             <HeroPreview
//                                 key={hero.id}
//                                 hero={hero}
//                                 onUpdate={(change) => saveIndividualChange(hero, change)}
//                                 onDelete={() => deleteHero(hero.id)}
//                             />
//                         ))}
//                     </div>
//                 )}
//             </section>
//             {formHero !== undefined && (
//                 <HeroForm
//                     hero={formHero}
//                     onClose={() => setFormHero(undefined)}
//                     onSaved={saveHero}
//                 />
//             )}
//         </>
//     );
// };

// export default Hero;



import React, { useEffect, useState } from "react";
import axios from "axios";
import {
    AlertCircle,
    Check,
    ImageIcon,
    ImagePlus,
    Pencil,
    Plus,
    Trash2,
    Upload,
    X,
} from "lucide-react";

const MAX_ICONS = 5;
const MAX_IMAGE_SIZE_BYTES = 2 * 1024 * 1024; // 2MB (matches Laravel max:2048)
const MAX_IMAGE_SIZE_LABEL = "2MB";
const ALLOWED_TYPES = ["image/png", "image/jpeg", "image/webp"];
const newIcon = () => ({ icon_name: "", link: "", icon: null, preview: null, error: "" });
const imgurl = import.meta.env.VITE_IMAGE_PATH;

// ── Helpers ──
const formatBytes = (bytes) => {
    if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)}MB`;
    return `${Math.round(bytes / 1024)}KB`;
};

const validateImage = (file) => {
    if (!ALLOWED_TYPES.includes(file.type)) {
        return `"${file.name}" is not supported. Use PNG, JPG or WEBP.`;
    }
    if (file.size > MAX_IMAGE_SIZE_BYTES) {
        return `"${file.name}" is ${formatBytes(file.size)}. Please choose an image under ${MAX_IMAGE_SIZE_LABEL}.`;
    }
    return "";
};

const getErrorMessage = (error) => {
    const errs = error?.response?.data?.errors;
    if (errs) {
        const first = Object.values(errs)[0];
        return Array.isArray(first) ? first[0] : String(first);
    }
    return error?.response?.data?.message || "Something went wrong. Please try again.";
};

const ErrorBox = ({ message }) => (
    <div className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-600">
        <AlertCircle size={16} className="mt-0.5 shrink-0" />
        <span>{message}</span>
    </div>
);

// ── Big reusable image drop zone ──
const ImageDropzone = ({
    preview,
    onFile,
    error,
    heightClass = "h-64",
    fit = "cover",
    emptyLabel = "Click or drag an image here",
}) => {
    const [dragging, setDragging] = useState(false);

    const handleFiles = (files) => {
        const file = files?.[0];
        if (file) onFile(file);
    };

    return (
        <label
            onDragOver={(event) => {
                event.preventDefault();
                setDragging(true);
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(event) => {
                event.preventDefault();
                setDragging(false);
                handleFiles(event.dataTransfer.files);
            }}
            className={`group relative flex w-full cursor-pointer items-center justify-center overflow-hidden rounded-xl border-2 border-dashed transition ${heightClass} ${
                error
                    ? "border-red-300 bg-red-50/40 hover:border-red-400"
                    : dragging
                      ? "border-indigo-500 bg-indigo-50"
                      : "border-gray-300 bg-gray-50 hover:border-indigo-400 hover:bg-indigo-50/40"
            }`}
        >
            {preview ? (
                <>
                    <img
                        src={preview}
                        alt="Preview"
                        className={`h-full w-full ${
                            fit === "contain" ? "object-contain p-4" : "object-cover"
                        }`}
                    />
                    <span className="absolute inset-0 flex items-center justify-center bg-slate-900/0 opacity-0 transition group-hover:bg-slate-900/40 group-hover:opacity-100">
                        <span className="inline-flex items-center gap-2 rounded-lg bg-white px-3 py-2 text-sm font-medium text-gray-700 shadow">
                            <Upload size={16} /> Click or drag to replace
                        </span>
                    </span>
                </>
            ) : (
                <span
                    className={`flex flex-col items-center gap-2 px-4 text-center text-sm ${
                        error ? "text-red-500" : "text-gray-500"
                    }`}
                >
                    <ImagePlus size={30} />
                    <span className="font-medium">{emptyLabel}</span>
                    <span className="text-xs text-gray-400">
                        PNG, JPG or WEBP · max {MAX_IMAGE_SIZE_LABEL}
                    </span>
                </span>
            )}
            <input
                type="file"
                accept="image/png,image/jpeg,image/webp"
                className="hidden"
                onChange={(event) => {
                    handleFiles(event.target.files);
                    // allow re-selecting the same (rejected) file
                    event.target.value = "";
                }}
            />
        </label>
    );
};

// ── Inline-editable text ──
const EditableText = ({ value, onSave, placeholder = "Not set", type = "text", className = "" }) => {
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(value || "");
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => setDraft(value || ""), [value]);

    const cancel = () => {
        setDraft(value || "");
        setError("");
        setEditing(false);
    };

    const save = async () => {
        setSaving(true);
        setError("");
        try {
            await onSave(draft);
            setEditing(false);
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    if (editing) {
        return (
            <div className="w-full space-y-2">
                <div className="flex w-full gap-2">
                    <input
                        autoFocus
                        type={type}
                        value={draft}
                        onChange={(event) => setDraft(event.target.value)}
                        className="min-w-0 flex-1 rounded-lg border border-indigo-300 px-3 py-2 text-sm text-gray-900 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    />
                    <button
                        type="button"
                        onClick={cancel}
                        disabled={saving}
                        className="rounded-lg border border-gray-300 p-2 text-gray-500 hover:bg-gray-100"
                        aria-label="Cancel"
                    >
                        <X size={16} />
                    </button>
                    <button
                        type="button"
                        onClick={save}
                        disabled={saving}
                        className="rounded-lg bg-indigo-600 p-2 text-white hover:bg-indigo-700 disabled:opacity-50"
                        aria-label="Save"
                    >
                        <Check size={16} />
                    </button>
                </div>
                {error && <p className="text-xs text-red-600">{error}</p>}
            </div>
        );
    }

    return (
        <div className="flex min-w-0 items-center gap-1">
            <span className={`truncate text-sm ${value ? "text-gray-700" : "italic text-gray-400"} ${className}`}>
                {value || placeholder}
            </span>
            <button
                type="button"
                onClick={() => setEditing(true)}
                className="shrink-0 rounded p-1 text-gray-400 hover:bg-indigo-50 hover:text-indigo-600"
                aria-label="Edit"
            >
                <Pencil size={14} />
            </button>
        </div>
    );
};

// ── Inline-editable image (big editor, same pattern as Support Services) ──
const EditableImage = ({
    src,
    alt,
    onSave,
    heightClass = "h-64 sm:h-96",
    fit = "cover",
}) => {
    const [editing, setEditing] = useState(false);
    const [file, setFile] = useState(null);
    const [preview, setPreview] = useState(null);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");

    const reset = () => {
        if (preview) URL.revokeObjectURL(preview);
        setFile(null);
        setPreview(null);
        setError("");
        setEditing(false);
    };

    const handleFile = (selected) => {
        const validationError = validateImage(selected);
        if (validationError) {
            setError(validationError);
            return;
        }
        if (preview) URL.revokeObjectURL(preview);
        setError("");
        setFile(selected);
        setPreview(URL.createObjectURL(selected));
    };

    const save = async () => {
        if (!file) return;
        setSaving(true);
        setError("");
        try {
            await onSave(file);
            reset();
        } catch (err) {
            setError(getErrorMessage(err));
        } finally {
            setSaving(false);
        }
    };

    const fitClass = fit === "contain" ? "object-contain p-4" : "object-cover";

    return (
        <div className="w-full">
            {!editing ? (
                <div className={`relative w-full overflow-hidden rounded-xl ${fit === "contain" ? "border border-dashed border-gray-300 bg-gray-50" : ""} ${heightClass}`}>
                    {src ? (
                        <img src={src} alt={alt} className={`h-full w-full ${fitClass}`} />
                    ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gray-100 text-gray-400">
                            No image set
                        </div>
                    )}
                    <button
                        type="button"
                        onClick={() => setEditing(true)}
                        className="absolute right-3 top-3 z-10 rounded-full bg-white p-2.5 text-gray-700 shadow-md transition hover:scale-105 hover:bg-gray-50 hover:text-indigo-600"
                        aria-label={`Edit ${alt}`}
                        title="Edit image"
                    >
                        <Pencil size={16} />
                    </button>
                </div>
            ) : (
                <div className="space-y-3 rounded-xl border border-gray-200 bg-white p-3 shadow-md">
                    <ImageDropzone
                        preview={preview || src}
                        onFile={handleFile}
                        error={error && !file ? error : ""}
                        heightClass={heightClass}
                        fit={fit}
                        emptyLabel="Click or drag to choose an image"
                    />

                    <p className="text-xs text-gray-400">Max file size: {MAX_IMAGE_SIZE_LABEL}</p>

                    {error && <ErrorBox message={error} />}

                    {file && (
                        <div className="flex items-center gap-2 rounded-lg border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-700">
                            <ImageIcon size={16} className="shrink-0 text-indigo-500" />
                            <span className="truncate">{file.name}</span>
                            <span className="shrink-0 text-gray-400">({formatBytes(file.size)})</span>
                        </div>
                    )}

                    <div className="flex items-center justify-end gap-2">
                        <button
                            type="button"
                            onClick={reset}
                            disabled={saving}
                            className="inline-flex items-center gap-1.5 rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-600 hover:bg-gray-50"
                        >
                            <X size={16} /> Cancel
                        </button>
                        <button
                            type="button"
                            onClick={save}
                            disabled={!file || saving}
                            className="inline-flex items-center gap-1.5 rounded-lg bg-indigo-600 px-3 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
                        >
                            <Check size={16} /> {saving ? "Saving..." : "Save"}
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

// ── Add / Edit modal ──
function HeroForm({ hero, onClose, onSaved }) {
    const [image, setImage] = useState(null);
    const [preview, setPreview] = useState(null);
    const [imageError, setImageError] = useState("");
    const [icons, setIcons] = useState([newIcon()]);
    const [errors, setErrors] = useState({});
    const [saving, setSaving] = useState(false);
    const editing = Boolean(hero);

    useEffect(() => {
        setImage(null);
        setImageError("");
        setPreview(hero?.image ? `${imgurl}/${hero.image}` : null);
        setIcons(
            hero?.icons?.length
                ? hero.icons.map((icon) => ({
                      id: icon.id,
                      icon_name: icon.icon_name || "",
                      link: icon.link || "",
                      icon: null,
                      preview: `${imgurl}/${icon.icon}`,
                      error: "",
                  }))
                : [newIcon()],
        );
        setErrors({});
    }, [hero]);

    const updateIcon = (index, values) =>
        setIcons((current) =>
            current.map((icon, i) => (i === index ? { ...icon, ...values } : icon)),
        );
    const removeIcon = (index) =>
        setIcons((current) =>
            current.length === 1 ? [newIcon()] : current.filter((_, i) => i !== index),
        );

    const handleHeroImage = (file) => {
        const validationError = validateImage(file);
        if (validationError) {
            setImageError(validationError);
            return;
        }
        setImageError("");
        setImage(file);
        setPreview(URL.createObjectURL(file));
    };

    const handleIconImage = (index, file) => {
        const validationError = validateImage(file);
        if (validationError) {
            updateIcon(index, { error: validationError });
            return;
        }
        updateIcon(index, { icon: file, preview: URL.createObjectURL(file), error: "" });
    };

    const submit = async (event) => {
        event.preventDefault();
        setSaving(true);
        setErrors({});
        const data = new FormData();
        if (image) data.append("image", image);
        if (editing) {
            data.append("_method", "PUT");
            data.append("sync_icons", "1");
        }
        icons
            .filter((icon) => icon.id || icon.icon_name || icon.icon)
            .forEach((icon, index) => {
                if (icon.id) data.append(`icons[${index}][id]`, icon.id);
                data.append(`icons[${index}][icon_name]`, icon.icon_name);
                data.append(`icons[${index}][link]`, icon.link || "");
                if (icon.icon instanceof File)
                    data.append(`icons[${index}][icon]`, icon.icon);
            });
        try {
            const response = editing
                ? await axios.post(route("ourheroes.update", { id: hero.id }), data, {
                      headers: { "Content-Type": "multipart/form-data" },
                  })
                : await axios.post(route("ourheroes.store"), data, {
                      headers: { "Content-Type": "multipart/form-data" },
                  });
            onSaved(response.data.data);
            onClose();
        } catch (error) {
            setErrors(
                error.response?.data?.errors || {
                    general: error.response?.data?.message || "Unable to save the hero.",
                },
            );
        } finally {
            setSaving(false);
        }
    };

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4">
            <form
                onSubmit={submit}
                className="flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden rounded-2xl bg-white shadow-2xl"
            >
                {/* Header */}
                <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4 sm:px-7">
                    <div>
                        <h2 className="text-xl font-bold text-gray-900">
                            {editing ? "Edit Hero" : "Add Hero"}
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Add up to {MAX_ICONS} icon images and labels.
                        </p>
                    </div>
                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-full p-2 text-gray-500 hover:bg-gray-100"
                        aria-label="Close"
                    >
                        <X size={20} />
                    </button>
                </div>

                {/* Scrollable body */}
                <div className="flex-1 space-y-6 overflow-y-auto p-5 sm:p-7">
                    {errors.general && (
                        <p className="rounded-lg bg-red-50 p-3 text-sm text-red-600">{errors.general}</p>
                    )}

                    <div>
                        <label className="mb-2 block text-sm font-semibold text-gray-700">Hero image</label>
                        <ImageDropzone
                            preview={preview}
                            onFile={handleHeroImage}
                            error={imageError || (errors.image ? errors.image[0] : "")}
                            heightClass="h-64 sm:h-80"
                            emptyLabel="Click or drag to choose hero image"
                        />
                        {(imageError || errors.image) && (
                            <div className="mt-2">
                                <ErrorBox message={imageError || errors.image[0]} />
                            </div>
                        )}
                    </div>

                    <div>
                        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                            <div>
                                <h3 className="font-semibold text-gray-800">Icons</h3>
                                <p className="text-sm text-gray-500">Each icon is an image with its name.</p>
                            </div>
                            {icons.length < MAX_ICONS && (
                                <button
                                    type="button"
                                    onClick={() => setIcons((current) => [...current, newIcon()])}
                                    className="inline-flex items-center gap-2 rounded-lg border border-indigo-600 px-3 py-2 text-sm font-medium text-indigo-600 hover:bg-indigo-50"
                                >
                                    <Plus size={16} /> Add icon
                                </button>
                            )}
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            {icons.map((icon, index) => {
                                const serverError =
                                    errors[`icons.${index}.icon`]?.[0] ||
                                    errors[`icons.${index}.icon_name`]?.[0] ||
                                    errors[`icons.${index}.link`]?.[0];
                                return (
                                    <div
                                        key={icon.id || index}
                                        className="space-y-3 rounded-xl border border-gray-200 p-4"
                                    >
                                        <div className="flex items-center justify-between">
                                            <span className="text-sm font-semibold text-gray-700">
                                                Icon {index + 1}
                                            </span>
                                            <button
                                                type="button"
                                                onClick={() => removeIcon(index)}
                                                className="rounded-full p-1.5 text-red-500 hover:bg-red-50"
                                                aria-label="Remove icon"
                                            >
                                                <Trash2 size={16} />
                                            </button>
                                        </div>

                                        <ImageDropzone
                                            preview={icon.preview}
                                            onFile={(file) => handleIconImage(index, file)}
                                            error={icon.error}
                                            heightClass="h-40"
                                            fit="contain"
                                            emptyLabel="Choose icon image"
                                        />
                                        {icon.error && <ErrorBox message={icon.error} />}

                                        <input
                                            value={icon.icon_name}
                                            onChange={(event) => updateIcon(index, { icon_name: event.target.value })}
                                            placeholder="Icon name"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        />
                                        <input
                                            type="url"
                                            value={icon.link}
                                            onChange={(event) => updateIcon(index, { link: event.target.value })}
                                            placeholder="Link (optional)"
                                            className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none focus:ring-1 focus:ring-indigo-500"
                                        />
                                        {serverError && <ErrorBox message={serverError} />}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <div className="flex justify-end gap-3 border-t border-gray-200 px-5 py-4 sm:px-7">
                    <button
                        type="button"
                        onClick={onClose}
                        disabled={saving}
                        className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50"
                    >
                        Cancel
                    </button>
                    <button
                        type="submit"
                        disabled={saving}
                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-60"
                    >
                        {saving ? "Saving..." : editing ? "Save changes" : "Create hero"}
                    </button>
                </div>
            </form>
        </div>
    );
}

// ── One icon card (bigger, with full image editor) ──
const IconItem = ({ item, index, onImageSave, onNameSave, onLinkSave }) => (
    <div className="flex flex-col gap-4 rounded-xl border border-gray-200 bg-white p-4 shadow-sm">
        <p className="text-xs font-semibold uppercase tracking-wide text-gray-400">
            Icon {index + 1}
        </p>

        <EditableImage
            src={item.icon ? `${imgurl}/${item.icon}` : null}
            alt={`${item.icon_name || "Icon"} image`}
            heightClass="h-44"
            fit="contain"
            onSave={onImageSave}
        />

        <div className="space-y-3">
            <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Name</p>
                <EditableText
                    value={item.icon_name}
                    placeholder="Icon name"
                    className="font-semibold"
                    onSave={onNameSave}
                />
            </div>
            <div>
                <p className="mb-1 text-[11px] font-semibold uppercase tracking-wide text-gray-400">Link</p>
                <EditableText
                    value={item.link}
                    placeholder="Link (optional)"
                    type="url"
                    onSave={onLinkSave}
                />
            </div>
        </div>
    </div>
);

// ── Hero card ──
const HeroPreview = ({ hero, onUpdate, onDelete }) => {
    const navItems = hero.icons || [];

    return (
        <section className="w-full overflow-hidden rounded-2xl">
            <div className="p-4 sm:p-6">
                {/* <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="font-semibold text-gray-800">Hero image</h3>
                    <button
                        type="button"
                        onClick={onDelete}
                        className="inline-flex items-center gap-2 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
                    >
                        <Trash2 size={16} /> Delete
                    </button>
                </div> */}

                <EditableImage
                    src={hero.image ? `${imgurl}/${hero.image}` : null}
                    alt="Hero image"
                    heightClass="h-64 sm:h-96"
                    fit="cover"
                    onSave={(image) => onUpdate({ image })}
                />
            </div>

            <div className="border-t border-gray-100 p-4 sm:p-6">
                <h3 className="mb-4 font-semibold text-gray-800">
                    Icons ({navItems.length}/{MAX_ICONS})
                </h3>
                {navItems.length === 0 ? (
                    <p className="text-sm text-gray-500">No icons added.</p>
                ) : (
                    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">
                        {navItems.map((item, index) => (
                            <IconItem
                                key={item.id || index}
                                item={item}
                                index={index}
                                onImageSave={(icon) => onUpdate({ iconId: item.id, icon })}
                                onNameSave={(icon_name) => onUpdate({ iconId: item.id, icon_name })}
                                onLinkSave={(link) => onUpdate({ iconId: item.id, link })}
                            />
                        ))}
                    </div>
                )}
            </div>
        </section>
    );
};

const Hero = ({ className = "" }) => {
    const [heroes, setHeroes] = useState([]);
    const [loading, setLoading] = useState(true);
    const [formHero, setFormHero] = useState(undefined);

    const fetchHeroes = async () => {
        setLoading(true);
        try {
            const response = await axios.get(route("ourheroes.index"));
            setHeroes(response.data.data || []);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchHeroes();
    }, []);

    const saveHero = (savedHero) =>
        setHeroes((current) =>
            current.some((hero) => hero.id === savedHero.id)
                ? current.map((hero) => (hero.id === savedHero.id ? savedHero : hero))
                : [savedHero, ...current],
        );

    // Errors are thrown so the inline editors can show them.
    const saveIndividualChange = async (hero, change) => {
        const data = new FormData();
        data.append("_method", "PUT");
        data.append("sync_icons", "1");
        if (change.image) data.append("image", change.image);

        (hero.icons || []).forEach((icon, index) => {
            const updatedIcon = icon.id === change.iconId ? { ...icon, ...change } : icon;
            data.append(`icons[${index}][id]`, updatedIcon.id);
            data.append(`icons[${index}][icon_name]`, updatedIcon.icon_name || "");
            data.append(`icons[${index}][link]`, updatedIcon.link || "");
            if (updatedIcon.icon instanceof File)
                data.append(`icons[${index}][icon]`, updatedIcon.icon);
        });

        const response = await axios.post(
            route("ourheroes.update", { id: hero.id }),
            data,
            { headers: { "Content-Type": "multipart/form-data" } },
        );
        saveHero(response.data.data);
    };

    const deleteHero = async (id) => {
        if (!window.confirm("Delete this hero and its icons?")) return;
        await axios.delete(route("ourheroes.destroy", { id }));
        setHeroes((current) => current.filter((hero) => hero.id !== id));
    };

    return (
        <>
            <section className={`w-full ${className}`}>
                <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-900">Hero Management</h2>
                    </div>
                    {!loading && heroes.length === 0 && (
                        <button
                            onClick={() => setFormHero(null)}
                            className="inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-4 py-2.5 font-medium text-white hover:bg-indigo-700"
                        >
                            <Plus size={18} /> Add Hero
                        </button>
                    )}
                </div>
                {loading ? (
                    <div className="py-16 text-center text-gray-500">Loading heroes...</div>
                ) : heroes.length === 0 ? (
                    <div className="rounded-2xl border-2 border-dashed border-gray-200 py-16 text-center text-gray-500">
                        No hero has been added yet.
                    </div>
                ) : (
                    <div className="grid gap-6">
                        {heroes.map((hero) => (
                            <HeroPreview
                                key={hero.id}
                                hero={hero}
                                onUpdate={(change) => saveIndividualChange(hero, change)}
                                onDelete={() => deleteHero(hero.id)}
                            />
                        ))}
                    </div>
                )}
            </section>
            {formHero !== undefined && (
                <HeroForm
                    hero={formHero}
                    onClose={() => setFormHero(undefined)}
                    onSaved={saveHero}
                />
            )}
        </>
    );
};

export default Hero;

