// import React, { useState, useEffect, useMemo } from "react";
// import axios from "axios";
// import { Eye, Trash2, X, FileText } from "lucide-react";
// import AdminWrapper from "@/AdminComponents/AdminWrapper";
// import MyTable from "@/MyTable/MyTable";

// const STATUS_OPTIONS = [
//     { value: "pending", label: "Pending" },
//     { value: "accepted", label: "Accepted" },
//     { value: "rejected", label: "Rejected" },
// ];

// const statusStyles = {
//     pending: "bg-yellow-50 text-yellow-700 border-yellow-300",
//     accepted: "bg-green-50 text-green-700 border-green-300",
//     rejected: "bg-red-50 text-red-700 border-red-300",
// };

// const CareersForm = () => {
//     const [allCareersForm, setAllCareersForm] = useState([]);
//     const [reloadTrigger, setReloadTrigger] = useState(false);
//     const [selectedApplication, setSelectedApplication] = useState(null);
//     const [loading, setLoading] = useState(true);
//     const [updatingId, setUpdatingId] = useState(null);
//     const [page, setPage] = useState(1);
//     const [pagination, setPagination] = useState({
//         current_page: 1,
//         last_page: 1,
//         total: 0,
//         from: 0,
//         to: 0,
//         per_page: 10,
//     });

//     const imgurl = import.meta.env.VITE_IMAGE_PATH;

//     // Fetch applications
//     useEffect(() => {
//         const fetchCareersForm = async () => {
//             try {
//                 setLoading(true);
//                 const response = await axios.get(route("ourcareerforms.index"), {
//                     params: { page },
//                 });
//                 setAllCareersForm(response.data.data || []);
//                 setPagination({
//                     current_page: response.data.current_page,
//                     last_page: response.data.last_page,
//                     total: response.data.total,
//                     from: response.data.from,
//                     to: response.data.to,
//                     per_page: response.data.per_page,
//                 });
//             } catch (error) {
//                 console.error("Error fetching career applications", error);
//             } finally {
//                 setLoading(false);
//             }
//         };

//         fetchCareersForm();
//     }, [reloadTrigger, page]);

//     // Update status only
//     const handleStatusChange = async (id, status) => {
//         try {
//             setUpdatingId(id);
//             const response = await axios.put(
//                 route("ourcareerforms.update", { id }),
//                 { status },
//             );
//             const updated = response.data.data;

//             setAllCareersForm((prev) =>
//                 prev.map((item) => (item.id === id ? updated : item)),
//             );
//             setSelectedApplication((prev) =>
//                 prev && prev.id === id ? updated : prev,
//             );
//         } catch (error) {
//             console.error("Error updating status", error);
//             alert(
//                 error.response?.data?.errors?.status?.[0] ||
//                     "Failed to update status.",
//             );
//         } finally {
//             setUpdatingId(null);
//         }
//     };

//     // Delete application
//     const handleDelete = async (id) => {
//         if (!window.confirm("Are you sure you want to delete this application?")) {
//             return;
//         }

//         try {
//             await axios.delete(route("ourcareerforms.destroy", { id }));

//             // Go back a page if the last item on this page was deleted
//             if (allCareersForm.length === 1 && page > 1) {
//                 setPage((prev) => prev - 1);
//             } else {
//                 setReloadTrigger((prev) => !prev);
//             }
//         } catch (error) {
//             console.error("Error deleting application", error);
//         }
//     };

//     const resumeUrl = (path) => `${imgurl}/${path}`;

//     const renderStatusSelect = (item) => {
//         const current = item.status || "pending";
//         return (
//             <select
//                 value={current}
//                 onChange={(e) => handleStatusChange(item.id, e.target.value)}
//                 disabled={updatingId === item.id}
//                 className={`px-3 py-1 text-xs font-medium border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 ${statusStyles[current]}`}
//             >
//                 {STATUS_OPTIONS.map((opt) => (
//                     <option key={opt.value} value={opt.value}>
//                         {opt.label}
//                     </option>
//                 ))}
//             </select>
//         );
//     };

//     // updatingId is a dependency so the status select's `disabled` state stays current
//     const columns = useMemo(
//         () => [
//             {
//                 Header: "Full Name",
//                 accessor: "full_name",
//                 Cell: ({ value }) => (
//                     <span className="font-medium text-gray-800">{value}</span>
//                 ),
//             },
//             { Header: "Email", accessor: "email" },
//             { Header: "Phone", accessor: "phone_number" },
//             {
//                 Header: "Applied For",
//                 id: "applied_for",
//                 accessor: (row) => row.career?.title || "-",
//             },
//             {
//                 Header: "Experience",
//                 accessor: "experience",
//                 Cell: ({ value }) => value || "-",
//             },
//             {
//                 Header: "Resume",
//                 accessor: "resume",
//                 disableSortBy: true,
//                 Cell: ({ value }) =>
//                     value ? (
//                         <a
//                             href={resumeUrl(value)}
//                             target="_blank"
//                             rel="noopener noreferrer"
//                             className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
//                         >
//                             <FileText size={16} />
//                             View
//                         </a>
//                     ) : (
//                         "-"
//                     ),
//             },
//             {
//                 Header: "Status",
//                 accessor: "status",
//                 Cell: ({ row }) => renderStatusSelect(row.original),
//             },
//             {
//                 Header: "Actions",
//                 id: "actions",
//                 disableSortBy: true,
//                 Cell: ({ row }) => (
//                     <div className="flex gap-2">
//                         <button
//                             onClick={() => setSelectedApplication(row.original)}
//                             className="p-2 text-indigo-600 hover:bg-indigo-50 rounded-full transition"
//                             title="View details"
//                         >
//                             <Eye size={16} />
//                         </button>
//                         <button
//                             onClick={() => handleDelete(row.original.id)}
//                             className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
//                             title="Delete application"
//                         >
//                             <Trash2 size={16} />
//                         </button>
//                     </div>
//                 ),
//             },
//         ],
//         // eslint-disable-next-line react-hooks/exhaustive-deps
//         [updatingId, imgurl, page, allCareersForm.length],
//     );

//     return (
//         <AdminWrapper>
//             <div className="mb-2 flex justify-between items-center">
//                 <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
//                     Careers Form Management
//                 </h1>
//                 <span className="text-sm text-gray-500">
//                     Total: {pagination.total}
//                 </span>
//             </div>

//             <MyTable
//                 columns={columns}
//                 data={allCareersForm}
//                 isLoading={loading}
//                 emptyMessage="No applications found."
//                 serverPagination={{
//                     page: pagination.current_page,
//                     lastPage: pagination.last_page,
//                     total: pagination.total,
//                     from: pagination.from,
//                     to: pagination.to,
//                     perPage: pagination.per_page,
//                     onPageChange: setPage,
//                 }}
//             />

//             {/* Details modal */}
//             {selectedApplication && (
//                 <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
//                     <div className="bg-white rounded-xl max-w-lg w-full p-6 shadow-xl max-h-[90vh] overflow-y-auto">
//                         <div className="flex justify-between items-center mb-6">
//                             <h2 className="text-2xl font-bold text-gray-800">
//                                 Application Details
//                             </h2>
//                             <button
//                                 type="button"
//                                 onClick={() => setSelectedApplication(null)}
//                                 className="p-2 hover:bg-gray-100 rounded-full transition-colors"
//                             >
//                                 <X size={24} />
//                             </button>
//                         </div>

//                         <div className="space-y-4 text-sm">
//                             <div>
//                                 <p className="text-gray-500">Full Name</p>
//                                 <p className="font-medium text-gray-800">
//                                     {selectedApplication.full_name}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-gray-500">Email</p>
//                                 <p className="font-medium text-gray-800">
//                                     {selectedApplication.email}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-gray-500">Phone</p>
//                                 <p className="font-medium text-gray-800">
//                                     {selectedApplication.phone_number}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-gray-500">Applied For</p>
//                                 <p className="font-medium text-gray-800">
//                                     {selectedApplication.career?.title || "-"}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-gray-500">Experience</p>
//                                 <p className="font-medium text-gray-800">
//                                     {selectedApplication.experience || "-"}
//                                 </p>
//                             </div>
//                             <div>
//                                 <p className="text-gray-500 mb-1">Status</p>
//                                 {renderStatusSelect(selectedApplication)}
//                             </div>
//                             <div>
//                                 <p className="text-gray-500">Cover Letter</p>
//                                 <p className="font-medium text-gray-800 whitespace-pre-wrap">
//                                     {selectedApplication.cover_letter || "-"}
//                                 </p>
//                             </div>
//                             {selectedApplication.resume && (
//                                 <div>
//                                     <p className="text-gray-500">Resume</p>
//                                     <a
//                                         href={resumeUrl(selectedApplication.resume)}
//                                         target="_blank"
//                                         rel="noopener noreferrer"
//                                         className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
//                                     >
//                                         <FileText size={16} />
//                                         Open resume
//                                     </a>
//                                 </div>
//                             )}
//                         </div>

//                         <div className="flex justify-end pt-6">
//                             <button
//                                 type="button"
//                                 onClick={() => setSelectedApplication(null)}
//                                 className="px-4 py-2 border border-gray-300 text-gray-700 rounded-full hover:bg-gray-50 transition"
//                             >
//                                 Close
//                             </button>
//                         </div>
//                     </div>
//                 </div>
//             )}
//         </AdminWrapper>
//     );
// };

// export default CareersForm;



import React, { useState, useEffect, useMemo } from "react";
import axios from "axios";
import { Eye, Trash2, FileText } from "lucide-react";
import AdminWrapper from "@/AdminComponents/AdminWrapper";
import MyTable from "@/MyTable/MyTable";
import CareerFormPopup from "../PopUpDetails/CareerFormPopup";

const STATUS_OPTIONS = [
    { value: "pending", label: "Pending" },
    { value: "accepted", label: "Accepted" },
    { value: "rejected", label: "Rejected" },
];

const statusStyles = {
    pending: "bg-yellow-50 text-yellow-700 border-yellow-300",
    accepted: "bg-green-50 text-green-700 border-green-300",
    rejected: "bg-red-50 text-red-700 border-red-300",
};

const CareersForm = () => {
    const [allCareersForm, setAllCareersForm] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [selectedApplication, setSelectedApplication] = useState(null);
    const [loading, setLoading] = useState(true);
    const [updatingId, setUpdatingId] = useState(null);
    const [page, setPage] = useState(1);
    const [pagination, setPagination] = useState({
        current_page: 1,
        last_page: 1,
        total: 0,
        from: 0,
        to: 0,
        per_page: 10,
    });

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Fetch applications
    useEffect(() => {
        const fetchCareersForm = async () => {
            try {
                setLoading(true);
                const response = await axios.get(route("ourcareerforms.index"), {
                    params: { page },
                });
                setAllCareersForm(response.data.data || []);
                setPagination({
                    current_page: response.data.current_page,
                    last_page: response.data.last_page,
                    total: response.data.total,
                    from: response.data.from,
                    to: response.data.to,
                    per_page: response.data.per_page,
                });
            } catch (error) {
                console.error("Error fetching career applications", error);
            } finally {
                setLoading(false);
            }
        };

        fetchCareersForm();
    }, [reloadTrigger, page]);

    // Update status only
    const handleStatusChange = async (id, status) => {
        try {
            setUpdatingId(id);
            const response = await axios.put(
                route("ourcareerforms.update", { id }),
                { status },
            );
            const updated = response.data.data;

            setAllCareersForm((prev) =>
                prev.map((item) => (item.id === id ? updated : item)),
            );
            setSelectedApplication((prev) =>
                prev && prev.id === id ? updated : prev,
            );
        } catch (error) {
            console.error("Error updating status", error);
            alert(
                error.response?.data?.errors?.status?.[0] ||
                    "Failed to update status.",
            );
        } finally {
            setUpdatingId(null);
        }
    };

    // Delete application
    const handleDelete = async (id) => {
        if (!window.confirm("Are you sure you want to delete this application?")) {
            return;
        }

        try {
            await axios.delete(route("ourcareerforms.destroy", { id }));

            // Go back a page if the last item on this page was deleted
            if (allCareersForm.length === 1 && page > 1) {
                setPage((prev) => prev - 1);
            } else {
                setReloadTrigger((prev) => !prev);
            }
        } catch (error) {
            console.error("Error deleting application", error);
        }
    };

    // View application details (popup)
    const handleView = (application) => {
        setSelectedApplication(application);
    };

    const resumeUrl = (path) => `${imgurl}/${path}`;

    const renderStatusSelect = (item) => {
        const current = item.status || "pending";
        return (
            <select
                value={current}
                onChange={(e) => handleStatusChange(item.id, e.target.value)}
                disabled={updatingId === item.id}
                className={`px-3 py-1 text-xs font-medium border rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 disabled:opacity-50 ${statusStyles[current]}`}
            >
                {STATUS_OPTIONS.map((opt) => (
                    <option key={opt.value} value={opt.value}>
                        {opt.label}
                    </option>
                ))}
            </select>
        );
    };

    // updatingId is a dependency so the status select's `disabled` state stays current
    const columns = useMemo(
        () => [
            {
                Header: "ID",
                accessor: (row, i) => i + 1,
                id: "rowIndex",
            },
            {
                Header: "Full Name",
                accessor: "full_name",
                Cell: ({ value }) => (
                    <span className="font-medium text-gray-800">{value}</span>
                ),
            },
            { Header: "Email", accessor: "email" },
            { Header: "Phone", accessor: "phone_number" },
            {
                Header: "Applied For",
                id: "applied_for",
                accessor: (row) => row.career?.title || "-",
            },
            {
                Header: "Experience",
                accessor: "experience",
                Cell: ({ value }) => value || "-",
            },
            {
                Header: "Resume",
                accessor: "resume",
                disableSortBy: true,
                Cell: ({ value }) =>
                    value ? (
                        <a
                            href={resumeUrl(value)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-indigo-600 hover:underline"
                        >
                            <FileText size={16} />
                            View
                        </a>
                    ) : (
                        "-"
                    ),
            },
            {
                Header: "Status",
                accessor: "status",
                Cell: ({ row }) => renderStatusSelect(row.original),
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
                            onClick={() => handleDelete(row.original.id)}
                            className="p-2 text-red-600 hover:bg-red-50 rounded-full transition"
                            title="Delete application"
                        >
                            <Trash2 size={16} />
                        </button>
                    </div>
                ),
            },
        ],
        // eslint-disable-next-line react-hooks/exhaustive-deps
        [updatingId, imgurl, page, allCareersForm.length],
    );

    return (
        <AdminWrapper>
            <div className="mb-2 flex justify-between items-center">
                <h1 className="text-2xl lg:text-3xl font-bold text-gray-800">
                    Careers Form Management
                </h1>
                <span className="text-sm text-gray-500">
                    Total: {pagination.total}
                </span>
            </div>

            <MyTable
                columns={columns}
                data={allCareersForm}
                isLoading={loading}
                emptyMessage="No applications found."
                serverPagination={{
                    page: pagination.current_page,
                    lastPage: pagination.last_page,
                    total: pagination.total,
                    from: pagination.from,
                    to: pagination.to,
                    perPage: pagination.per_page,
                    onPageChange: setPage,
                }}
            />

            <CareerFormPopup
                application={selectedApplication}
                onClose={() => setSelectedApplication(null)}
                statusControl={
                    selectedApplication &&
                    renderStatusSelect(selectedApplication)
                }
                resumeUrl={resumeUrl}
            />
        </AdminWrapper>
    );
};

export default CareersForm;
