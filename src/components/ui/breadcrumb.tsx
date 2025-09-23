"use client";

import { useState, useEffect } from "react";
import { ChevronRight, Home, MoreHorizontal } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface BreadcrumbItem {
  label: string;
  href?: string;
  icon?: React.ReactNode;
  current?: boolean;
}

interface BreadcrumbProps {
  items: BreadcrumbItem[];
  className?: string;
  maxItems?: number;
  showHome?: boolean;
  animated?: boolean;
  variant?: 'default' | 'minimal' | 'card';
}

export function Breadcrumb({
  items,
  className,
  maxItems = 5,
  showHome = true,
  animated = true,
  variant = 'default'
}: BreadcrumbProps) {
  const [isExpanded, setIsExpanded] = useState(false);
  const [visibleItems, setVisibleItems] = useState<BreadcrumbItem[]>([]);

  useEffect(() => {
    if (items.length <= maxItems) {
      setVisibleItems(items);
    } else {
      // Show first item, last item, and collapse middle items
      const firstItem = items[0];
      const lastItem = items[items.length - 1];
      const middleItems = items.slice(1, -1);

      if (middleItems.length <= 2) {
        setVisibleItems(items);
      } else {
        setVisibleItems([firstItem, { label: "...", href: undefined }, lastItem]);
      }
    }
  }, [items, maxItems]);

  const getVariantClasses = () => {
    switch (variant) {
      case 'minimal':
        return 'text-sm text-muted-foreground';
      case 'card':
        return 'bg-card border border-border rounded-lg px-4 py-2 shadow-sm';
      default:
        return 'text-sm';
    }
  };

  const getSeparatorClasses = () => {
    if (variant === 'minimal') {
      return 'text-muted-foreground/50';
    }
    return 'text-muted-foreground';
  };

  return (
    <nav
      className={cn(
        "flex items-center gap-1",
        getVariantClasses(),
        className
      )}
      aria-label="Breadcrumb"
    >
      {showHome && (
        <Link
          href="/"
          className={cn(
            "flex items-center gap-1 hover:text-foreground transition-colors",
            animated && "hover:scale-105"
          )}
        >
          <Home className="w-4 h-4" />
          <span className="sr-only">Home</span>
        </Link>
      )}

      {visibleItems.map((item, index) => {
        const isLast = index === visibleItems.length - 1;
        const isEllipsis = item.label === "...";

        return (
          <div key={index} className="flex items-center gap-1">
            {index > 0 && !isEllipsis && (
              <ChevronRight
                className={cn(
                  "w-4 h-4 transition-all duration-200",
                  getSeparatorClasses(),
                  animated && "hover:scale-110"
                )}
              />
            )}

            {isEllipsis ? (
              <button
                onClick={() => setIsExpanded(!isExpanded)}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-all duration-200",
                  animated && "hover:scale-105"
                )}
                aria-label="Show more breadcrumb items"
              >
                <MoreHorizontal className="w-4 h-4" />
              </button>
            ) : item.href && !item.current ? (
              <Link
                href={item.href}
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded-md hover:bg-muted transition-all duration-200",
                  animated && "hover:scale-105 hover:shadow-sm",
                  item.current && "bg-primary text-primary-foreground font-medium"
                )}
              >
                {item.icon}
                <span className="truncate max-w-[150px]">{item.label}</span>
              </Link>
            ) : (
              <span
                className={cn(
                  "flex items-center gap-1 px-2 py-1 rounded-md",
                  item.current
                    ? "bg-primary text-primary-foreground font-medium"
                    : "text-foreground"
                )}
                aria-current={item.current ? "page" : undefined}
              >
                {item.icon}
                <span className="truncate max-w-[150px]">{item.label}</span>
              </span>
            )}
          </div>
        );
      })}

      {/* Expanded dropdown for collapsed items */}
      {isExpanded && items.length > maxItems && (
        <div className="absolute top-full left-0 mt-1 bg-card border border-border rounded-lg shadow-lg p-2 z-50 min-w-[200px]">
          {items.slice(1, -1).map((item, index) => (
            <Link
              key={index}
              href={item.href || '#'}
              className={cn(
                "block px-3 py-2 rounded-md hover:bg-muted transition-colors",
                animated && "hover:scale-105"
              )}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </div>
      )}
    </nav>
  );
}

// Animated breadcrumb with slide transitions
interface AnimatedBreadcrumbProps extends BreadcrumbProps {
  transitionDuration?: number;
}

export function AnimatedBreadcrumb({
  items,
  transitionDuration = 300,
  ...props
}: AnimatedBreadcrumbProps) {
  const [displayItems, setDisplayItems] = useState(items);
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    if (JSON.stringify(displayItems) !== JSON.stringify(items)) {
      setIsTransitioning(true);
      const timer = setTimeout(() => {
        setDisplayItems(items);
        setIsTransitioning(false);
      }, transitionDuration / 2);

      return () => clearTimeout(timer);
    }
  }, [items, displayItems, transitionDuration]);

  return (
    <div className="relative overflow-hidden">
      <Breadcrumb
        {...props}
        items={displayItems}
        className={cn(
          "transition-all duration-300 ease-in-out",
          isTransitioning && "opacity-70 transform scale-95"
        )}
      />

      {/* Slide transition overlay */}
      {isTransitioning && (
        <div
          className="absolute inset-0 bg-background/80 backdrop-blur-sm rounded-md animate-pulse"
          style={{ transitionDuration: `${transitionDuration}ms` }}
        />
      )}
    </div>
  );
}

// Breadcrumb with progress indicator
interface BreadcrumbWithProgressProps extends BreadcrumbProps {
  currentStep?: number;
  totalSteps?: number;
}

export function BreadcrumbWithProgress({
  items,
  currentStep = 0,
  totalSteps = items.length,
  ...props
}: BreadcrumbWithProgressProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className="space-y-2">
      <Breadcrumb {...props} items={items} />
      <div className="w-full bg-muted rounded-full h-1 overflow-hidden">
        <div
          className="h-full bg-primary transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
      <div className="flex justify-between text-xs text-muted-foreground">
        <span>Step {currentStep + 1} of {totalSteps}</span>
        <span>{Math.round(progress)}% Complete</span>
      </div>
    </div>
  );
}