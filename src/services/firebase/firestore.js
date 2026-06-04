import {
  collection,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  getDoc,
  getDocs,
  query,
  where,
  orderBy,
  limit,
  startAfter,
  onSnapshot,
  writeBatch,
  Timestamp,
} from 'firebase/firestore'
import { db } from './config'

export const firestoreService = {
  // Create document
  async createDocument(collectionName, data, schoolId) {
    try {
      const docRef = await addDoc(collection(db, collectionName), {
        ...data,
        schoolId,
        createdAt: Timestamp.now(),
        updatedAt: Timestamp.now(),
      })
      return { id: docRef.id, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Get single document
  async getDocument(collectionName, docId) {
    try {
      const docRef = doc(db, collectionName, docId)
      const docSnap = await getDoc(docRef)
      
      if (docSnap.exists()) {
        return { data: { id: docSnap.id, ...docSnap.data() }, success: true }
      }
      return { error: 'Document not found', success: false }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Get all documents by schoolId
  async getDocumentsBySchool(collectionName, schoolId, orderByField = 'createdAt', orderByDirection = 'desc') {
    try {
      const q = query(
        collection(db, collectionName),
        where('schoolId', '==', schoolId),
        orderBy(orderByField, orderByDirection)
      )
      const querySnapshot = await getDocs(q)
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))
      return { data, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Get documents with multiple filters
  async getDocumentsWithFilters(collectionName, filters = []) {
    try {
      const queryConstraints = filters.map(f => where(f.field, f.operator, f.value))
      const q = query(collection(db, collectionName), ...queryConstraints)
      const querySnapshot = await getDocs(q)
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))
      return { data, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Update document
  async updateDocument(collectionName, docId, updates) {
    try {
      const docRef = doc(db, collectionName, docId)
      await updateDoc(docRef, {
        ...updates,
        updatedAt: Timestamp.now(),
      })
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Delete document
  async deleteDocument(collectionName, docId) {
    try {
      const docRef = doc(db, collectionName, docId)
      await deleteDoc(docRef)
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Batch delete
  async batchDeleteDocuments(collectionName, docIds) {
    try {
      const batch = writeBatch(db)
      docIds.forEach(docId => {
        batch.delete(doc(db, collectionName, docId))
      })
      await batch.commit()
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Real-time listener
  onDocumentsSnapshot(collectionName, schoolId, callback) {
    try {
      const q = query(
        collection(db, collectionName),
        where('schoolId', '==', schoolId)
      )
      
      const unsubscribe = onSnapshot(q, querySnapshot => {
        const data = querySnapshot.docs.map(doc => ({
          id: doc.id,
          ...doc.data(),
        }))
        callback(data)
      })

      return unsubscribe
    } catch (error) {
      console.error('Snapshot error:', error)
      return null
    }
  },

  // Search documents
  async searchDocuments(collectionName, schoolId, searchField, searchValue) {
    try {
      const q = query(
        collection(db, collectionName),
        where('schoolId', '==', schoolId),
        where(searchField, '>=', searchValue),
        where(searchField, '<=', searchValue + '\uf8ff')
      )
      const querySnapshot = await getDocs(q)
      const data = querySnapshot.docs.map(doc => ({
        id: doc.id,
        ...doc.data(),
      }))
      return { data, success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },

  // Batch update
  async batchUpdateDocuments(collectionName, updates) {
    try {
      const batch = writeBatch(db)
      updates.forEach(({ docId, data }) => {
        batch.update(doc(db, collectionName, docId), {
          ...data,
          updatedAt: Timestamp.now(),
        })
      })
      await batch.commit()
      return { success: true }
    } catch (error) {
      return { error: error.message, success: false }
    }
  },
}

export default firestoreService
