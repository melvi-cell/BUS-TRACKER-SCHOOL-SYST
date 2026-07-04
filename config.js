// config.js
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.7.1/firebase-app.js";
import { 
    getDatabase, ref, onValue, set, push, update, remove, get, child 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-database.js";
import { 
    getAuth, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-auth.js";
import { 
    getStorage, 
    ref as storageRef, 
    uploadBytes, 
    getDownloadURL,
    deleteObject,
    listAll
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-storage.js";
import { 
    getMessaging, 
    getToken, 
    onMessage 
} from "https://www.gstatic.com/firebasejs/10.7.1/firebase-messaging.js";

const firebaseConfig = {
    apiKey: "AIzaSyDE0PG2j-TIL3X809CxOPwCUluOiUmxVuM",
    authDomain: "school-bus-tracker-syst.firebaseapp.com",
    databaseURL: "https://school-bus-tracker-syst-default-rtdb.firebaseio.com",
    projectId: "school-bus-tracker-syst",
    storageBucket: "school-bus-tracker-syst.firebasestorage.app",
    messagingSenderId: "738327800269",
    appId: "1:738327800269:web:aa103c4b8fb50e5ac47c84",
    measurementId: "G-KHS0P1K2CG"
};

const app = initializeApp(firebaseConfig);
const database = getDatabase(app);
const auth = getAuth(app);
const storage = getStorage(app);
const messaging = getMessaging(app);

export { 
    database, 
    auth, 
    storage,
    messaging,
    ref, 
    onValue, 
    set, 
    push, 
    update, 
    remove, 
    get,
    child,
    signInWithEmailAndPassword,
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile,
    storageRef,
    uploadBytes,
    getDownloadURL,
    deleteObject,
    listAll,
    getToken,
    onMessage
};