"use client";

import { cn } from "@/lib/utils";

interface LoadingSkeletonProps {
  className?: string;
  variant?: 'default' | 'card' | 'text' | 'avatar' | 'button' | 'image';
  lines?: number;
  animated?: boolean;
}

export function LoadingSkeleton({
  className,
  variant = 'default',
  lines = 1,
  animated = true
}: LoadingSkeletonProps) {
  const baseClasses = cn(
    "bg-muted rounded-md",
    animated && "animate-pulse",
    className
  );

  if (variant === 'card') {
    return (
      <div className={cn("space-y-4 p-6 border border-border rounded-xl", className)}>
        <div className="h-4 bg-muted rounded animate-pulse w-3/4"></div>
        <div className="space-y-2">
          <div className="h-3 bg-muted rounded animate-pulse"></div>
          <div className="h-3 bg-muted rounded animate-pulse w-5/6"></div>
          <div className="h-3 bg-muted rounded animate-pulse w-4/6"></div>
        </div>
        <div className="flex justify-between items-center">
          <div className="h-8 bg-muted rounded animate-pulse w-20"></div>
          <div className="h-8 bg-muted rounded animate-pulse w-16"></div>
        </div>
      </div>
    );
  }

  if (variant === 'text') {
    return (
      <div className="space-y-2">
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className={cn(
              "h-4 bg-muted rounded animate-pulse",
              i === lines - 1 && lines > 1 ? "w-3/4" : "w-full"
            )}
          />
        ))}
      </div>
    );
  }

  if (variant === 'avatar') {
    return (
      <div className={cn("w-12 h-12 bg-muted rounded-full animate-pulse", className)} />
    );
  }

  if (variant === 'button') {
    return (
      <div className={cn("h-10 bg-muted rounded-lg animate-pulse w-24", className)} />
    );
  }

  if (variant === 'image') {
    return (
      <div className={cn("bg-muted animate-pulse", className)}>
        <div className="w-full h-full bg-gradient-to-r from-muted via-muted/50 to-muted bg-[length:200%_100%] animate-shimmer" />
      </div>
    );
  }

  return <div className={baseClasses} />;
}

interface SkeletonGridProps {
  count?: number;
  className?: string;
  variant?: 'default' | 'card' | 'image';
}

export function SkeletonGrid({
  count = 6,
  className,
  variant = 'card'
}: SkeletonGridProps) {
  return (
    <div className={cn("grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <LoadingSkeleton key={i} variant={variant} className="h-48" />
      ))}
    </div>
  );
}

interface SkeletonListProps {
  count?: number;
  className?: string;
}

export function SkeletonList({
  count = 5,
  className
}: SkeletonListProps) {
  return (
    <div className={cn("space-y-4", className)}>
      {Array.from({ length: count }).map((_, i) => (
        <div key={i} className="flex items-center space-x-4 p-4 border border-border rounded-lg">
          <LoadingSkeleton variant="avatar" className="w-12 h-12" />
          <div className="flex-1 space-y-2">
            <LoadingSkeleton variant="text" lines={1} className="h-4" />
            <LoadingSkeleton variant="text" lines={1} className="h-3 w-3/4" />
          </div>
          <LoadingSkeleton variant="button" className="w-16 h-8" />
        </div>
      ))}
    </div>
  );
}

// Advanced skeleton with shimmer effect
interface ShimmerSkeletonProps {
  className?: string;
  children?: React.ReactNode;
}

export function ShimmerSkeleton({ className, children }: ShimmerSkeletonProps) {
  return (
    <div className={cn("relative overflow-hidden bg-muted rounded-md", className)}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transform -skew-x-12 animate-shimmer" />
      {children}
    </div>
  );
}

// Wave skeleton animation
interface WaveSkeletonProps {
  className?: string;
  height?: string;
}

export function WaveSkeleton({ className, height = "h-4" }: WaveSkeletonProps) {
  return (
    <div className={cn("relative", className)}>
      <div className={cn("bg-muted rounded animate-pulse", height)} />
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-wave" />
    </div>
  );
}