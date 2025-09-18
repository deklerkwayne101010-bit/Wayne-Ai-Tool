"use client";

import { useState } from "react";
import { X, Download, FileImage, FileText, Settings, Share2 } from "lucide-react";

interface ExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  onExport: (format: 'png' | 'pdf', options?: ExportOptions) => void;
  canvasRef: React.RefObject<HTMLCanvasElement | null>;
}

interface ExportOptions {
  quality: number;
  scale: number;
  includeBackground: boolean;
  format: 'png' | 'pdf';
  paperSize?: 'a4' | 'a3' | 'letter' | 'custom';
  orientation?: 'portrait' | 'landscape';
}

export function ExportModal({ isOpen, onClose, onExport, canvasRef }: ExportModalProps) {
  const [exportFormat, setExportFormat] = useState<'png' | 'pdf'>('png');
  const [exportOptions, setExportOptions] = useState<ExportOptions>({
    quality: 90,
    scale: 1,
    includeBackground: true,
    format: 'png',
    paperSize: 'a4',
    orientation: 'portrait'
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

  const handleDownload = async (format: 'png' | 'pdf') => {
    if (!canvasRef.current) return;

    const canvas = canvasRef.current;
    const link = document.createElement('a');

    if (format === 'png') {
      // Export as PNG
      canvas.toBlob((blob) => {
        if (blob) {
          const url = URL.createObjectURL(blob);
          link.href = url;
          link.download = `design-${Date.now()}.png`;
          link.click();
          URL.revokeObjectURL(url);
        }
      }, 'image/png', exportOptions.quality / 100);
    } else {
      // For PDF, we'll use a library or implement basic PDF export
      // For now, just export as high-quality PNG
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
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl p-6 w-full max-w-md mx-4">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-xl font-bold text-gray-900">Export Design</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        <div className="space-y-6">
          {/* Format Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-3">
              Export Format
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                onClick={() => setExportFormat('png')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  exportFormat === 'png'
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FileImage className="w-8 h-8 mx-auto mb-2" />
                <div className="text-sm font-medium">PNG</div>
                <div className="text-xs text-gray-500">High quality image</div>
              </button>

              <button
                onClick={() => setExportFormat('pdf')}
                className={`p-4 border-2 rounded-lg transition-all ${
                  exportFormat === 'pdf'
                    ? 'border-teal-500 bg-teal-50 text-teal-700'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <FileText className="w-8 h-8 mx-auto mb-2" />
                <div className="text-sm font-medium">PDF</div>
                <div className="text-xs text-gray-500">Print ready</div>
              </button>
            </div>
          </div>

          {/* PNG Options */}
          {exportFormat === 'png' && (
            <div className="space-y-4">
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
                  min="1"
                  max="4"
                  step="0.5"
                  value={exportOptions.scale}
                  onChange={(e) => setExportOptions({
                    ...exportOptions,
                    scale: parseFloat(e.target.value)
                  })}
                  className="w-full"
                />
              </div>
            </div>
          )}

          {/* PDF Options */}
          {exportFormat === 'pdf' && (
            <div className="space-y-4">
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
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
                >
                  <option value="a4">A4</option>
                  <option value="a3">A3</option>
                  <option value="letter">Letter</option>
                  <option value="custom">Custom</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Orientation
                </label>
                <div className="flex gap-2">
                  <button
                    onClick={() => setExportOptions({
                      ...exportOptions,
                      orientation: 'portrait'
                    })}
                    className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                      exportOptions.orientation === 'portrait'
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    Portrait
                  </button>
                  <button
                    onClick={() => setExportOptions({
                      ...exportOptions,
                      orientation: 'landscape'
                    })}
                    className={`flex-1 py-2 px-4 rounded-lg border transition-all ${
                      exportOptions.orientation === 'landscape'
                        ? 'border-teal-500 bg-teal-50 text-teal-700'
                        : 'border-gray-300 hover:border-gray-400'
                    }`}
                  >
                    Landscape
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Background Option */}
          <div className="flex items-center justify-between">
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
              <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-teal-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-teal-600"></div>
            </label>
          </div>
        </div>

        <div className="flex gap-3 mt-6">
          <button
            onClick={onClose}
            className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-2 px-4 rounded-lg transition-colors font-medium"
          >
            Cancel
          </button>
          <button
            onClick={handleExport}
            disabled={isExporting}
            className="flex-1 bg-gradient-to-r from-teal-500 to-blue-600 hover:from-teal-600 hover:to-blue-700 text-white py-2 px-4 rounded-lg hover:shadow-lg hover:shadow-teal-500/25 transition-all duration-300 font-medium disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isExporting ? (
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                Exporting...
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export {exportFormat.toUpperCase()}
              </div>
            )}
          </button>
        </div>

        {/* Quick Actions */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <div className="flex gap-2">
            <button
              onClick={() => handleDownload('png')}
              className="flex-1 flex items-center justify-center gap-2 py-2 px-4 bg-gray-50 hover:bg-gray-100 text-gray-700 rounded-lg transition-colors text-sm"
            >
              <FileImage className="w-4 h-4" />
              Quick PNG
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