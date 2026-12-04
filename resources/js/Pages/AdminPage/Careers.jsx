// import React, { useState, useEffect, useMemo } from "react";
// import axios from "axios";
// import { Plus, Pencil, Trash2, Eye, Edit } from "lucide-react";
// import AddCareersForm from "@/AddFormComponents/AddCareersForm";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import CareerPopup from "../PopUpDetails/CareerPopup";

// const Careers = () => {
//     const [allCareers, setAllCareers] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingCareer, setEditingCareer] = useState(null);
//     const [viewingCareer, setViewingCareer] = useState(null);
//     const [showForm, setShowForm] = useState(false);
//     const [loading, setLoading] = useState(true);

//     // Fetch careers
//     useEffect(() => {
//         const fetchCareers = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourcareers.index"));
//                 setAllCareers(response.data.data || []);
//             } catch (error) {
//                 console.error("Error fetching careers", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchCareers();
//     }, [reloadTrigger]);

//     // Delete career
//     const handleDelete = async (id) => {
//         if (!window.confirm("Are you sure you want to delete this career?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourcareers.destroy", { id }));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.error("Error deleting career", error);
//         }
//     };

//     // View career details (popup)
//     const handleView = (career) => {
//         setViewingCareer(career);
//     };

//     // Start editing
//     const handleEdit = (career) => {
//         setEditingCareer(career);
//         setShowForm(true);
//     };

//     // Update career
//     const handleUpdate = async (payload, id) => {
//         try {
//             const response = await axios.put(
//                 route("ourcareers.update", { id }),
//                 payload,
//             );
//             setReloadTrigger((prev) => !prev);
//             return response.data;
//         } catch (error) {
//             console.error("Error updating career", error);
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
//                 Header: "Title",
//                 accessor: "title",
//                 Cell: ({ value }) => (
//                     <span className="font-medium text-gray-800">{value}</span>
//                 ),
//             },
//             { Header: "Category", accessor: "category" },
//             { Header: "Location", accessor: "location" },
//             { Header: "Type", accessor: "type" },
//             { Header: "Experience", accessor: "experience" },
//             {
//                 Header: "Salary",
//                 accessor: "salary",
//                 Cell: ({ value }) => value || "-",
//             },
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
//                             title="Edit career"
//                         >
//                             <Edit size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
//                             title="Delete career"
//                         >
//                             <Trash2 size={16} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [],
//     );

//     return (
//         <AdminWrapper>
//             <div className="mb-2 flex justify-between items-center">
//                 <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
//                     Career Management
//                 </h1>
//                 <button
//                     onClick={() => {
//                         setEditingCareer(null);
//                         setShowForm(true);
//                     }}
//                     className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                 >
//                     <Plus size={18} />
//                     <span>Create</span>
//                 </button>
//             </div>

//             <MyTable
//                 columns={columns}
//                 data={allCareers}
//                 isLoading={loading}
//                 emptyMessage="No careers found."
//             />

//             <AddCareersForm
//                 showForm={showForm}
//                 setShowForm={setShowForm}
//                 setReloadTrigger={setReloadTrigger}
//                 editingCareer={editingCareer}
//                 setEditingCareer={setEditingCareer}
//                 handleUpdate={handleUpdate}
//             />

//             <CareerPopup
//                 career={viewingCareer}
//                 onClose={() => setViewingCareer(null)}
//             />
//         </AdminWrapper>
//     );
// };

// export default Careers;


import React, { useState, useEffect, useMemo, useCallback } from "react";
import axios from "axios";
import { Plus, Trash2, Eye, Edit } from "lucide-react";
import AddCareersForm from "@/AddFormComponents/AddCareersForm";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import CareerPopup from "../PopUpDetails/CareerPopup";
import EditCareersForm from "@/EditFormComponents/EditCareersForm";

const Careers = () => {
    const [allCareers, setAllCareers] = useState([]);
    const [editingCareer, setEditingCareer] = useState(null);
    const [viewingCareer, setViewingCareer] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [loading, setLoading] = useState(true);

    // Single source of truth for fetching
    const fetchCareers = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axios.get(route("ourcareers.index"));
            setAllCareers(response.data.data || []);
        } catch (error) {
            console.error("Error fetching careers", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchCareers();
    }, [fetchCareers]);

    // Delete career
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this career?")) {
            return;
        }
        try {
            await axios.delete(route("ourcareers.destroy", { id }));
            await fetchCareers(); // refresh directly
        } catch (error) {
            console.error("Error deleting career", error);
        }
    };

    const handleView = (career) => setViewingCareer(career);

    const handleEdit = (career) => {
        setEditingCareer(career);
        setShowEditForm(true);
    };

    // Update career — returns the server response, does NOT trigger reload
    const handleUpdate = async (payload, id) => {
        const response = await axios.put(
            route("ourcareers.update", { id }),
            payload,
        );
        return response.data;
    };

    // Refresh callback passed to both forms — called AFTER success
    const refreshCareers = useCallback(async () => {
        await fetchCareers();
    }, [fetchCareers]);

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            {
                Header: "Title",
                accessor: "title",
                Cell: ({ value }) => (
                    <span className="font-medium text-gray-800">{value}</span>
                ),
            },
            { Header: "Category", accessor: "category" },
            { Header: "Location", accessor: "location" },
            { Header: "Type", accessor: "type" },
            { Header: "Experience", accessor: "experience" },
            {
                Header: "Salary",
                accessor: "salary",
                Cell: ({ value }) => value || "-",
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
                            title="Edit career"
                        >
                            <Edit size={16} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                            title="Delete career"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ),
            },
        ],
        [],
    );

    return (
        <AdminWrapper>
            <div className="mb-2 flex justify-between items-center">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
                    Career Management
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
                data={allCareers}
                isLoading={loading}
                emptyMessage="No careers found."
            />

            <AddCareersForm
                showForm={showAddForm}
                setShowForm={setShowAddForm}
                onSuccess={refreshCareers}
            />

            <EditCareersForm
                showForm={showEditForm}
                setShowForm={setShowEditForm}
                editingCareer={editingCareer}
                setEditingCareer={setEditingCareer}
                handleUpdate={handleUpdate}
                onSuccess={refreshCareers}
            />

            <CareerPopup
                career={viewingCareer}
                onClose={() => setViewingCareer(null)}
            />
        </AdminWrapper>
    );
};

export default Careers;
