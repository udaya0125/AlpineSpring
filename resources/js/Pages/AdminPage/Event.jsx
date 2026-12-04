// import React, { useEffect, useMemo, useState } from "react";
// import axios from "axios";
// import { Plus, Pencil, Trash2, Eye, Edit } from "lucide-react";
// import AddEventForm from "@/AddFormComponents/AddEventForm";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import EventPopup from "../PopUpDetails/EventPopup";

// const Event = () => {
//     const [allEvents, setAllEvents] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingEvent, setEditingEvent] = useState(null);
//     const [viewingEvent, setViewingEvent] = useState(null);
//     const [showForm, setShowForm] = useState(false);
//     const [loading, setLoading] = useState(true);

//     // Fetch events
//     useEffect(() => {
//         const fetchEvents = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourevents.index"));
//                 setAllEvents(response.data.data || []);
//             } catch (error) {
//                 console.error("fetching error ", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchEvents();
//     }, [reloadTrigger]);

//     // Delete event
//     const handleDelete = async (id) => {
//         if (!window.confirm("Are you sure you want to delete this event?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourevents.destroy", { id }));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     // View event details (popup)
//     const handleView = (event) => {
//         setViewingEvent(event);
//     };

//     // Start editing
//     const handleEdit = (event) => {
//         setEditingEvent(event);
//     };

//     // Update event (FormData with _method spoofing)
//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourevents.update", { id }),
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
//             console.log("Error updating event", error);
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
//                 accessor: "hero_image",
//                 disableSortBy: true,
//                 Cell: ({ value, row }) =>
//                     value ? (
//                         <img
//                             src={`/storage/${value}`}
//                             alt={row.original.title}
//                             className="w-16 h-12 object-cover rounded"
//                         />
//                     ) : (
//                         <div className="w-16 h-12 bg-gray-100 rounded" />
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
//             { Header: "Price", accessor: "price" },
//             {
//                 Header: "Capacity",
//                 accessor: "capacity",
//                 Cell: ({ value }) => value ?? "-",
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
//                             <Eye size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
//                             title="Edit event"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
//                             title="Delete event"
//                         >
//                             <Trash2 size={18} />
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
//                     Event Management
//                 </h1>
//                 <button
//                     onClick={() => {
//                         setEditingEvent(null);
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
//                 data={allEvents}
//                 isLoading={loading}
//                 emptyMessage="No events found."
//             />

//             <AddEventForm
//                 showForm={showForm}
//                 setShowForm={setShowForm}
//                 setReloadTrigger={setReloadTrigger}
//                 editingEvent={editingEvent}
//                 setEditingEvent={setEditingEvent}
//                 handleUpdate={handleUpdate}
//             />

//             <EventPopup
//                 event={viewingEvent}
//                 onClose={() => setViewingEvent(null)}
//             />
//         </AdminWrapper>
//     );
// };

// export default Event;




import React, { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Plus, Trash2, Eye, Edit } from "lucide-react";
import AddEventForm from "@/AddFormComponents/AddEventForm";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import EventPopup from "../PopUpDetails/EventPopup";
import EditEventForm from "@/EditFormComponents/EditEventForm";

const Event = () => {
    const [allEvents, setAllEvents] = useState([]);
    const [editingEvent, setEditingEvent] = useState(null);
    const [viewingEvent, setViewingEvent] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [loading, setLoading] = useState(true);


    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Single source of truth for fetching
    const fetchEvents = useCallback(async () => {
        try {
            setLoading(true);
            const response = await axios.get(route("ourevents.index"));
            setAllEvents(response.data.data || []);
        } catch (error) {
            console.error("fetching error ", error);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchEvents();
    }, [fetchEvents]);

    // Delete event
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this event?")) {
            return;
        }
        try {
            await axios.delete(route("ourevents.destroy", { id }));
            await fetchEvents();
        } catch (error) {
            console.log(error);
        }
    };

    const handleView = (event) => setViewingEvent(event);

    const handleEdit = (event) => {
        setEditingEvent(event);
        setShowEditForm(true);
    };

    // Update event — returns the server response, does NOT trigger reload
    const handleUpdate = async (formData, id) => {
        formData.append("_method", "PUT");
        const response = await axios.post(
            route("ourevents.update", { id }),
            formData,
            {
                headers: {
                    "Content-Type": "multipart/form-data",
                },
            },
        );
        return response.data;
    };

    // Refresh callback — called AFTER success by either form
    const refreshEvents = useCallback(async () => {
        await fetchEvents();
    }, [fetchEvents]);

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            {
                Header: "Image",
                accessor: "hero_image",
                disableSortBy: true,
                Cell: ({ value, row }) =>
                    value ? (
                        <img
                            src={`${imgurl}/${value}`}
                            alt={row.original.title}
                            className="w-16 h-12 object-cover rounded"
                        />
                    ) : (
                        <div className="w-16 h-12 bg-gray-100 rounded" />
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
            { Header: "Price", accessor: "price" },
            {
                Header: "Capacity",
                accessor: "capacity",
                Cell: ({ value }) => value ?? "-",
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
                            <Eye size={18} />
                        </button>
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
                            title="Edit event"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                            title="Delete event"
                        >
                            <Trash2 size={18} />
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
                    Event Management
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
                data={allEvents}
                isLoading={loading}
                emptyMessage="No events found."
            />

            <AddEventForm
                showForm={showAddForm}
                setShowForm={setShowAddForm}
                onSuccess={refreshEvents}
            />

            <EditEventForm
                showForm={showEditForm}
                setShowForm={setShowEditForm}
                editingEvent={editingEvent}
                setEditingEvent={setEditingEvent}
                handleUpdate={handleUpdate}
                onSuccess={refreshEvents}
            />

            <EventPopup
                event={viewingEvent}
                onClose={() => setViewingEvent(null)}
            />
        </AdminWrapper>
    );
};

export default Event;

