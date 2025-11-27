"use client";

import { useState } from "react";
import Image from "next/image";

export interface BookProps {
  title: string;
  description?: string;
  imageUrl?: string;
  id: string;
}

export default function Book({ title, description, imageUrl }: BookProps) {
  const [isDescriptionVisible, setIsDescriptionVisible] = useState(false);
  const [imageError, setImageError] = useState(false);

  const toggleDescription = () => {
    setIsDescriptionVisible((prev) => !prev);
  };

  const handleImageError = () => {
    setImageError(true);
  };

  return (
    <article
      className="flex gap-4 p-4 bg-white rounded-lg shadow-md border border-gray-200 transition-all hover:shadow-lg"
      aria-labelledby={`book-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
    >
      <div className="shrink-0 w-24 h-32 relative bg-gray-100 rounded overflow-hidden">
        {imageUrl && !imageError ? (
          <Image
            src={imageUrl}
            alt={`Cover image for ${title}`}
            fill
            className="object-cover"
            sizes="96px"
            onError={handleImageError}
          />
        ) : (
          <div className="flex items-center justify-center h-full w-full bg-gray-200 text-gray-500 text-xs text-center p-2">
            No image available
          </div>
        )}
      </div>

      <div className="flex-1 min-w-0">
        <h2
          id={`book-title-${title.replace(/\s+/g, "-").toLowerCase()}`}
          className="text-xl font-semibold text-gray-900 mb-2"
        >
          {title}
        </h2>

        {!description ? (
          <p className="text-sm text-gray-500 italic">No description available</p>
        ) : (
          <div className="mb-3">
            <button
              onClick={toggleDescription}
              aria-expanded={isDescriptionVisible}
              aria-controls={`description-${title.replace(/\s+/g, "-").toLowerCase()}`}
              className="text-sm font-medium text-blue-600 hover:text-blue-800 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 rounded px-2 py-1 transition-colors"
            >
              {isDescriptionVisible ? "Hide Description" : "Show Description"}
            </button>

            <div
              id={`description-${title.replace(/\s+/g, "-").toLowerCase()}`}
              className={`mt-2 text-sm text-gray-700 transition-all duration-300 ease-in-out overflow-hidden ${
                isDescriptionVisible ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
              }`}
              aria-hidden={!isDescriptionVisible}
            >
              {description}
            </div>
          </div>
        )}
      </div>
    </article>
  );
}
