'use client';

import { useEffect } from 'react';
import { errorEmitter } from '@/firebase/error-emitter';
import { useToast } from '@/hooks/use-toast';
import { FirestorePermissionError } from '@/firebase/errors';

/**
 * A global listener for Firebase errors.
 * Surfaces contextual errors to the user via toasts.
 */
export function FirebaseErrorListener() {
  const { toast } = useToast();

  useEffect(() => {
    const handlePermissionError = (error: FirestorePermissionError) => {
      // In development, this will bubble up to the Next.js error overlay
      // but we also show a toast for clear user feedback.
      toast({
        variant: 'destructive',
        title: 'Access Denied',
        description: `You don't have permission to perform this ${error.context.operation} operation.`,
      });
      
      // We re-throw for the development overlay if in development
      if (process.env.NODE_ENV === 'development') {
        throw error;
      }
    };

    errorEmitter.on('permission-error', handlePermissionError);
    return () => {
      errorEmitter.off('permission-error', handlePermissionError);
    };
  }, [toast]);

  return null;
}
