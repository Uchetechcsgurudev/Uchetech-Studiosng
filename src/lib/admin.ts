import { 
  collection, 
  query, 
  where, 
  orderBy, 
  limit, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc,
  getCountFromServer,
  Timestamp,
  addDoc,
  serverTimestamp
} from 'firebase/firestore';
import { db, OperationType, handleFirestoreError } from '../firebase';

export const getCollectionStats = async (collectionName: string) => {
  try {
    const coll = collection(db, collectionName);
    const snapshot = await getCountFromServer(coll);
    return snapshot.data().count;
  } catch (error) {
    handleFirestoreError(error, OperationType.GET, collectionName);
    return 0;
  }
};

export const getRecentLeads = async (limitCount = 5) => {
  try {
    const q = query(
      collection(db, 'activity_logs'), 
      where('action', '==', 'lead_form_submission'), 
      orderBy('timestamp', 'desc'), 
      limit(limitCount)
    );
    const snapshot = await getDocs(q);
    return snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
  } catch (error) {
    handleFirestoreError(error, OperationType.LIST, 'activity_logs');
    return [];
  }
};

export const logAdminAction = async (adminId: string, action: string, details: any) => {
  try {
    await addDoc(collection(db, 'system_logs'), {
      admin_id: adminId,
      action,
      details,
      type: 'admin_action',
      timestamp: serverTimestamp()
    });
  } catch (error) {
    console.error("Failed to log admin action:", error);
  }
};
