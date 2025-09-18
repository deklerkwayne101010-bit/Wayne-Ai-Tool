"use client";

import { useState } from "react";
import { X, Search, Link, Download, AlertCircle, CheckCircle, Loader } from "lucide-react";

interface Property24ImportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onImport: (propertyData: any) => void;
}

interface PropertyListing {
  id: string;
  title: string;
  address: string;
  price: string;
  bedrooms: number;
  bathrooms: number;
  garages: number;
  size: string;
  description: string;
  agentName: string;
  agentPhone: string;
  agentEmail: string;
  images: string[];
  propertyType: string;
  listingUrl: string;
}

export function Property24ImportModal({ isOpen, onClose, onImport }: Property24ImportModalProps) {
  const [searchUrl, setSearchUrl] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [searchResults, setSearchResults] = useState<PropertyListing[]>([]);
  const [selectedProperty, setSelectedProperty] = useState<PropertyListing | null>(null);
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState('');

  const handleSearch = async () => {
    if (!searchUrl.trim()) return;

    setIsSearching(true);
    setError('');
    setSearchResults([]);

    try {
      // Simulate API call to Property24 scraper
      // In a real implementation, this would call your backend API
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Mock search results
      const mockResults: PropertyListing[] = [
        {
          id: '1',
          title: 'Modern Family Home in Prime Location',
          address: '123 Oak Avenue, Sandton, Johannesburg',
          price: 'R 3,500,000',
          bedrooms: 4,
          bathrooms: 3,
          garages: 2,
          size: '350 m²',
          description: 'Beautiful modern family home with spacious living areas, modern kitchen, and lovely garden.',
          agentName: 'Sarah Johnson',
          agentPhone: '+27 11 123 4567',
          agentEmail: 'sarah@realestate.co.za',
          images: ['/property1.jpg', '/property2.jpg'],
          propertyType: 'House',
          listingUrl: searchUrl
        },
        {
          id: '2',
          title: 'Luxury Apartment with City Views',
          address: '456 High Street, Cape Town CBD',
          price: 'R 2,800,000',
          bedrooms: 2,
          bathrooms: 2,
          garages: 1,
          size: '120 m²',
          description: 'Stunning luxury apartment with panoramic city views and premium finishes.',
          agentName: 'Michael Chen',
          agentPhone: '+27 21 987 6543',
          agentEmail: 'michael@luxuryproperties.co.za',
          images: ['/apartment1.jpg', '/apartment2.jpg'],
          propertyType: 'Apartment',
          listingUrl: searchUrl
        }
      ];

      setSearchResults(mockResults);
    } catch (err) {
      setError('Failed to search Property24. Please try again.');
    } finally {
      setIsSearching(false);
    }
  };

  const handleImport = async (property: PropertyListing) => {
    setIsImporting(true);
    setSelectedProperty(property);

    try {
      // Simulate import process
      await new Promise(resolve => setTimeout(resolve, 1500));

      // Convert Property24 data to our format
      const propertyData = {
        price: property.price.replace('R ', '').replace(',', ''),
        address: property.address,
        bedrooms: property.bedrooms.toString(),
        bathrooms: property.bathrooms.toString(),
        garages: property.garages.toString(),
        features: property.size,
        agentName: property.agentName,
        agentPhone: property.agentPhone,
        agentEmail: property.agentEmail,
        description: property.description,
        propertyType: property.propertyType,
        images: property.images
      };

      onImport(propertyData);
      onClose();
    } catch (err) {
      setError('Failed to import property data. Please try again.');
    } finally {
      setIsImporting(false);
      setSelectedProperty(null);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-4xl mx-4 max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900 flex items-center gap-2">
            <Link className="w-6 h-6 text-orange-500" />
            Import from Property24
          </h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* URL Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Property24 Listing URL
            </label>
            <div className="flex gap-3">
              <input
                type="url"
                value={searchUrl}
                onChange={(e) => setSearchUrl(e.target.value)}
                placeholder="https://www.property24.com/for-sale/..."
                className="flex-1 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-orange-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleSearch}
                disabled={isSearching || !searchUrl.trim()}
                className="px-6 py-3 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
              >
                {isSearching ? (
                  <Loader className="w-4 h-4 animate-spin" />
                ) : (
                  <Search className="w-4 h-4" />
                )}
                {isSearching ? 'Searching...' : 'Search'}
              </button>
            </div>
            <p className="text-sm text-gray-500 mt-2">
              Paste a Property24 listing URL to automatically import property details
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="w-5 h-5 text-red-500 flex-shrink-0" />
              <p className="text-sm text-red-700">{error}</p>
            </div>
          )}

          {/* Search Results */}
          {searchResults.length > 0 && (
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">
                Found {searchResults.length} propert{searchResults.length === 1 ? 'y' : 'ies'}
              </h3>

              <div className="space-y-4 max-h-96 overflow-y-auto">
                {searchResults.map((property) => (
                  <div
                    key={property.id}
                    className="border border-gray-200 rounded-lg p-4 hover:border-orange-300 transition-colors"
                  >
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex-1">
                        <h4 className="text-lg font-semibold text-gray-900 mb-1">
                          {property.title}
                        </h4>
                        <p className="text-sm text-gray-600 mb-2">{property.address}</p>
                        <div className="flex items-center gap-4 text-sm text-gray-500">
                          <span className="font-semibold text-green-600">{property.price}</span>
                          <span>{property.bedrooms} bed</span>
                          <span>{property.bathrooms} bath</span>
                          <span>{property.garages} garage{property.garages !== 1 ? 's' : ''}</span>
                          <span>{property.size}</span>
                        </div>
                      </div>

                      <button
                        onClick={() => handleImport(property)}
                        disabled={isImporting && selectedProperty?.id === property.id}
                        className="ml-4 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
                      >
                        {isImporting && selectedProperty?.id === property.id ? (
                          <>
                            <Loader className="w-4 h-4 animate-spin" />
                            Importing...
                          </>
                        ) : (
                          <>
                            <Download className="w-4 h-4" />
                            Import
                          </>
                        )}
                      </button>
                    </div>

                    <p className="text-sm text-gray-600 mb-3 line-clamp-2">
                      {property.description}
                    </p>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center gap-4">
                        <span className="text-gray-500">
                          Agent: {property.agentName}
                        </span>
                        <span className="text-gray-500">
                          {property.agentPhone}
                        </span>
                      </div>
                      <span className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                        {property.propertyType}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Empty State */}
          {!isSearching && searchResults.length === 0 && searchUrl && (
            <div className="text-center text-gray-500 py-12">
              <Link className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">No properties found</h3>
              <p className="text-sm">
                Make sure the URL is correct and the listing is still active on Property24
              </p>
            </div>
          )}

          {/* Initial State */}
          {!searchUrl && !isSearching && searchResults.length === 0 && (
            <div className="text-center text-gray-500 py-12">
              <Link className="w-16 h-16 mx-auto mb-4 opacity-50" />
              <h3 className="text-lg font-medium mb-2">Import Property Data</h3>
              <p className="text-sm mb-4">
                Paste a Property24 listing URL above to automatically import property details,
                images, and agent information into your design.
              </p>
              <div className="text-xs text-gray-400">
                Supported: Property listings, agent details, pricing, specifications
              </div>
            </div>
          )}
        </div>

        <div className="flex gap-3 mt-6 pt-4 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={onClose}
            className="px-6 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg transition-colors font-medium"
          >
            Done
          </button>
        </div>
      </div>
    </div>
  );
}