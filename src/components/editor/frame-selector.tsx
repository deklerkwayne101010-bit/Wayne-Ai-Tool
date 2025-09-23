"use client";

import React, { useState, useMemo } from 'react';
import { FrameDefinition, FrameCategory, FrameSelectionProps } from '@/types/editor';
import { FRAME_LIBRARY, getFramesByCategory, getAllCategories, getCategoryDisplayName, getFramePreview, searchFrames } from '@/lib/frames';

export function FrameSelector({
  onFrameSelect,
  selectedCategory,
  onCategoryChange,
  searchQuery = '',
  onSearchChange
}: FrameSelectionProps) {
  const [activeCategory, setActiveCategory] = useState<FrameCategory>(selectedCategory || 'geometric');
  const [searchTerm, setSearchTerm] = useState(searchQuery);

  const categories = getAllCategories();
  const categoryFrames = useMemo(() => {
    if (searchTerm.trim()) {
      return searchFrames(searchTerm);
    }
    return getFramesByCategory(activeCategory);
  }, [activeCategory, searchTerm]);

  const handleCategoryChange = (category: FrameCategory) => {
    setActiveCategory(category);
    onCategoryChange?.(category);
  };

  const handleSearchChange = (query: string) => {
    setSearchTerm(query);
    onSearchChange?.(query);
  };

  const handleFrameSelect = (frame: FrameDefinition) => {
    onFrameSelect(frame);
  };

  return (
    <div className="w-full h-full flex flex-col bg-white border-r border-gray-200">
      {/* Header */}
      <div className="p-4 border-b border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-3">Frame Library</h3>

        {/* Search */}
        <div className="relative">
          <input
            type="text"
            placeholder="Search frames..."
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          />
          <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
            <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
            </svg>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      {!searchTerm.trim() && (
        <div className="border-b border-gray-200 overflow-x-auto">
          <div className="flex">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategoryChange(category)}
                className={`px-4 py-3 text-sm font-medium whitespace-nowrap border-b-2 transition-colors ${
                  activeCategory === category
                    ? 'border-blue-500 text-blue-600'
                    : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                }`}
              >
                {getCategoryDisplayName(category)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Frame Grid */}
      <div className="flex-1 overflow-y-auto p-4">
        {searchTerm.trim() && (
          <div className="mb-4">
            <p className="text-sm text-gray-600">
              Search results for "{searchTerm}" ({categoryFrames.length} frames)
            </p>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
          {categoryFrames.map((frame: FrameDefinition) => (
            <FrameCard
              key={frame.id}
              frame={frame}
              onSelect={() => handleFrameSelect(frame)}
            />
          ))}
        </div>

        {categoryFrames.length === 0 && (
          <div className="flex items-center justify-center h-32 text-gray-500">
            <div className="text-center">
              <svg className="mx-auto h-12 w-12 text-gray-400 mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.172 16.172a4 4 0 015.656 0M9 12h6m-6 4h6m6 5H3a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
              </svg>
              <p className="text-sm">No frames found</p>
              {searchTerm.trim() && (
                <p className="text-xs text-gray-400 mt-1">Try adjusting your search terms</p>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

interface FrameCardProps {
  frame: FrameDefinition;
  onSelect: () => void;
}

function FrameCard({ frame, onSelect }: FrameCardProps) {
  const [imageError, setImageError] = useState(false);

  const previewUrl = useMemo(() => {
    try {
      return getFramePreview(frame, 80);
    } catch (error) {
      console.error('Error generating frame preview:', error);
      return '';
    }
  }, [frame]);

  return (
    <div
      onClick={onSelect}
      className="group relative bg-white border border-gray-200 rounded-lg p-3 cursor-pointer hover:border-blue-300 hover:shadow-md transition-all duration-200"
    >
      {/* Frame Preview */}
      <div className="aspect-square mb-2 flex items-center justify-center bg-gray-50 rounded">
        {previewUrl && !imageError ? (
          <img
            src={previewUrl}
            alt={frame.name}
            className="w-full h-full object-contain rounded"
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center">
            <svg
              className="w-8 h-8 text-gray-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
              />
            </svg>
          </div>
        )}
      </div>

      {/* Frame Info */}
      <div className="text-center">
        <h4 className="text-sm font-medium text-gray-900 group-hover:text-blue-600 truncate">
          {frame.name}
        </h4>
        <p className="text-xs text-gray-500 mt-1 capitalize">
          {frame.category}
        </p>
      </div>

      {/* Hover Overlay */}
      <div className="absolute inset-0 bg-blue-500 bg-opacity-0 group-hover:bg-opacity-5 rounded-lg transition-all duration-200 pointer-events-none" />
    </div>
  );
}

// Category Icon Component
interface CategoryIconProps {
  category: FrameCategory;
  className?: string;
}

export function CategoryIcon({ category, className = "w-5 h-5" }: CategoryIconProps) {
  const iconMap: Record<FrameCategory, string> = {
    geometric: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
    decorative: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    themed: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    professional: "M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z",
    creative: "M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z",
    vintage: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    modern: "M4 5a1 1 0 011-1h14a1 1 0 011 1v2a1 1 0 01-1 1H5a1 1 0 01-1-1V5zM4 13a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1H5a1 1 0 01-1-1v-6zM16 13a1 1 0 011-1h2a1 1 0 011 1v6a1 1 0 01-1 1h-2a1 1 0 01-1-1v-6z",
    nature: "M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 104 0 2 2 0 012-2h1.064M15 20.488V18a2 2 0 012-2h3.064M21 12a9 9 0 11-18 0 9 9 0 0118 0z",
    seasonal: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    sports: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z",
    food: "M3 2v7c0 1.1.9 2 2 2h4a2 2 0 002-2V2M7 2v20m0 0H5a2 2 0 01-2-2v-2a2 2 0 012-2h2m0 0V2m0 20h2a2 2 0 002 2v2a2 2 0 01-2 2H7",
    tech: "M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z",
    artistic: "M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"
  };

  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={iconMap[category]} />
    </svg>
  );
}