import { initializeApp } from 'firebase/app'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'

// Your Firebase configuration from auth/config.js
const firebaseConfig = {
  apiKey: "AIzaSyD1qRQHv3W1QBYgwCuqiMTto5Or6webWEI",
  authDomain: "bidhive-eb378.firebaseapp.com",
  projectId: "bidhive-eb378",
  storageBucket: "bidhive-eb378.firebasestorage.app",
  messagingSenderId: "433154742214",
  appId: "1:433154742214:web:8357cf346a0dfc187c44c7",
  measurementId: "G-5BCHJFCM9H"
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const auth = getAuth(app)
const googleProvider = new GoogleAuthProvider()

export { auth, googleProvider }
export default app
