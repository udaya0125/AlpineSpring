import AdminWrapper from "@/AdminComponents/AdminWrapper";
import { Plus, Edit, Trash2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import AddAboutUsForm from "@/AddFormComponents/AddAboutUsForm";
import EditAboutUsForm from "@/EditFormComponents/EditAboutUsForm";

const AboutUs = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [allAboutus, setAllAboutus] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingAboutus, setEditingAboutus] = useState(null);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

    // Use Effect to fetch data
    useEffect(() => {
        const fetchAboutUs = async () => {
            try {
                const response = await axios.get(route("ouraboutus.index"));
                setAllAboutus(response.data);
            } catch (error) {
                console.error("fetching error ", error);
            }
        };

        fetchAboutUs();
    }, [reloadTrigger]);

    // handleDelete
    const handleDelete = async (id) => {
        if (
            !confirm("Are you sure you want to delete this About Us content?")
        ) {
            return;
        }

        try {
            await axios.delete(route("ouraboutus.destroy", { id: id }));
            setReloadTrigger((prev) => !prev);
        } catch (error) {
            console.log("Error deleting about us", error);
            alert("Error deleting content. Please try again.");
        }
    };

    // handleEdit
    const handleEdit = (aboutus) => {
        setEditingAboutus(aboutus);
        setShowEditForm(true);
    };

    const handleAddNew = () => {
        setShowAddForm(true);
    };

    const handleFormClose = () => {
        setShowAddForm(false);
        setShowEditForm(false);
        setEditingAboutus(null);
    };

    const hasContent = allAboutus.length > 0;

    const renderAboutUsItem = (about, index, isMain = false) => (
        <div
            className={`max-w-6xl mx-auto flex flex-col md:flex-row gap-8 relative ${!isMain ? "mt-12" : ""}`}
        >
            {/* Left Image Section */}
            <div className="w-full md:w-1/2 flex justify-center">
                <div className="p-6">
                    {about.image ? (
                        <img
                            src={`${imgurl}/${about.image}`}
                            alt={about.title || "Alpine Hotel"}
                            className="w-full h-[250px] md:h-[465px] lg:h-[600px] object-cover rounded-2xl shadow-lg"
                        />
                    ) : (
                        <div className="w-full h-[250px] md:h-[465px] lg:h-[600px] bg-gray-200 rounded-2xl shadow-lg flex items-center justify-center">
                            <span className="text-gray-500">
                                No image added
                            </span>
                        </div>
                    )}
                </div>
            </div>

            {/* Right Content Section */}
            <div className="w-full md:w-1/2 flex flex-col mt-8 md:mt-20 gap-4">
                <span className="text-indigo-700 font-semibold text-xl tracking-wide">
                    Alpine Springs Pokhara
                </span>

                <h2 className="text-3xl md:text-4xl font-extrabold text-gray-900 leading-snug">
                    {about.title}
                </h2>

                <p className="text-gray-600 leading-relaxed text-base md:text-lg">
                    {about.description}
                </p>

                {/* Edit/Delete Buttons */}
                <div className="flex gap-3 mt-4">
                    <button
                        onClick={() => handleEdit(about)}
                        className="flex items-center gap-2 px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg transition-colors"
                    >
                        <Edit size={18} />
                        <span>Edit Content</span>
                    </button>
                    <button
                        onClick={() => handleDelete(about.id)}
                        className="flex items-center gap-2 px-4 py-2 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg transition-colors"
                    >
                        <Trash2 size={18} />
                        <span>Delete</span>
                    </button>
                </div>
            </div>
        </div>
    );

    return (
        <AdminWrapper>
            <div>
                <div className="flex flex-wrap items-center justify-between mb-6 md:mb-8">
                    <h1 className="text-2xl md:text-3xl font-bold text-gray-800">
                        About Us
                    </h1>

                    {!hasContent && (
                        <button
                            onClick={handleAddNew}
                            className="mt-2 md:mt-0 py-2 md:py-3 px-4 md:px-6 bg-red-600 hover:bg-red-700 text-white font-medium rounded-lg shadow transition duration-200 ease-in-out transform hover:scale-105 flex items-center gap-2 text-sm md:text-base"
                        >
                            <Plus size={18} className="hidden md:block" />
                            <span>Add Details</span>
                        </button>
                    )}
                </div>

                {/* Add Form - Only show when no content exists */}
                {!hasContent && (
                    <AddAboutUsForm
                        showForm={showAddForm}
                        setShowForm={setShowAddForm}
                        setReloadTrigger={setReloadTrigger}
                        onClose={handleFormClose}
                    />
                )}

                {/* Edit Form */}
                <EditAboutUsForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingAboutus={editingAboutus}
                    setEditingAboutus={setEditingAboutus}
                    setReloadTrigger={setReloadTrigger}
                    onClose={handleFormClose}
                />

                {/* Main Content Section */}
                {hasContent ? (
                    renderAboutUsItem(allAboutus[0], 0, true)
                ) : (
                    <div></div>
                )}

                {/* Additional content sections - Only show when content exists */}
                {hasContent && allAboutus.length > 1 && (
                    <div className="max-w-6xl mx-auto">
                        <div className="space-y-12">
                            {allAboutus.slice(1).map((about, index) => (
                                <div key={about.id}>
                                    {renderAboutUsItem(about, index + 1)}
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </div>
        </AdminWrapper>
    );
};

export default AboutUs;
