import React, { useState, useMemo, useEffect } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import axios from "axios";
import AddFacilityForm from "@/AddFormComponents/AddFacilityForm";
import EditFacilityForm from "@/EditFormComponents/EditFacilityForm";
import FacilityPopup from "../PopUpDetails/FacilityPopup";


// Put this above the component
const stripHtml = (html) =>
    (html || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

const Facility = () => {
    const [allFacility, setAllFacility] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingFacility, setEditingFacility] = useState(null);
    const [viewingFacility, setViewingFacility] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    useEffect(() => {
        const fetchFacility = async () => {
            try {
                setLoading(true);
                const response = await axios.get(route("ourfacility.index"));
                setAllFacility(response.data);
            } catch (error) {
                console.error("fetching error ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchFacility();
    }, [reloadTrigger]);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this facility?")) {
            return;
        }

        try {
            await axios.delete(route("ourfacility.destroy", id));
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.log("Delete error:", error);
        }
    };

    // View facility details (popup)
    const handleView = (facility) => {
        setViewingFacility(facility);
    };

    const handleEdit = (facility) => {
        setEditingFacility(facility);
        setShowEditForm(true);
    };

    const handleCreate = async (formData) => {
        try {
            await axios.post(route("ourfacility.store"), formData, {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            });
            setReloadTrigger((prev) => !prev);
            return { success: true };
        } catch (error) {
            console.log("Error creating facility", error);
            throw error;
        }
    };

    const handleUpdate = async (formData, id) => {
        try {
            formData.append("_method", "PUT");
            const response = await axios.post(
                route("ourfacility.update", id),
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
            console.log("Error updating facility", error);
            throw error;
        }
    };

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            {
                Header: "Image",
                accessor: "image",
                disableSortBy: true,
                Cell: ({ value }) =>
                    value ? (
                        <div className="w-16 h-16 overflow-hidden rounded-md">
                            <img
                                src={`${imgurl}/${value}`}
                                alt="Facility"
                                className="w-full h-full object-cover"
                            />
                        </div>
                    ) : (
                        <div className="w-16 h-16 rounded-md bg-gray-100" />
                    ),
            },
            { Header: "Title", accessor: "title" },
            // {
            //     Header: "Description",
            //     accessor: "description",
            //     Cell: ({ value }) => {
            //         const text = value || "";
            //         const maxLength = 50;
            //         const truncatedText =
            //             text.length > maxLength
            //                 ? `${text.slice(0, maxLength)}...`
            //                 : text;

            //         return <span title={text}>{truncatedText || "-"}</span>;
            //     },
            // },
            {
    Header: "Description",
    accessor: "description",
    Cell: ({ value }) => {
        const text = stripHtml(value);
        const maxLength = 50;
        const truncatedText =
            text.length > maxLength ? `${text.slice(0, maxLength)}...` : text;

        return <span title={text}>{truncatedText || "-"}</span>;
    },
},
            {
                Header: "Actions",
                id: "actions",
                disableSortBy: true,
                Cell: ({ row }) => (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => handleView(row.original)}
                            className="text-emerald-600 hover:text-emerald-800 transition-colors"
                            title="View details"
                        >
                            <Eye size={18} />
                        </button>
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="text-blue-600 hover:text-blue-900 transition-colors"
                            title="Edit facility"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Delete facility"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ),
            },
        ],
        [imgurl],
    );

    const resetForms = () => {
        setEditingFacility(null);
        setShowAddForm(false);
        setShowEditForm(false);
    };

    return (
        <AdminWrapper>
            <div className="">
                {/* Header with Add Button */}
                <div className="flex flex-wrap items-center justify-between mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Facility Management
                    </h1>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                    >
                        <Plus size={18} className="hidden md:block" />
                        <span>Create</span>
                    </button>
                </div>

                <AddFacilityForm
                    showForm={showAddForm}
                    setShowForm={setShowAddForm}
                    handleCreate={handleCreate}
                    onSuccess={resetForms}
                />

                <EditFacilityForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingFacility={editingFacility}
                    setEditingFacility={setEditingFacility}
                    handleUpdate={handleUpdate}
                    onSuccess={resetForms}
                />

                <MyTable
                    columns={columns}
                    data={allFacility}
                    isLoading={loading}
                    emptyMessage="No facilities found."
                />

                <FacilityPopup
                    facility={viewingFacility}
                    onClose={() => setViewingFacility(null)}
                />
            </div>
        </AdminWrapper>
    );
};

export default Facility;



// import React, { useState, useMemo, useEffect } from "react";
// import { Plus, Edit, Trash2 } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import axios from "axios";
// import AddFacilityForm from "@/AddFormComponents/AddFacilityForm";
// import EditFacilityForm from "@/EditFormComponents/EditFacilityForm";

// const Facility = () => {
//     const [allFacility, setAllFacility] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingFacility, setEditingFacility] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         const fetchFacility = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourfacility.index"));
//                 setAllFacility(response.data);
//             } catch (error) {
//                 console.error("fetching error ", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchFacility();
//     }, [reloadTrigger]);

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this facility?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourfacility.destroy", id));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Delete error:", error);
//         }
//     };

//     const handleEdit = (facility) => {
//         setEditingFacility(facility);
//         setShowEditForm(true);
//     };

//     const handleCreate = async (formData) => {
//         try {
//             await axios.post(route("ourfacility.store"), formData, {
//                 headers: {
//                     "Content-Type": "multipart/form-data",
//                 },
//             });
//             setReloadTrigger((prev) => !prev);
//             return { success: true };
//         } catch (error) {
//             console.log("Error creating facility", error);
//             throw error;
//         }
//     };

//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourfacility.update", id),
//                 formData,
//                 {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                     },
//                 },
//             );
//             setReloadTrigger((prev) => !prev);
//             return response.data;
//         } catch (error) {
//             console.log("Error updating facility", error);
//             throw error;
//         }
//     };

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
//                 Cell: ({ value }) =>
//                     value ? (
//                         <div className="w-16 h-16 overflow-hidden rounded-md">
//                             <img
//                                 src={`${imgurl}/${value}`}
//                                 alt="Facility"
//                                 className="w-full h-full object-cover"
//                             />
//                         </div>
//                     ) : (
//                         <div className="w-16 h-16 rounded-md bg-gray-100" />
//                     ),
//             },
//             { Header: "Title", accessor: "title" },
//             {
//                 Header: "Description",
//                 accessor: "description",
//                 Cell: ({ value }) => {
//                     const text = value || "";
//                     const maxLength = 50;
//                     const truncatedText =
//                         text.length > maxLength
//                             ? `${text.slice(0, maxLength)}...`
//                             : text;

//                     return <span title={text}>{truncatedText || "-"}</span>;
//                 },
//             },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors"
//                             title="Edit facility"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors"
//                             title="Delete facility"
//                         >
//                             <Trash2 size={18} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [imgurl],
//     );

//     const resetForms = () => {
//         setEditingFacility(null);
//         setShowAddForm(false);
//         setShowEditForm(false);
//     };

//     return (
//         <AdminWrapper>
//             <div className="">
//                 {/* Header with Add Button */}
//                 <div className="flex flex-wrap items-center justify-between mb-2">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Facility Management
//                     </h1>
//                     <button
//                         onClick={() => setShowAddForm(true)}
//                         className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Add Facility</span>
//                     </button>
//                 </div>

//                 <AddFacilityForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     handleCreate={handleCreate}
//                     onSuccess={resetForms}
//                 />

//                 <EditFacilityForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingFacility={editingFacility}
//                     setEditingFacility={setEditingFacility}
//                     handleUpdate={handleUpdate}
//                     onSuccess={resetForms}
//                 />

//                 <MyTable
//                     columns={columns}
//                     data={allFacility}
//                     isLoading={loading}
//                     emptyMessage="No facilities found."
//                 />
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Facility;
