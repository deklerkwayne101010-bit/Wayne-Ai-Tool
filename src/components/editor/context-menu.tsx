"use client";

import { useEffect, useRef } from "react";
import { Trash2, Copy, ArrowUp, ArrowDown, Eye, EyeOff, Lock, Unlock } from "lucide-react";
import { Layer } from "@/types/editor";

interface ContextMenuProps {
  x: number;
  y: number;
  layer: Layer | null;
  onClose: () => void;
  onDelete: () => void;
  onDuplicate: () => void;
  onBringToFront: () => void;
  onSendToBack: () => void;
  onToggleVisibility: () => void;
  onToggleLock: () => void;
}

export function ContextMenu({
  x,
  y,
  layer,
  onClose,
  onDelete,
  onDuplicate,
  onBringToFront,
  onSendToBack,
  onToggleVisibility,
  onToggleLock
}: ContextMenuProps) {
  const menuRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        onClose();
      }
    };

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleEscape);

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleEscape);
    };
  }, [onClose]);

  if (!layer) return null;

  const menuItems: Array<{
    label?: string;
    icon?: any;
    action?: () => void;
    className?: string;
    shortcut?: string;
    type?: 'divider';
  }> = [
    {
      label: 'Delete',
      icon: Trash2,
      action: onDelete,
      className: 'text-red-600 hover:bg-red-50',
      shortcut: 'Del'
    },
    {
      label: 'Duplicate',
      icon: Copy,
      action: onDuplicate,
      className: 'text-gray-700 hover:bg-gray-50',
      shortcut: 'Ctrl+D'
    },
    { type: 'divider' },
    {
      label: 'Bring to Front',
      icon: ArrowUp,
      action: onBringToFront,
      className: 'text-gray-700 hover:bg-gray-50',
      shortcut: 'Ctrl+↑'
    },
    {
      label: 'Send to Back',
      icon: ArrowDown,
      action: onSendToBack,
      className: 'text-gray-700 hover:bg-gray-50',
      shortcut: 'Ctrl+↓'
    },
    { type: 'divider' },
    {
      label: layer.visible !== false ? 'Hide' : 'Show',
      icon: layer.visible !== false ? EyeOff : Eye,
      action: onToggleVisibility,
      className: 'text-gray-700 hover:bg-gray-50',
      shortcut: layer.visible !== false ? 'Ctrl+H' : 'Ctrl+S'
    },
    {
      label: layer.locked ? 'Unlock' : 'Lock',
      icon: layer.locked ? Unlock : Lock,
      action: onToggleLock,
      className: 'text-gray-700 hover:bg-gray-50',
      shortcut: layer.locked ? 'Ctrl+U' : 'Ctrl+L'
    }
  ];

  return (
    <div
      ref={menuRef}
      className="fixed z-50 bg-white border border-gray-200 rounded-lg shadow-lg py-1 min-w-48"
      style={{
        left: x,
        top: y,
        transform: 'translate(-50%, -10px)' // Center horizontally, slight offset up
      }}
    >
      {/* Layer Info Header */}
      <div className="px-3 py-2 border-b border-gray-100 bg-gray-50">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 bg-gray-200 rounded flex items-center justify-center text-xs">
            {layer.type === 'text' && 'T'}
            {layer.type === 'shape' && '⬜'}
            {layer.type === 'icon' && layer.icon}
            {layer.type === 'image' && '🖼️'}
            {layer.type === 'template' && '📄'}
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-medium text-gray-900 truncate">
              {layer.name || layer.content || `${layer.type} ${layer.id.slice(-4)}`}
            </p>
            <p className="text-xs text-gray-500">
              {layer.x || 0}, {layer.y || 0} • {layer.width || 0}×{layer.height || 0}
            </p>
          </div>
        </div>
      </div>

      {/* Menu Items */}
      <div className="py-1">
        {menuItems.map((item, index) => {
          if (item.type === 'divider') {
            return (
              <div key={index} className="border-t border-gray-100 my-1" />
            );
          }

          const Icon = item.icon as any;
          return (
            <button
              key={index}
              onClick={() => {
                if (item.action) {
                  item.action();
                }
                onClose();
              }}
              className={`w-full px-3 py-2 text-left flex items-center gap-3 hover:bg-gray-50 transition-colors ${item.className}`}
            >
              <Icon className="w-4 h-4" />
              <span className="flex-1 text-sm">{item.label}</span>
              {item.shortcut && (
                <span className="text-xs text-gray-400">{item.shortcut}</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}