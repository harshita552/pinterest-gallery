import React, { useState, useEffect } from "react";
import { FaHeart, FaShareAlt, FaArrowUp } from "react-icons/fa";

export default function ImageCard({ image, onClick }) {
  const [isHovered, setIsHovered] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isLiked, setIsLiked] = useState(false);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const handleLike = (e) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const handleShare = (e) => {
    e.stopPropagation();
    if (navigator.share) {
      navigator.share({
        title: image.alt_description,
        url: image.links.html,
      });
    } else {
      alert("Share not supported on this browser");
    }
  };

  // Show "Back to Top" button when user scrolls down
  useEffect(() => {
    const handleScroll = () => {
      setShowTopBtn(window.scrollY > 300);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <>
      <div
        className="mb-6 break-inside-avoid cursor-pointer group relative overflow-hidden transition-all duration-300"
        onClick={onClick}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        <div className="relative w-full bg-gray-100 overflow-hidden rounded-3xl transition-all duration-300 shadow-sm hover:shadow-xl">
          <img
            src={image.urls.regular || "https://via.placeholder.com/300"}
            alt={image.alt_description || "Gallery image"}
            loading="lazy" // <-- add this
            className={`w-full h-auto transition-all duration-500 object-cover ${
              isHovered ? "scale-105" : "scale-100"
            } ${isLoading ? "blur-sm" : "blur-0"}`}
            onLoad={() => setIsLoading(false)}
          />
        </div>

        {isHovered && (
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex flex-col items-end justify-between p-5 transition-opacity duration-300 rounded-3xl">
            {/* Top buttons */}
            <div className="flex gap-2">
              <button
                className={`p-2.5 rounded-full transition-all shadow-md hover:shadow-lg ${
                  isLiked
                    ? "bg-red-500 text-white"
                    : "bg-white/90 hover:bg-white text-gray-900"
                }`}
                onClick={handleLike}
              >
                <FaHeart className={`h-5 w-5 ${isLiked ? "fill-current" : ""}`} />
              </button>
              <button
                className="p-2.5 rounded-full bg-white/90 hover:bg-white text-gray-900 transition-all shadow-md hover:shadow-lg"
                onClick={handleShare}
              >
                <FaShareAlt className="h-5 w-5" />
              </button>
            </div>

            {/* Bottom text */}
            <div className="text-white w-full">
              <p className="text-sm font-medium line-clamp-2 leading-snug">
                {image.alt_description || "Untitled"}
              </p>
              <p className="text-xs text-white/80 mt-1.5">
                by {image.user.name}
              </p>
            </div>
          </div>
        )}
      </div>

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-8 right-8 w-12 h-12 bg-gray-200/70 hover:bg-gray-300 flex items-center justify-center rounded-lg transition-all z-50"
        >
          <FaArrowUp className="w-5 h-5 text-gray-700" />
        </button>
      )}
    </>
  );
}
