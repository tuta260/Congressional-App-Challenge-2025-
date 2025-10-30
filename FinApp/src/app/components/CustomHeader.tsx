import React from "react"
import { View, Text, TouchableOpacity, ActivityIndicator, Image, Platform, StatusBar, Animated } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useRouter } from "expo-router"
import { useEffect, useState, useRef } from "react"
import { onAuthStateChanged } from "firebase/auth"
import { doc, getDoc } from "firebase/firestore"
import { auth, db } from "../utils/firebaseConfig"
import { LinearGradient } from "expo-linear-gradient"
import { useSafeAreaInsets } from "react-native-safe-area-context"

const isIOS = Platform.OS === "ios"

export default function AlternativeCustomHeader() {
  const [userData, setUserData] = useState(null)
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [currentTime, setCurrentTime] = useState("")
  const insets = useSafeAreaInsets()
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(-20)).current

  // Animate header on mount
  useEffect(() => {
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.timing(slideAnim, {
        toValue: 0,
        duration: 600,
        useNativeDriver: true,
      }),
    ]).start()
  }, [])

  // Update time greeting periodically
  useEffect(() => {
    const updateGreeting = () => {
      const hour = new Date().getHours()
      setCurrentTime(hour < 12 ? "Good Morning" : hour < 18 ? "Good Afternoon" : "Good Evening")
    }

    updateGreeting()
    const interval = setInterval(updateGreeting, 60000)
    return () => clearInterval(interval)
  }, [])

  // Fetch user data from Firestore
  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "userInfo", user.uid))
          if (userDoc.exists()) {
            setUserData(userDoc.data())
          }
        } catch (error) {
          console.error("Error fetching user data:", error)
        } finally {
          setLoading(false)
        }
      } else {
        setLoading(false)
      }
    })

    return () => unsubscribe()
  }, [])

  return (
    <>
      <StatusBar barStyle="light-content" backgroundColor="transparent" translucent={true} />

      <Animated.View
        style={{
          opacity: fadeAnim,
          transform: [{ translateY: slideAnim }],
        }}
      >
        <LinearGradient
          colors={["#4F46E5", "#7C3AED", "#EC4899"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 1 }}
          style={{
            paddingTop: insets.top + (isIOS ? 16 : 20),
            paddingHorizontal: 22,
            paddingBottom: isIOS ? 28 : 24,
            borderBottomLeftRadius: 32,
            borderBottomRightRadius: 32,
            // Enhanced iOS shadow
            ...(isIOS && {
              shadowColor: "#4F46E5",
              shadowOffset: { width: 0, height: 12 },
              shadowOpacity: 0.3,
              shadowRadius: 20,
            }),
            // Android elevation
            ...(!isIOS && {
              elevation: 12,
            }),
          }}
        >
          <View
            style={{
              flexDirection: "row",
              alignItems: "flex-start",
              justifyContent: "space-between",
              minHeight: 28,
            }}
          >
            {/* Left Content */}
            <View style={{ flex: 1, marginRight: 20 }}>
              {/* Time Greeting */}
              <View
                style={{
                  backgroundColor: "rgba(255, 255, 255, 0.15)",
                  paddingHorizontal: 12,
                  paddingVertical: 6,
                  borderRadius: 16,
                  alignSelf: "flex-start",
                  marginBottom: 12,
                  ...(isIOS && {
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                  }),
                }}
              >
                <Text
                  style={{
                    color: "rgba(255, 255, 255, 0.95)",
                    fontSize: isIOS ? 10 : 10,
                    fontWeight: isIOS ? "600" : "500",
                    letterSpacing: isIOS ? 0.5 : 0.3,
                    textTransform: "uppercase",
                    fontFamily: isIOS ? "SF Pro Text" : "Roboto",
                  }}
                >
                  {currentTime}
                </Text>
              </View>
                
                 {loading ? (
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    backgroundColor: "rgba(255, 255, 255, 0.1)",
                    paddingHorizontal: 6,
                    paddingVertical: 8,
                    borderRadius: 20,
                    alignSelf: "flex-start",
                  }}
                >
                  <ActivityIndicator size="small" color="rgba(255, 255, 255, 0.8)" />
                  <Text
                    style={{
                      color: "rgba(255, 255, 255, 0.7)",
                      fontSize: isIOS ? 12 : 10,
                      fontWeight: isIOS ? "500" : "400",
                      marginLeft: 10,
                      fontFamily: isIOS ? "SF Pro Display" : "Roboto",
                    }}
                  >
                    Loading...
                  </Text>
                </View>
              ) : (
                <Text
                  style={{
                    color: "#FFFFFF",
                    fontSize: isIOS ? 16 : 16,
                    fontWeight: isIOS ? "800" : "bold",
                    letterSpacing: isIOS ? -0.8 : -0.5,
                    lineHeight: isIOS ? 20 : 16,
                    fontFamily: isIOS ? "SF Pro Display" : "Roboto",
                    textShadowColor: "rgba(0, 0, 0, 0.2)",
                    textShadowOffset: { width: 0, height: 2 },
                    textShadowRadius: 4,
                  }}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {userData?.name || "Welcome Back"}
                </Text>
              )}
              
            </View>

            {/* Profile Button */}
            <TouchableOpacity
              onPress={() => router.push("/(auth)/profile")}
              activeOpacity={0.7}
              style={{
                width: 36,
                height: 36,
                borderRadius: 28,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "rgba(255, 255, 255, 0.3)",
                marginTop: 2,
                // Enhanced iOS shadow
                ...(isIOS && {
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.2,
                  shadowRadius: 12,
                }),
                // Android elevation
                ...(!isIOS && {
                  elevation: 6,
                }),
              }}
            >
              {userData?.photoURL ? (
                <Image
                  source={{ uri: userData.photoURL }}
                  style={{
                    width: 20,
                    height: 20,
                    borderRadius: 25,
                  }}
                  resizeMode="cover"
                />
              ) : (
                <Ionicons name="person" size={28} color="rgba(255, 255, 255, 0.95)" />
              )}
            </TouchableOpacity>
          </View>
        </LinearGradient>
      </Animated.View>
    </>
  )
}
