import { initializeApp } from "firebase/app";

const firebaseConfig = {
  apiKey: "AIzaSyCgJlVZr_DNyiwjEK16w1U6gdN0YjhRoQc",
  authDomain: "portfolio-f6b9d.firebaseapp.com",
  projectId: "portfolio-f6b9d",
  storageBucket: "portfolio-f6b9d.appspot.com",
  messagingSenderId: "463689171413",
  appId: "1:463689171413:web:e00471e932bb4e31e53d5c",
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export default app;
