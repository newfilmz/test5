'use client';

import React from 'react';
import { Loader2 } from 'lucide-react';

interface LoadingSpinnerProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  className?: string;
  text?: string;
}

export const LoadingSpinner: React.FC<LoadingSpinnerProps> = ({
  size = 'md',
  className = '',
  text,
}) => {
  const sizeClasses = {
    sm: 'h-4 w-4',
    md: 'h-6 w-6',
    lg: 'h-8 w-8',
    xl: 'h-12 w-12',
  };

  return (
    <div className={`flex items-center justify-center ${className}`}>
      <Loader2 className={`animate-spin ${sizeClasses[size]}`} />
      {text && <span className="ml-2 text-sm text-muted-foreground">{text}</span>}
    </div>
  );
};

interface LoadingCardProps {
  lines?: number;
  className?: string;
}

export const LoadingCard: React.FC<LoadingCardProps> = ({
  lines = 3,
  className = '',
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {[...Array(lines)].map((_, index) => (
        <div key={index} className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
          {index === lines - 1 && (
            <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
          )}
        </div>
      ))}
    </div>
  );
};

interface LoadingVideoProps {
  className?: string;
}

export const LoadingVideo: React.FC<LoadingVideoProps> = ({ className = '' }) => {
  return (
    <div className={`space-y-2 ${className}`}>
      <div className="aspect-video bg-gray-200 rounded-lg animate-pulse"></div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
      </div>
    </div>
  );
};

interface LoadingGridProps {
  items?: number;
  className?: string;
}

export const LoadingGrid: React.FC<LoadingGridProps> = ({
  items = 6,
  className = '',
}) => {
  return (
    <div className={`grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 ${className}`}>
      {[...Array(items)].map((_, index) => (
        <LoadingVideo key={index} />
      ))}
    </div>
  );
};

interface LoadingListProps {
  items?: number;
  className?: string;
}

export const LoadingList: React.FC<LoadingListProps> = ({
  items = 5,
  className = '',
}) => {
  return (
    <div className={`space-y-3 ${className}`}>
      {[...Array(items)].map((_, index) => (
        <div key={index} className="flex items-center space-x-3 p-3 border rounded-lg">
          <div className="w-12 h-12 bg-gray-200 rounded-lg animate-pulse"></div>
          <div className="flex-1 space-y-2">
            <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-3 bg-gray-200 rounded animate-pulse w-3/4"></div>
          </div>
        </div>
      ))}
    </div>
  );
};

interface LoadingMetadataProps {
  className?: string;
}

export const LoadingMetadata: React.FC<LoadingMetadataProps> = ({ className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-3/4"></div>
          <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="space-y-2">
          <div className="h-4 bg-gray-200 rounded animate-pulse w-2/3"></div>
          <div className="h-3 bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-4">
        <div className="h-16 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-16 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-16 bg-gray-200 rounded animate-pulse"></div>
      </div>
    </div>
  );
};

interface LoadingAnalysisProps {
  className?: string;
}

export const LoadingAnalysis: React.FC<LoadingAnalysisProps> = ({ className = '' }) => {
  return (
    <div className={`space-y-4 ${className}`}>
      <div className="space-y-3">
        <div className="h-6 bg-gray-200 rounded animate-pulse w-1/3"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-4 bg-gray-200 rounded animate-pulse w-5/6"></div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
        <div className="h-8 bg-gray-200 rounded animate-pulse"></div>
      </div>
      <div className="space-y-2">
        <div className="h-4 bg-gray-200 rounded animate-pulse w-1/4"></div>
        <div className="flex flex-wrap gap-2">
          <div className="h-6 bg-gray-200 rounded animate-pulse w-16"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse w-20"></div>
          <div className="h-6 bg-gray-200 rounded animate-pulse w-12"></div>
        </div>
      </div>
    </div>
  );
};

interface PageLoadingProps {
  message?: string;
  className?: string;
}

export const PageLoading: React.FC<PageLoadingProps> = ({
  message = 'Loading...',
  className = '',
}) => {
  return (
    <div className={`min-h-screen bg-background flex items-center justify-center ${className}`}>
      <div className="text-center">
        <LoadingSpinner size="xl" text={message} />
        <p className="mt-4 text-sm text-muted-foreground">Please wait while we load the content</p>
      </div>
    </div>
  );
};

interface OverlayLoadingProps {
  message?: string;
  className?: string;
}

export const OverlayLoading: React.FC<OverlayLoadingProps> = ({
  message = 'Loading...',
  className = '',
}) => {
  return (
    <div className={`fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 ${className}`}>
      <div className="bg-background border rounded-lg p-6 shadow-lg">
        <div className="text-center">
          <LoadingSpinner size="lg" text={message} />
        </div>
      </div>
    </div>
  );
};

// Component wrapper for loading states
interface WithLoadingProps {
  isLoading: boolean;
  loadingComponent?: React.ReactNode;
  children: React.ReactNode;
}

export const WithLoading: React.FC<WithLoadingProps> = ({
  isLoading,
  loadingComponent,
  children,
}) => {
  if (isLoading) {
    return loadingComponent || <LoadingSpinner />;
  }
  return <>{children}</>;
};

// Hook for loading states
export const useLoadingState = (initialState = false) => {
  const [isLoading, setIsLoading] = React.useState(initialState);
  const [error, setError] = React.useState<string | null>(null);

  const withLoading = async <T,>(
    fn: () => Promise<T>,
    errorMessage?: string
  ): Promise<T> => {
    setIsLoading(true);
    setError(null);
    
    try {
      const result = await fn();
      return result;
    } catch (err) {
      const message = errorMessage || (err instanceof Error ? err.message : 'An error occurred');
      setError(message);
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const clearError = () => setError(null);

  return {
    isLoading,
    error,
    setError,
    clearError,
    withLoading,
  };
};