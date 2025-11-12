import React from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { AuthComponent } from './AuthComponent';
import { SimpleAuth } from './SimpleAuth';
import { LoadingSpinner } from './LoadingSpinner';
import { AUTH_MODE } from '@/config/auth';

interface ProtectedRouteProps {
  children: React.ReactNode;
  fallback?: React.ReactNode;
}

export function ProtectedRoute({ children, fallback }: ProtectedRouteProps) {
  const { session, loading } = useAuth();

  if (loading) {
    return <LoadingSpinner />;
  }

  if (!session) {
    // Choisir le composant d'authentification en fonction du mode
    const DefaultAuthComponent = AUTH_MODE === 'simple' ? SimpleAuth : AuthComponent;
    return fallback || <DefaultAuthComponent />;
  }

  return <>{children}</>;
} 