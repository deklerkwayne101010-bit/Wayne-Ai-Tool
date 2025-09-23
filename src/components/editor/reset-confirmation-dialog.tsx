"use client";

import { useState } from "react";
import { AlertTriangle, RotateCcw, X } from "lucide-react";

interface ResetConfirmationDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
}

export function ResetConfirmationDialog({
  isOpen,
  onClose,
  onConfirm,
  title = "Reset Canvas",
  description = "Are you sure you want to reset the canvas? This will remove all layers, elements, and changes. This action cannot be undone.",
  confirmText = "Reset Canvas",
  cancelText = "Cancel"
}: ResetConfirmationDialogProps) {
  const [isAnimating, setIsAnimating] = useState(false);

  if (!isOpen) return null;

  const handleConfirm = async () => {
    setIsAnimating(true);

    // Add a small delay for the animation
    setTimeout(() => {
      onConfirm();
      setIsAnimating(false);
      onClose();
    }, 300);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fade-in">
      <div className={`bg-card border border-border rounded-2xl shadow-2xl p-6 w-full max-w-md mx-4 transform transition-all duration-300 ${
        isAnimating ? 'scale-95 opacity-0' : 'scale-100 opacity-100'
      }`}>
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-destructive/10 rounded-xl">
              <AlertTriangle className="w-6 h-6 text-destructive" />
            </div>
            <h2 className="text-xl font-bold text-foreground">{title}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-muted rounded-lg transition-colors"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5 text-muted-foreground" />
          </button>
        </div>

        {/* Content */}
        <div className="mb-8">
          <p className="text-muted-foreground leading-relaxed">
            {description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 px-4 py-3 bg-muted hover:bg-muted/80 text-foreground rounded-xl transition-all duration-200 font-medium"
          >
            {cancelText}
          </button>
          <button
            onClick={handleConfirm}
            className="flex-1 px-4 py-3 bg-destructive hover:bg-destructive/90 text-destructive-foreground rounded-xl transition-all duration-200 font-medium flex items-center justify-center gap-2 hover:shadow-lg"
          >
            <RotateCcw className="w-4 h-4" />
            {confirmText}
          </button>
        </div>

        {/* Warning indicator */}
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-muted-foreground">
          <div className="w-2 h-2 bg-destructive rounded-full animate-pulse"></div>
          <span>This action cannot be undone</span>
        </div>
      </div>
    </div>
  );
}