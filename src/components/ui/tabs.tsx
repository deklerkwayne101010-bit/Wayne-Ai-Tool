"use client";

import { useState, useRef, useEffect } from "react";
import { cn } from "@/lib/utils";

interface TabItem {
  id: string;
  label: string;
  icon?: React.ReactNode;
  badge?: string | number;
  disabled?: boolean;
}

interface TabsProps {
  tabs: TabItem[];
  defaultActiveTab?: string;
  onTabChange?: (tabId: string) => void;
  className?: string;
  variant?: 'default' | 'pills' | 'underline' | 'cards';
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  showIndicator?: boolean;
  fullWidth?: boolean;
}

export function Tabs({
  tabs,
  defaultActiveTab,
  onTabChange,
  className,
  variant = 'default',
  size = 'md',
  animated = true,
  showIndicator = true,
  fullWidth = false
}: TabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    updateIndicator();
  }, [activeTab, tabs]);

  const updateIndicator = () => {
    const activeTabElement = tabRefs.current[activeTab];
    if (activeTabElement && showIndicator && animated) {
      const container = containerRef.current;
      if (container) {
        const containerRect = container.getBoundingClientRect();
        const tabRect = activeTabElement.getBoundingClientRect();
        const left = tabRect.left - containerRect.left;
        const width = tabRect.width;

        setIndicatorStyle({
          left: `${left}px`,
          width: `${width}px`,
          opacity: 1,
          transform: 'scaleX(1)'
        });
      }
    }
  };

  const handleTabClick = (tabId: string) => {
    if (tabId !== activeTab) {
      setActiveTab(tabId);
      onTabChange?.(tabId);
    }
  };

  const getVariantClasses = () => {
    switch (variant) {
      case 'pills':
        return 'bg-muted p-1 rounded-lg';
      case 'underline':
        return 'border-b border-border';
      case 'cards':
        return 'bg-muted p-1 rounded-lg space-y-2';
      default:
        return 'border-b border-border';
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

  const getTabClasses = (tab: TabItem, isActive: boolean) => {
    const baseClasses = cn(
      'relative flex items-center gap-2 font-medium transition-all duration-200',
      'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
      getSizeClasses(),
      tab.disabled && 'opacity-50 cursor-not-allowed',
      !tab.disabled && 'cursor-pointer',
      fullWidth && 'flex-1 justify-center'
    );

    if (variant === 'pills') {
      return cn(
        baseClasses,
        'rounded-md',
        isActive
          ? 'bg-primary text-primary-foreground shadow-sm'
          : 'text-muted-foreground hover:text-foreground hover:bg-background'
      );
    }

    if (variant === 'cards') {
      return cn(
        baseClasses,
        'rounded-lg border',
        isActive
          ? 'bg-card border-primary text-primary shadow-sm'
          : 'bg-background border-border text-muted-foreground hover:text-foreground hover:border-border/80'
      );
    }

    // Default underline style
    return cn(
      baseClasses,
      'border-b-2',
      isActive
        ? 'text-primary border-primary'
        : 'text-muted-foreground border-transparent hover:text-foreground hover:border-border'
    );
  };

  return (
    <div className={cn('relative', className)}>
      <div
        ref={containerRef}
        className={cn('flex', getVariantClasses(), fullWidth && 'w-full')}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            ref={(el) => {
              tabRefs.current[tab.id] = el;
            }}
            onClick={() => !tab.disabled && handleTabClick(tab.id)}
            className={getTabClasses(tab, activeTab === tab.id)}
            disabled={tab.disabled}
          >
            {tab.icon}
            <span>{tab.label}</span>
            {tab.badge && (
              <span className={cn(
                'px-2 py-1 text-xs rounded-full',
                activeTab === tab.id
                  ? 'bg-primary-foreground/20 text-primary-foreground'
                  : 'bg-muted text-muted-foreground'
              )}>
                {tab.badge}
              </span>
            )}
          </button>
        ))}
      </div>

      {/* Animated indicator */}
      {showIndicator && animated && variant !== 'cards' && (
        <div
          className="absolute bottom-0 h-0.5 bg-primary transition-all duration-300 ease-out"
          style={indicatorStyle}
        />
      )}
    </div>
  );
}

// Vertical tabs component
interface VerticalTabsProps extends TabsProps {
  sidebarWidth?: string;
}

export function VerticalTabs({
  tabs,
  defaultActiveTab,
  onTabChange,
  className,
  sidebarWidth = 'w-64',
  variant = 'default',
  ...props
}: VerticalTabsProps) {
  const [activeTab, setActiveTab] = useState(defaultActiveTab || tabs[0]?.id);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  useEffect(() => {
    updateIndicator();
  }, [activeTab]);

  const updateIndicator = () => {
    const activeTabElement = tabRefs.current[activeTab];
    if (activeTabElement) {
      const tabRect = activeTabElement.getBoundingClientRect();
      const top = tabRect.top - activeTabElement.parentElement!.getBoundingClientRect().top;
      const height = tabRect.height;

      setIndicatorStyle({
        top: `${top}px`,
        height: `${height}px`,
        opacity: 1
      });
    }
  };

  const handleTabClick = (tabId: string) => {
    if (tabId !== activeTab) {
      setActiveTab(tabId);
      onTabChange?.(tabId);
    }
  };

  return (
    <div className={cn('flex gap-6', className)}>
      {/* Sidebar */}
      <div className={cn('relative', sidebarWidth)}>
        <div className="space-y-1">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              ref={(el) => {
                tabRefs.current[tab.id] = el;
              }}
              onClick={() => !tab.disabled && handleTabClick(tab.id)}
              className={cn(
                'w-full flex items-center gap-3 px-4 py-3 text-left rounded-lg transition-all duration-200',
                'focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2',
                tab.disabled && 'opacity-50 cursor-not-allowed',
                activeTab === tab.id
                  ? 'bg-primary text-primary-foreground shadow-sm'
                  : 'text-muted-foreground hover:text-foreground hover:bg-muted'
              )}
              disabled={tab.disabled}
            >
              {tab.icon}
              <span className="flex-1">{tab.label}</span>
              {tab.badge && (
                <span className="px-2 py-1 text-xs bg-primary-foreground/20 text-primary-foreground rounded-full">
                  {tab.badge}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* Animated indicator */}
        <div
          className="absolute left-0 w-1 bg-primary-foreground transition-all duration-300 ease-out"
          style={indicatorStyle}
        />
      </div>

      {/* Content area */}
      <div className="flex-1">
        {tabs.map((tab) => (
          <div
            key={tab.id}
            className={cn(
              'transition-opacity duration-200',
              activeTab === tab.id ? 'opacity-100' : 'opacity-0 hidden'
            )}
          >
            {/* Tab content would go here */}
            <div className="p-6 bg-card border border-border rounded-lg">
              <h3 className="text-lg font-semibold mb-4">{tab.label}</h3>
              <p className="text-muted-foreground">
                Content for {tab.label} tab goes here.
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

// Tab content wrapper with animations
interface TabContentProps {
  children: React.ReactNode;
  className?: string;
  animated?: boolean;
}

export function TabContent({
  children,
  className,
  animated = true
}: TabContentProps) {
  return (
    <div
      className={cn(
        'transition-all duration-300 ease-in-out',
        animated && 'animate-fade-in-up',
        className
      )}
    >
      {children}
    </div>
  );
}

// Tab panel for semantic structure
interface TabPanelProps {
  id: string;
  active: boolean;
  children: React.ReactNode;
  className?: string;
}

export function TabPanel({
  id,
  active,
  children,
  className
}: TabPanelProps) {
  return (
    <div
      id={`panel-${id}`}
      role="tabpanel"
      aria-labelledby={`tab-${id}`}
      className={cn(
        'transition-opacity duration-200',
        active ? 'opacity-100' : 'opacity-0 hidden',
        className
      )}
    >
      {children}
    </div>
  );
}