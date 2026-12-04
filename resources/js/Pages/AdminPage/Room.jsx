// import React, { useState, useMemo, useEffect } from "react";
// import { Plus, Edit, Trash2, Eye } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import AddRoomForm from "@/AddFormComponents/AddRoomForm";
// import axios from "axios";
// import EditRoomForm from "@/EditFormComponents/EditRoomForm";
// import RoomPopup from "../PopUpDetails/RoomPopup";

// // Strip HTML tags from rich text for plain-text previews
// const stripHtml = (html) =>
//     (html || "")
//         .replace(/<[^>]*>/g, " ")
//         .replace(/&nbsp;/g, " ")
//         .replace(/\s+/g, " ")
//         .trim();

// const Room = () => {
//     const [allRoom, setAllRoom] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingRoom, setEditingRoom] = useState(null);
//     const [viewingRoom, setViewingRoom] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);
    

//     // Fetch rooms on mount or reload trigger
//     useEffect(() => {
//         const fetchRoom = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourroom.index"));
//                 setAllRoom(response.data);
//             } catch (error) {
//                 console.error("Fetching error: ", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchRoom();
//     }, [reloadTrigger]);

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this room?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourroom.destroy", { id }));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Delete error:", error);
//             alert("Error deleting room");
//         }
//     };

//     const handleEdit = (room) => {
//         setEditingRoom(room);
//         setShowEditForm(true);
//     };

//     const handleAdd = () => {
//         setEditingRoom(null);
//         setShowAddForm(true);
//     };

//     // View room details (popup)
//     const handleView = (room) => {
//         setViewingRoom(room);
//     };

//     // Called from EditRoomForm
//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourroom.update", { id }),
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
//             console.log("Error updating room", error);
//             throw error;
//         }
//     };

//     const handleDeleteImage = async (roomId, imageId) => {
//         if (!confirm("Are you sure you want to delete this image?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourrooms.destroyImage", { id: imageId }));

//             setReloadTrigger((prev) => !prev);

//             // Update the room in the popup if it's currently being viewed
//             if (viewingRoom && viewingRoom.id === roomId) {
//                 setViewingRoom((prev) => ({
//                     ...prev,
//                     images: prev.images.filter((img) => img.id !== imageId),
//                 }));
//             }
//         } catch (error) {
//             console.error("Image delete error", error);
//             alert("Error deleting image");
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
//                 Header: "Room No",
//                 accessor: "room_no",
//             },
//             {
//                 Header: "Title",
//                 accessor: "title",
//             },
//             {
//                 Header: "Description",
//                 accessor: "description",
//                 Cell: ({ value }) => {
//                     const text = stripHtml(value);
//                     return (
//                         <div className="max-w-xs truncate" title={text}>
//                             {text}
//                         </div>
//                     );
//                 },
//             },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleView(row.original)}
//                             className="text-green-600 hover:text-green-900 transition-colors p-1 rounded"
//                             title="View details"
//                         >
//                             <Eye size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors p-1 rounded"
//                             title="Edit Room"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors p-1 rounded"
//                             title="Delete Room"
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
//             <div className="">
//                 {/* Header */}
//                 <div className="flex flex-wrap items-center justify-between mb-2">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Room Management
//                     </h1>
//                     <button
//                         onClick={handleAdd}
//                         className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Create</span>
//                     </button>
//                 </div>

//                 <AddRoomForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 <EditRoomForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingRoom={editingRoom}
//                     setEditingRoom={setEditingRoom}
//                     setReloadTrigger={setReloadTrigger}
//                     handleUpdate={handleUpdate}
//                     handleDeleteImage={handleDeleteImage}
//                 />

//                 <MyTable
//                     columns={columns}
//                     data={allRoom}
//                     isLoading={loading}
//                     emptyMessage="No rooms found."
//                 />

//                 <RoomPopup
//                     room={viewingRoom}
//                     onClose={() => setViewingRoom(null)}
//                     onDeleteImage={handleDeleteImage}
//                 />
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Room;


import React, { useState, useMemo, useEffect } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import AddRoomForm from "@/AddFormComponents/AddRoomForm";
import axios from "axios";
import EditRoomForm from "@/EditFormComponents/EditRoomForm";
import RoomPopup from "../PopUpDetails/RoomPopup";

// Strip HTML tags from rich text for plain-text previews
const stripHtml = (html) =>
    (html || "")
        .replace(/<[^>]*>/g, " ")
        .replace(/&nbsp;/g, " ")
        .replace(/\s+/g, " ")
        .trim();

const Room = () => {
    const [allRoom, setAllRoom] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingRoom, setEditingRoom] = useState(null);
    const [viewingRoom, setViewingRoom] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    // Fetch rooms on mount or reload trigger
    useEffect(() => {
        const fetchRoom = async () => {
            try {
                setLoading(true);
                const response = await axios.get(route("ourroom.index"));
                setAllRoom(response.data);
            } catch (error) {
                console.error("Fetching error: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchRoom();
    }, [reloadTrigger]);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this room?")) {
            return;
        }

        try {
            await axios.delete(route("ourroom.destroy", { id }));
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.log("Delete error:", error);
            alert("Error deleting room");
        }
    };

    const handleEdit = (room) => {
        setEditingRoom(room);
        setShowEditForm(true);
    };

    const handleAdd = () => {
        setEditingRoom(null);
        setShowAddForm(true);
    };

    // View room details (popup)
    const handleView = (room) => {
        setViewingRoom(room);
    };

    // Called from EditRoomForm
    const handleUpdate = async (formData, id) => {
        try {
            formData.append("_method", "PUT");
            const response = await axios.post(
                route("ourroom.update", { id }),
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
            console.log("Error updating room", error);
            throw error;
        }
    };

    const handleDeleteImage = async (roomId, imageId) => {
        if (!confirm("Are you sure you want to delete this image?")) {
            return;
        }

        try {
            await axios.delete(route("ourrooms.destroyImage", { id: imageId }));

            setReloadTrigger((prev) => !prev);

            // Update the room in the popup if it's currently being viewed
            if (viewingRoom && viewingRoom.id === roomId) {
                setViewingRoom((prev) => ({
                    ...prev,
                    images: prev.images.filter((img) => img.id !== imageId),
                }));
            }
        } catch (error) {
            console.error("Image delete error", error);
            alert("Error deleting image");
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
                Header: "Title",
                accessor: "title",
            },
            {
                Header: "Category",
                accessor: "category",
            },
            {
                Header: "Slug",
                accessor: "slug",
                Cell: ({ value }) => (
                    <span className="text-xs text-gray-500">/{value}</span>
                ),
            },
            {
                Header: "Description",
                accessor: "description",
                Cell: ({ value }) => {
                    const text = stripHtml(value);
                    return (
                        <div className="max-w-xs truncate" title={text}>
                            {text}
                        </div>
                    );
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
                            className="text-green-600 hover:text-green-900 transition-colors p-1 rounded"
                            title="View details"
                        >
                            <Eye size={18} />
                        </button>
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="text-blue-600 hover:text-blue-900 transition-colors p-1 rounded"
                            title="Edit Room"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="text-red-600 hover:text-red-900 transition-colors p-1 rounded"
                            title="Delete Room"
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
            <div className="">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Room Management
                    </h1>
                    <button
                        onClick={handleAdd}
                        className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                    >
                        <Plus size={18} className="hidden md:block" />
                        <span>Create</span>
                    </button>
                </div>

                <AddRoomForm
                    showForm={showAddForm}
                    setShowForm={setShowAddForm}
                    setReloadTrigger={setReloadTrigger}
                />

                <EditRoomForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingRoom={editingRoom}
                    setEditingRoom={setEditingRoom}
                    setReloadTrigger={setReloadTrigger}
                    handleUpdate={handleUpdate}
                    handleDeleteImage={handleDeleteImage}
                />

                <MyTable
                    columns={columns}
                    data={allRoom}
                    isLoading={loading}
                    emptyMessage="No rooms found."
                />

                <RoomPopup
                    room={viewingRoom}
                    onClose={() => setViewingRoom(null)}
                    onDeleteImage={handleDeleteImage}
                />
            </div>
        </AdminWrapper>
    );
};

export default Room;


// import React, { useState, useMemo, useEffect } from "react";
// import { Plus, Edit, Trash2, Eye } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import AddRoomForm from "@/AddFormComponents/AddRoomForm";
// import axios from "axios";
// import EditRoomForm from "@/EditFormComponents/EditRoomForm";
// import RoomPopup from "../PopUpDetails/RoomPopup";

// const Room = () => {
//     const [allRoom, setAllRoom] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingRoom, setEditingRoom] = useState(null);
//     const [viewingRoom, setViewingRoom] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     // Fetch rooms on mount or reload trigger
//     useEffect(() => {
//         const fetchRoom = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourroom.index"));
//                 setAllRoom(response.data);
//             } catch (error) {
//                 console.error("Fetching error: ", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchRoom();
//     }, [reloadTrigger]);

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this room?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourroom.destroy", { id }));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Delete error:", error);
//             alert("Error deleting room");
//         }
//     };

//     const handleEdit = (room) => {
//         setEditingRoom(room);
//         setShowEditForm(true);
//     };

//     const handleAdd = () => {
//         setEditingRoom(null);
//         setShowAddForm(true);
//     };

//     // View room details (popup)
//     const handleView = (room) => {
//         setViewingRoom(room);
//     };

//     // Called from EditRoomForm
//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourroom.update", { id }),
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
//             console.log("Error updating room", error);
//             throw error;
//         }
//     };

//     const handleDeleteImage = async (roomId, imageId) => {
//         if (!confirm("Are you sure you want to delete this image?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourrooms.destroyImage", { id: imageId }));

//             setReloadTrigger((prev) => !prev);

//             // Update the room in the popup if it's currently being viewed
//             if (viewingRoom && viewingRoom.id === roomId) {
//                 setViewingRoom((prev) => ({
//                     ...prev,
//                     images: prev.images.filter((img) => img.id !== imageId),
//                 }));
//             }
//         } catch (error) {
//             console.error("Image delete error", error);
//             alert("Error deleting image");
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
//                 Header: "Room No",
//                 accessor: "room_no",
//             },
//             {
//                 Header: "Title",
//                 accessor: "title",
//             },
//             {
//                 Header: "Description",
//                 accessor: "description",
//                 Cell: ({ value }) => (
//                     <div className="max-w-xs truncate" title={value}>
//                         {value}
//                     </div>
//                 ),
//             },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleView(row.original)}
//                             className="text-green-600 hover:text-green-900 transition-colors p-1 rounded"
//                             title="View details"
//                         >
//                             <Eye size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors p-1 rounded"
//                             title="Edit Room"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors p-1 rounded"
//                             title="Delete Room"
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
//             <div className="">
//                 {/* Header */}
//                 <div className="flex flex-wrap items-center justify-between mb-2">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Room Management
//                     </h1>
//                     <button
//                         onClick={handleAdd}
//                         className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Create</span>
//                     </button>
//                 </div>

//                 <AddRoomForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 <EditRoomForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingRoom={editingRoom}
//                     setEditingRoom={setEditingRoom}
//                     setReloadTrigger={setReloadTrigger}
//                     handleUpdate={handleUpdate}
//                     handleDeleteImage={handleDeleteImage}
//                 />

//                 <MyTable
//                     columns={columns}
//                     data={allRoom}
//                     isLoading={loading}
//                     emptyMessage="No rooms found."
//                 />

//                 <RoomPopup
//                     room={viewingRoom}
//                     onClose={() => setViewingRoom(null)}
//                     onDeleteImage={handleDeleteImage}
//                 />
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Room;


// import React, { useState, useMemo, useEffect } from "react";
// import {
//     Plus,
//     Edit,
//     Trash2,
//     ImageIcon,
//     Eye,
//     X,
//     ChevronLeft as LeftIcon,
//     ChevronRight as RightIcon,
// } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";
// import AddRoomForm from "@/AddFormComponents/AddRoomForm";
// import axios from "axios";
// import EditRoomForm from "@/EditFormComponents/EditRoomForm";

// const Room = () => {
//     const [allRoom, setAllRoom] = useState([]);
//     const [loading, setLoading] = useState(true);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingRoom, setEditingRoom] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     // State for image viewer
//     const [showImageModal, setShowImageModal] = useState(false);
//     const [selectedRoom, setSelectedRoom] = useState(null);
//     const [currentImageIndex, setCurrentImageIndex] = useState(0);

//     // Fetch rooms on mount or reload trigger
//     useEffect(() => {
//         const fetchRoom = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourroom.index"));
//                 setAllRoom(response.data);
//             } catch (error) {
//                 console.error("Fetching error: ", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchRoom();
//     }, [reloadTrigger]);

//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this room?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourroom.destroy", { id }));
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log("Delete error:", error);
//             alert("Error deleting room");
//         }
//     };

//     const handleEdit = (room) => {
//         setEditingRoom(room);
//         setShowEditForm(true);
//     };

//     const handleAdd = () => {
//         setEditingRoom(null);
//         setShowAddForm(true);
//     };

//     const handleViewImages = (room) => {
//         setSelectedRoom(room);
//         setCurrentImageIndex(0);
//         setShowImageModal(true);
//     };

//     const nextImage = () => {
//         if (selectedRoom && selectedRoom.images) {
//             setCurrentImageIndex((prev) =>
//                 prev === selectedRoom.images.length - 1 ? 0 : prev + 1,
//             );
//         }
//     };

//     const prevImage = () => {
//         if (selectedRoom && selectedRoom.images) {
//             setCurrentImageIndex((prev) =>
//                 prev === 0 ? selectedRoom.images.length - 1 : prev - 1,
//             );
//         }
//     };

//     const closeImageModal = () => {
//         setShowImageModal(false);
//         setSelectedRoom(null);
//         setCurrentImageIndex(0);
//     };

//     // Called from EditRoomForm
//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourroom.update", { id }),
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
//             console.log("Error updating room", error);
//             throw error;
//         }
//     };

//     const handleDeleteImage = async (roomId, imageId) => {
//         if (!confirm("Are you sure you want to delete this image?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourrooms.destroyImage", { id: imageId }));

//             setReloadTrigger((prev) => !prev);

//             // Update selected room if it's currently being viewed
//             if (selectedRoom && selectedRoom.id === roomId) {
//                 setSelectedRoom((prev) => ({
//                     ...prev,
//                     images: prev.images.filter((img) => img.id !== imageId),
//                 }));
//                 setCurrentImageIndex(0);
//             }
//         } catch (error) {
//             console.error("Image delete error", error);
//             alert("Error deleting image");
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
//                 Header: "Room No",
//                 accessor: "room_no",
//             },
//             {
//                 Header: "Title",
//                 accessor: "title",
//             },
//             {
//                 Header: "Description",
//                 accessor: "description",
//                 Cell: ({ value }) => (
//                     <div className="max-w-xs truncate" title={value}>
//                         {value}
//                     </div>
//                 ),
//             },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleViewImages(row.original)}
//                             className="text-green-600 hover:text-green-900 transition-colors p-1 rounded"
//                             title="View Images"
//                         >
//                             <Eye size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors p-1 rounded"
//                             title="Edit Room"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors p-1 rounded"
//                             title="Delete Room"
//                         >
//                             <Trash2 size={18} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [],
//     );

//     const getImageUrl = (imagePath) =>
//         imagePath.startsWith("http") ? imagePath : `${imgurl}/${imagePath}`;

//     const getCurrentImageUrl = () => {
//         const imagePath = selectedRoom?.images?.[currentImageIndex]?.image_path;
//         return imagePath ? getImageUrl(imagePath) : null;
//     };

//     return (
//         <AdminWrapper>
//             <div className="">
//                 {/* Header */}
//                 <div className="flex flex-wrap items-center justify-between mb-2">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Room Management
//                     </h1>
//                     <button
//                         onClick={handleAdd}
//                         className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Add Room</span>
//                     </button>
//                 </div>

//                 <AddRoomForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 <EditRoomForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingRoom={editingRoom}
//                     setEditingRoom={setEditingRoom}
//                     setReloadTrigger={setReloadTrigger}
//                     handleUpdate={handleUpdate}
//                     handleDeleteImage={handleDeleteImage}
//                 />

//                 {/* Image View Modal */}
//                 {showImageModal && selectedRoom && (
//                     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
//                         <div className="bg-white rounded-lg max-w-4xl w-full max-h-[90vh] overflow-hidden">
//                             {/* Modal Header */}
//                             <div className="flex items-center justify-between p-4 border-b">
//                                 <h3 className="text-lg font-semibold text-gray-800">
//                                     {selectedRoom.title} (Room{" "}
//                                     {selectedRoom.room_no})
//                                 </h3>
//                                 <button
//                                     onClick={closeImageModal}
//                                     className="text-gray-500 hover:text-gray-700 transition-colors p-1"
//                                 >
//                                     <X size={24} />
//                                 </button>
//                             </div>

//                             {/* Image Display */}
//                             <div className="relative p-6">
//                                 {selectedRoom.images &&
//                                 selectedRoom.images.length > 0 ? (
//                                     <>
//                                         {/* Main Image */}
//                                         <div className="flex justify-center mb-4">
//                                             <div className="relative">
//                                                 <img
//                                                     src={getCurrentImageUrl()}
//                                                     alt={`Room ${selectedRoom.room_no} - Image ${currentImageIndex + 1}`}
//                                                     className="max-h-96 max-w-full object-contain rounded-lg"
//                                                 />

//                                                 {selectedRoom.images.length >
//                                                     1 && (
//                                                     <>
//                                                         <button
//                                                             onClick={prevImage}
//                                                             className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
//                                                         >
//                                                             <LeftIcon
//                                                                 size={24}
//                                                             />
//                                                         </button>
//                                                         <button
//                                                             onClick={nextImage}
//                                                             className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black bg-opacity-50 text-white p-2 rounded-full hover:bg-opacity-70 transition-all"
//                                                         >
//                                                             <RightIcon
//                                                                 size={24}
//                                                             />
//                                                         </button>
//                                                     </>
//                                                 )}
//                                             </div>
//                                         </div>

//                                         {/* Image Counter and Delete Button */}
//                                         <div className="flex justify-between items-center mb-4">
//                                             <div className="text-center text-gray-600">
//                                                 Image {currentImageIndex + 1} of{" "}
//                                                 {selectedRoom.images.length}
//                                             </div>
//                                             <button
//                                                 onClick={() =>
//                                                     handleDeleteImage(
//                                                         selectedRoom.id,
//                                                         selectedRoom.images[
//                                                             currentImageIndex
//                                                         ].id,
//                                                     )
//                                                 }
//                                                 className="text-red-600 hover:text-red-800 transition-colors flex items-center gap-1"
//                                             >
//                                                 <Trash2 size={16} />
//                                                 Delete Image
//                                             </button>
//                                         </div>

//                                         {/* Thumbnail Gallery */}
//                                         {selectedRoom.images.length > 1 && (
//                                             <div className="flex justify-center space-x-2 overflow-x-auto py-2">
//                                                 {selectedRoom.images.map(
//                                                     (image, index) => (
//                                                         <button
//                                                             key={image.id}
//                                                             onClick={() =>
//                                                                 setCurrentImageIndex(
//                                                                     index,
//                                                                 )
//                                                             }
//                                                             className={`flex-shrink-0 w-16 h-16 border-2 rounded-lg overflow-hidden transition-all ${
//                                                                 index ===
//                                                                 currentImageIndex
//                                                                     ? "border-blue-500 shadow-md"
//                                                                     : "border-gray-300 hover:border-gray-400"
//                                                             }`}
//                                                         >
//                                                             <img
//                                                                 src={getImageUrl(
//                                                                     image.image_path,
//                                                                 )}
//                                                                 alt={`Thumbnail ${index + 1}`}
//                                                                 className="w-full h-full object-cover"
//                                                             />
//                                                         </button>
//                                                     ),
//                                                 )}
//                                             </div>
//                                         )}
//                                     </>
//                                 ) : (
//                                     <div className="text-center py-8 text-gray-500">
//                                         <ImageIcon
//                                             size={48}
//                                             className="mx-auto mb-4 text-gray-300"
//                                         />
//                                         <p>No images available for this room</p>
//                                     </div>
//                                 )}
//                             </div>
//                         </div>
//                     </div>
//                 )}

//                 <MyTable
//                     columns={columns}
//                     data={allRoom}
//                     isLoading={loading}
//                     emptyMessage="No rooms found."
//                 />
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Room;
