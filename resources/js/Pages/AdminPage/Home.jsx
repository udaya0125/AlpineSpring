// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import { Edit, Plus, Trash } from "lucide-react";
// import React, { useState, useEffect } from "react";
// import axios from "axios";
// import AddHomeForm from "@/AddFormComponents/AddHomeForm";
// import EditHomeForm from "@/EditFormComponents/EditHomeForm";

// const Home = () => {
//     const [allImage, setAllImage] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingImage, setEditingImage] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         const fetchImage = async () => {
//             try {
//                 const response = await axios.get(route("ourhome.index"));
//                 setAllImage(response.data);
//             } catch (error) {
//                 console.error("fetching error ", error);
//             }
//         };

//         fetchImage();
//     }, [reloadTrigger]);

//     const handleDelete = async (id) => {
//         try {
//             const response = await axios.delete(
//                 route("ourhome.destroy", { id: id })
//             );
//             console.log(response.data);
//             setReloadTrigger((prev) => !prev);
//         } catch (error) {
//             console.log(error);
//         }
//     };

//     const handleEdit = (image) => {
//         setEditingImage(image);
//         setShowEditForm(true);
//     };

//     const handleUpdate = async (formData, id) => {
//         try {
//             formData.append("_method", "PUT");
//             const response = await axios.post(
//                 route("ourhome.update", { id }),
//                 formData,
//                 {
//                     headers: {
//                         "Content-Type": "multipart/form-data",
//                     },
//                 }
//             );
//             setReloadTrigger((prev) => !prev);
//             setShowEditForm(false);
//             setEditingImage(null);
//             return response.data;
//         } catch (error) {
//             console.log("Error updating Image", error);
//             throw error;
//         }
//     };

//     const handleAddNew = () => {
//         setShowAddForm(true);
//     };

//     const handleAddSuccess = () => {
//         setReloadTrigger((prev) => !prev);
//         setShowAddForm(false);
//     };

//     const handleCloseForms = () => {
//         setShowAddForm(false);
//         setShowEditForm(false);
//         setEditingImage(null);
//     };

//     const getImageUrl = (image) => {
//         return image.image_path ? `${imgurl}/${image.image_path}` : "";
//     };

//     return (
//         <AdminWrapper>
//             <div className="px-4 sm:px-6 lg:px-8 py-6">
//                 {/* Header */}
//                 <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
//                     <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
//                         Home
//                     </h1>
//                     <button
//                         onClick={handleAddNew}
//                         className="w-full sm:w-auto py-2.5 px-4 sm:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-[1.02] flex items-center justify-center gap-2 text-sm md:text-base"
//                     >
//                         <Plus size={18} className="hidden sm:block" />
//                         <span>Add Image</span>
//                     </button>
//                 </div>

//                 {/* Forms */}
//                 <AddHomeForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     onSuccess={handleAddSuccess}
//                     onClose={handleCloseForms}
//                 />

//                 <EditHomeForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingImage={editingImage}
//                     setEditingImage={setEditingImage}
//                     onUpdate={handleUpdate}
//                     onClose={handleCloseForms}
//                 />

//                 {/* Image Grid */}
//                 <div className="grid grid-cols-1  gap-5 mt-6">
//                     {allImage.map((image, index) => (
//                         <div
//                             key={image.id || index}
//                             className="relative group bg-white rounded-xl shadow overflow-hidden transition-all duration-300 hover:shadow-lg"
//                         >
//                             <img
//                                 src={getImageUrl(image)}
//                                 alt={`Gallery image ${index + 1}`}
//                                 className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
//                                 loading="lazy"
//                             />

//                             {/* Action Buttons */}
//                             <div
//                                 className="absolute top-3 right-3 flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300"
//                             >
//                                 <button
//                                     onClick={() => handleEdit(image)}
//                                     className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition shadow-md"
//                                     aria-label="Edit image"
//                                 >
//                                     <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
//                                 </button>
//                                 <button
//                                     onClick={() => handleDelete(image.id)}
//                                     className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-md"
//                                     aria-label="Delete image"
//                                 >
//                                     <Trash className="w-4 h-4 sm:w-5 sm:h-5" />
//                                 </button>
//                             </div>
//                         </div>
//                     ))}
//                 </div>

//                 {/* Empty State */}
//                 {allImage.length === 0 && (
//                     <div className="text-center py-12 text-gray-500">
//                         No images added yet.
//                     </div>
//                 )}
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Home;

import AdminWrapper from "@/AdminComponents/AdminWrapper";
import { Edit, Plus, Trash } from "lucide-react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import AddHomeForm from "@/AddFormComponents/AddHomeForm";
import EditHomeForm from "@/EditFormComponents/EditHomeForm";
import ReactPaginate from "react-paginate";

const Home = () => {
    const [allImage, setAllImage] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingImage, setEditingImage] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 9;

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    useEffect(() => {
        const fetchImage = async () => {
            try {
                const response = await axios.get(route("ourhome.index"));
                setAllImage(response.data);
            } catch (error) {
                console.error("fetching error ", error);
            }
        };

        fetchImage();
    }, [reloadTrigger]);

    // Calculate pagination values
    const offset = currentPage * itemsPerPage;
    const currentItems = allImage.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(allImage.length / itemsPerPage);

    // Handle page change
    const handlePageClick = (event) => {
        setCurrentPage(event.selected);
        // Close any open forms when changing pages
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingImage(null);
        // Scroll to top when changing pages
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this image?")) {
            return;
        }

        try {
            const response = await axios.delete(
                route("ourhome.destroy", { id: id }),
            );
            console.log(response.data);
            setReloadTrigger((prev) => !prev);

            // Adjust current page if we deleted the last item on the page
            const newTotalItems = allImage.length - 1;
            const newPageCount = Math.ceil(newTotalItems / itemsPerPage);
            if (currentPage >= newPageCount && newPageCount > 0) {
                setCurrentPage(newPageCount - 1);
            }
        } catch (error) {
            console.log(error);
            alert("Failed to delete image");
        }
    };

    const handleEdit = (image) => {
        setEditingImage(image);
        setShowEditForm(true);
    };

    const handleUpdate = async (formData, id) => {
        try {
            formData.append("_method", "PUT");
            const response = await axios.post(
                route("ourhome.update", { id }),
                formData,
                {
                    headers: {
                        "Content-Type": "multipart/form-data",
                    },
                },
            );
            setReloadTrigger((prev) => !prev);
            setShowEditForm(false);
            setEditingImage(null);
            return response.data;
        } catch (error) {
            console.log("Error updating Image", error);
            throw error;
        }
    };

    const handleAddNew = () => {
        setShowAddForm(true);
    };

    const handleAddSuccess = () => {
        setReloadTrigger((prev) => !prev);
        setShowAddForm(false);

        // If we're adding a new item, potentially go to the last page
        const newTotalItems = allImage.length + 1;
        const newPageCount = Math.ceil(newTotalItems / itemsPerPage);
        if (newPageCount > pageCount) {
            setCurrentPage(newPageCount - 1);
        }
    };

    const handleCloseForms = () => {
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingImage(null);
    };

    const getImageUrl = (image) => {
        return image.image_path ? `${imgurl}/${image.image_path}` : "";
    };

    return (
        <AdminWrapper>
            <div className="px-4 sm:px-6 lg:px-8 py-6">
                {/* Header */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
                    <div>
                        <h1 className="text-xl sm:text-2xl md:text-3xl font-bold text-gray-800">
                            Home
                        </h1>
                    </div>
                    <button
                        onClick={handleAddNew}
                        className="w-full sm:w-auto py-2.5 px-4 sm:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-[1.02] flex items-center justify-center gap-2 text-sm md:text-base"
                    >
                        <Plus size={18} className="hidden sm:block" />
                        <span>Add Image</span>
                    </button>
                </div>

                {/* Forms */}
                <AddHomeForm
                    showForm={showAddForm}
                    setShowForm={setShowAddForm}
                    onSuccess={handleAddSuccess}
                    onClose={handleCloseForms}
                />

                <EditHomeForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingImage={editingImage}
                    setEditingImage={setEditingImage}
                    onUpdate={handleUpdate}
                    onClose={handleCloseForms}
                />

                {/* Image Grid */}
                <div className="grid grid-cols-1 gap-5 mt-6">
                    {currentItems.map((image, index) => (
                        <div
                            key={image.id || index}
                            className="relative group bg-white rounded-xl shadow overflow-hidden transition-all duration-300 hover:shadow-lg"
                        >
                            <img
                                src={getImageUrl(image)}
                                alt={`Gallery image ${offset + index + 1}`}
                                className="w-full h-48 sm:h-56 md:h-64 object-cover transition-transform duration-300 group-hover:scale-105"
                                loading="lazy"
                            />

                            {/* Action Buttons */}
                            <div className="absolute top-3 right-3 flex gap-2 opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300">
                                <button
                                    onClick={() => handleEdit(image)}
                                    className="p-2 rounded-full bg-blue-500 text-white hover:bg-blue-600 transition shadow-md"
                                    aria-label="Edit image"
                                >
                                    <Edit className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                                <button
                                    onClick={() => handleDelete(image.id)}
                                    className="p-2 rounded-full bg-red-500 text-white hover:bg-red-600 transition shadow-md"
                                    aria-label="Delete image"
                                >
                                    <Trash className="w-4 h-4 sm:w-5 sm:h-5" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>

                {/* Pagination */}
                {pageCount > 1 && (
                    <div className="flex justify-center mt-8">
                        <ReactPaginate
                            breakLabel="..."
                            nextLabel="Next ›"
                            onPageChange={handlePageClick}
                            pageRangeDisplayed={3}
                            marginPagesDisplayed={1}
                            pageCount={pageCount}
                            previousLabel="‹ Previous"
                            renderOnZeroPageCount={null}
                            forcePage={currentPage}
                            className="flex items-center space-x-1"
                            pageClassName="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                            activeClassName="px-3 py-2 text-sm font-medium text-white bg-red-500 rounded-md"
                            previousClassName="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                            nextClassName="px-3 py-2 text-sm font-medium text-gray-500 hover:text-gray-700 hover:bg-gray-50 rounded-md transition-colors"
                            disabledClassName="px-3 py-2 text-sm font-medium text-gray-300 cursor-not-allowed rounded-md"
                            breakClassName="px-3 py-2 text-sm font-medium text-gray-500"
                        />
                    </div>
                )}

                {/* Empty State */}
                {allImage.length === 0 && (
                    <div className="text-center py-12 text-gray-500">
                        No images added yet.
                    </div>
                )}
            </div>
        </AdminWrapper>
    );
};

export default Home;
