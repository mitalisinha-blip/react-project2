
import { initializeApp } from "firebase/app";
import {
    createUserWithEmailAndPassword,
    getAuth,
    signInWithEmailAndPassword,
    signOut
} from "firebase/auth";
import {
    addDoc,
    collection,
    getFirestore
} from "firebase/firestore"
import { toast } from "react-toastify";

const firebaseConfig = {
    apiKey: "AIzaSyBg4KBw00VsS2kcMG_KpPLpNlwIrO8dQhA",
    authDomain: "netflix-clone-baaf9.firebaseapp.com",
    projectId: "netflix-clone-baaf9",
    storageBucket: "netflix-clone-baaf9.firebasestorage.app",
    messagingSenderId: "142414494447",
    appId: "1:142414494447:web:3154568496eafc753cf91a"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);

const signup = async (name, email, password) => {
    try {
        const res = await createUserWithEmailAndPassword(auth, email, password);
        const user = res.user;
        await addDoc(collection(db, "user")), {
            uid: user.uid,
            name,
            authProvider: "local",
            email,
        }
    }
    catch (error) {
        console.log(error);
        toast.error(error.code);
        // alert(error);
    }
}

const login = async (email, password) => {
    try {
        signInWithEmailAndPassword(auth, email, password);
    }
    catch (error) {
        console.log(error);
        toast.error(error.code);
        // alert(error);
    }
}

const logout = () => {
    signOut(auth);
}

export { auth, db, signup, login, logout }