/* Firebase Web App config for Micro Hub (needs its own Firebase project, separate from Stats Hub and Geology Hub).
   These values are public by design; access is protected by Firestore rules and authorized domains.
   While apiKey is empty, Micro Hub runs locally using browser storage only (no Google sign-in). */
window.FIREBASE_CONFIG = {
  apiKey: "",
  authDomain: "",
  projectId: "",
  storageBucket: "",
  messagingSenderId: "",
  appId: ""
};
