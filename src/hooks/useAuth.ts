import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import type { User, Session } from '@supabase/supabase-js'
import type { Profile } from '@/types'

interface AuthState {
  user: User | null
  session: Session | null
  profile: Profile | null
  loading: boolean
}

// Mock profile for demo
const MOCK_PROFILE: Profile = {
  id: 'mock-user-1',
  email: 'alex.chen@lexfirm.com',
  fullName: 'Alex Chen',
  firmName: 'Lex & Partners LLP',
  role: 'partner',
  createdAt: new Date().toISOString(),
}

export function useAuth() {
  const [state, setState] = useState<AuthState>({
    user: null,
    session: null,
    profile: null,
    loading: true,
  })

  useEffect(() => {
    // For demo: check local storage for mock auth
    const mockAuth = localStorage.getItem('legalai_mock_auth')
    if (mockAuth) {
      setState({
        user: { id: 'mock-user-1', email: 'alex.chen@lexfirm.com' } as User,
        session: {} as Session,
        profile: MOCK_PROFILE,
        loading: false,
      })
    } else {
      setState((s) => ({ ...s, loading: false }))
    }
  }, [])

  const login = async (email: string, password: string): Promise<void> => {
    // Mock login for demo
    if (email && password) {
      localStorage.setItem('legalai_mock_auth', 'true')
      const mockUser = { id: 'mock-user-1', email } as User
      setState({
        user: mockUser,
        session: {} as Session,
        profile: { ...MOCK_PROFILE, email },
        loading: false,
      })
      return
    }
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) throw error
  }

  const signup = async (
    email: string,
    password: string,
    fullName: string,
    firmName: string,
    role: string
  ): Promise<void> => {
    // Mock signup for demo
    if (email && password) {
      localStorage.setItem('legalai_mock_auth', 'true')
      setState({
        user: { id: 'mock-user-1', email } as User,
        session: {} as Session,
        profile: { ...MOCK_PROFILE, email, fullName, firmName, role: role as Profile['role'] },
        loading: false,
      })
      return
    }
    const { error } = await supabase.auth.signUp({
      email,
      password,
      options: { data: { full_name: fullName, firm_name: firmName, role } },
    })
    if (error) throw error
  }

  const logout = async (): Promise<void> => {
    localStorage.removeItem('legalai_mock_auth')
    setState({ user: null, session: null, profile: null, loading: false })
  }

  const googleSignIn = async (): Promise<void> => {
    const { error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: { redirectTo: window.location.origin + '/dashboard' },
    })
    if (error) throw error
  }

  const sendMagicLink = async (email: string): Promise<void> => {
    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin + '/dashboard' },
    })
    if (error) throw error
  }

  return {
    ...state,
    isAuthenticated: !!state.user,
    login,
    signup,
    logout,
    googleSignIn,
    sendMagicLink,
  }
}
