"use client";

import { useState } from "react";
import {
  X,
  Download,
  FileImage,
  FileText,
  Settings,
  Share2,
  Printer,
  Layers,
  Palette,
  Maximize2,
  Copy,
  Archive
} from "lucide-react";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: ExportFormat, options?: ExportOptions) => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

type ExportFormat = 'png' | 'pdf' | 'svg' | 'jpeg' | 'webp';

interface ExportOptions {
  quality: number;
  scale: number;
  includeBackground: boolean;
  format: ExportFormat;
  paperSize?: 'a4' | 'a3' | 'letter' | 'custom';
  orientation?: 'portrait' | 'landscape';
  dpi?: number;
  compression?: number;
  customWidth?: number;
  customHeight?: number;
  includeBleed?: boolean;
  includeCropMarks?: boolean;
  includeRegistrationMarks?: boolean;
  colorProfile?: 'srgb' | 'adobe_rgb' | 'cmyk';
  batchSizes?: number[];
}

export function ExportModal({ isOpen, onClose, onExport, canvasRef }: ExportModalProps) {
  const [exportFormat, setExportFormat] = useState<ExportFormat>('png');
  const [activeTab, setActiveTab] = useState<'format' | 'quality' | 'print' | 'batch'>('format');
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    quality: 90,
    scale: 1,
    includeBackground: true,
    format: 'png',
    paperSize: 'a4',
    orientation: 'portrait',
    dpi: 300,
    compression: 85,
    includeBleed: false,
    includeCropMarks: false,
    includeRegistrationMarks: false,
    colorProfile: 'srgb',
    batchSizes: [1, 2, 3]
  });
  const [isExporting, setIsExporting] = useState(false);

  const handleExport = async () => {
    setIsExporting(true);
    try {
      const options = { ...exportOptions, format: exportFormat };
      await onExport(exportFormat, options);
    } catch (error) {
      console.error('Export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  const handleDownload = async (format: ExportFormat) => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement('a');

    switch (format) {
      case 'png':
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = `design-${Date.now()}.png`;
            link.click();
            URL.revokeObjectURL(url);
          }
        }, 'image/png', exportOptions.quality / 100);
        break;

      case 'jpeg':
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = `design-${Date.now()}.jpg`;
            link.click();
            URL.revokeObjectURL(url);
          }
        }, 'image/jpeg', exportOptions.quality / 100);
        break;

      case 'webp':
        canvas.toBlob((blob) => {
          if (blob) {
            const url = URL.createObjectURL(blob);
            link.href = url;
            link.download = `design-${Date.now()}.webp`;
            link.click();
            URL.revokeObjectURL(url);
          }
        }, 'image/webp', exportOptions.quality / 100);
        break;

      case 'svg':
        // Convert canvas to SVG
        const svgData = generateSVG(canvas);
        const svgBlob = new Blob([svgData], { type: 'image/svg+xml' });
        const svgUrl = URL.createObjectURL(svgBlob);
        link.href = svgUrl;
        link.download = `design-${Date.now()}.svg`;
        link.click();
        URL.revokeObjectURL(svgUrl);
        break;

      case 'pdf':
        // For now, export as high-quality PNG with PDF extension
        // In a real implementation, you'd use a PDF library
        const scale = exportOptions.scale;
        const scaledCanvas = document.createElement('canvas');
        scaledCanvas.width = canvas.width * scale;
        scaledCanvas.height = canvas.height * scale;
        const ctx = scaledCanvas.getContext('2d');

        if (ctx) {
          ctx.scale(scale, scale);
          ctx.drawImage(canvas, 0, 0);

          scaledCanvas.toBlob((blob) => {
            if (blob) {
              const url = URL.createObjectURL(blob);
              link.href = url;
              link.download = `design-${Date.now()}.pdf`;
              link.click();
              URL.revokeObjectURL(url);
            }
          }, 'image/png', 1.0);
        }
        break;
    }
  };

  const generateSVG = (canvas: HTMLCanvasElement): string => {
    // Basic SVG generation - in a real implementation, you'd parse canvas operations
    const width = canvas.width;
    const height = canvas.height;
    return `<svg width="${width}" height="${height}" xmlns="http://www.w3.org/2000/svg">
      <rect width="100%" height="100%" fill="white"/>
      <text x="50%" y="50%" text-anchor="middle" dominant-baseline="middle" font-family="Arial" font-size="16">
        Canvas Export - SVG format
      </text>
    </svg>`;
  };

  const handleBatchExport = async () => {
    if (!exportOptions.batchSizes?.length) return;

    setIsExporting(true);
    try {
      for (const scale of exportOptions.batchSizes) {
        const options = { ...exportOptions, format: exportFormat, scale };
        await onExport(exportFormat, options);
      }
    } catch (error) {
      console.error('Batch export failed:', error);
    } finally {
      setIsExporting(false);
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-hidden">
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-2xl font-bold text-gray-900">Export Design</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="flex h-[600px]">
          {/* Sidebar */}
          <div className="w-64 border-r border-gray-200 bg-gray-50">
            <div className="p-4">
              <nav className="space-y-1">
                {[
                  { id: 'format', label: 'Format', icon: FileImage },
                  { id: 'quality', label: 'Quality', icon: Settings },
                  { id: 'print', label: 'Print Options', icon: Printer },
                  { id: 'batch', label: 'Batch Export', icon: Archive }
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id as any)}
                    className={`w-full flex items-center gap-3 px-3 py-2 text-sm rounded-lg transition-colors ${
                      activeTab === tab.id
                        ? 'bg-blue-100 text-blue-600'
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100'
                    }`}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </button>
                ))}
              </nav>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1 overflow-y-auto">
            {activeTab === 'format' && (
              <div className="p-6 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Export Format</h3>

                <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                  {[
                    { format: 'png' as const, label: 'PNG', desc: 'High quality, lossless', icon: FileImage },
                    { format: 'jpeg' as const, label: 'JPEG', desc: 'Compressed, smaller size', icon: FileImage },
                    { format: 'webp' as const, label: 'WebP', desc: 'Modern, optimized', icon: FileImage },
                    { format: 'svg' as const, label: 'SVG', desc: 'Vector, scalable', icon: FileText },
                    { format: 'pdf' as const, label: 'PDF', desc: 'Print ready', icon: FileText }
                  ].map((item) => (
                    <button
                      key={item.format}
                      onClick={() => setExportFormat(item.format)}
                      className={`p-4 border-2 rounded-lg transition-all text-left ${
                        exportFormat === item.format
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <item.icon className="w-8 h-8 mb-2" />
                      <div className="font-medium">{item.label}</div>
                      <div className="text-xs text-gray-500">{item.desc}</div>
                    </button>
                  ))}
                </div>

                {/* Format-specific options */}
                {exportFormat === 'pdf' && (
                  <div className="mt-6 p-4 bg-gray-50 rounded-lg">
                    <h4 className="font-medium text-gray-900 mb-3">PDF Options</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Paper Size
                        </label>
                        <select
                          value={exportOptions.paperSize}
                          onChange={(e) => setExportOptions({
                            ...exportOptions,
                            paperSize: e.target.value as any
                          })}
                          className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                        >
                          <option value="a4">A4 (210×297mm)</option>
                          <option value="a3">A3 (297×420mm)</option>
                          <option value="letter">Letter (8.5×11")</option>
                          <option value="custom">Custom Size</option>
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Orientation
                        </label>
                        <div className="flex gap-2">
                          <button
                            onClick={() => setExportOptions({...exportOptions, orientation: 'portrait'})}
                            className={`flex-1 py-2 px-4 rounded-lg border ${
                              exportOptions.orientation === 'portrait'
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300'
                            }`}
                          >
                            Portrait
                          </button>
                          <button
                            onClick={() => setExportOptions({...exportOptions, orientation: 'landscape'})}
                            className={`flex-1 py-2 px-4 rounded-lg border ${
                              exportOptions.orientation === 'landscape'
                                ? 'border-blue-500 bg-blue-50 text-blue-700'
                                : 'border-gray-300'
                            }`}
                          >
                            Landscape
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'quality' && (
              <div className="p-6 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Quality Settings</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Quality: {exportOptions.quality}%
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={exportOptions.quality}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        quality: parseInt(e.target.value)
                      })}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Scale: {exportOptions.scale}x
                    </label>
                    <input
                      type="range"
                      min="0.5"
                      max="4"
                      step="0.25"
                      value={exportOptions.scale}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        scale: parseFloat(e.target.value)
                      })}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      DPI: {exportOptions.dpi}
                    </label>
                    <input
                      type="range"
                      min="72"
                      max="600"
                      step="72"
                      value={exportOptions.dpi}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        dpi: parseInt(e.target.value)
                      })}
                      className="w-full"
                    />
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Compression: {exportOptions.compression}%
                    </label>
                    <input
                      type="range"
                      min="10"
                      max="100"
                      value={exportOptions.compression}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        compression: parseInt(e.target.value)
                      })}
                      className="w-full"
                    />
                  </div>
                </div>

                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <label className="text-sm font-medium text-gray-700">
                      Include Background
                    </label>
                    <p className="text-xs text-gray-500">Export with canvas background</p>
                  </div>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input
                      type="checkbox"
                      checked={exportOptions.includeBackground}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        includeBackground: e.target.checked
                      })}
                      className="sr-only peer"
                    />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            )}

            {activeTab === 'print' && (
              <div className="p-6 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Print Options</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Color Profile
                    </label>
                    <select
                      value={exportOptions.colorProfile}
                      onChange={(e) => setExportOptions({
                        ...exportOptions,
                        colorProfile: e.target.value as any
                      })}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg"
                    >
                      <option value="srgb">sRGB (Web)</option>
                      <option value="adobe_rgb">Adobe RGB</option>
                      <option value="cmyk">CMYK (Print)</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Custom Dimensions
                    </label>
                    <div className="flex gap-2">
                      <input
                        type="number"
                        placeholder="Width"
                        value={exportOptions.customWidth || ''}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          customWidth: parseInt(e.target.value) || undefined
                        })}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                      />
                      <input
                        type="number"
                        placeholder="Height"
                        value={exportOptions.customHeight || ''}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          customHeight: parseInt(e.target.value) || undefined
                        })}
                        className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Include Bleed
                      </label>
                      <p className="text-xs text-gray-500">Add bleed area for printing</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.includeBleed}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          includeBleed: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Crop Marks
                      </label>
                      <p className="text-xs text-gray-500">Add crop marks for trimming</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.includeCropMarks}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          includeCropMarks: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>

                  <div className="flex items-center justify-between">
                    <div>
                      <label className="text-sm font-medium text-gray-700">
                        Registration Marks
                      </label>
                      <p className="text-xs text-gray-500">Add registration marks for alignment</p>
                    </div>
                    <label className="relative inline-flex items-center cursor-pointer">
                      <input
                        type="checkbox"
                        checked={exportOptions.includeRegistrationMarks}
                        onChange={(e) => setExportOptions({
                          ...exportOptions,
                          includeRegistrationMarks: e.target.checked
                        })}
                        className="sr-only peer"
                      />
                      <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                    </label>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'batch' && (
              <div className="p-6 space-y-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4">Batch Export</h3>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Export Sizes
                  </label>
                  <div className="flex gap-2 mb-4">
                    <input
                      type="number"
                      placeholder="Scale multiplier"
                      value={exportOptions.batchSizes?.[0] || ''}
                      onChange={(e) => {
                        const newSizes = [...(exportOptions.batchSizes || [])];
                        newSizes[0] = parseFloat(e.target.value) || 1;
                        setExportOptions({
                          ...exportOptions,
                          batchSizes: newSizes
                        });
                      }}
                      className="flex-1 px-3 py-2 border border-gray-300 rounded-lg"
                    />
                    <button
                      onClick={() => setExportOptions({
                        ...exportOptions,
                        batchSizes: [...(exportOptions.batchSizes || []), 1]
                      })}
                      className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200"
                    >
                      Add Size
                    </button>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {exportOptions.batchSizes?.map((size, index) => (
                      <div key={index} className="flex items-center gap-2 bg-gray-100 px-3 py-1 rounded-lg">
                        <span className="text-sm">{size}x</span>
                        <button
                          onClick={() => {
                            const newSizes = exportOptions.batchSizes?.filter((_, i) => i !== index);
                            setExportOptions({
                              ...exportOptions,
                              batchSizes: newSizes
                            });
                          }}
                          className="text-red-500 hover:text-red-700"
                        >
                          ×
                        </button>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-4 bg-blue-50 rounded-lg">
                  <p className="text-sm text-blue-700">
                    Batch export will create multiple files at different scales: {exportOptions.batchSizes?.join('x, ')}x
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 p-6 border-t border-gray-200">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 px-4 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>

          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex-1 bg-gradient-to-r from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <div className="flex items-center justify-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Exporting...
              </div>
            ) : (
              <div className="flex items-center justify-center gap-2">
                <Download className="w-4 h-4" />
                Export {exportFormat.toUpperCase()}
              </div>
            )}
          </button>

          {activeTab === 'batch' && (
            <button
              onClick={handleBatchExport}
              disabled={isExporting || !exportOptions.batchSizes?.length}
              className="flex-1 bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg hover:shadow-lg transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <div className="flex items-center justify-center gap-2">
                <Archive className="w-4 h-4" />
                Batch Export
              </div>
            </button>
          )}
        </div>

        {/* Quick Actions */}
        <div className="px-6 pb-4">
          <div className="flex gap-2">
            <button
              onClick={() => handleDownload('png')}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors text-sm"
            >
              <FileImage className="w-4 h-4" />
              Quick PNG
            </button>
            <button
              onClick={() => handleDownload('jpeg')}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors text-sm"
            >
              <FileImage className="w-4 h-4" />
              Quick JPEG
            </button>
            <button
              onClick={() => handleDownload('pdf')}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors text-sm"
            >
              <FileText className="w-4 h-4" />
              Quick PDF
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}