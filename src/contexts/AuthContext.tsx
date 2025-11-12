import React, { createContext, useContext, useEffect, useState } from 'react'
import { Session, User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase'
import { AUTH_MODE, SIMPLE_AUTH_CONFIG } from '@/config/auth'

// Type unifié pour l'utilisateur (compatible avec les deux modes)
interface SimpleUser {
  id: string
  email?: string
  username?: string
}

interface AuthContextType {
  session: Session | null | boolean // boolean pour le mode simple (true = connecté, false = non connecté)
  user: User | SimpleUser | null
  loading: boolean
  signOut: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [session, setSession] = useState<Session | null | boolean>(null)
  const [user, setUser] = useState<User | SimpleUser | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    if (AUTH_MODE === 'simple') {
      // ==========================================
      // MODE SIMPLE : Authentification par pseudonyme
      // ==========================================
      const initSimpleAuth = () => {
        const storedUsername = localStorage.getItem(SIMPLE_AUTH_CONFIG.storageKey)

        if (storedUsername) {
          setSession(true) // true = connecté
          setUser({
            id: storedUsername, // On utilise le username comme ID
            username: storedUsername,
          })
        } else {
          setSession(false) // false = non connecté
          setUser(null)
        }
        setLoading(false)
      }

      initSimpleAuth()

      // Écouter les changements d'authentification simple
      const handleSimpleAuthChange = (event: CustomEvent) => {
        const { username } = event.detail
        if (username) {
          setSession(true)
          setUser({
            id: username,
            username,
          })
        } else {
          setSession(false)
          setUser(null)
        }
      }

      window.addEventListener('simpleAuthChange', handleSimpleAuthChange as EventListener)

      return () => {
        window.removeEventListener('simpleAuthChange', handleSimpleAuthChange as EventListener)
      }
    } else {
      // ==========================================
      // MODE SUPABASE : Authentification avec magic link
      // ==========================================
      /*
      // Code Supabase original (commenté mais fonctionnel)
      // Pour réactiver : changez AUTH_MODE à 'supabase' dans src/config/auth.ts

      // Récupérer la session actuelle
      supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })

      // Écouter les changements d'état d'authentification
      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })

      return () => subscription.unsubscribe()
      */

      // Version active pour le mode Supabase
      supabase.auth.getSession().then(({ data: { session } }) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })

      const {
        data: { subscription },
      } = supabase.auth.onAuthStateChange((_event, session) => {
        setSession(session)
        setUser(session?.user ?? null)
        setLoading(false)
      })

      return () => subscription.unsubscribe()
    }
  }, [])

  const signOut = async () => {
    if (AUTH_MODE === 'simple') {
      // Déconnexion simple : supprimer le pseudonyme du localStorage
      localStorage.removeItem(SIMPLE_AUTH_CONFIG.storageKey)
      setSession(false)
      setUser(null)
      window.dispatchEvent(new CustomEvent('simpleAuthChange', { detail: { username: null } }))
    } else {
      // Déconnexion Supabase
      await supabase.auth.signOut()
    }
  }

  const value = {
    session,
    user,
    loading,
    signOut,
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
} 