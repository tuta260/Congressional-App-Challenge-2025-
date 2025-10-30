import { initializeApp } from "firebase/app";
import { getAuth, createUserWithEmailAndPassword,onAuthStateChanged,User, signOut, signInWithEmailAndPassword} from "firebase/auth";
import {getFirestore,collection,doc,setDoc, getDoc} from "firebase/firestore";
import AsyncStorage from '@react-native-async-storage/async-storage';
import { sendPasswordResetEmail } from "firebase/auth";
import { updateProfile } from "firebase/auth";
import { updatePassword as firebaseUpdatePassword, reauthenticateWithCredential, EmailAuthProvider } from "firebase/auth";
import { getStorage } from "firebase/storage";


// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDdYJ8n59B9NZLdd-ZBsxRogRIVP49HSdA",
  authDomain: "nextcent-358f3.firebaseapp.com",
  projectId: "nextcent-358f3",
  storageBucket: "nextcent-358f3.firebasestorage.app",
  messagingSenderId: "728156951408",
  appId: "1:728156951408:web:c22c9caa5ef72beb4d35b5",
  measurementId: "G-K6CLGB9NZN"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firebase services
const auth = getAuth(app);
const db = getFirestore(app);
const storage = getStorage(app);


// User collection reference
const usersCollection = collection(db, "userInfo");

// Key for AsyncStorage
const AUTH_TOKEN_KEY = 'firebaseAuthToken';

// Function to persist the auth token
const persistAuthToken = async (user: User) => {
  try {
    const token = await user.getIdToken();
    await AsyncStorage.setItem(AUTH_TOKEN_KEY, token);
    console.log('Auth token persisted successfully');
  } catch (error) {
    console.error('Error persisting auth token:', error);
  }
};

// Function to clear the auth token
const clearAuthToken = async () => {
  try {
    await AsyncStorage.removeItem(AUTH_TOKEN_KEY);
    console.log('Auth token cleared successfully');
  } catch (error) {
    console.error('Error clearing auth token:', error);
  }
};

// Set up auth state listener to handle token persistence
onAuthStateChanged(auth, async (user) => {
  if (user) {
    await persistAuthToken(user);
  } else {
    await clearAuthToken();
  }
});

// Function to get the persisted auth token
export const getPersistedAuthToken = async (): Promise<string | null> => {
  try {
    return await AsyncStorage.getItem(AUTH_TOKEN_KEY);
  } catch (error) {
    console.error('Error retrieving auth token:', error);
    return null;
  }
};

// Function: Register a new user
export const registerUser = async (
  email: string,
  password: string,
  name: string,
  role: string
) => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;

    await setDoc(doc(usersCollection, user.uid), {
      name,
      email,
      role,
      createdAt: new Date(),
      updatedAt: new Date(),
    });

    // Persist the token after successful registration
    await persistAuthToken(user);

    return { success: true, userId: user.uid };
  } catch (error: any) {
    console.error("Registration error:", error);
    return { success: false, error: error.message, code: error.code };
  }
};

export const loginUser = async (email: string, password: string) => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password);
    const user = userCredential.user;
    await persistAuthToken(user);
    return { success: true, userId: user.uid };
  } catch (error: any) {
    console.error("Login error:", error);
    return { success: false, error: error.message, code: error.code };
  }
};


export const logoutUser = async () => {
  try {
    await signOut(auth);
    await clearAuthToken();
    return { success: true };
  } catch (error: any) {
    console.error("Logout error:", error);
    return { success: false, error: error.message };
  }
};

// Function: Send password reset email
export const sendPasswordReset = async (email: string) => {
  try {
    await sendPasswordResetEmail(auth, email);
    return { success: true };
  } catch (error: any) {
    console.error("Password reset error:", error);
    return { success: false, error: error.message, code: error.code };
  }
};

// Function: Update user profile
export const getUserData = async (userId: string) => {
  try {
    const userDoc = await getDoc(doc(db, "userInfo", userId));
    console.log("User data:", userDoc.data());
    if (userDoc.exists()) {
      return { success: true, data: userDoc.data() };
    }
    return { success: false, error: "User data not found" };
  } catch (error: any) {
    console.error("Error getting user data:", error);
    return { success: false, error: error.message };
  }
};

// Function: Update user profile in Firestore

  export const updateUserData = async (userId: string, data: { name?: string; role?: string; profileImage?: string }) => {
  try {
    await setDoc(
      doc(db, "userInfo", userId),
      { ...data, updatedAt: new Date() },
      { merge: true }
    );
    return { success: true };
  } catch (error: any) {
    console.error("Error updating user data:", error);
    return { success: false, error: error.message };
  }
};

// Function: Update auth profile (name)
export const updateAuthProfile = async (
  user: User, 
  displayName: string,
  photoURL?: string
) => {
  try {
    await updateProfile(user, { displayName, photoURL });
    return { success: true };
  } catch (error: any) {
    console.error("Error updating auth profile:", error);
    return { success: false, error: error.message };
  }
};


// Function: Update password
export const updateUserPassword = async (currentPassword: string, newPassword: string) => {
  try {
    const user = auth.currentUser;
    
    if (!user || !user.email) {
      throw new Error("No authenticated user found");
    }

    // Create credentials for reauthentication
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    
    // Reauthenticate user
    await reauthenticateWithCredential(user, credential);
    
    // Update password
    await firebaseUpdatePassword(user, newPassword);
    
    return { success: true };
  } catch (error: any) {
    console.error("Password update error:", error);
    return { success: false, error: error.message, code: error.code };
  }
};

// Add this to your firebaseConfig.tsx exports
export const deleteUserAccount = async (currentPassword: string) => {
  try {
    const user = auth.currentUser;
    
    if (!user || !user.email) {
      throw new Error("No authenticated user found");
    }

    // Create credentials for reauthentication
    const credential = EmailAuthProvider.credential(user.email, currentPassword);
    
    // Reauthenticate user
    await reauthenticateWithCredential(user, credential);
    
    // Delete user document from Firestore
    await deleteDoc(doc(db, "userInfo", user.uid));
    
    // Delete the user account
    await user.delete();
    
    // Clear auth token
    await clearAuthToken();
    
    return { success: true };
  } catch (error: any) {
    console.error("Account deletion error:", error);
    return { success: false, error: error.message, code: error.code };
  }
};

// Add this to your imports at the top of firebaseConfig.tsx
import { deleteDoc } from "firebase/firestore";

onAuthStateChanged(auth, async (user) => {
  console.log("Auth state changed, user:", user); // Add this for debugging
  if (user) {
    await persistAuthToken(user);
  } else {
    await clearAuthToken();
  }
});

// Function: Return friendly password update error messages
export const getPasswordUpdateErrorMessage = (code: string) => {
  switch (code) {
    case "auth/wrong-password":
      return "Current password is incorrect.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    case "auth/requires-recent-login":
      return "This operation requires recent authentication. Please log in again.";
    default:
      return "Failed to update password. Please try again.";
  }
};

// Function: Return friendly password reset error messages
export const getPasswordResetErrorMessage = (code: string) => {
  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/too-many-requests":
      return "Too many attempts. Please try again later.";
    default:
      return "Failed to send reset email. Please try again.";
  }
};

// Function: Return friendly auth error messages
export const getAuthErrorMessage = (code: string) => {
  switch (code) {
    case "auth/email-already-in-use":
      return "This email is already registered.";
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/weak-password":
      return "Password should be at least 6 characters.";
    default:
      return "Registration failed. Please try again.";
  }
};

export const getLoginErrorMessage = (code: string) => {
  switch (code) {
    case "auth/invalid-email":
      return "Please enter a valid email address.";
    case "auth/user-disabled":
      return "This account has been disabled.";
    case "auth/user-not-found":
      return "No account found with this email.";
    case "auth/wrong-password":
      return "Incorrect password. Please try again.";
    default:
      return "Login failed. Please try again.";
  }
};

// Export auth and db instances
export { auth, db, storage  };