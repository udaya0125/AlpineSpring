import React, { useState, useMemo, useEffect } from "react";
import { useTable, useSortBy, usePagination } from "react-table";
import {
    Plus,
    ChevronUp,
    ChevronDown,
    ChevronLeft,
    ChevronRight,
    Edit,
    Trash2,
} from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import axios from "axios";
import AddFacilityForm from "@/AddFormComponents/AddFacilityForm";
import EditFacilityForm from "@/EditFormComponents/EditFacilityForm";

const Facility = () => {
    const [allFacility, setAllFacility] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingFacility, setEditingFacility] = useState(null); 
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Use Effect
    useEffect(() => {
        const fetchFacility = async () => {
            try {
                const response = await axios.get(route("ourfacility.index"));
                setAllFacility(response.data);
            } catch (error) {
                console.error("fetching error ", error);
            }
        };

        fetchFacility();
    }, [reloadTrigger]);

    // handleDelete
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

    // handleEdit
    const handleEdit = (facility) => {
        setEditingFacility(facility);
        setShowEditForm(true);
    };

    // HandleCreate for new facility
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

    // HandleUpdate after the edit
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
                }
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
                // Header: "ID", accessor: "id" 
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
                width: 60,
            },
            {
                Header: "Image",
                accessor: "image",
                Cell: ({ value }) => (
                    <div className="w-16 h-16 overflow-hidden rounded-md">
                        <img
                            src={`${imgurl}/${value}`}
                            alt="Facility"
                            className="w-full h-full object-cover"
                        />
                    </div>
                ),
            },
            { Header: "Title", accessor: "title" },
            {
                Header: "Description",
                accessor: "description",
                Cell: ({ value }) => {
                    const maxLength = 50;
                    const truncatedText = value.length > maxLength 
                        ? `${value.slice(0, maxLength)}...` 
                        : value;
                    
                    return (
                        <span title={value}>{truncatedText}</span>
                    );
                },
            },
            {
                Header: "Actions",
                Cell: ({ row }) => (
                    <div className="flex space-x-2">
                        <button
                            onClick={() => handleEdit(row.original)}
                            className="text-blue-600 hover:text-blue-900 transition-colors"
                        >
                            <Edit size={18} />
                        </button>
                        <button
                            onClick={() => handleDelete(row.original.id)}
                            className="text-red-600 hover:text-red-900 transition-colors"
                        >
                            <Trash2 size={18} />
                        </button>
                    </div>
                ),
            },
        ],
        []
    );

    const {
        getTableProps,
        getTableBodyProps,
        headerGroups,
        page,
        prepareRow,
        canPreviousPage,
        canNextPage,
        pageOptions,
        pageCount,
        gotoPage,
        nextPage,
        previousPage,
        setPageSize,
        state: { pageIndex, pageSize },
    } = useTable(
        {
            columns,
            data: allFacility,
            initialState: { pageIndex: 0, pageSize: 5 },
        },
        useSortBy,
        usePagination
    );

    const resetForms = () => {
        setEditingFacility(null);
        setShowAddForm(false);
        setShowEditForm(false);
    };

    return (
        <AdminWrapper>
            <div className="bg-white rounded-lg shadow-md p-6">
                {/* Header with Add Button */}
                <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        Facility Management
                    </h1>
                    <button
                        onClick={() => setShowAddForm(true)}
                        className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
                    >
                        <Plus size={18} className="hidden md:block" />
                        <span>Add Facility</span>
                    </button>
                </div>

                {/* Add Facility Form */}
                <AddFacilityForm 
                    showForm={showAddForm} 
                    setShowForm={setShowAddForm}
                    handleCreate={handleCreate}
                    onSuccess={resetForms}
                />

                {/* Edit Facility Form */}
                <EditFacilityForm
                    showForm={showEditForm} 
                    setShowForm={setShowEditForm}
                    editingFacility={editingFacility}
                    setEditingFacility={setEditingFacility}
                    handleUpdate={handleUpdate}
                    onSuccess={resetForms}
                />

                {/* Table */}
                <div className="overflow-x-auto rounded-lg shadow">
                    <table
                        {...getTableProps()}
                        className="min-w-full divide-y divide-gray-200"
                    >
                        <thead className="bg-gray-50">
                            {headerGroups.map((headerGroup) => (
                                <tr {...headerGroup.getHeaderGroupProps()}>
                                    {headerGroup.headers.map((column) => (
                                        <th
                                            {...column.getHeaderProps(
                                                column.getSortByToggleProps()
                                            )}
                                            className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider"
                                        >
                                            <div className="flex items-center">
                                                {column.render("Header")}
                                                {column.isSorted ? (
                                                    column.isSortedDesc ? (
                                                        <ChevronDown
                                                            size={16}
                                                            className="ml-1"
                                                        />
                                                    ) : (
                                                        <ChevronUp
                                                            size={16}
                                                            className="ml-1"
                                                        />
                                                    )
                                                ) : (
                                                    ""
                                                )}
                                            </div>
                                        </th>
                                    ))}
                                </tr>
                            ))}
                        </thead>
                        <tbody
                            {...getTableBodyProps()}
                            className="bg-white divide-y divide-gray-200"
                        >
                            {page.length === 0 ? (
                                <tr>
                                    <td
                                        colSpan={columns.length}
                                        className="px-6 py-4 text-center text-sm text-gray-500"
                                    >
                                        No facilities found.
                                    </td>
                                </tr>
                            ) : (
                                page.map((row) => {
                                    prepareRow(row);
                                    return (
                                        <tr
                                            {...row.getRowProps()}
                                            className="hover:bg-gray-50 transition"
                                        >
                                            {row.cells.map((cell) => (
                                                <td
                                                    {...cell.getCellProps()}
                                                    className="px-6 py-4 whitespace-nowrap text-sm text-gray-900"
                                                >
                                                    {cell.render("Cell")}
                                                </td>
                                            ))}
                                        </tr>
                                    );
                                })
                            )}
                        </tbody>
                    </table>
                </div>

                {/* Pagination */}
                <div className="flex items-center justify-between flex-col md:flex-row mt-4">
                    <div className="flex items-center">
                        <span className="text-sm text-gray-700 mr-2">Show</span>
                        <select
                            value={pageSize}
                            onChange={(e) =>
                                setPageSize(Number(e.target.value))
                            }
                            className="border border-gray-300 rounded-md px-2 py-1 text-sm"
                        >
                            {[5, 10, 20].map((size) => (
                                <option key={size} value={size}>
                                    {size}
                                </option>
                            ))}
                        </select>
                        <span className="text-sm text-gray-700 ml-2">
                            entries
                        </span>
                    </div>

                    <div className="flex items-center space-x-2 mt-2 md:mt-0">
                        <button
                            onClick={() => gotoPage(0)}
                            disabled={!canPreviousPage}
                            className={`p-1 rounded ${
                                !canPreviousPage
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-200"
                            }`}
                        >
                            <ChevronLeft size={20} />
                        </button>
                        <button
                            onClick={() => previousPage()}
                            disabled={!canPreviousPage}
                            className={`px-3 py-1 rounded ${
                                !canPreviousPage
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-200"
                            }`}
                        >
                            Previous
                        </button>
                        <span className="text-sm text-gray-700">
                            Page <strong>{pageIndex + 1}</strong> of{" "}
                            <strong>{pageOptions.length}</strong>
                        </span>
                        <button
                            onClick={() => nextPage()}
                            disabled={!canNextPage}
                            className={`px-3 py-1 rounded ${
                                !canNextPage
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-200"
                            }`}
                        >
                            Next
                        </button>
                        <button
                            onClick={() => gotoPage(pageCount - 1)}
                            disabled={!canNextPage}
                            className={`p-1 rounded ${
                                !canNextPage
                                    ? "opacity-50 cursor-not-allowed"
                                    : "hover:bg-gray-200"
                            }`}
                        >
                            <ChevronRight size={20} />
                        </button>
                    </div>
                </div>
            </div>
        </AdminWrapper>
    );
};

export default Facility;