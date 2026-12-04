import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Plus, Trash2, Eye, Edit } from "lucide-react";
import AddExperienceForm from "@/AddFormComponents/AddExperienceForm";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import ExperiencePopup from "../PopUpDetails/ExperiencePopup";
import EditExperienceForm from "@/EditFormComponents/EditExperienceForm";

// Yes / No toggle used inside the table. Saves immediately on click.
const YesNoToggle = ({ value, onToggle }) => {
    const [busy, setBusy] = useState(false);

    const handleChange = async (e) => {
        const next = e.target.checked ? "Yes" : "No";
        try {
            setBusy(true);
            await onToggle(next);
        } finally {
            setBusy(false);
        }
    };

    return (
        <label
            className={`relative inline-flex items-center ${
                busy ? "cursor-wait opacity-60" : "cursor-pointer"
            }`}
        >
            <input
                className="sr-only peer"
                type="checkbox"
                checked={value === "Yes"}
                disabled={busy}
                onChange={handleChange}
            />
            <div className="peer rounded-full outline-none duration-100 after:duration-500 w-14 h-7 bg-blue-300 peer-focus:outline-none peer-focus:ring-2 peer-focus:ring-blue-500 after:content-['No'] after:absolute after:outline-none after:rounded-full after:h-5 after:w-5 after:bg-white after:top-1 after:left-1 after:flex after:justify-center after:items-center after:text-sky-800 after:font-bold after:text-[9px] peer-checked:after:translate-x-7 peer-checked:after:content-['Yes'] peer-checked:after:border-white"></div>
        </label>
    );
};

const Experience = () => {
    const [allExperiences, setAllExperiences] = useState([]);
    const [editingExperience, setEditingExperience] = useState(null);
    const [viewingExperience, setViewingExperience] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [loading, setLoading] = useState(true);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Single source of truth for fetching
    const fetchExperiences = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axios.get(route("ourexperiences.index"));
            setAllExperiences(response.data.data);
        } catch (error) {
            console.error("fetching error ", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchExperiences();
    }, [fetchExperiences]);

    // Delete experience
    const handleDelete = async (id) => {
        if (
            !window.confirm(
                "Are you sure you want to delete this experience?",
            )
        ) {
            return;
        }
        try {
            await axios.delete(route("ourexperiences.destroy", { id }));
            await fetchExperiences();
        } catch (error) {
            console.log(error);
        }
    };

    const handleView = (experience) => setViewingExperience(experience);

    const handleEdit = (experience) => {
        setEditingExperience(experience);
        setShowEditForm(true);
    };

    // Update — returns server response, does NOT trigger reload.
    // Route is PUT, but multipart/form-data needs a real POST, so spoof the method.
    const handleUpdate = async (formData, id) => {
        formData.append("_method", "PUT");
        const response = await axios.post(
            route("ourexperiences.update", { id }),
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            },
        );
        return response.data;
    };

    // Quick toggle from the table (is_bar / is_roof_top).
    // Updates the row instantly, then reverts if the server rejects it.
    const handleQuickToggle = useCallback(async (id, field, value) => {
        let previous;

        setAllExperiences((prev) =>
            prev.map((item) => {
                if (item.id === id) {
                    previous = item[field];
                    return { ...item, [field]: value };
                }
                return item;
            }),
        );

        try {
            await axios.put(route("ourexperiences.update", { id }), {
                [field]: value,
            });
        } catch (error) {
            console.log("Error updating " + field, error);
            setAllExperiences((prev) =>
                prev.map((item) =>
                    item.id === id ? { ...item, [field]: previous } : item,
                ),
            );
            window.alert("Could not update. Please try again.");
        }
    }, []);

    // Refresh callback — invoked AFTER success by either form
    const refreshExperiences = useCallback(async () => {
        await fetchExperiences();
    }, [fetchExperiences]);

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            {
                Header: "Image",
                // Hero image first, then the first gallery image as fallback
                accessor: (row) =>
                    row.hero_image || row.images?.[0]?.image || null,
                id: "thumbnail",
                disableSortBy: true,
                Cell: ({ value, row }) =>
                    value ? (
                        <img
                            src={`${imgurl}/${value}`}
                            alt={row.original.title}
                            className="w-14 h-14 object-cover rounded-lg"
                        />
                    ) : (
                        <div className="w-14 h-14 bg-gray-100 rounded-lg" />
                    ),
            },
            {
                Header: "Title",
                accessor: "title",
                Cell: ({ value, row }) => (
                    <div>
                        <div className="font-medium text-gray-800">{value}</div>
                        <div className="text-xs text-gray-500">
                            {row.original.slug}
                        </div>
                    </div>
                ),
            },
            { Header: "Category", accessor: "category" },
            { Header: "Capacity", accessor: "capacity" },
            {
                Header: "Is Bar",
                accessor: "is_bar",
                Cell: ({ value, row }) => (
                    <YesNoToggle
                        value={value}
                        onToggle={(next) =>
                            handleQuickToggle(row.original.id, "is_bar", next)
                        }
                    />
                ),
            },
            {
                Header: "Is Roof Top",
                accessor: "is_roof_top",
                Cell: ({ value, row }) => (
                    <YesNoToggle
                        value={value}
                        onToggle={(next) =>
                            handleQuickToggle(
                                row.original.id,
                                "is_roof_top",
                                next,
                            )
                        }
                    />
                ),
            },
            {
                Header: "Actions",
                id: "actions",
                disableSortBy: true,
                Cell: ({ row }) => (
                    <div className="flex gap-2">
                        <button
                            onClick={() => handleView(row.original)}
                            className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition"
                            title="View details"
                        >
                            <Eye size={16} />
                        </button>
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
                            title="Edit experience"
                        >
                            <Edit size={16} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                            title="Delete experience"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ),
            },
        ],
        [imgurl, handleQuickToggle],
    );

    return (
        <AdminWrapper>
            <div className="mb-2 flex justify-between items-center">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
                    Recreation Management
                </h1>
                <button
                    onClick={() => setShowAddForm(true)}
                    className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                >
                    <Plus size={18} />
                    <span>Create</span>
                </button>
            </div>

            <MyTable
                columns={columns}
                data={allExperiences}
                isLoading={loading}
                emptyMessage="No Recreation found."
            />

            <AddExperienceForm
                showForm={showAddForm}
                setShowForm={setShowAddForm}
                onSuccess={refreshExperiences}
            />

            <EditExperienceForm
                showForm={showEditForm}
                setShowForm={setShowEditForm}
                editingExperience={editingExperience}
                setEditingExperience={setEditingExperience}
                handleUpdate={handleUpdate}
                onSuccess={refreshExperiences}
            />

            <ExperiencePopup
                experience={viewingExperience}
                onClose={() => setViewingExperience(null)}
            />
        </AdminWrapper>
    );
};

export default Experience;

// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { Plus, Trash2, Eye, Edit } from "lucide-react";
// import AddExperienceForm from "@/AddFormComponents/AddExperienceForm";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import ExperiencePopup from "../PopUpDetails/ExperiencePopup";
// import EditExperienceForm from "@/EditFormComponents/EditExperienceForm";

// const Experience = () => {
//     const [allExperiences, setAllExperiences] = useState([]);
//     const [editingExperience, setEditingExperience] = useState(null);
//     const [viewingExperience, setViewingExperience] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
//     const [loading, setLoading] = useState(true);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     // Single source of truth for fetching
//     const fetchExperiences = useCallback(async () => {
//         try {
//             setLoading(true);
//             const response = await axios.get(route("ourexperiences.index"));
//             setAllExperiences(response.data.data);
//         } catch (error) {
//             console.error("fetching error ", error);
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchExperiences();
//     }, [fetchExperiences]);

//     // Delete experience
//     const handleDelete = async (id) => {
//         if (
//             !window.confirm(
//                 "Are you sure you want to delete this experience?",
//             )
//         ) {
//             return;
//         }
//         try {
//             await axios.delete(route("ourexperiences.destroy", { id }));
//             await fetchExperiences();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleView = (experience) => setViewingExperience(experience);

//     const handleEdit = (experience) => {
//         setEditingExperience(experience);
//         setShowEditForm(true);
//     };

//     // Update — returns server response, does NOT trigger reload.
//     // Route is PUT, but multipart/form-data needs a real POST, so spoof the method.
//     const handleUpdate = async (formData, id) => {
//         formData.append("_method", "PUT");
//         const response = await axios.post(
//             route("ourexperiences.update", { id }),
//             formData,
//             {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             },
//         );
//         return response.data;
//     };

//     // Refresh callback — invoked AFTER success by either form
//     const refreshExperiences = useCallback(async () => {
//         await fetchExperiences();
//     }, [fetchExperiences]);

//     const columns = useMemo(
//         () => [
//             {
//                 Header: "ID",
//                 accessor: (row, i) => i + 1,
//                 id: "rowIndex",
//             },
//             {
//                 Header: "Image",
//                 // Hero image first, then the first gallery image as fallback
//                 accessor: (row) =>
//                     row.hero_image || row.images?.[0]?.image || null,
//                 id: "thumbnail",
//                 disableSortBy: true,
//                 Cell: ({ value, row }) =>
//                     value ? (
//                         <img
//                             src={`${imgurl}/${value}`}
//                             alt={row.original.title}
//                             className="w-14 h-14 object-cover rounded-lg"
//                         />
//                     ) : (
//                         <div className="w-14 h-14 bg-gray-100 rounded-lg" />
//                     ),
//             },
//             {
//                 Header: "Title",
//                 accessor: "title",
//                 Cell: ({ value, row }) => (
//                     <div>
//                         <div className="font-medium text-gray-800">{value}</div>
//                         <div className="text-xs text-gray-500">
//                             {row.original.slug}
//                         </div>
//                     </div>
//                 ),
//             },
//             { Header: "Category", accessor: "category" },
//             { Header: "Capacity", accessor: "capacity" },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex gap-2">
//                         <button
//                             onClick={() => handleView(row.original)}
//                             className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition"
//                             title="View details"
//                         >
//                             <Eye size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
//                             title="Edit experience"
//                         >
//                             <Edit size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
//                             title="Delete experience"
//                         >
//                             <Trash2 size={16} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [imgurl],
//     );

//     return (
//         <AdminWrapper>
//             <div className="mb-2 flex justify-between items-center">
//                 <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
//                     Recreation Management
//                 </h1>
//                 <button
//                     onClick={() => setShowAddForm(true)}
//                     className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                 >
//                     <Plus size={18} />
//                     <span>Create</span>
//                 </button>
//             </div>

//             <MyTable
//                 columns={columns}
//                 data={allExperiences}
//                 isLoading={loading}
//                 emptyMessage="No Recreation found."
//             />

//             <AddExperienceForm
//                 showForm={showAddForm}
//                 setShowForm={setShowAddForm}
//                 onSuccess={refreshExperiences}
//             />

//             <EditExperienceForm
//                 showForm={showEditForm}
//                 setShowForm={setShowEditForm}
//                 editingExperience={editingExperience}
//                 setEditingExperience={setEditingExperience}
//                 handleUpdate={handleUpdate}
//                 onSuccess={refreshExperiences}
//             />

//             <ExperiencePopup
//                 experience={viewingExperience}
//                 onClose={() => setViewingExperience(null)}
//             />
//         </AdminWrapper>
//     );
// };

// export default Experience;


// import React, { useCallback, useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { Plus, Trash2, Eye, Edit } from "lucide-react";
// import AddExperienceForm from "@/AddFormComponents/AddExperienceForm";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import ExperiencePopup from "../PopUpDetails/ExperiencePopup";
// import EditExperienceForm from "@/EditFormComponents/EditExperienceForm";

// const Experience = () => {
//     const [allExperiences, setAllExperiences] = useState([]);
//     const [editingExperience, setEditingExperience] = useState(null);
//     const [viewingExperience, setViewingExperience] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
//     const [loading, setLoading] = useState(true);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     // Single source of truth for fetching
//     const fetchExperiences = useCallback(async () => {
//         try {
//             setLoading(true);
//             const response = await axios.get(route("ourexperiences.index"));
//             setAllExperiences(response.data.data);
//         } catch (error) {
//             console.error("fetching error ", error);
//         } finally {
//             setLoading(false);
//         }
//     }, []);

//     useEffect(() => {
//         fetchExperiences();
//     }, [fetchExperiences]);

//     // Delete experience
//     const handleDelete = async (id) => {
//         if (
//             !window.confirm(
//                 "Are you sure you want to delete this experience?",
//             )
//         ) {
//             return;
//         }
//         try {
//             await axios.delete(route("ourexperiences.destroy", { id }));
//             await fetchExperiences();
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleView = (experience) => setViewingExperience(experience);

//     const handleEdit = (experience) => {
//         setEditingExperience(experience);
//         setShowEditForm(true);
//     };

//     // Update — returns server response, does NOT trigger reload.
//     // Route is PUT, but multipart/form-data needs a real POST, so spoof the method.
//     const handleUpdate = async (formData, id) => {
//         formData.append("_method", "PUT");
//         const response = await axios.post(
//             route("ourexperiences.update", { id }),
//             formData,
//             {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             },
//         );
//         return response.data;
//     };

//     // Refresh callback — invoked AFTER success by either form
//     const refreshExperiences = useCallback(async () => {
//         await fetchExperiences();
//     }, [fetchExperiences]);

//     const columns = useMemo(
//         () => [
//             {
//                 Header: "ID",
//                 accessor: (row, i) => i + 1,
//                 id: "rowIndex",
//             },
//             {
//                 Header: "Image",
//                 accessor: "image",
//                 disableSortBy: true,
//                 Cell: ({ value, row }) =>
//                     value ? (
//                         <img
//                             src={`${imgurl}/${value}`}
//                             alt={row.original.title}
//                             className="w-14 h-14 object-cover rounded-lg"
//                         />
//                     ) : (
//                         <div className="w-14 h-14 bg-gray-100 rounded-lg" />
//                     ),
//             },
//             {
//                 Header: "Title",
//                 accessor: "title",
//                 Cell: ({ value, row }) => (
//                     <div>
//                         <div className="font-medium text-gray-800">{value}</div>
//                         <div className="text-xs text-gray-500">
//                             {row.original.slug}
//                         </div>
//                     </div>
//                 ),
//             },
//             { Header: "Category", accessor: "category" },
//             // { Header: "Price", accessor: "price" },
//             // { Header: "Duration", accessor: "duration" },
//             { Header: "Capacity", accessor: "capacity" },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex gap-2">
//                         <button
//                             onClick={() => handleView(row.original)}
//                             className="p-2 text-emerald-600 hover:bg-emerald-50 rounded-full transition"
//                             title="View details"
//                         >
//                             <Eye size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
//                             title="Edit experience"
//                         >
//                             <Edit size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
//                             title="Delete experience"
//                         >
//                             <Trash2 size={16} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [imgurl],
//     );

//     return (
//         <AdminWrapper>
//             <div className="mb-2 flex justify-between items-center">
//                 <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
//                     Recreation Management
//                 </h1>
//                 <button
//                     onClick={() => setShowAddForm(true)}
//                     className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                 >
//                     <Plus size={18} />
//                     <span>Create</span>
//                 </button>
//             </div>

//             <MyTable
//                 columns={columns}
//                 data={allExperiences}
//                 isLoading={loading}
//                 emptyMessage="No Recreation found."
//             />

//             <AddExperienceForm
//                 showForm={showAddForm}
//                 setShowForm={setShowAddForm}
//                 onSuccess={refreshExperiences}
//             />

//             <EditExperienceForm
//                 showForm={showEditForm}
//                 setShowForm={setShowEditForm}
//                 editingExperience={editingExperience}
//                 setEditingExperience={setEditingExperience}
//                 handleUpdate={handleUpdate}
//                 onSuccess={refreshExperiences}
//             />

//             <ExperiencePopup
//                 experience={viewingExperience}
//                 onClose={() => setViewingExperience(null)}
//             />
//         </AdminWrapper>
//     );
// };

// export default Experience;
