'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { AlertTriangle, RefreshCw } from 'lucide-react';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-red-50 via-white to-slate-100 flex items-center justify-center p-4">
      <div className="text-center max-w-md">
        <div className="mb-8">
          <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <AlertTriangle className="w-8 h-8 text-red-600" />
          </div>
          <h2 className="text-2xl font-bold text-slate-900">Something went wrong!</h2>
          <p className="text-slate-600 mt-2">
            An unexpected error occurred. Please try again.
          </p>
        </div>
        
        <Button onClick={reset} className="flex items-center space-x-2 mx-auto">
          <RefreshCw className="w-4 h-4" />
          <span>Try again</span>
        </Button>
      </div>
    </div>
  );
}