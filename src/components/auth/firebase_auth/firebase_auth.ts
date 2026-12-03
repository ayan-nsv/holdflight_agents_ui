import {
    signOut,
    signInWithPopup, 
    GoogleAuthProvider, 
    OAuthProvider, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    onAuthStateChanged,
    setPersistence,
    browserLocalPersistence,
    browserSessionPersistence, type User
} from "firebase/auth";
import { auth } from "./firebase_config";

const googleProvider = new GoogleAuthProvider();
const appleProvider = new OAuthProvider("apple.com");


export async function signInWithGoogle(
    rememberMe: boolean
) {
    try{
        await setPersistence(
            auth,
            rememberMe
                ? browserLocalPersistence
                : browserSessionPersistence
        );

        const result = await signInWithPopup(
            auth,
            googleProvider
        );

        const user = result.user;
        const token = await user.getIdToken();

        return { user, token };
    }
    catch(error){
        throw error;
    }
}

export async function signInWithApple(
    rememberMe: boolean
) {
    try {
        await setPersistence(
            auth,
            rememberMe
                ? browserLocalPersistence
                : browserSessionPersistence
        );
        const result = await signInWithPopup(auth, appleProvider)
        const user = result.user;
        const token = await user.getIdToken();

        return { user, token };
    }
    catch(error){
        throw error;
    }
}

export async function signInWithEmail(
    email: string,
    password: string,
    rememberMe: boolean
) {
    try{
        await setPersistence(
            auth,
            rememberMe
                ? browserLocalPersistence
                : browserSessionPersistence
        );
    
        const result = await signInWithEmailAndPassword(
            auth,
            email,
            password
        );
    
        const user = result.user;
        const token = await user.getIdToken();
    
        return { user, token };
    }
    catch(error){
        throw error;
    }
}

export async function signUpWithEmail(
    email: string,
    password: string
) {
    try {
        const result = await createUserWithEmailAndPassword(
            auth,
            email,
            password
        );

        return result.user;
    } catch (error) {
        throw error;
    }
}

export function authObserver(
    callback: (user: User | null) => void
) {
    return onAuthStateChanged(auth, callback);
}

export async function logout() {
    await signOut(auth);
  }


