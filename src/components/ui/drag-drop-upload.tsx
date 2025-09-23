"use client";

import { useState, useRef, useCallback } from "react";
import { Upload, X, File, Image, FileText, Video, Music, Archive, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface FileWithPreview {
  file: File;
  preview?: string;
  id: string;
}

interface DragDropUploadProps {
  onFilesChange: (files: FileWithPreview[]) => void;
  acceptedTypes?: string[];
  maxFiles?: number;
  maxSize?: number; // in MB
  multiple?: boolean;
  className?: string;
  variant?: 'default' | 'compact' | 'card';
  showPreview?: boolean;
  disabled?: boolean;
  placeholder?: string;
  uploadText?: string;
  dropzoneText?: string;
}

export function DragDropUpload({
  onFilesChange,
  acceptedTypes = ['*/*'],
  maxFiles = 5,
  maxSize = 10,
  multiple = true,
  className,
  variant = 'default',
  showPreview = true,
  disabled = false,
  placeholder = "Choose files or drag and drop",
  uploadText = "Upload Files",
  dropzoneText = "Drop files here"
}: DragDropUploadProps) {
  const [files, setFiles] = useState<FileWithPreview[]>([]);
  const [isDragOver, setIsDragOver] = useState(false);
  const [isUploading, setIsUploading] = useState(false);
  const [errors, setErrors] = useState<string[]>([]);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const dropzoneRef = useRef<HTMLDivElement>(null);

  // Get file icon based on type
  const getFileIcon = (file: File) => {
    const type = file.type;

    if (type.startsWith('image/')) return <Image className="h-8 w-8 text-blue-500" />;
    if (type.startsWith('video/')) return <Video className="h-8 w-8 text-red-500" />;
    if (type.startsWith('audio/')) return <Music className="h-8 w-8 text-green-500" />;
    if (type.includes('pdf') || type.includes('document')) return <FileText className="h-8 w-8 text-red-600" />;
    if (type.includes('zip') || type.includes('rar') || type.includes('7z')) return <Archive className="h-8 w-8 text-yellow-600" />;

    return <File className="h-8 w-8 text-gray-500" />;
  };

  // Format file size
  const formatFileSize = (bytes: number) => {
    if (bytes === 0) return '0 Bytes';
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
  };

  // Validate file
  const validateFile = (file: File): string | null => {
    // Check file size
    if (file.size > maxSize * 1024 * 1024) {
      return `File size must be less than ${maxSize}MB`;
    }

    // Check file type
    if (acceptedTypes[0] !== '*/*') {
      const isAccepted = acceptedTypes.some(type => {
        if (type.endsWith('/*')) {
          return file.type.startsWith(type.slice(0, -1));
        }
        return file.type === type;
      });

      if (!isAccepted) {
        return `File type not supported. Accepted types: ${acceptedTypes.join(', ')}`;
      }
    }

    return null;
  };

  // Process files
  const processFiles = useCallback(async (fileList: FileList) => {
    const newFiles: FileWithPreview[] = [];
    const newErrors: string[] = [];

    for (let i = 0; i < fileList.length; i++) {
      const file = fileList[i];

      // Check max files limit
      if (files.length + newFiles.length >= maxFiles) {
        newErrors.push(`Maximum ${maxFiles} files allowed`);
        break;
      }

      const error = validateFile(file);
      if (error) {
        newErrors.push(`${file.name}: ${error}`);
        continue;
      }

      const fileWithPreview: FileWithPreview = {
        file,
        id: `${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      };

      // Generate preview for images
      if (file.type.startsWith('image/') && showPreview) {
        const reader = new FileReader();
        reader.onload = (e) => {
          fileWithPreview.preview = e.target?.result as string;
          setFiles(prev => [...prev]);
        };
        reader.readAsDataURL(file);
      }

      newFiles.push(fileWithPreview);
    }

    if (newErrors.length > 0) {
      setErrors(newErrors);
    }

    const updatedFiles = [...files, ...newFiles];
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  }, [files, maxFiles, maxSize, acceptedTypes, showPreview, onFilesChange]);

  // Handle file selection
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const fileList = e.target.files;
    if (fileList && fileList.length > 0) {
      processFiles(fileList);
    }
  };

  // Handle drag events
  const handleDragOver = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(true);
    }
  }, [disabled]);

  const handleDragLeave = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (!disabled) {
      setIsDragOver(false);
    }
  }, [disabled]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragOver(false);

    if (disabled) return;

    const fileList = e.dataTransfer.files;
    if (fileList && fileList.length > 0) {
      processFiles(fileList);
    }
  }, [disabled, processFiles]);

  // Remove file
  const removeFile = (id: string) => {
    const updatedFiles = files.filter(f => f.id !== id);
    setFiles(updatedFiles);
    onFilesChange(updatedFiles);
  };

  // Clear all files
  const clearAll = () => {
    setFiles([]);
    setErrors([]);
    onFilesChange([]);
  };

  // Upload files (simulate upload process)
  const handleUpload = async () => {
    if (files.length === 0) return;

    setIsUploading(true);
    try {
      // Simulate upload delay
      await new Promise(resolve => setTimeout(resolve, 2000));

      // Here you would typically upload files to your server
      console.log('Uploading files:', files);

      // Clear files after successful upload
      setFiles([]);
      onFilesChange([]);
    } catch (error) {
      console.error('Upload failed:', error);
    } finally {
      setIsUploading(false);
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'compact':
        return 'p-4';
      case 'card':
        return 'p-6 border border-border rounded-lg bg-card';
      default:
        return 'p-8 border-2 border-dashed';
    }
  };

  return (
    <div className={cn('space-y-4', className)}>
      {/* Dropzone */}
      <div
        ref={dropzoneRef}
        className={cn(
          'relative border-2 border-dashed rounded-lg transition-all duration-200',
          'cursor-pointer hover:border-primary/50',
          isDragOver && 'border-primary bg-primary/5 scale-105',
          disabled && 'opacity-50 cursor-not-allowed',
          getVariantClasses()
        )}
        onDragOver={handleDragOver}
        onDragLeave={handleDragLeave}
        onDrop={handleDrop}
        onClick={() => !disabled && fileInputRef.current?.click()}
      >
        <input
          ref={fileInputRef}
          type="file"
          multiple={multiple}
          accept={acceptedTypes.join(',')}
          onChange={handleFileSelect}
          disabled={disabled}
          className="hidden"
        />

        <div className="text-center">
          <Upload className={cn(
            'mx-auto mb-4 transition-colors',
            isDragOver ? 'text-primary' : 'text-muted-foreground',
            variant === 'compact' ? 'h-6 w-6' : 'h-12 w-12'
          )} />

          <div className="space-y-2">
            <p className={cn(
              'font-medium transition-colors',
              isDragOver ? 'text-primary' : 'text-foreground'
            )}>
              {isDragOver ? dropzoneText : placeholder}
            </p>

            <p className="text-sm text-muted-foreground">
              {acceptedTypes[0] !== '*/*' && (
                <>Accepted: {acceptedTypes.join(', ')} • </>
              )}
              Max {maxSize}MB • {multiple ? `Up to ${maxFiles} files` : 'Single file'}
            </p>
          </div>
        </div>
      </div>

      {/* Error messages */}
      {errors.length > 0 && (
        <div className="space-y-2">
          {errors.map((error, index) => (
            <div key={index} className="flex items-center gap-2 text-sm text-destructive">
              <X className="h-4 w-4" />
              {error}
            </div>
          ))}
        </div>
      )}

      {/* File preview */}
      {files.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="font-medium">
              {files.length} file{files.length !== 1 ? 's' : ''} selected
            </h4>
            <div className="flex gap-2">
              <button
                onClick={clearAll}
                className="text-sm text-muted-foreground hover:text-destructive transition-colors"
              >
                Clear all
              </button>
              <button
                onClick={handleUpload}
                disabled={isUploading}
                className={cn(
                  'px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium',
                  'hover:bg-primary/90 transition-colors',
                  'disabled:opacity-50 disabled:cursor-not-allowed',
                  'flex items-center gap-2'
                )}
              >
                {isUploading && <Loader2 className="h-4 w-4 animate-spin" />}
                {uploadText}
              </button>
            </div>
          </div>

          <div className="grid gap-4">
            {files.map((fileWithPreview) => (
              <div
                key={fileWithPreview.id}
                className="flex items-center gap-4 p-4 border border-border rounded-lg bg-card"
              >
                {/* File icon or preview */}
                <div className="flex-shrink-0">
                  {fileWithPreview.preview ? (
                    <img
                      src={fileWithPreview.preview}
                      alt={fileWithPreview.file.name}
                      className="w-12 h-12 object-cover rounded-lg"
                    />
                  ) : (
                    getFileIcon(fileWithPreview.file)
                  )}
                </div>

                {/* File info */}
                <div className="flex-1 min-w-0">
                  <p className="font-medium truncate">
                    {fileWithPreview.file.name}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {formatFileSize(fileWithPreview.file.size)}
                  </p>
                </div>

                {/* Progress indicator (if uploading) */}
                {isUploading && (
                  <div className="flex-shrink-0">
                    <Loader2 className="h-4 w-4 animate-spin text-primary" />
                  </div>
                )}

                {/* Remove button */}
                <button
                  onClick={() => removeFile(fileWithPreview.id)}
                  className="flex-shrink-0 p-2 text-muted-foreground hover:text-destructive transition-colors"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

// Progressive disclosure form component
interface ProgressiveFormProps {
  fields: {
    id: string;
    label: string;
    type: 'text' | 'email' | 'select' | 'textarea' | 'checkbox';
    required?: boolean;
    placeholder?: string;
    options?: string[];
    validation?: (value: any) => string | null;
    dependsOn?: {
      field: string;
      value: any;
    };
  }[];
  onSubmit: (data: Record<string, any>) => void;
  className?: string;
}

export function ProgressiveForm({
  fields,
  onSubmit,
  className
}: ProgressiveFormProps) {
  const [formData, setFormData] = useState<Record<string, any>>({});
  const [visibleFields, setVisibleFields] = useState<Set<string>>(new Set([fields[0]?.id]));
  const [errors, setErrors] = useState<Record<string, string>>({});

  // Check if field should be visible
  const isFieldVisible = (field: typeof fields[0]) => {
    if (!field.dependsOn) return true;

    const dependencyValue = formData[field.dependsOn.field];
    return dependencyValue === field.dependsOn.value;
  };

  // Handle field change
  const handleFieldChange = (id: string, value: any) => {
    setFormData(prev => ({ ...prev, [id]: value }));

    // Clear error for this field
    if (errors[id]) {
      setErrors(prev => ({ ...prev, [id]: '' }));
    }

    // Update visible fields based on dependencies
    const newVisibleFields = new Set(visibleFields);

    fields.forEach(field => {
      if (isFieldVisible(field)) {
        newVisibleFields.add(field.id);
      } else {
        newVisibleFields.delete(field.id);
      }
    });

    setVisibleFields(newVisibleFields);
  };

  // Validate form
  const validateForm = () => {
    const newErrors: Record<string, string> = {};

    visibleFields.forEach(fieldId => {
      const field = fields.find(f => f.id === fieldId);
      if (!field) return;

      const value = formData[fieldId];

      if (field.required && (!value || value === '')) {
        newErrors[fieldId] = `${field.label} is required`;
      }

      if (field.validation && value) {
        const error = field.validation(value);
        if (error) {
          newErrors[fieldId] = error;
        }
      }
    });

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (validateForm()) {
      onSubmit(formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className={cn('space-y-6', className)}>
      {fields.map(field => {
        if (!visibleFields.has(field.id)) return null;

        return (
          <div key={field.id} className="space-y-2">
            <label className="block text-sm font-medium">
              {field.label}
              {field.required && <span className="text-destructive ml-1">*</span>}
            </label>

            {field.type === 'select' ? (
              <select
                value={formData[field.id] || ''}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">{field.placeholder || `Select ${field.label.toLowerCase()}`}</option>
                {field.options?.map(option => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            ) : field.type === 'textarea' ? (
              <textarea
                value={formData[field.id] || ''}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                placeholder={field.placeholder}
                rows={4}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
              />
            ) : field.type === 'checkbox' ? (
              <div className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  id={field.id}
                  checked={formData[field.id] || false}
                  onChange={(e) => handleFieldChange(field.id, e.target.checked)}
                  className="rounded border-border focus:ring-primary"
                />
                <label htmlFor={field.id} className="text-sm">
                  {field.label}
                </label>
              </div>
            ) : (
              <input
                type={field.type}
                value={formData[field.id] || ''}
                onChange={(e) => handleFieldChange(field.id, e.target.value)}
                placeholder={field.placeholder}
                className="w-full px-3 py-2 border border-border rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
              />
            )}

            {errors[field.id] && (
              <p className="text-sm text-destructive">{errors[field.id]}</p>
            )}
          </div>
        );
      })}

      <button
        type="submit"
        className="w-full px-4 py-2 bg-primary text-primary-foreground rounded-lg font-medium hover:bg-primary/90 transition-colors"
      >
        Submit
      </button>
    </form>
  );
}