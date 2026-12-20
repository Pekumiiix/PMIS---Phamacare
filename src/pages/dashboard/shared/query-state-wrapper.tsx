import { AlertCircle, Inbox, Loader2, RefreshCw } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface IQueryStateWrapperProps {
  isLoading: boolean;
  isError: boolean;
  isEmpty?: boolean;
  error?: unknown;
  onRetry?: () => void;
  loadingText?: string;
  errorTitle?: string;
  errorMessage?: string;
  emptyTitle?: string;
  emptyMessage?: string;
  className?: string;
  loadingFallback?: React.ReactNode;
  children: React.ReactNode;
}

export function QueryStateWrapper({
  isLoading,
  isError,
  isEmpty = false,
  error,
  onRetry,
  loadingText = "Loading records...",
  errorTitle = "Couldn't load data",
  errorMessage,
  emptyTitle = "No records found",
  emptyMessage = "There are no items to display for the current selection.",
  className,
  loadingFallback,
  children,
}: IQueryStateWrapperProps) {
  if (isLoading) {
    if (loadingFallback) return <>{loadingFallback}</>;

    return (
      <div
        className={cn(
          "flex min-h-60 w-full flex-col items-center justify-center gap-3 rounded-[12px] border-2 border-[#E3E6EB] bg-white px-6 py-12 text-center",
          className,
        )}
      >
        <Loader2 className="size-6 animate-spin text-[#0F1729]" />
        <p className="text-sm font-medium text-[#5B6474]">{loadingText}</p>
      </div>
    );
  }

  if (isError) {
    const resolvedMessage =
      errorMessage ??
      (error instanceof Error && error.message
        ? error.message
        : "Something went wrong while fetching data. Please try again.");

    return (
      <div
        className={cn(
          "flex min-h-60 w-full flex-col items-center justify-center gap-3 rounded-[12px] border-2 border-[#E3E6EB] bg-white px-6 py-12 text-center",
          className,
        )}
      >
        <div className="flex size-10 items-center justify-center rounded-full bg-red-50">
          <AlertCircle className="size-5 text-red-600" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#0F1729]">{errorTitle}</p>
          <p className="max-w-sm text-xs leading-5 text-[#5B6474]">
            {resolvedMessage}
          </p>
        </div>
        {onRetry && (
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onRetry}
            className="mt-1 gap-1.5 rounded-full border-[#E3E6EB] bg-white text-xs font-medium text-[#0F1729] hover:bg-gray-100"
          >
            <RefreshCw className="size-3.5" />
            Try again
          </Button>
        )}
      </div>
    );
  }

  if (isEmpty) {
    return (
      <div
        className={cn(
          "flex min-h-60 w-full flex-col items-center justify-center gap-3 rounded-[12px] border-2 border-[#E3E6EB] bg-white px-6 py-12 text-center",
          className,
        )}
      >
        <div className="flex size-10 items-center justify-center rounded-full bg-gray-100">
          <Inbox className="size-5 text-[#5B6474]" />
        </div>
        <div className="space-y-1">
          <p className="text-sm font-semibold text-[#0F1729]">{emptyTitle}</p>
          <p className="max-w-sm text-xs leading-5 text-[#5B6474]">
            {emptyMessage}
          </p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
