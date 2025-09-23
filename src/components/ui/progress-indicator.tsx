"use client";

import { useState, useEffect } from "react";
import { CheckCircle, Loader2, Sparkles, Brain, Wand2 } from "lucide-react";
import { cn } from "@/lib/utils";

interface ProgressIndicatorProps {
  progress?: number;
  status?: 'idle' | 'generating' | 'completed' | 'error';
  message?: string;
  showSteps?: boolean;
  className?: string;
  variant?: 'default' | 'ai' | 'compact' | 'detailed';
}

export function ProgressIndicator({
  progress = 0,
  status = 'idle',
  message = '',
  showSteps = false,
  className,
  variant = 'default'
}: ProgressIndicatorProps) {
  const [animatedProgress, setAnimatedProgress] = useState(0);

  useEffect(() => {
    if (status === 'generating') {
      const timer = setTimeout(() => {
        setAnimatedProgress(progress);
      }, 100);
      return () => clearTimeout(timer);
    } else {
      setAnimatedProgress(progress);
    }
  }, [progress, status]);

  const getStatusIcon = () => {
    switch (status) {
      case 'generating':
        return <Loader2 className="w-5 h-5 animate-spin text-primary" />;
      case 'completed':
        return <CheckCircle className="w-5 h-5 text-success" />;
      case 'error':
        return <div className="w-5 h-5 rounded-full bg-destructive" />;
      default:
        return <Sparkles className="w-5 h-5 text-muted-foreground" />;
    }
  };

  const getStatusColor = () => {
    switch (status) {
      case 'generating':
        return 'bg-primary';
      case 'completed':
        return 'bg-success';
      case 'error':
        return 'bg-destructive';
      default:
        return 'bg-muted';
    }
  };

  if (variant === 'ai') {
    return (
      <div className={cn("flex items-center gap-3 p-4 bg-card border border-border rounded-xl", className)}>
        <div className="relative">
          <Brain className="w-8 h-8 text-primary" />
          {status === 'generating' && (
            <div className="absolute -inset-1 rounded-full border-2 border-primary animate-pulse-ring" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-medium text-foreground">
              {status === 'generating' ? 'AI is generating...' : 'AI Ready'}
            </span>
            <span className="text-xs text-muted-foreground">
              {animatedProgress}%
            </span>
          </div>
          <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
            <div
              className={cn("h-full transition-all duration-500 ease-out", getStatusColor())}
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
          {message && (
            <p className="text-xs text-muted-foreground mt-2">{message}</p>
          )}
        </div>
      </div>
    );
  }

  if (variant === 'compact') {
    return (
      <div className={cn("flex items-center gap-2", className)}>
        {getStatusIcon()}
        <span className="text-sm text-muted-foreground">
          {status === 'generating' ? 'Processing...' : 'Ready'}
        </span>
        {status === 'generating' && (
          <div className="w-16 h-1 bg-muted rounded-full overflow-hidden">
            <div
              className="h-full bg-primary transition-all duration-300"
              style={{ width: `${animatedProgress}%` }}
            />
          </div>
        )}
      </div>
    );
  }

  if (variant === 'detailed') {
    return (
      <div className={cn("space-y-4 p-6 bg-card border border-border rounded-xl", className)}>
        <div className="flex items-center gap-3">
          {getStatusIcon()}
          <div>
            <h3 className="font-semibold text-foreground">
              {status === 'generating' ? 'Generating Design' : 'Design Complete'}
            </h3>
            <p className="text-sm text-muted-foreground">{message}</p>
          </div>
        </div>

        {status === 'generating' && (
          <div className="space-y-2">
            <div className="flex justify-between text-sm">
              <span>Progress</span>
              <span>{animatedProgress}%</span>
            </div>
            <div className="w-full bg-muted rounded-full h-3 overflow-hidden">
              <div
                className={cn("h-full transition-all duration-700 ease-out", getStatusColor())}
                style={{ width: `${animatedProgress}%` }}
              />
            </div>
          </div>
        )}

        {showSteps && status === 'generating' && (
          <div className="space-y-2">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary rounded-full animate-pulse" />
              <span>Analyzing requirements...</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary/60 rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
              <span>Generating layout...</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <div className="w-2 h-2 bg-primary/40 rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
              <span>Applying styles...</span>
            </div>
          </div>
        )}
      </div>
    );
  }

  // Default variant
  return (
    <div className={cn("flex items-center gap-3 p-4 bg-card border border-border rounded-lg", className)}>
      <div className="relative">
        <Wand2 className="w-6 h-6 text-primary" />
        {status === 'generating' && (
          <div className="absolute -inset-2 border-2 border-primary rounded-full animate-pulse-ring opacity-30" />
        )}
      </div>
      <div className="flex-1">
        <div className="flex items-center justify-between mb-1">
          <span className="text-sm font-medium text-foreground">
            {status === 'generating' ? 'Generating...' : 'Ready'}
          </span>
          <span className="text-xs text-muted-foreground">
            {animatedProgress}%
          </span>
        </div>
        <div className="w-full bg-muted rounded-full h-2 overflow-hidden">
          <div
            className={cn("h-full transition-all duration-500 ease-out", getStatusColor())}
            style={{ width: `${animatedProgress}%` }}
          />
        </div>
        {message && (
          <p className="text-xs text-muted-foreground mt-1">{message}</p>
        )}
      </div>
    </div>
  );
}

// Progress ring component
interface ProgressRingProps {
  progress: number;
  size?: number;
  strokeWidth?: number;
  className?: string;
  showPercentage?: boolean;
}

export function ProgressRing({
  progress,
  size = 60,
  strokeWidth = 4,
  className,
  showPercentage = true
}: ProgressRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const strokeDasharray = circumference;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div className={cn("relative inline-flex items-center justify-center", className)}>
      <svg
        width={size}
        height={size}
        className="transform -rotate-90"
      >
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          className="text-muted"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="currentColor"
          strokeWidth={strokeWidth}
          fill="none"
          strokeDasharray={strokeDasharray}
          strokeDashoffset={strokeDashoffset}
          className="text-primary transition-all duration-500 ease-out"
          strokeLinecap="round"
        />
      </svg>
      {showPercentage && (
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-sm font-semibold text-foreground">
            {Math.round(progress)}%
          </span>
        </div>
      )}
    </div>
  );
}