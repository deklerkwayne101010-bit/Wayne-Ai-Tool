'use client'

import { useState } from 'react'
import { Button } from '@/components/Button'
import { Checkbox } from '@/components/Checkbox'
import { Copy, Edit3, Check, X } from 'lucide-react'

interface FormData {
  propertyType: string
  bedrooms: string
  bathrooms: string
  squareFeet: string
  price: string
  yearBuilt: string
  lotSize: string
  garageSpaces: string
  location: string
  neighborhoodSchools: string
  neighborhoodTransport: string
  neighborhoodAmenities: string
  amenities: string[]
  architecturalStyles: string[]
  propertyFeatures: string[]
  targetAudience: string[]
  marketingPreferences: string[]
}

const AMENITIES_OPTIONS = [
  'Swimming Pool', 'Gym/Fitness Center', 'Garden/Patio', 'Balcony/Terrace',
  'Parking/Garage', 'Security System', 'Air Conditioning', 'Heating',
  'Dishwasher', 'Washer/Dryer', 'Walk-in Closet', 'Fireplace'
]

const ARCHITECTURAL_STYLES = [
  'Modern', 'Contemporary', 'Traditional', 'Victorian', 'Colonial',
  'Mediterranean', 'Ranch', 'Cape Cod', 'Tudor', 'Craftsman'
]

const PROPERTY_FEATURES = [
  'Open Floor Plan', 'High Ceilings', 'Hardwood Floors', 'Updated Kitchen',
  'Master Suite', 'Walk-in Closets', 'Bay Windows', 'Crown Molding',
  'Built-in Shelves', 'Laundry Room', 'Home Office', 'Mudroom'
]

const TARGET_AUDIENCE = [
  'Families', 'Young Professionals', 'Retirees', 'Investors',
  'First-time Buyers', 'Luxury Buyers', 'Empty Nesters'
]

const MARKETING_PREFERENCES = [
  'Highlight Luxury Features', 'Emphasize Location', 'Focus on Family-friendly Aspects',
  'Stress Investment Potential', 'Showcase Modern Amenities', 'Highlight Energy Efficiency',
  'Emphasize Space and Layout', 'Focus on Community Benefits'
]

export default function PropertyDescriptionPage() {
   const [description, setDescription] = useState('')
   const [editedDescription, setEditedDescription] = useState('')
   const [isGenerating, setIsGenerating] = useState(false)
   const [isEditing, setIsEditing] = useState(false)
   const [copySuccess, setCopySuccess] = useState(false)
   const [formData, setFormData] = useState<FormData>({
    propertyType: 'House',
    bedrooms: '',
    bathrooms: '',
    squareFeet: '',
    price: '',
    yearBuilt: '',
    lotSize: '',
    garageSpaces: '',
    location: '',
    neighborhoodSchools: '',
    neighborhoodTransport: '',
    neighborhoodAmenities: '',
    amenities: [],
    architecturalStyles: [],
    propertyFeatures: [],
    targetAudience: [],
    marketingPreferences: []
  })

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  const handleCheckboxChange = (field: keyof FormData, option: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: checked
        ? [...(prev[field] as string[]), option]
        : (prev[field] as string[]).filter(item => item !== option)
    }))
  }

  const handleEditToggle = () => {
    if (!isEditing) {
      // Start editing - copy current description to edited version
      setEditedDescription(description)
    }
    setIsEditing(!isEditing)
  }

  const handleSaveEdit = () => {
    setDescription(editedDescription)
    setIsEditing(false)
  }

  const handleCancelEdit = () => {
    setEditedDescription(description)
    setIsEditing(false)
  }

  const handleCopyToClipboard = async () => {
    try {
      const textToCopy = isEditing ? editedDescription : description
      await navigator.clipboard.writeText(textToCopy)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    } catch (err) {
      console.error('Failed to copy text: ', err)
      // Fallback for older browsers
      const textArea = document.createElement('textarea')
      textArea.value = isEditing ? editedDescription : description
      document.body.appendChild(textArea)
      textArea.select()
      document.execCommand('copy')
      document.body.removeChild(textArea)
      setCopySuccess(true)
      setTimeout(() => setCopySuccess(false), 2000)
    }
  }

  const handleGenerate = async () => {
    setIsGenerating(true)
    try {
      const response = await fetch('/api/property/description', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      })

      if (!response.ok) {
        const errorData = await response.json()
        throw new Error(errorData.error || 'Failed to generate description')
      }

      const data = await response.json()
      setDescription(data.description)
      setEditedDescription(data.description)
    } catch (error) {
      console.error('Error generating description:', error)
      alert(`Error: ${error instanceof Error ? error.message : 'Unknown error occurred'}`)
    } finally {
      setIsGenerating(false)
    }
  }


  return (
    <div className="max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
          AI Property Descriptions
        </h1>
        <p className="text-gray-600 dark:text-gray-400">
          Generate compelling property descriptions using advanced AI technology
        </p>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-8">
        {/* Input Section */}
        <div className="xl:col-span-2 space-y-6">
          {/* Property Details */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Property Details
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Property Type
                </label>
                <select
                  value={formData.propertyType}
                  onChange={(e) => handleInputChange('propertyType', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                >
                  <option>House</option>
                  <option>Apartment</option>
                  <option>Condo</option>
                  <option>Townhouse</option>
                  <option>Villa</option>
                  <option>Penthouse</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bedrooms
                </label>
                <input
                  type="number"
                  value={formData.bedrooms}
                  onChange={(e) => handleInputChange('bedrooms', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="3"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Bathrooms
                </label>
                <input
                  type="number"
                  value={formData.bathrooms}
                  onChange={(e) => handleInputChange('bathrooms', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Square Feet
                </label>
                <input
                  type="number"
                  value={formData.squareFeet}
                  onChange={(e) => handleInputChange('squareFeet', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="2500"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Price
                </label>
                <input
                  type="text"
                  value={formData.price}
                  onChange={(e) => handleInputChange('price', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="$500,000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Year Built
                </label>
                <input
                  type="number"
                  value={formData.yearBuilt}
                  onChange={(e) => handleInputChange('yearBuilt', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="2020"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Lot Size (sq ft)
                </label>
                <input
                  type="number"
                  value={formData.lotSize}
                  onChange={(e) => handleInputChange('lotSize', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="8000"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Garage Spaces
                </label>
                <input
                  type="number"
                  value={formData.garageSpaces}
                  onChange={(e) => handleInputChange('garageSpaces', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="2"
                />
              </div>
            </div>
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleInputChange('location', e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                placeholder="Downtown City, State"
              />
            </div>
          </div>

          {/* Neighborhood Information */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Neighborhood Information
            </h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nearby Schools
                </label>
                <textarea
                  value={formData.neighborhoodSchools}
                  onChange={(e) => handleInputChange('neighborhoodSchools', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Excellent school district with top-rated elementary, middle, and high schools"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Transportation
                </label>
                <textarea
                  value={formData.neighborhoodTransport}
                  onChange={(e) => handleInputChange('neighborhoodTransport', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Close to major highways, public transit, and airport"
                  rows={2}
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
                  Nearby Amenities
                </label>
                <textarea
                  value={formData.neighborhoodAmenities}
                  onChange={(e) => handleInputChange('neighborhoodAmenities', e.target.value)}
                  className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white"
                  placeholder="Shopping centers, restaurants, parks, hospitals, and entertainment venues"
                  rows={2}
                />
              </div>
            </div>
          </div>

          {/* Amenities */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Amenities
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {AMENITIES_OPTIONS.map((amenity) => (
                <Checkbox
                  key={amenity}
                  id={`amenity-${amenity.toLowerCase().replace(/\s+/g, '-')}`}
                  label={amenity}
                  checked={formData.amenities.includes(amenity)}
                  onChange={(checked) => handleCheckboxChange('amenities', amenity, checked)}
                />
              ))}
            </div>
          </div>

          {/* Architectural Styles */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Architectural Styles
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {ARCHITECTURAL_STYLES.map((style) => (
                <Checkbox
                  key={style}
                  id={`style-${style.toLowerCase().replace(/\s+/g, '-')}`}
                  label={style}
                  checked={formData.architecturalStyles.includes(style)}
                  onChange={(checked) => handleCheckboxChange('architecturalStyles', style, checked)}
                />
              ))}
            </div>
          </div>

          {/* Property Features */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Property Features
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {PROPERTY_FEATURES.map((feature) => (
                <Checkbox
                  key={feature}
                  id={`feature-${feature.toLowerCase().replace(/\s+/g, '-')}`}
                  label={feature}
                  checked={formData.propertyFeatures.includes(feature)}
                  onChange={(checked) => handleCheckboxChange('propertyFeatures', feature, checked)}
                />
              ))}
            </div>
          </div>

          {/* Target Audience */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Target Audience
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
              {TARGET_AUDIENCE.map((audience) => (
                <Checkbox
                  key={audience}
                  id={`audience-${audience.toLowerCase().replace(/\s+/g, '-')}`}
                  label={audience}
                  checked={formData.targetAudience.includes(audience)}
                  onChange={(checked) => handleCheckboxChange('targetAudience', audience, checked)}
                />
              ))}
            </div>
          </div>

          {/* Marketing Preferences */}
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6">
            <h2 className="text-xl font-semibold mb-4 text-gray-900 dark:text-white">
              Marketing Preferences
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {MARKETING_PREFERENCES.map((preference) => (
                <Checkbox
                  key={preference}
                  id={`marketing-${preference.toLowerCase().replace(/\s+/g, '-')}`}
                  label={preference}
                  checked={formData.marketingPreferences.includes(preference)}
                  onChange={(checked) => handleCheckboxChange('marketingPreferences', preference, checked)}
                />
              ))}
            </div>
          </div>

          <Button
            onClick={handleGenerate}
            disabled={isGenerating}
            className="w-full"
          >
            {isGenerating ? 'Generating...' : 'Generate Description'}
          </Button>
        </div>

        {/* Output Section */}
        <div className="space-y-6">

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 sticky top-6">
             <div className="flex items-center justify-between mb-4">
               <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                 Generated Description
               </h2>
               {description && (
                 <div className="flex items-center gap-2">
                   <button
                     onClick={handleEditToggle}
                     className="flex items-center gap-2 px-3 py-2 text-sm bg-blue-50 dark:bg-blue-900/20 text-blue-700 dark:text-blue-300 rounded-lg hover:bg-blue-100 dark:hover:bg-blue-900/30 transition-colors"
                     title={isEditing ? "Cancel editing" : "Edit description"}
                   >
                     {isEditing ? <X className="w-4 h-4" /> : <Edit3 className="w-4 h-4" />}
                     {isEditing ? "Cancel" : "Edit"}
                   </button>
                   <button
                     onClick={handleCopyToClipboard}
                     className={`flex items-center gap-2 px-3 py-2 text-sm rounded-lg transition-colors ${
                       copySuccess
                         ? 'bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300'
                         : 'bg-gray-50 dark:bg-gray-700 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                     }`}
                     title="Copy to clipboard"
                   >
                     <Copy className="w-4 h-4" />
                     {copySuccess ? "Copied!" : "Copy"}
                   </button>
                 </div>
               )}
             </div>

             {description ? (
               <div className="space-y-4">
                 {isEditing ? (
                   <div className="space-y-4">
                     <textarea
                       value={editedDescription}
                       onChange={(e) => setEditedDescription(e.target.value)}
                       className="w-full h-64 p-4 border border-gray-300 dark:border-gray-600 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent dark:bg-gray-700 dark:text-white resize-vertical"
                       placeholder="Edit your property description..."
                     />
                     <div className="flex items-center gap-2">
                       <button
                         onClick={handleSaveEdit}
                         className="flex items-center gap-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                       >
                         <Check className="w-4 h-4" />
                         Save Changes
                       </button>
                       <button
                         onClick={handleCancelEdit}
                         className="flex items-center gap-2 px-4 py-2 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors"
                       >
                         <X className="w-4 h-4" />
                         Cancel
                       </button>
                     </div>
                   </div>
                 ) : (
                   <div className="prose dark:prose-invert max-w-none">
                     <p className="text-gray-700 dark:text-gray-300 leading-relaxed whitespace-pre-wrap">
                       {description}
                     </p>
                   </div>
                 )}
               </div>
             ) : (
               <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                 <div className="w-16 h-16 mx-auto mb-4 bg-gray-100 dark:bg-gray-700 rounded-full flex items-center justify-center">
                   <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                     <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                   </svg>
                 </div>
                 <p>Your AI-generated description will appear here</p>
               </div>
             )}
           </div>
         </div>
      </div>
    </div>
  )
}