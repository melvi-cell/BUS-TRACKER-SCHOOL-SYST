// auth.js
import { 
    auth, 
    signInWithEmailAndPassword, 
    createUserWithEmailAndPassword,
    signOut,
    onAuthStateChanged,
    sendPasswordResetEmail,
    updateProfile,
    database,
    ref,
    set,
    get
} from './config.js';

// Check if user is authenticated
export function checkAuth(redirectTo = 'index.html') {
    return new Promise((resolve) => {
        onAuthStateChanged(auth, (user) => {
            if (user) {
                resolve(user);
            } else {
                window.location.href = redirectTo;
                resolve(null);
            }
        });
    });
}

// Login function
export async function login(email, password) {
    try {
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        const userRef = ref(database, `users/${user.uid}`);
        const snapshot = await get(userRef);
        const userData = snapshot.val();
        
        if (userData) {
            return { success: true, user: user, role: userData.role, data: userData };
        } else {
            return { success: false, error: 'User data not found' };
        }
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Logout function
export async function logout() {
    try {
        await signOut(auth);
        window.location.href = 'index.html';
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Register user (Admin only)
export async function registerUser(email, password, name, role, busId = null) {
    try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;
        
        await updateProfile(user, { displayName: name });
        
        const userData = {
            uid: user.uid,
            email: email,
            name: name,
            role: role,
            busId: busId,
            createdAt: Date.now(),
            active: true
        };
        
        await set(ref(database, `users/${user.uid}`), userData);
        
        if (role === 'driver' && busId) {
            await update(ref(database, `buses/${busId}`), {
                driver: name,
                driverId: user.uid
            });
        }
        
        return { success: true, user: user };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Delete user (Admin only)
export async function deleteUser(uid) {
    try {
        await remove(ref(database, `users/${uid}`));
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Reset password
export async function resetPassword(email) {
    try {
        await sendPasswordResetEmail(auth, email);
        return { success: true };
    } catch (error) {
        return { success: false, error: error.message };
    }
}

// Get current user
export function getCurrentUser() {
    return auth.currentUser;
}

// Get user role
export async function getUserRole(uid) {
    try {
        const userRef = ref(database, `users/${uid}`);
        const snapshot = await get(userRef);
        const userData = snapshot.val();
        return userData ? userData.role : null;
    } catch (error) {
        console.error('Error getting user role:', error);
        return null;
    }
}