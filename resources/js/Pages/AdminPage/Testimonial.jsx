// import React, { useState, useMemo, useEffect } from "react";
// import { useTable, useSortBy, usePagination } from "react-table";
// import {
//     Plus,
//     ChevronUp,
//     ChevronDown,
//     ChevronLeft,
//     ChevronRight,
//     Edit,
//     Trash2,
// } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import axios from "axios";
// import AddTestimonialForm from "@/AddFormComponents/AddTestimonialForm";
// import EditTestimonialForm from "@/EditFormComponents/EditTestimonialForm";

// const Testimonial = () => {
//     const [allReview, setAllReview] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingReview, setEditingReview] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     // Use Effect
//     useEffect(() => {
//         const fetchTestimonials = async () => {
//             try {
//                 const response = await axios.get(route("ourtest.index"));
//                 setAllReview(response.data);
//             } catch (error) {
//                 console.error("fetching error ", error);
//             }
//         };

//         fetchTestimonials();
//     }, [reloadTrigger]);

//     // handleDelete
//     const handleDelete = async (id) => {
//         if (
//             window.confirm("Are you sure you want to delete this testimonial?")
//         ) {
//             try {
//                 await axios.delete(route("ourtest.destroy", { id: id }));
//                 setReloadTrigger((prev) => !prev);
//             } catch (error) {
//                 console.log("Error deleting testimonial:", error);
//                 alert("Error deleting testimonial. Please try again.");
//             }
//         }
//     };

//     // handleEdit
//     const handleEdit = (review) => {
//         setEditingReview(review);
//         setShowEditForm(true);
//     };

//     const columns = useMemo(
//         () => [
//             {
//                 // Header: "Id", accessor: "id"
//                 Header: "ID",
//                 accessor: (row, i) => i + 1,
//                 id: "rowIndex",
//                 width: 60,
//             },
//             { Header: "Name", accessor: "name" },
//             {
//                 Header: "Description",
//                 accessor: "description",
//                 Cell: ({ value }) => {
//                     const truncatedDescription =
//                         value.length > 50 ? value.slice(0, 50) + "..." : value;
//                     return <span title={value}>{truncatedDescription}</span>;
//                 },
//             },
//             { Header: "Title", accessor: "title" },
//             {
//                 Header: "Actions",
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors"
//                             title="Edit testimonial"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors"
//                             title="Delete testimonial"
//                         >
//                             <Trash2 size={18} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         [],
//     );

//     const {
//         getTableProps,
//         getTableBodyProps,
//         headerGroups,
//         page,
//         prepareRow,
//         canPreviousPage,
//         canNextPage,
//         pageOptions,
//         pageCount,
//         gotoPage,
//         nextPage,
//         previousPage,
//         setPageSize,
//         state: { pageIndex, pageSize },
//     } = useTable(
//         {
//             columns,
//             data: allReview,
//             initialState: { pageIndex: 0, pageSize: 5 },
//         },
//         useSortBy,
//         usePagination,
//     );

//     return (
//         <AdminWrapper>
//             <div className="bg-white rounded-lg shadow-md p-6">
//                 {/* Header with Add Button */}
//                 <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         Testimonial Management
//                     </h1>
//                     <button
//                         onClick={() => setShowAddForm(true)}
//                         className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Add Testimonial</span>
//                     </button>
//                 </div>

//                 {/* Add Form */}
//                 <AddTestimonialForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 {/* Edit Form */}
//                 <EditTestimonialForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingReview={editingReview}
//                     setEditingReview={setEditingReview}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 {/* Table */}
//                 <div className="overflow-x-auto rounded-lg shadow">
//                     <table
//                         {...getTableProps()}
//                         className="min-w-full divide-y divide-gray-200"
//                     >
//                         <thead className="bg-gray-50">
//                             {headerGroups.map((headerGroup) => (
//                                 <tr {...headerGroup.getHeaderGroupProps()}>
//                                     {headerGroup.headers.map((column) => (
//                                         <th
//                                             {...column.getHeaderProps(
//                                                 column.getSortByToggleProps(),
//                                             )}
//                                             className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
//                                         >
//                                             <div className="flex items-center">
//                                                 {column.render("Header")}
//                                                 {column.isSorted ? (
//                                                     column.isSortedDesc ? (
//                                                         <ChevronDown
//                                                             size={16}
//                                                             className="ml-1"
//                                                         />
//                                                     ) : (
//                                                         <ChevronUp
//                                                             size={16}
//                                                             className="ml-1"
//                                                         />
//                                                     )
//                                                 ) : (
//                                                     ""
//                                                 )}
//                                             </div>
//                                         </th>
//                                     ))}
//                                 </tr>
//                             ))}
//                         </thead>
//                         <tbody
//                             {...getTableBodyProps()}
//                             className="bg-white divide-y divide-gray-200"
//                         >
//                             {page.length === 0 ? (
//                                 <tr>
//                                     <td
//                                         colSpan={columns.length}
//                                         className="px-6 py-4 text-center text-sm text-gray-500"
//                                     >
//                                         No testimonials found.
//                                     </td>
//                                 </tr>
//                             ) : (
//                                 page.map((row) => {
//                                     prepareRow(row);
//                                     return (
//                                         <tr
//                                             {...row.getRowProps()}
//                                             className="hover:bg-gray-50 transition"
//                                         >
//                                             {row.cells.map((cell) => (
//                                                 <td
//                                                     {...cell.getCellProps()}
//                                                     className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
//                                                 >
//                                                     {cell.render("Cell")}
//                                                 </td>
//                                             ))}
//                                         </tr>
//                                     );
//                                 })
//                             )}
//                         </tbody>
//                     </table>
//                 </div>

//                 {/* Pagination */}
//                 <div className="flex items-center justify-between flex-col md:flex-row mt-4">
//                     <div className="flex items-center">
//                         <span className="text-sm text-gray-700 mr-2">Show</span>
//                         <select
//                             value={pageSize}
//                             onChange={(e) =>
//                                 setPageSize(Number(e.target.value))
//                             }
//                             className="border border-gray-300 rounded-md px-2 py-1 text-sm"
//                         >
//                             {[5, 10, 20].map((size) => (
//                                 <option key={size} value={size}>
//                                     {size}
//                                 </option>
//                             ))}
//                         </select>
//                         <span className="text-sm text-gray-700 ml-2">
//                             entries
//                         </span>
//                     </div>

//                     <div className="flex items-center space-x-2 mt-2 md:mt-0">
//                         <button
//                             onClick={() => gotoPage(0)}
//                             disabled={!canPreviousPage}
//                             className={`p-1 rounded ${
//                                 !canPreviousPage
//                                     ? "opacity-50 cursor-not-allowed"
//                                     : "hover:bg-gray-200"
//                             }`}
//                         >
//                             <ChevronLeft size={20} />
//                         </button>
//                         <button
//                             onClick={() => previousPage()}
//                             disabled={!canPreviousPage}
//                             className={`px-3 py-1 rounded ${
//                                 !canPreviousPage
//                                     ? "opacity-50 cursor-not-allowed"
//                                     : "hover:bg-gray-200"
//                             }`}
//                         >
//                             Previous
//                         </button>
//                         <span className="text-sm text-gray-700">
//                             Page <strong>{pageIndex + 1}</strong> of{" "}
//                             <strong>{pageOptions.length}</strong>
//                         </span>
//                         <button
//                             onClick={() => nextPage()}
//                             disabled={!canNextPage}
//                             className={`px-3 py-1 rounded ${
//                                 !canNextPage
//                                     ? "opacity-50 cursor-not-allowed"
//                                     : "hover:bg-gray-200"
//                             }`}
//                         >
//                             Next
//                         </button>
//                         <button
//                             onClick={() => gotoPage(pageCount - 1)}
//                             disabled={!canNextPage}
//                             className={`p-1 rounded ${
//                                 !canNextPage
//                                     ? "opacity-50 cursor-not-allowed"
//                                     : "hover:bg-gray-200"
//                             }`}
//                         >
//                             <ChevronRight size={20} />
//                         </button>
//                     </div>
//                 </div>
//             </div>
//         </AdminWrapper>
//     );
// };

// export default Testimonial;


import React, { useState, useMemo, useEffect } from "react";
import { Plus, Edit, Trash2, Edit2 } from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import axios from "axios";
import AddTestimonialForm from "@/AddFormComponents/AddTestimonialForm";
import EditTestimonialForm from "@/EditFormComponents/EditTestimonialForm";

const Testimonial = () => {
    const [allReview, setAllReview] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingReview, setEditingReview] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    useEffect(() => {
        const fetchTestimonials = async () => {
            try {
                setLoading(true);
                const response = await axios.get(route("ourtest.index"));
                setAllReview(response.data);
            } catch (error) {
                console.error("fetching error ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchTestimonials();
    }, [reloadTrigger]);

    const handleDelete = async (id) => {
        if (
            window.confirm("Are you sure you want to delete this testimonial?")
        ) {
            try {
                await axios.delete(route("ourtest.destroy", { id: id }));
                setReloadTrigger((prev) => !prev);
            } catch (error) {
                console.log("Error deleting testimonial:", error);
                alert("Error deleting testimonial. Please try again.");
            }
        }
    };

    const handleEdit = (review) => {
        setEditingReview(review);
        setShowEditForm(true);
    };

    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            { Header: "Name", accessor: "name" },
            {
                Header: "Description",
                accessor: "description",
                Cell: ({ value }) => {
                    const text = value || "";
                    const truncated =
                        text.length > 50 ? text.slice(0, 50) + "..." : text;
                    return <span title={text}>{truncated || "-"}</span>;
                },
            },
            { Header: "Title", accessor: "title" },
            {
                Header: "Actions",
                id: "actions",
                disableSortBy: true,
                Cell: ({ row }) => (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="text-blue-600 hover:text-blue-900 transition-colors"
                            title="Edit testimonial"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                            title="Delete testimonial"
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
                {/* Header with Add Button */}
                <div className="flex flex-wrap items-center justify-between mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Testimonial Management
                    </h1>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                    >
                        <Plus size={18} className="hidden md:block" />
                        <span>Create</span>
                    </button>
                </div>

                <AddTestimonialForm
                    showForm={showAddForm}
                    setShowForm={setShowAddForm}
                    setReloadTrigger={setReloadTrigger}
                />

                <EditTestimonialForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingReview={editingReview}
                    setEditingReview={setEditingReview}
                    setReloadTrigger={setReloadTrigger}
                />

                <MyTable
                    columns={columns}
                    data={allReview}
                    isLoading={loading}
                    emptyMessage="No testimonials found."
                />
            </div>
        </AdminWrapper>
    );
};

export default Testimonial;
