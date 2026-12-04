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
//     User,
//     Mail,
// } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import axios from "axios";
// import AddUserForm from "@/AddFormComponents/AddUserForm";
// import EditUserForm from "@/EditFormComponents/EditUserForm";

// const UserManagement = () => {
//     const [allUsers, setAllUsers] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [editingUser, setEditingUser] = useState(null);
//     const [showAddForm, setShowAddForm] = useState(false);
//     const [showEditForm, setShowEditForm] = useState(false);

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     const colors = [
//         "bg-red-100 text-red-700",
//         "bg-green-100 text-green-700",
//         "bg-blue-100 text-blue-700",
//         "bg-purple-100 text-purple-700",
//         "bg-yellow-100 text-yellow-700",
//         "bg-pink-100 text-pink-700",
//         "bg-indigo-100 text-indigo-700",
//         "bg-teal-100 text-teal-700",
//     ];

//     const getInitials = (name) => {
//         if (!name) return "?";
//         const parts = name.trim().split(" ");
//         if (parts.length >= 2) {
//             return (
//                 parts[0].charAt(0).toUpperCase() +
//                 parts[parts.length - 1].charAt(0).toUpperCase()
//             );
//         }
//         return parts[0].charAt(0).toUpperCase();
//     };

//     const getColorClass = (name) => {
//         if (!name) return colors[Math.floor(Math.random() * colors.length)];
//         return colors[name.charCodeAt(0) % colors.length];
//     };

//     // Fetch users on mount or reload trigger
//     useEffect(() => {
//         const fetchUsers = async () => {
//             try {
//                 const response = await axios.get(route("ouruser.index"));
//                 setAllUsers(response.data);
//                 console.log(response.data);
//             } catch (error) {
//                 console.error("Fetching error: ", error);
//             }
//         };

//         fetchUsers();
//     }, [reloadTrigger]);

//     // Handle Delete User
//     const handleDelete = async (id) => {
//         if (!confirm("Are you sure you want to delete this user?")) {
//             return;
//         }

//         try {
//             const response = await axios.delete(
//                 route("ouruser.destroy", { id }),
//             );
//             setReloadTrigger((prev) => !prev);
//             console.log("User deleted successfully:", response.data.message);
//         } catch (error) {
//             console.error("Delete error:", error);
//             if (error.response?.data?.message) {
//                 alert(error.response.data.message);
//             } else {
//                 alert("Error deleting user. Please try again.");
//             }
//         }
//     };

//     // Handle Edit
//     const handleEdit = (user) => {
//         setEditingUser(user);
//         setShowEditForm(true);
//     };

//     // Handle Add
//     const handleAdd = () => {
//         setShowAddForm(true);
//     };

//     // Format date
//     const formatDate = (dateString) => {
//         if (!dateString) return "N/A";
//         return new Date(dateString).toLocaleDateString();
//     };

//     // Define columns
//     const columns = useMemo(
//         () => [
//             {
//                 // Header: "ID",
//                 // accessor: "id",
//                 // width: 50,
//                 Header: "ID",
//                 accessor: (row, i) => i + 1,
//                 id: "rowIndex",
//                 width: 60,
//             },
//             {
//                 Header: "Image",
//                 accessor: "image",
//                 Cell: ({ value, row }) => (
//                     <div className="flex items-center justify-center">
//                         {value ? (
//                             <img
//                                 src={`${imgurl}/${value}`}
//                                 alt="User"
//                                 className="w-10 h-10 rounded-full object-cover"
//                             />
//                         ) : (
//                             <div
//                                 className={`w-10 h-10 rounded-full flex items-center justify-center ${getColorClass(
//                                     row.original.name,
//                                 )}`}
//                             >
//                                 <span className="font-bold text-sm">
//                                     {getInitials(row.original.name)}
//                                 </span>
//                             </div>
//                         )}
//                     </div>
//                 ),
//                 width: 80,
//             },
//             {
//                 Header: "Name",
//                 accessor: "name",
//                 Cell: ({ value, row }) => (
//                     <button
//                         onClick={() => handleViewUser(row.original)}
//                         className="font-medium text-gray-900 hover:text-blue-600 transition-colors text-left"
//                     >
//                         {value}
//                     </button>
//                 ),
//             },
//             {
//                 Header: "Email",
//                 accessor: "email",
//                 Cell: ({ value }) => (
//                     <div className="flex items-center text-gray-600">
//                         <Mail size={14} className="mr-2" />
//                         {value}
//                     </div>
//                 ),
//             },
//             {
//                 Header: "Actions",
//                 Cell: ({ row }) => (
//                     <div className="flex space-x-2">
//                         <button
//                             onClick={() => handleEdit(row.original)}
//                             className="text-blue-600 hover:text-blue-900 transition-colors p-2 rounded-full hover:bg-blue-50"
//                             title="Edit User"
//                         >
//                             <Edit size={18} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="text-red-600 hover:text-red-900 transition-colors p-2 rounded-full hover:bg-red-50"
//                             title="Delete User"
//                         >
//                             <Trash2 size={18} />
//                         </button>
//                     </div>
//                 ),
//                 width: 120,
//             },
//         ],
//         [],
//     );
//     console.log(allUsers);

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
//             data: allUsers,
//             initialState: { pageIndex: 0, pageSize: 10 },
//         },
//         useSortBy,
//         usePagination,
//     );
//     console.log(allUsers);
//     return (
//         <AdminWrapper>
//             <div className="bg-white rounded-lg shadow-md p-6">
//                 {/* Header */}
//                 <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
//                     <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
//                         User Management
//                     </h1>
//                     <button
//                         onClick={handleAdd}
//                         className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
//                     >
//                         <Plus size={18} className="hidden md:block" />
//                         <span>Add User</span>
//                     </button>
//                 </div>

//                 {/* Add Form */}
//                 <AddUserForm
//                     showForm={showAddForm}
//                     setShowForm={setShowAddForm}
//                     setReloadTrigger={setReloadTrigger}
//                 />

//                 {/* Edit Form */}
//                 <EditUserForm
//                     showForm={showEditForm}
//                     setShowForm={setShowEditForm}
//                     editingUser={editingUser}
//                     setEditingUser={setEditingUser}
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
//                                                 ) : null}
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
//                                         className="px-6 py-8 text-center text-sm text-gray-500"
//                                     >
//                                         <div className="flex items-center justify-center gap-2 text-gray-500">
//                                             <User className="w-5 h-5" />
//                                             <span>No users found.</span>
//                                         </div>
//                                     </td>
//                                 </tr>
//                             ) : (
//                                 page.map((row) => {
//                                     prepareRow(row);
//                                     return (
//                                         <tr
//                                             {...row.getRowProps()}
//                                             className="hover:bg-gray-50 transition duration-150"
//                                         >
//                                             {row.cells.map((cell) => (
//                                                 <td
//                                                     {...cell.getCellProps()}
//                                                     className="px-6 py-4 whitespace-nowrap text-sm"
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
//                             {[5, 10, 20, 50].map((size) => (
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

// export default UserManagement;



import React, { useState, useMemo, useEffect } from "react";
import { Plus, Edit, Trash2, Mail } from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import axios from "axios";
import AddUserForm from "@/AddFormComponents/AddUserForm";
import EditUserForm from "@/EditFormComponents/EditUserForm";

const colors = [
    "bg-red-100 text-red-700",
    "bg-green-100 text-green-700",
    "bg-blue-100 text-blue-700",
    "bg-purple-100 text-purple-700",
    "bg-yellow-100 text-yellow-700",
    "bg-pink-100 text-pink-700",
    "bg-indigo-100 text-indigo-700",
    "bg-teal-100 text-teal-700",
];

const getInitials = (name) => {
    if (!name) return "?";
    const parts = name.trim().split(" ");
    if (parts.length >= 2) {
        return (
            parts[0].charAt(0).toUpperCase() +
            parts[parts.length - 1].charAt(0).toUpperCase()
        );
    }
    return parts[0].charAt(0).toUpperCase();
};

const getColorClass = (name) => {
    if (!name) return colors[0];
    return colors[name.charCodeAt(0) % colors.length];
};

const UserManagement = () => {
    const [allUsers, setAllUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingUser, setEditingUser] = useState(null);
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Fetch users on mount or reload trigger
    useEffect(() => {
        const fetchUsers = async () => {
            try {
                setLoading(true);
                const response = await axios.get(route("ouruser.index"));
                setAllUsers(response.data);
            } catch (error) {
                console.error("Fetching error: ", error);
            } finally {
                setLoading(false);
            }
        };

        fetchUsers();
    }, [reloadTrigger]);

    const handleDelete = async (id) => {
        if (!confirm("Are you sure you want to delete this user?")) {
            return;
        }

        try {
            await axios.delete(route("ouruser.destroy", { id }));
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.error("Delete error:", error);
            alert(
                error.response?.data?.message ||
                    "Error deleting user. Please try again.",
            );
        }
    };

    const handleEdit = (user) => {
        setEditingUser(user);
        setShowEditForm(true);
    };

    const handleAdd = () => {
        setShowAddForm(true);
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
                Cell: ({ value, row }) => (
                    <div className="flex items-center">
                        {value ? (
                            <img
                                src={`${imgurl}/${value}`}
                                alt="User"
                                className="w-10 h-10 rounded-full object-cover"
                            />
                        ) : (
                            <div
                                className={`w-10 h-10 rounded-full flex items-center justify-center ${getColorClass(
                                    row.original.name,
                                )}`}
                            >
                                <span className="font-bold text-sm">
                                    {getInitials(row.original.name)}
                                </span>
                            </div>
                        )}
                    </div>
                ),
            },
            {
                Header: "Name",
                accessor: "name",
                Cell: ({ value }) => (
                    <span className="font-medium text-gray-900">{value}</span>
                ),
            },
            {
                Header: "Email",
                accessor: "email",
                Cell: ({ value }) => (
                    <div className="flex items-center text-gray-600">
                        <Mail size={14} className="mr-2" />
                        {value}
                    </div>
                ),
            },
            {
                Header: "Actions",
                id: "actions",
                disableSortBy: true,
                Cell: ({ row }) => (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="text-blue-600 hover:text-blue-900 transition-colors p-2 rounded-full hover:bg-blue-50"
                            title="Edit User"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="text-red-600 hover:text-red-900 transition-colors p-2 rounded-full hover:bg-red-50"
                            title="Delete User"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ),
            },
        ],
        [imgurl],
    );

    return (
        <AdminWrapper>
            <div className="">
                {/* Header */}
                <div className="flex flex-wrap items-center justify-between mb-2">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        User Management
                    </h1>
                    <button
                        onClick={handleAdd}
                        className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                    >
                        <Plus size={18} className="hidden md:block" />
                        <span>Create</span>
                    </button>
                </div>

                <AddUserForm
                    showForm={showAddForm}
                    setShowForm={setShowAddForm}
                    setReloadTrigger={setReloadTrigger}
                />

                <EditUserForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingUser={editingUser}
                    setEditingUser={setEditingUser}
                    setReloadTrigger={setReloadTrigger}
                />

                <MyTable
                    columns={columns}
                    data={allUsers}
                    isLoading={loading}
                    emptyMessage="No users found."
                />
            </div>
        </AdminWrapper>
    );
};

export default UserManagement;
