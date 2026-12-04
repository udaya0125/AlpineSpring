import AdminWrapper from "@/AdminComponents/AdminWrapper";
import { Plus, Edit, Trash2 } from "lucide-react";
import React, { useState, useEffect } from "react";
import axios from "axios";
import parse from "html-react-parser";
import DOMPurify from "dompurify";
import AddAboutUsForm from "@/AddFormComponents/AddAboutUsForm";
import EditAboutUsForm from "@/EditFormComponents/EditAboutUsForm";

const AboutUs = () => {
    const [showAddForm, setShowAddForm] = useState(false);
    const [showEditForm, setShowEditForm] = useState(false);
    const [allAboutus, setAllAboutus] = useState([]);
    const [reloadTrigger, setReloadTrigger] = useState(false);
    const [editingAboutus, setEditingAboutus] = useState(null);

    const imgurl = import.meta.env.VITE_IMAGE_PATH;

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

    const renderAboutUsItem = (about) => {
        const titleLines = (about.title || "").split("\n");

        return (
            <section className="w-full px-4 py-12">
                {/* Title with side lines */}
                <div className="flex max-w-4xl mx-auto items-center text-center justify-center gap-8">
                    <div className="h-0.5 sm:w-3xs bg-black/70"></div>
                    <div>
                        <h2 className="text-3xl sm:text-5xl font-light uppercase leading-[0.98] tracking-[-0.035em]">
                            {titleLines.map((line, i) => (
                                <React.Fragment key={i}>
                                    {line}
                                    {i < titleLines.length - 1 && (
                                        <br className="hidden sm:block" />
                                    )}
                                </React.Fragment>
                            ))}
                        </h2>
                    </div>
                    <div className="h-0.5 sm:w-3xs bg-black/70"></div>
                </div>

                {/* Description (rich text) + admin actions */}
                <div className="max-w-3xl mx-auto">
                    <div
                        className="text-center text-lg mt-8 px-4 leading-[1.55] tracking-[0.01em] text-gray-600 break-words
                            [&_p]:mb-3
                            [&_h1]:text-3xl [&_h1]:font-bold [&_h1]:mb-3
                            [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:mb-3
                            [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:mb-3
                            [&_ul]:list-disc [&_ul]:list-inside [&_ul]:mb-3
                            [&_ol]:list-decimal [&_ol]:list-inside [&_ol]:mb-3
                            [&_a]:text-indigo-600 [&_a]:underline
                            [&_strong]:font-semibold
                            [&_img]:max-w-full [&_img]:mx-auto"
                    >
                        {about.description
                            ? parse(DOMPurify.sanitize(about.description))
                            : null}
                    </div>

                    <div className="flex justify-center gap-3 mt-8">
                        <button
                            onClick={() => handleEdit(about)}
                            className="cursor-pointer flex items-center gap-2 border border-[#1a1a2e] text-[#1a1a2e] hover:bg-[#1a1a2e] hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
                        >
                            <Edit size={16} />
                            <span>Edit</span>
                        </button>
                        <button
                            onClick={() => handleDelete(about.id)}
                            className="cursor-pointer flex items-center gap-2 border border-red-600 text-red-600 hover:bg-red-600 hover:text-white transition-all duration-300 px-8 py-3 font-medium text-sm uppercase tracking-wider"
                        >
                            <Trash2 size={16} />
                            <span>Delete</span>
                        </button>
                    </div>
                </div>

                {/* Image */}
                <div className="max-w-5xl mx-auto mt-12">
                    <div className="relative w-full h-[300px] sm:h-[400px] md:h-[500px] overflow-hidden">
                        {about.image ? (
                            <img
                                src={`${imgurl}/${about.image}`}
                                alt={about.title || "About us"}
                                className="absolute inset-0 w-full h-full object-cover hover:scale-105 transition-transform duration-700"
                            />
                        ) : (
                            <div className="absolute inset-0 bg-gray-200 flex items-center justify-center">
                                <span className="text-gray-500">
                                    No image added
                                </span>
                            </div>
                        )}
                    </div>
                </div>
            </section>
        );
    };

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
                            className="px-4 py-2 flex items-center gap-2 bg-indigo-600 text-white rounded-full hover:bg-indigo-700 transition"
                        >
                            <Plus size={18} className="hidden md:block" />
                            <span>Create</span>
                        </button>
                    )}
                </div>

                {!hasContent && (
                    <AddAboutUsForm
                        showForm={showAddForm}
                        setShowForm={setShowAddForm}
                        setReloadTrigger={setReloadTrigger}
                        onClose={handleFormClose}
                    />
                )}

                <EditAboutUsForm
                    showForm={showEditForm}
                    setShowForm={setShowEditForm}
                    editingAboutus={editingAboutus}
                    setEditingAboutus={setEditingAboutus}
                    setReloadTrigger={setReloadTrigger}
                    onClose={handleFormClose}
                />

                {hasContent && renderAboutUsItem(allAboutus[0])}

                {hasContent && allAboutus.length > 1 && (
                    <div className="space-y-12">
                        {allAboutus.slice(1).map((about) => (
                            <div key={about.id}>{renderAboutUsItem(about)}</div>
                        ))}
                    </div>
                )}
            </div>
        </AdminWrapper>
    );
};

export default AboutUs;

