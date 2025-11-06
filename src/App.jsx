import React, { useState, useRef, useEffect } from "react";
import { useInfiniteQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import Gallery from "./components/Gallery";
import Header from "./components/Header";
import { fetchImages } from "./api/unsplash";

export default function App() {
  const [query, setQuery] = useState("nature");
  const [page, setPage] = useState(1);
  const observerTarget = useRef(null);

  // Infinite Query
  const {
    data,
    fetchNextPage,
    hasNextPage,
    isFetchingNextPage,
    isLoading,
    isError,
    error,
  } = useInfiniteQuery({
    queryKey: ["images", query],
    queryFn: ({ pageParam = 1 }) => fetchImages(pageParam, 20, query),
    getNextPageParam: (lastPage, allPages) =>
      lastPage.length === 20 ? allPages.length + 1 : undefined,
    keepPreviousData: true,
    retry: 1,
    onError: (err) => {
      toast.error(err.message || "Something went wrong. Please try again!");
    },
  });

  const images = data?.pages.flat() || [];

  // Intersection Observer for infinite scroll
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasNextPage && !isFetchingNextPage) {
          fetchNextPage();
          setPage((prev) => prev + 1);
        }
      },
      { threshold: 1 }
    );

    if (observerTarget.current) observer.observe(observerTarget.current);
    return () => observer.disconnect();
  }, [hasNextPage, isFetchingNextPage, fetchNextPage]);

  // Search handler
  const handleSearch = (searchTerm) => {
    setQuery(searchTerm);
    setPage(1);
  };

  // Pagination buttons just scroll to top
  const handlePrevious = () => {
    if (page > 1) {
      setPage((prev) => prev - 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleNext = () => {
    if (hasNextPage) {
      fetchNextPage();
      setPage((prev) => prev + 1);
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen">
      <Header onSearch={handleSearch} />
      <div className="px-6 pb-10">
        <Gallery images={images} />

        {/* Infinite Scroll Loader */}
        <div ref={observerTarget} className="mt-6 w-full flex justify-center items-center">
          {isFetchingNextPage && (
            <div className="px-4 py-2 bg-gradient-to-r from-blue-100 via-blue-50 to-blue-100 rounded-xl shadow-md text-sm text-gray-700 animate-pulse">
              Loading more images...
            </div>
          )}
        </div>

        {/* Pagination Controls */}
        {images.length > 0 && (
          <div className="flex flex-col items-center gap-4 mt-8">
            <p className="text-sm text-gray-600">
              Page <span className="font-bold">{page}</span>
            </p>
            <div className="flex gap-3">
              <button
                onClick={handlePrevious}
                disabled={page === 1 || isLoading}
                className="px-4 py-2 rounded-lg bg-gray-100 text-gray-800 hover:bg-gray-200 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Previous
              </button>
              <button
                onClick={handleNext}
                disabled={!hasNextPage || isFetchingNextPage}
                className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
