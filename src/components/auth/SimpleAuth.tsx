import React, { useState } from 'react';
import { X } from 'lucide-react';
import { SIMPLE_AUTH_CONFIG } from '../../config/auth';

interface SimpleAuthProps {
  isModal?: boolean;
  onClose?: () => void;
  onSuccess?: () => void;
}

export function SimpleAuth({ isModal = false, onClose, onSuccess }: SimpleAuthProps) {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    // Validation du pseudonyme
    const trimmedUsername = username.trim();

    if (trimmedUsername.length < SIMPLE_AUTH_CONFIG.minUsernameLength) {
      setError(`Le pseudonyme doit contenir au moins ${SIMPLE_AUTH_CONFIG.minUsernameLength} caractères`);
      return;
    }

    if (trimmedUsername.length > SIMPLE_AUTH_CONFIG.maxUsernameLength) {
      setError(`Le pseudonyme ne doit pas dépasser ${SIMPLE_AUTH_CONFIG.maxUsernameLength} caractères`);
      return;
    }

    // Vérification des caractères valides (lettres, chiffres, espaces, tirets, underscores)
    const validUsernameRegex = /^[a-zA-Z0-9\s\-_]+$/;
    if (!validUsernameRegex.test(trimmedUsername)) {
      setError('Le pseudonyme ne peut contenir que des lettres, chiffres, espaces, tirets et underscores');
      return;
    }

    // Stockage du pseudonyme
    localStorage.setItem(SIMPLE_AUTH_CONFIG.storageKey, trimmedUsername);

    // Dispatch d'un événement personnalisé pour notifier les autres composants
    window.dispatchEvent(new CustomEvent('simpleAuthChange', {
      detail: { username: trimmedUsername }
    }));

    // Callback de succès
    if (onSuccess) {
      onSuccess();
    }

    // Fermeture du modal si applicable
    if (isModal && onClose) {
      onClose();
    }
  };

  const content = (
    <div className={`${isModal ? '' : 'min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 p-4'}`}>
      <div className={`${isModal ? '' : 'max-w-md w-full'} bg-white/95 backdrop-blur-sm rounded-2xl shadow-2xl p-8`}>
        {isModal && onClose && (
          <button
            onClick={onClose}
            className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full transition-colors"
            aria-label="Fermer"
          >
            <X size={24} className="text-gray-600" />
          </button>
        )}

        <div className="text-center mb-8">
          <div className="inline-block p-4 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full mb-4">
            <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
            </svg>
          </div>
          <h2 className="text-3xl font-bold text-gray-800 mb-2">
            Bienvenue !
          </h2>
          <p className="text-gray-600">
            Choisissez votre pseudonyme pour commencer
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="username" className="block text-sm font-medium text-gray-700 mb-2">
              Pseudonyme
            </label>
            <input
              type="text"
              id="username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Entrez votre pseudonyme"
              className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all"
              autoFocus
              required
            />
            {error && (
              <p className="mt-2 text-sm text-red-600">
                {error}
              </p>
            )}
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg font-semibold hover:from-indigo-700 hover:to-purple-700 transform hover:scale-[1.02] transition-all shadow-lg"
          >
            Commencer à jouer
          </button>
        </form>

        <div className="mt-6 text-center text-sm text-gray-500">
          <p>
            Aucun compte nécessaire - Commencez immédiatement !
          </p>
        </div>
      </div>
    </div>
  );

  return isModal ? (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="relative max-w-md w-full">
        {content}
      </div>
    </div>
  ) : content;
}
