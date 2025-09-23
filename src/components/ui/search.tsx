"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { Search as SearchIcon, X, Command, ArrowUp, ArrowDown } from "lucide-react";
import { cn } from "@/lib/utils";

interface SearchSuggestion {
  id: string;
  label: string;
  category?: string;
  icon?: React.ReactNode;
  description?: string;
  shortcut?: string;
}

interface SearchProps {
  placeholder?: string;
  suggestions?: SearchSuggestion[];
  onSearch?: (query: string) => void;
  onSuggestionSelect?: (suggestion: SearchSuggestion) => void;
  className?: string;
  variant?: 'default' | 'minimal' | 'floating';
  size?: 'sm' | 'md' | 'lg';
  showShortcuts?: boolean;
  maxSuggestions?: number;
  debounceMs?: number;
}

export function Search({
  placeholder = "Search...",
  suggestions = [],
  onSearch,
  onSuggestionSelect,
  className,
  variant = 'default',
  size = 'md',
  showShortcuts = true,
  maxSuggestions = 8,
  debounceMs = 300
}: SearchProps) {
  const [query, setQuery] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [filteredSuggestions, setFilteredSuggestions] = useState<SearchSuggestion[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const debounceRef = useRef<NodeJS.Timeout | null>(null);

  // Filter suggestions based on query
  const filterSuggestions = useCallback((searchQuery: string) => {
    if (!searchQuery.trim()) {
      return suggestions.slice(0, maxSuggestions);
    }

    const filtered = suggestions
      .filter(suggestion =>
        suggestion.label.toLowerCase().includes(searchQuery.toLowerCase()) ||
        suggestion.category?.toLowerCase().includes(searchQuery.toLowerCase()) ||
        suggestion.description?.toLowerCase().includes(searchQuery.toLowerCase())
      )
      .slice(0, maxSuggestions);

    return filtered;
  }, [suggestions, maxSuggestions]);

  // Debounced search
  useEffect(() => {
    if (debounceRef.current) {
      clearTimeout(debounceRef.current);
    }

    debounceRef.current = setTimeout(() => {
      const filtered = filterSuggestions(query);
      setFilteredSuggestions(filtered);
      onSearch?.(query);
    }, debounceMs);

    return () => {
      if (debounceRef.current) {
        clearTimeout(debounceRef.current);
      }
    };
  }, [query, filterSuggestions, onSearch, debounceMs]);

  // Handle keyboard navigation
  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!isOpen) {
      if (e.key === 'ArrowDown' || e.key === 'Enter') {
        e.preventDefault();
        setIsOpen(true);
        setSelectedIndex(0);
      }
      return;
    }

    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : -1);
        break;
      case 'Enter':
        e.preventDefault();
        if (selectedIndex >= 0 && filteredSuggestions[selectedIndex]) {
          handleSuggestionClick(filteredSuggestions[selectedIndex]);
        }
        break;
      case 'Escape':
        e.preventDefault();
        setIsOpen(false);
        setSelectedIndex(-1);
        inputRef.current?.blur();
        break;
    }
  };

  const handleSuggestionClick = (suggestion: SearchSuggestion) => {
    setQuery(suggestion.label);
    setIsOpen(false);
    setSelectedIndex(-1);
    onSuggestionSelect?.(suggestion);
    inputRef.current?.blur();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    setIsOpen(value.length > 0);
    setSelectedIndex(-1);
  };

  const handleClear = () => {
    setQuery("");
    setIsOpen(false);
    setSelectedIndex(-1);
    inputRef.current?.focus();
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'minimal':
        return 'border-0 bg-transparent px-0 py-2';
      case 'floating':
        return 'border border-border bg-background/80 backdrop-blur-sm shadow-lg';
      default:
        return 'border border-border bg-background';
    }
  };

  const getSizeClasses = () => {
    switch (size) {
      case 'sm':
        return 'px-3 py-2 text-sm';
      case 'lg':
        return 'px-6 py-4 text-lg';
      default:
        return 'px-4 py-3';
    }
  };

  return (
    <div className={cn('relative', className)}>
      <div className={cn(
        'relative flex items-center',
        getVariantClasses(),
        getSizeClasses(),
        'rounded-lg transition-all duration-200',
        'focus-within:ring-2 focus-within:ring-primary focus-within:ring-offset-2'
      )}>
        <Search className="h-4 w-4 text-muted-foreground mr-3 flex-shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={handleInputChange}
          onKeyDown={handleKeyDown}
          onFocus={() => setIsOpen(query.length > 0)}
          placeholder={placeholder}
          className="flex-1 bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground"
        />
        {query && (
          <button
            onClick={handleClear}
            className="ml-2 p-1 rounded-md hover:bg-muted transition-colors"
          >
            <X className="h-4 w-4 text-muted-foreground" />
          </button>
        )}
        {showShortcuts && (
          <div className="ml-2 flex items-center gap-1 text-xs text-muted-foreground">
            <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">⌘</kbd>
            <kbd className="px-1.5 py-0.5 bg-muted rounded text-xs">K</kbd>
          </div>
        )}
      </div>

      {/* Dropdown */}
      {isOpen && filteredSuggestions.length > 0 && (
        <div
          ref={dropdownRef}
          className={cn(
            'absolute top-full left-0 right-0 mt-2',
            'bg-background border border-border rounded-lg shadow-lg',
            'z-50 animate-fade-in-down',
            'max-h-80 overflow-y-auto'
          )}
        >
          {filteredSuggestions.map((suggestion, index) => (
            <button
              key={suggestion.id}
              onClick={() => handleSuggestionClick(suggestion)}
              className={cn(
                'w-full px-4 py-3 text-left transition-colors',
                'hover:bg-muted focus:bg-muted focus:outline-none',
                'flex items-center gap-3',
                selectedIndex === index && 'bg-muted'
              )}
            >
              {suggestion.icon && (
                <div className="flex-shrink-0 text-muted-foreground">
                  {suggestion.icon}
                </div>
              )}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-foreground truncate">
                    {suggestion.label}
                  </span>
                  {suggestion.category && (
                    <span className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground">
                      {suggestion.category}
                    </span>
                  )}
                </div>
                {suggestion.description && (
                  <p className="text-sm text-muted-foreground mt-1 truncate">
                    {suggestion.description}
                  </p>
                )}
              </div>
              {suggestion.shortcut && (
                <div className="flex-shrink-0">
                  <kbd className="px-2 py-1 bg-muted text-xs rounded text-muted-foreground">
                    {suggestion.shortcut}
                  </kbd>
                </div>
              )}
            </button>
          ))}
        </div>
      )}

      {/* Keyboard hints */}
      {isOpen && (
        <div className="absolute bottom-full left-0 right-0 mb-2">
          <div className="bg-muted/90 backdrop-blur-sm rounded-lg px-3 py-2 text-xs text-muted-foreground">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-background rounded text-xs">↵</kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-background rounded text-xs">esc</kbd>
                  Close
                </span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// Command palette component
interface CommandPaletteProps {
  isOpen: boolean;
  onClose: () => void;
  suggestions: SearchSuggestion[];
  onSuggestionSelect: (suggestion: SearchSuggestion) => void;
  placeholder?: string;
}

export function CommandPalette({
  isOpen,
  onClose,
  suggestions,
  onSuggestionSelect,
  placeholder = "Type a command or search..."
}: CommandPaletteProps) {
  const [query, setQuery] = useState("");
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [filteredSuggestions, setFilteredSuggestions] = useState<SearchSuggestion[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      inputRef.current?.focus();
      setFilteredSuggestions(suggestions);
    }
  }, [isOpen, suggestions]);

  useEffect(() => {
    const filtered = suggestions.filter(suggestion =>
      suggestion.label.toLowerCase().includes(query.toLowerCase()) ||
      suggestion.category?.toLowerCase().includes(query.toLowerCase()) ||
      suggestion.description?.toLowerCase().includes(query.toLowerCase())
    );
    setFilteredSuggestions(filtered);
    setSelectedIndex(0);
  }, [query, suggestions]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    switch (e.key) {
      case 'ArrowDown':
        e.preventDefault();
        setSelectedIndex(prev =>
          prev < filteredSuggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setSelectedIndex(prev => prev > 0 ? prev - 1 : 0);
        break;
      case 'Enter':
        e.preventDefault();
        if (filteredSuggestions[selectedIndex]) {
          handleSuggestionSelect(filteredSuggestions[selectedIndex]);
          onClose();
        }
        break;
      case 'Escape':
        e.preventDefault();
        onClose();
        break;
    }
  };

  const handleSuggestionSelect = (suggestion: SearchSuggestion) => {
    setQuery("");
    onSuggestionSelect(suggestion);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-background/80 backdrop-blur-sm">
      <div className="flex items-start justify-center min-h-screen pt-20 px-4">
        <div className="w-full max-w-2xl bg-background border border-border rounded-lg shadow-2xl">
          {/* Header */}
          <div className="flex items-center gap-3 px-4 py-3 border-b border-border">
            <Command className="h-5 w-5 text-muted-foreground" />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder={placeholder}
              className="flex-1 bg-transparent border-0 outline-none text-foreground placeholder:text-muted-foreground"
            />
          </div>

          {/* Suggestions */}
          <div className="max-h-96 overflow-y-auto">
            {filteredSuggestions.length > 0 ? (
              filteredSuggestions.map((suggestion, index) => (
                <button
                  key={suggestion.id}
                  onClick={() => handleSuggestionSelect(suggestion)}
                  className={cn(
                    'w-full px-4 py-3 text-left transition-colors',
                    'hover:bg-muted focus:bg-muted focus:outline-none',
                    'flex items-center gap-3',
                    selectedIndex === index && 'bg-muted'
                  )}
                >
                  {suggestion.icon && (
                    <div className="flex-shrink-0 text-muted-foreground">
                      {suggestion.icon}
                    </div>
                  )}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-foreground truncate">
                        {suggestion.label}
                      </span>
                      {suggestion.category && (
                        <span className="px-2 py-1 bg-muted text-xs rounded-full text-muted-foreground">
                          {suggestion.category}
                        </span>
                      )}
                    </div>
                    {suggestion.description && (
                      <p className="text-sm text-muted-foreground mt-1 truncate">
                        {suggestion.description}
                      </p>
                    )}
                  </div>
                  {suggestion.shortcut && (
                    <div className="flex-shrink-0">
                      <kbd className="px-2 py-1 bg-muted text-xs rounded text-muted-foreground">
                        {suggestion.shortcut}
                      </kbd>
                    </div>
                  )}
                </button>
              ))
            ) : (
              <div className="px-4 py-8 text-center text-muted-foreground">
                <p>No results found for "{query}"</p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="px-4 py-3 border-t border-border">
            <div className="flex items-center justify-between text-xs text-muted-foreground">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <ArrowUp className="h-3 w-3" />
                  <ArrowDown className="h-3 w-3" />
                  Navigate
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-muted rounded text-xs">↵</kbd>
                  Select
                </span>
                <span className="flex items-center gap-1">
                  <kbd className="px-1 py-0.5 bg-muted rounded text-xs">esc</kbd>
                  Close
                </span>
              </div>
              <span>{filteredSuggestions.length} results</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}