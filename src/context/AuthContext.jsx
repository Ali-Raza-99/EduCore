import React, { createContext, useContext, useState, useEffect } from 'react'
import { auth, db } from '../services/firebase/config'
import { doc, getDoc } from 'firebase/firestore'
import { onAuthStateChanged } from 'firebase/auth'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthContextProvider')
  }
  return context
}

export const AuthContextProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [userProfile, setUserProfile] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async currentUser => {
      try {
        setError(null)
        if (currentUser) {
          setUser(currentUser)
          
          // Fetch user profile from Firestore
          const userDocRef = doc(db, 'users', currentUser.uid)
          const userDocSnap = await getDoc(userDocRef)
          
          if (userDocSnap.exists()) {
            setUserProfile(userDocSnap.data())
          }
        } else {
          setUser(null)
          setUserProfile(null)
        }
      } catch (err) {
        setError(err.message)
        console.error('Auth error:', err)
      } finally {
        setLoading(false)
      }
    })

    return unsubscribe
  }, [])

  const value = {
    user,
    userProfile,
    loading,
    error,
    isAuthenticated: !!user,
    isAdmin: userProfile?.role === 'super_admin' || userProfile?.role === 'school_admin',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
