import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  sendPasswordResetEmail,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { auth, db } from './config'
import { doc, setDoc, getDoc } from 'firebase/firestore'

export const authService = {
  // Register a new user
  async registerUser(email, password, userProfile) {
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password)
      const user = userCredential.user

      // Update profile
      await updateProfile(user, {
        displayName: userProfile.name,
      })

      // Create user document in Firestore
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        email: user.email,
        name: userProfile.name,
        role: userProfile.role,
        schoolId: userProfile.schoolId,
        photoURL: userProfile.photoURL || null,
        createdAt: new Date(),
        updatedAt: new Date(),
      })

      return { user, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Login user
  async loginUser(email, password) {
    try {
      const userCredential = await signInWithEmailAndPassword(auth, email, password)
      return { user: userCredential.user, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Get user profile from Firestore
  async getUserProfile(uid) {
    try {
      const docRef = doc(db, 'users', uid)
      const docSnap = await getDoc(docRef)
      
      if (docSnap.exists()) {
        return { data: docSnap.data(), success: true }
      }
      return { error: 'User profile not found', success: false }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Send password reset email
  async sendPasswordReset(email) {
    try {
      await sendPasswordResetEmail(auth, email)
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Logout user
  async logoutUser() {
    try {
      await signOut(auth)
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Get current user
  getCurrentUser() {
    return auth.currentUser
  },

  // Update user profile
  async updateUserProfile(uid, updates) {
    try {
      const userRef = doc(db, 'users', uid)
      await setDoc(userRef, { ...updates, updatedAt: new Date() }, { merge: true })
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },
}

export default authService
