/**
 * Configuration de l'authentification
 *
 * Pour basculer entre les modes :
 * - 'simple' : Authentification par pseudonyme uniquement (pas de backend)
 * - 'supabase' : Authentification via Supabase avec magic link
 */

export type AuthMode = 'simple' | 'supabase';

// 🔧 SWITCH D'AUTHENTIFICATION
// Changez cette valeur pour basculer entre les modes d'authentification
export const AUTH_MODE: AuthMode = 'simple';

// Configuration pour le mode simple
export const SIMPLE_AUTH_CONFIG = {
  // Clé de stockage dans localStorage
  storageKey: 'simpleAuth_username',
  // Longueur minimale du pseudonyme
  minUsernameLength: 2,
  // Longueur maximale du pseudonyme
  maxUsernameLength: 20,
};
