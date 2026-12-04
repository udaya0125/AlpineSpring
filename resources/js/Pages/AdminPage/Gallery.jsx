// import AddGalleryForm from "@/AddFormComponents/AddGalleryForm";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import { Camera, ChevronLeft, ChevronRight, X, Trash } from "lucide-react";
// import React, { useState, useEffect } from "react";
// import axios from "axios";

// const Gallery = () => {
//     const [allGallery, setAllGallery] = useState([]);
//     const [selectedIndex, setSelectedIndex] = useState(null);
//     const [showForm, setShowForm] = useState(false);
//     const [reloadTrigger, setReloadTrigger] = useState(false);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     useEffect(() => {
//         const fetchImages = async () => {
//             try {
//                 const response = await axios.get(route("ourgallery.index"));
//                 setAllGallery(response.data);
//             } catch (error) {
//                 console.error("Fetching error ", error);
//             }
//         };

//         fetchImages();
//     }, [reloadTrigger]);

//     // Delete function
//     const handleDelete = async (id, e) => {
//         if (e) e.stopPropagation();

//         if (!window.confirm("Are you sure you want to delete this image?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourgallery.destroy", { id: id }));
//             setReloadTrigger((prev) => !prev);

//             // Close modal if deleted image was selected
//             if (selectedIndex !== null) {
//                 const selectedImage = allGallery[selectedIndex];
//                 if (selectedImage && selectedImage.id === id) {
//                     setSelectedIndex(null);
//                 }
//             }
//         } catch (error) {
//             console.log("Delete error:", error);
//             alert("Failed to delete image");
//         }
//     };

//     const openModal = (index) => {
//         setSelectedIndex(index);
//     };

//     const closeModal = () => {
//         setSelectedIndex(null);
//     };

//     const showNext = (e) => {
//         e.stopPropagation();
//         setSelectedIndex((prev) => (prev + 1) % allGallery.length);
//     };

//     const showPrev = (e) => {
//         e.stopPropagation();
//         setSelectedIndex((prev) =>
//             prev === 0 ? allGallery.length - 1 : prev - 1
//         );
//     };

//     const getImageUrl = (galleryItem) => {
//         return galleryItem.image_path
//             ? `${imgurl}/${galleryItem.image_path}`
//             : "";
//     };

//     const getImageId = (galleryItem) => {
//         return galleryItem.id;
//     };

//     return (
//         <AdminWrapper>
//             <div className="py-6 px-4 sm:px-6 lg:px-8 min-h-screen">
//                 <div className="max-w-7xl mx-auto">
//                     <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
//                         <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
//                             Gallery
//                         </h2>
//                         <button
//                             onClick={() => setShowForm(true)}
//                             className="bg-red-500 text-white px-3 py-2 rounded-md hover:bg-red-600 transition whitespace-nowrap"
//                         >
//                             Add Image
//                         </button>
//                     </div>

//                     <AddGalleryForm
//                         showForm={showForm}
//                         setShowForm={setShowForm}
//                         reloadTrigger={reloadTrigger}
//                         setReloadTrigger={setReloadTrigger}
//                     />

//                     {/* Gallery grid */}
//                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
//                         {" "}
//                         {/* Reduced gap on mobile */}
//                         {allGallery.map((galleryItem, index) => (
//                             <div
//                                 key={getImageId(galleryItem)}
//                                 className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
//                                 onClick={() => openModal(index)}
//                             >
//                                 <div className="aspect-video overflow-hidden">
//                                     <img
//                                         src={getImageUrl(galleryItem)}
//                                         alt={`Gallery image ${index + 1}`}
//                                         className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
//                                         loading="lazy"
//                                     />
//                                 </div>
//                                 <button
//                                     onClick={(e) =>
//                                         handleDelete(getImageId(galleryItem), e)
//                                     }
//                                     className="absolute top-2 right-2 p-1.5 sm:p-2 rounded-full bg-red-500 text-white opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-600 z-10"
//                                     aria-label="Delete image"
//                                 >
//                                     <Trash
//                                         size={16}
//                                         className="sm:w-5 sm:h-5"
//                                     />
//                                 </button>

//                                 <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
//                                     <p className="text-white text-sm sm:text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-2 text-center">
//                                         View Image
//                                     </p>
//                                 </div>
//                             </div>
//                         ))}
//                     </div>

//                     {allGallery.length === 0 && (
//                         <div className="text-center py-10">
//                             <Camera className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-gray-400 mb-4" />
//                             <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">
//                                 No images yet
//                             </h3>
//                             <p className="text-gray-500 text-sm sm:text-base">
//                                 Click "Add Image" to upload your first image.
//                             </p>
//                         </div>
//                     )}

//                     {/* Modal */}
//                     {selectedIndex !== null && allGallery[selectedIndex] && (
//                         <div
//                             className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-2 sm:p-6 animate-fadeIn"
//                             onClick={closeModal}
//                         >
//                             <div className="relative w-full max-w-4xl sm:max-w-5xl">
//                                 {/* Close button */}
//                                 <button
//                                     onClick={closeModal}
//                                     className="absolute -top-3 sm:-top-4 right-0 text-white hover:text-gray-300 text-2xl sm:text-3xl z-20"
//                                     aria-label="Close modal"
//                                 >
//                                     <X size={28} sm:size={35} />
//                                 </button>

//                                 {/* Prev button - responsive positioning */}
//                                 <button
//                                     onClick={showPrev}
//                                     className="absolute top-1/2 left-0 sm:-left-10 transform -translate-y-1/2 text-white text-2xl sm:text-4xl hover:text-gray-300 z-20 p-1 sm:p-0"
//                                     aria-label="Previous image"
//                                 >
//                                     <ChevronLeft size={28} sm:size={35} />
//                                 </button>

//                                 {/* Next button - responsive positioning */}
//                                 <button
//                                     onClick={showNext}
//                                     className="absolute top-1/2 right-0 sm:-right-10 transform -translate-y-1/2 text-white text-2xl sm:text-4xl hover:text-gray-300 z-20 p-1 sm:p-0"
//                                     aria-label="Next image"
//                                 >
//                                     <ChevronRight size={28} sm:size={35} />
//                                 </button>

//                                 {/* Trash Button */}
//                                 <button
//                                     onClick={(e) =>
//                                         handleDelete(
//                                             getImageId(
//                                                 allGallery[selectedIndex]
//                                             ),
//                                             e
//                                         )
//                                     }
//                                     className="absolute top-3 sm:top-4 right-10 sm:right-16 p-2 sm:p-3 rounded-full bg-red-500 text-white z-20 hover:bg-red-600 transition"
//                                     aria-label="Delete image"
//                                 >
//                                     <Trash size={16} sm:size={20} />
//                                 </button>

//                                 {/* Modal Image */}
//                                 <img
//                                     src={getImageUrl(allGallery[selectedIndex])}
//                                     alt={`Gallery image ${selectedIndex + 1}`}
//                                     className="max-h-[70vh] sm:max-h-[85vh] w-full mx-auto rounded-lg sm:rounded-xl shadow-2xl object-contain"
//                                     onClick={(e) => e.stopPropagation()}
//                                     loading="lazy"
//                                     onError={(e) => {
//                                         e.target.src =
//                                             "/images/placeholder.jpg";
//                                     }}
//                                 />
//                             </div>
//                         </div>
//                     )}
//                 </div>
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Gallery;

import AddGalleryForm from "@/AddFormComponents/AddGalleryForm";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import { Camera, ChevronLeft, ChevronRight, X, Trash, Plus } from "lucide-react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import ReactPaginate from "react-paginate";

const Gallery = () => {
    const [allGallery, setAllGallery] = useState([]);
    const [selectedIndex, setSelectedIndex] = useState(null);
    const [showForm, setShowForm] = useState(false);
    const [reloadTrigger, setReloadTrigger] = useState(false);

    // Pagination states
    const [currentPage, setCurrentPage] = useState(0);
    const itemsPerPage = 9;

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    useEffect(() => {
        const fetchImages = async () => {
            try {
                const response = await axios.get(route("ourgallery.index"));
                setAllGallery(response.data);
            } catch (error) {
                console.error("Fetching error ", error);
            }
        };

        fetchImages();
    }, [reloadTrigger]);

    // Calculate pagination values
    const offset = currentPage * itemsPerPage;
    const currentItems = allGallery.slice(offset, offset + itemsPerPage);
    const pageCount = Math.ceil(allGallery.length / itemsPerPage);

    // Handle page change
    const handlePageClick = (event) => {
        setCurrentPage(event.selected);
        // Close modal when changing pages
        setSelectedIndex(null);
        // Scroll to top when changing pages
        window.scrollTo({ top: 0, behavior: "smooth" });
    };

    // Delete function
    const handleDelete = async (id, e) => {
        if (e) e.stopPropagation();

        if (!window.confirm("Are you sure you want to delete this image?")) {
            return;
        }

        try {
            await axios.delete(route("ourgallery.destroy", { id: id }));
            setReloadTrigger((prev) => !prev);

            // Close modal if deleted image was selected
            if (selectedIndex !== null) {
                const selectedImage = currentItems[selectedIndex];
                if (selectedImage && selectedImage.id === id) {
                    setSelectedIndex(null);
                }
            }

            // Adjust current page if we deleted the last item on the page
            const newTotalItems = allGallery.length - 1;
            const newPageCount = Math.ceil(newTotalItems / itemsPerPage);
            if (currentPage >= newPageCount && newPageCount > 0) {
                setCurrentPage(newPageCount - 1);
            }
        } catch (error) {
            console.log("Delete error:", error);
            alert("Failed to delete image");
        }
    };

    const openModal = (index) => {
        setSelectedIndex(index);
    };

    const closeModal = () => {
        setSelectedIndex(null);
    };

    const showNext = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) => (prev + 1) % currentItems.length);
    };

    const showPrev = (e) => {
        e.stopPropagation();
        setSelectedIndex((prev) =>
            prev === 0 ? currentItems.length - 1 : prev - 1,
        );
    };

    const getImageUrl = (galleryItem) => {
        return galleryItem.image_path
            ? `${imgurl}/${galleryItem.image_path}`
            : "";
    };

    const getImageId = (galleryItem) => {
        return galleryItem.id;
    };

    return (
        <AdminWrapper>
            <div className="py-6 px-4 sm:px-6 lg:px-8 min-h-screen">
                <div className="max-w-7xl mx-auto">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
                        <div>
                            <h2 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-2">
                                Gallery
                            </h2>
                        </div>
                        <button
                            onClick={() => setShowForm(true)}
                            className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                        >
                            <Plus size={18} className="hidden sm:block" />
                            Create
                        </button>
                    </div>

                    <AddGalleryForm
                        showForm={showForm}
                        setShowForm={setShowForm}
                        reloadTrigger={reloadTrigger}
                        setReloadTrigger={setReloadTrigger}
                    />

                    {/* Gallery grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
                        {currentItems.map((galleryItem, index) => (
                            <div
                                key={getImageId(galleryItem)}
                                className="group relative overflow-hidden rounded-xl sm:rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1 cursor-pointer"
                                onClick={() => openModal(index)}
                            >
                                <div className="aspect-video overflow-hidden">
                                    <img
                                        src={getImageUrl(galleryItem)}
                                        alt={`Gallery image ${offset + index + 1}`}
                                        className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                                        loading="lazy"
                                    />
                                </div>
                                <button
                                    onClick={(e) =>
                                        handleDelete(getImageId(galleryItem), e)
                                    }
                                    className="absolute top-2 right-2 p-1.5 sm:p-2 rounded-full bg-red-500 text-white opacity-100 lg:opacity-0 lg:group-hover:opacity-100 transition-opacity duration-300 hover:bg-red-600 z-10"
                                    aria-label="Delete image"
                                >
                                    <Trash
                                        size={16}
                                        className="sm:w-5 sm:h-5"
                                    />
                                </button>

                                <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-40 transition-all duration-500 flex items-center justify-center">
                                    <p className="text-white text-sm sm:text-lg font-semibold opacity-0 group-hover:opacity-100 transition-opacity duration-300 px-2 text-center">
                                        View Image
                                    </p>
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

                    {allGallery.length === 0 && (
                        <div className="text-center py-10">
                            <Camera className="mx-auto h-12 w-12 sm:h-16 sm:w-16 text-gray-400 mb-4" />
                            <h3 className="text-base sm:text-lg font-medium text-gray-900 mb-1">
                                No images yet
                            </h3>
                            <p className="text-gray-500 text-sm sm:text-base">
                                Click "Add Image" to upload your first image.
                            </p>
                        </div>
                    )}

                    {/* Modal */}
                    {selectedIndex !== null && currentItems[selectedIndex] && (
                        <div
                            className="fixed inset-0 bg-black bg-opacity-90 flex items-center justify-center z-50 p-2 sm:p-6 animate-fadeIn"
                            onClick={closeModal}
                        >
                            <div className="relative w-full max-w-4xl sm:max-w-5xl">
                                {/* Close button */}
                                <button
                                    onClick={closeModal}
                                    className="absolute -top-3 sm:-top-4 right-0 text-white hover:text-gray-300 text-2xl sm:text-3xl z-20"
                                    aria-label="Close modal"
                                >
                                    <X size={28} className="sm:w-9 sm:h-9" />
                                </button>

                                {/* Prev button - responsive positioning */}
                                <button
                                    onClick={showPrev}
                                    className="absolute top-1/2 left-0 sm:-left-10 transform -translate-y-1/2 text-white text-2xl sm:text-4xl hover:text-gray-300 z-20 p-1 sm:p-0"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft
                                        size={28}
                                        className="sm:w-9 sm:h-9"
                                    />
                                </button>

                                {/* Next button - responsive positioning */}
                                <button
                                    onClick={showNext}
                                    className="absolute top-1/2 right-0 sm:-right-10 transform -translate-y-1/2 text-white text-2xl sm:text-4xl hover:text-gray-300 z-20 p-1 sm:p-0"
                                    aria-label="Next image"
                                >
                                    <ChevronRight
                                        size={28}
                                        className="sm:w-9 sm:h-9"
                                    />
                                </button>

                                {/* Trash Button */}
                                <button
                                    onClick={(e) =>
                                        handleDelete(
                                            getImageId(
                                                currentItems[selectedIndex],
                                            ),
                                            e,
                                        )
                                    }
                                    className="absolute top-3 sm:top-4 right-10 sm:right-16 p-2 sm:p-3 rounded-full bg-red-500 text-white z-20 hover:bg-red-600 transition"
                                    aria-label="Delete image"
                                >
                                    <Trash
                                        size={16}
                                        className="sm:w-5 sm:h-5"
                                    />
                                </button>

                                {/* Modal Image */}
                                <img
                                    src={getImageUrl(
                                        currentItems[selectedIndex],
                                    )}
                                    alt={`Gallery image ${offset + selectedIndex + 1}`}
                                    className="max-h-[70vh] sm:max-h-[85vh] w-full mx-auto rounded-lg sm:rounded-xl shadow-2xl object-contain"
                                    onClick={(e) => e.stopPropagation()}
                                    loading="lazy"
                                    onError={(e) => {
                                        e.target.src =
                                            "/images/placeholder.jpg";
                                    }}
                                />
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </AdminWrapper>
    );
};

export default Gallery;
