import React, { createContext, useContext, useEffect, useState } from 'react';
import { 
  onAuthStateChanged, 
  User as FirebaseUser,
  GoogleAuthProvider,
  signInWithPopup,
  signOut
} from 'firebase/auth';
import { doc, onSnapshot, setDoc, serverTimestamp } from 'firebase/firestore';
import { auth, db } from '../firebase';

interface UserProfile {
  uid: string;
  email: string | null;
  name: string | null;
  role: 'Super Admin' | 'Admin' | 'Support' | 'User';
  plan: 'free' | 'premium';
  credits: number;
  signup_date: any;
  last_login: any;
  is_banned: boolean;
}

interface FirebaseContextType {
  user: FirebaseUser | null;
  profile: UserProfile | null;
  loading: boolean;
  login: () => Promise<void>;
  logout: () => Promise<void>;
  isAdmin: boolean;
  isSuperAdmin: boolean;
  isSupport: boolean;
}

const FirebaseContext = createContext<FirebaseContextType | undefined>(undefined);

export const FirebaseProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<FirebaseUser | null>(null);
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribeAuth = onAuthStateChanged(auth, async (firebaseUser) => {
      setUser(firebaseUser);
      
      if (firebaseUser) {
        // Listen to profile changes
        const userDocRef = doc(db, 'users', firebaseUser.uid);
        
        const unsubscribeProfile = onSnapshot(userDocRef, (docSnap) => {
          if (docSnap.exists()) {
            setProfile(docSnap.data() as UserProfile);
          } else {
            // Create user profile if it doesn't exist
            // First admin is defined by email
            const defaultAdminEmail = "foreverreal103@gmail.com";
            const role = firebaseUser.email === defaultAdminEmail ? 'Super Admin' : 'User';
            
            const newProfile: any = {
              uid: firebaseUser.uid,
              email: firebaseUser.email,
              name: firebaseUser.displayName,
              role: role,
              plan: 'free',
              credits: 10,
              signup_date: serverTimestamp(),
              last_login: serverTimestamp(),
              is_banned: false
            };
            
            setDoc(userDocRef, newProfile).catch(err => console.error("Error creating profile:", err));
            setProfile(newProfile);
          }
          setLoading(false);
        }, (error) => {
          console.error("Profile listener error:", error);
          setLoading(false);
        });

        return () => unsubscribeProfile();
      } else {
        setProfile(null);
        setLoading(false);
      }
    });

    return () => unsubscribeAuth();
  }, []);

  const login = async () => {
    const provider = new GoogleAuthProvider();
    try {
      await signInWithPopup(auth, provider);
    } catch (error) {
      console.error("Login failed:", error);
    }
  };

  const logout = async () => {
    try {
      await signOut(auth);
    } catch (error) {
      console.error("Logout failed:", error);
    }
  };

  const roleValue = profile?.role || 'User';
  const isAdmin = ['Super Admin', 'Admin'].includes(roleValue);
  const isSuperAdmin = roleValue === 'Super Admin';
  const isSupport = ['Super Admin', 'Admin', 'Support'].includes(roleValue);

  return (
    <FirebaseContext.Provider value={{ 
      user, 
      profile, 
      loading, 
      login, 
      logout,
      isAdmin,
      isSuperAdmin,
      isSupport
    }}>
      {children}
    </FirebaseContext.Provider>
  );
};

export const useFirebase = () => {
  const context = useContext(FirebaseContext);
  if (context === undefined) {
    throw new Error('useFirebase must be used within a FirebaseProvider');
  }
  return context;
};
