import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
import { getFirestore, doc, setDoc, getDoc } from "firebase/firestore";

const firebaseConfig = {
    apiKey: "AIzaSyCgxhBhecQ9yNUmXsGMWVsibMAnWpx1L_4",
    authDomain: "my-planner-73caf.firebaseapp.com",
    projectId: "my-planner-73caf",
    storageBucket: "my-planner-73caf.firebasestorage.app",
    messagingSenderId: "294446065507",
    appId: "1:294446065507:web:e8ed7723ddc2127b31d556",
    measurementId: "G-Z950W2R4SV"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const googleProvider = new GoogleAuthProvider();

// Auth Helpers
export const loginWithGoogle = async () => {
    try {
        const result = await signInWithPopup(auth, googleProvider);
        return result.user;
    } catch (error) {
        console.error("Login failed:", error);
        throw error;
    }
};

export const logout = () => signOut(auth);

// DB Helpers (User Data)
export const saveUserData = async (uid, data) => {
    try {
        await setDoc(doc(db, "users", uid), data, { merge: true });
    } catch (error) {
        console.error("Error saving data:", error);
    }
};

export const getUserData = async (uid) => {
    try {
        const docRef = doc(db, "users", uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
            return docSnap.data();
        } else {
            return null;
        }
    } catch (error) {
        console.error("Error getting data:", error);
        return null;
    }
};
