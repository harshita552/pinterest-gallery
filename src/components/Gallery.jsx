import React, { useState, useEffect } from "react";
import ImageCard from "./ImageCard";
import { IoDownload } from "react-icons/io5";
import { FiExternalLink } from "react-icons/fi"; // Feather Icons

const Gallery = ({ images }) => {
    const [selectedImage, setSelectedImage] = useState(null);

    // Close modal on ESC key
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") setSelectedImage(null);
        };
        window.addEventListener("keydown", handleKeyDown);
        return () => window.removeEventListener("keydown", handleKeyDown);
    }, []);

    const closeModal = () => setSelectedImage(null);

    // Function to download image as file
    const handleDownload = async (image) => {
        try {
            // 1. Hit Unsplash download_location to register the download (required by API)
            const downloadLocation = `${image.links.download_location}?client_id=${import.meta.env.VITE_UNSPLASH_ACCESS_KEY}`;
            const response = await fetch(downloadLocation);
            const data = await response.json();

            // 2. Fetch the actual download URL returned by Unsplash
            const imgResponse = await fetch(data.url);
            const blob = await imgResponse.blob();

            // 3. Trigger download
            const link = document.createElement("a");
            link.href = window.URL.createObjectURL(blob);
            link.download = `${image.id}.jpg`;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
        } catch (err) {
            console.error("Download failed", err);
            alert("Failed to download image.");
        }
    };


    return (
        <>
            {/* Masonry Layout */}
            <div className="columns-1 sm:columns-2 md:columns-3 lg:columns-4 xl:columns-5 gap-4 space-y-4">
                {images.map((image) => (
                    <ImageCard
                        key={image.id}
                        image={image}
                        onClick={() => setSelectedImage(image)}
                    />
                ))}
            </div>

            {/* Modal */}
            {selectedImage && (
                <div
                    className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4"
                    onClick={closeModal}
                >
                    <div
                        className="relative bg-white rounded-3xl shadow-2xl max-w-5xl w-full overflow-hidden grid grid-cols-1 md:grid-cols-2"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Left: Image */}
                        <div className="bg-gray-100 flex justify-center items-center">
                            <img
                                src={selectedImage.urls.regular}
                                alt={selectedImage.alt_description}
                                className="max-h-[80vh] w-auto object-contain rounded-lg"
                            />
                        </div>

                        {/* Right: Info */}
                        <div className="p-6 flex flex-col justify-between">
                            {/* Close Button */}
                            <button
                                className="absolute top-3 right-3 flex items-center justify-center w-10 h-10 rounded-full bg-gray-200 shadow-md text-gray-500 hover:text-gray-800 hover:bg-gray-300 transition"
                                onClick={closeModal}
                            >
                                ✕
                            </button>

                            <div>
                                <h2 className="text-xl font-semibold text-gray-800 leading-tight mb-2">
                                    {selectedImage.alt_description || "Untitled Image"}
                                </h2>

                                <div className="flex items-center gap-3 mb-4">
                                    <img
                                        src={selectedImage.user.profile_image.medium}
                                        alt={selectedImage.user.name}
                                        className="w-10 h-10 rounded-full"
                                    />
                                    <div>
                                        <p className="font-medium text-gray-700">
                                            {selectedImage.user.name}
                                        </p>
                                        <a
                                            href={`https://unsplash.com/@${selectedImage.user.username}`}
                                            target="_blank"
                                            rel="noreferrer"
                                            className="text-sm text-blue-500 hover:underline"
                                        >
                                            @{selectedImage.user.username}
                                        </a>
                                    </div>
                                </div>

                                {selectedImage.description && (
                                    <div className="mb-3">
                                        <p className="text-gray-600 text-sm">
                                            <strong>Description:</strong> {selectedImage.description}
                                        </p>
                                    </div>
                                )}

                                <div className="flex justify-between text-sm text-gray-500 mt-2">
                                    <div>
                                        <strong>Dimensions:</strong> {selectedImage.width} ×{" "}
                                        {selectedImage.height}
                                    </div>
                                    <div>
                                        <strong>Downloads:</strong>{" "}
                                        {selectedImage.downloads ? selectedImage.downloads : "N/A"}
                                    </div>
                                </div>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex gap-3 mt-5">
                                <button
                                    onClick={() => handleDownload(selectedImage)}
                                    className="flex items-center justify-center gap-2 flex-1 bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
                                >
                                    <IoDownload className="w-5 h-5" /> Download
                                </button>

                                <a
                                    href={selectedImage.links.html}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center justify-center gap-2 flex-1 border border-gray-300 text-gray-700 py-2 rounded-lg hover:bg-gray-100 transition"
                                >
                                    <FiExternalLink className="w-5 h-5" /> View
                                </a>
                            </div>

                            <p className="text-xs text-gray-400 mt-3 text-center">
                                Photo by{" "}
                                <a
                                    href={`https://unsplash.com/@${selectedImage.user.username}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="text-blue-500 hover:underline"
                                >
                                    {selectedImage.user.name}
                                </a>{" "}
                                on Unsplash
                            </p>
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default Gallery;
