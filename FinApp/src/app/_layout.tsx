import "../global.css";
import { Slot, useRouter, useSegments } from "expo-router";
import React, { useEffect } from "react";
import { auth } from "./utils/firebaseConfig";
import { onAuthStateChanged } from "firebase/auth";
import { AuthProvider } from "./auth-context";

export default function RootLayout() {
  const router = useRouter();
  const segments = useSegments();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      const inAuthGroup = segments[0] === "(auth)";
      
      if (user) {
        // User is signed in
        if (!inAuthGroup) {
          router.replace("/(auth)/dashboard");
        }
      } else {
        // User is not signed in
        if (inAuthGroup) {
          router.replace("/login");
        }
      }
    });

    return () => unsubscribe();
  }, [segments]);

  return (
    <AuthProvider>
      <Slot />
    </AuthProvider>
  );
}