"use client";

import { useState, useEffect, useCallback } from "react";

export interface CommandSuggestion {
  id: string;
  label: string;
  category?: string;
  icon?: React.ReactNode;
  description?: string;
  shortcut?: string;
  action: () => void;
  keywords?: string[];
}

interface UseCommandPaletteProps {
  suggestions: CommandSuggestion[];
  shortcut?: string;
  enabled?: boolean;
}

export function useCommandPalette({
  suggestions,
  shortcut = "k",
  enabled = true
}: UseCommandPaletteProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [filteredSuggestions, setFilteredSuggestions] = useState<CommandSuggestion[]>([]);

  // Fuzzy search algorithm
  const fuzzySearch = useCallback((query: string, suggestions: CommandSuggestion[]) => {
    if (!query.trim()) {
      return suggestions;
    }

    const queryLower = query.toLowerCase();
    const scored = suggestions.map(suggestion => {
      let score = 0;
      const searchableText = [
        suggestion.label,
        suggestion.category,
        suggestion.description,
        ...(suggestion.keywords || [])
      ].filter(Boolean).join(" ").toLowerCase();

      // Exact matches get highest score
      if (suggestion.label.toLowerCase() === queryLower) {
        score += 100;
      }

      // Prefix matches
      if (suggestion.label.toLowerCase().startsWith(queryLower)) {
        score += 50;
      }

      // Contains matches
      if (searchableText.includes(queryLower)) {
        score += 25;
      }

      // Fuzzy character matching
      let queryIndex = 0;
      for (let i = 0; i < searchableText.length && queryIndex < queryLower.length; i++) {
        if (searchableText[i] === queryLower[queryIndex]) {
          score += 10;
          queryIndex++;
        }
      }

      // Category matches get bonus
      if (suggestion.category?.toLowerCase().includes(queryLower)) {
        score += 15;
      }

      return { ...suggestion, score };
    });

    return scored
      .filter(item => item.score > 0)
      .sort((a, b) => b.score - a.score)
      .slice(0, 20); // Limit results
  }, []);

  // Filter suggestions based on query
  useEffect(() => {
    const filtered = fuzzySearch(query, suggestions);
    setFilteredSuggestions(filtered);
  }, [query, suggestions, fuzzySearch]);

  // Handle keyboard shortcuts
  useEffect(() => {
    if (!enabled) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      // Command palette shortcut (Cmd/Ctrl + K)
      if ((e.metaKey || e.ctrlKey) && e.key === shortcut) {
        e.preventDefault();
        setIsOpen(true);
        return;
      }

      // Escape to close
      if (e.key === "Escape" && isOpen) {
        setIsOpen(false);
        setQuery("");
        return;
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [enabled, shortcut, isOpen]);

  const openPalette = useCallback(() => {
    setIsOpen(true);
  }, []);

  const closePalette = useCallback(() => {
    setIsOpen(false);
    setQuery("");
  }, []);

  const executeCommand = useCallback((suggestion: CommandSuggestion) => {
    suggestion.action();
    closePalette();
  }, [closePalette]);

  return {
    isOpen,
    query,
    filteredSuggestions,
    setQuery,
    openPalette,
    closePalette,
    executeCommand
  };
}

// Predefined command categories and icons
export const COMMAND_CATEGORIES = {
  navigation: "Navigation",
  editing: "Editing",
  tools: "Tools",
  templates: "Templates",
  settings: "Settings",
  help: "Help"
} as const;

export const COMMAND_ICONS = {
  navigation: "🧭",
  editing: "✏️",
  tools: "🔧",
  templates: "📄",
  settings: "⚙️",
  help: "❓"
} as const;

// Utility function to create command suggestions
export function createCommandSuggestion(
  id: string,
  label: string,
  action: () => void,
  options?: {
    category?: string;
    icon?: React.ReactNode;
    description?: string;
    shortcut?: string;
    keywords?: string[];
  }
): CommandSuggestion {
  return {
    id,
    label,
    action,
    category: options?.category,
    icon: options?.icon,
    description: options?.description,
    shortcut: options?.shortcut,
    keywords: options?.keywords
  };
}