"use client"
import { useRef, useEffect, useState } from "react"
import { View, Text, StyleSheet, Animated, Platform, Dimensions } from "react-native"
import LottieView from "lottie-react-native"
import { LinearGradient } from "expo-linear-gradient"
import { Ionicons } from "@expo/vector-icons"

const { width, height } = Dimensions.get("window")
const isIOS = Platform.OS === "ios"
const isTablet = width >= 768

// Fun loading messages for kids
const LOADING_MESSAGES = [
  "Counting your coins... 💰",
  "Filling your piggy bank... 🐷",
  "Preparing your money adventure... 🚀",
  "Getting your treasure map ready... 🗺️",
  "Waking up the money monsters... 👾",
  "Polishing gold coins... ✨",
]

const Loading = ({ message = "", size = isTablet ? 240 : 200, backgroundColor = "#f8f9fa" }) => {
  const animationRef = useRef(null)
  const fadeAnim = useRef(new Animated.Value(0)).current
  const scaleAnim = useRef(new Animated.Value(0.8)).current
  const pulseAnim = useRef(new Animated.Value(1)).current
  const rotateAnim = useRef(new Animated.Value(0)).current
  const bounceAnim = useRef(new Animated.Value(0)).current

  // Use a random message from our array if no message is provided
  const [loadingMessage] = useState(() => {
    if (message) return message
    return LOADING_MESSAGES[Math.floor(Math.random() * LOADING_MESSAGES.length)]
  })

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(scaleAnim, {
        toValue: 1,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start()

    // Continuous pulse animation for the container
    const pulseAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.05,
          duration: 1500,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 1500,
          useNativeDriver: true,
        }),
      ]),
    )

    // Continuous rotation animation for decorative elements
    const rotateAnimation = Animated.loop(
      Animated.timing(rotateAnim, {
        toValue: 1,
        duration: 10000,
        useNativeDriver: true,
      }),
    )

    // Continuous bounce animation for decorative elements
    const bounceAnimation = Animated.loop(
      Animated.sequence([
        Animated.timing(bounceAnim, {
          toValue: 10,
          duration: 1200,
          useNativeDriver: true,
        }),
        Animated.timing(bounceAnim, {
          toValue: 0,
          duration: 1200,
          useNativeDriver: true,
        }),
      ]),
    )

    pulseAnimation.start()
    rotateAnimation.start()
    bounceAnimation.start()

    return () => {
      pulseAnimation.stop()
      rotateAnimation.stop()
      bounceAnimation.stop()
    }
  }, [])

  // Create a rotation interpolation for the rotating elements
  const spin = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["0deg", "360deg"],
  })

  const spinReverse = rotateAnim.interpolate({
    inputRange: [0, 1],
    outputRange: ["360deg", "0deg"],
  })

  return (
    <LinearGradient colors={["#F8FAFF", "#F0F4FF"]} style={styles.container}>
      {/* Decorative background elements */}
      <View style={styles.backgroundElements}>
        <Animated.View
          style={[
            styles.decorativeCircle1,
            {
              transform: [{ rotate: spin }, { scale: pulseAnim }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.decorativeCircle2,
            {
              transform: [{ rotate: spinReverse }, { translateY: bounceAnim }],
            },
          ]}
        />
        <Animated.View
          style={[
            styles.decorativeCircle3,
            {
              transform: [{ rotate: spin }, { translateY: Animated.multiply(bounceAnim, -1) }],
            },
          ]}
        />

        {/* Floating coins */}
        <Animated.View
          style={[
            styles.floatingCoin1,
            {
              transform: [{ translateY: Animated.multiply(bounceAnim, 1.5) }],
            },
          ]}
        >
          <LinearGradient colors={["#FBBF24", "#F59E0B"]} style={styles.coinGradient}>
            <Text style={styles.coinText}>$</Text>
          </LinearGradient>
        </Animated.View>

        <Animated.View
          style={[
            styles.floatingCoin2,
            {
              transform: [{ translateY: Animated.multiply(bounceAnim, -1.2) }],
            },
          ]}
        >
          <LinearGradient colors={["#6366F1", "#8B5CF6"]} style={styles.coinGradient}>
            <Text style={styles.coinText}>¢</Text>
          </LinearGradient>
        </Animated.View>
      </View>

      {/* Main loading content */}
      <Animated.View
        style={[
          styles.contentContainer,
          {
            opacity: fadeAnim,
            transform: [{ scale: scaleAnim }],
          },
        ]}
      >
        {/* Loading animation container with gradient background */}
        <Animated.View
          style={[
            styles.animationContainer,
            {
              width: size + 60,
              height: size + 60,
              transform: [{ scale: pulseAnim }],
            },
          ]}
        >
          <LinearGradient
            colors={["#FFFFFF", "#F8FAFF"]}
            style={[
              styles.animationBackground,
              {
                width: size + 40,
                height: size + 40,
                borderRadius: (size + 40) / 2,
              },
            ]}
          >
            <LinearGradient
              colors={["rgba(99, 102, 241, 0.1)", "rgba(139, 92, 246, 0.1)"]}
              style={[
                styles.animationInnerCircle,
                {
                  width: size + 20,
                  height: size + 20,
                  borderRadius: (size + 20) / 2,
                },
              ]}
            >
              <LottieView
                ref={animationRef}
                style={{
                  width: size,
                  height: size,
                }}
                source={require("../assets/Animation - 1745209769544.json")}
                autoPlay
                loop
                speed={1.2}
              />
            </LinearGradient>
          </LinearGradient>
        </Animated.View>

        {/* Loading message */}
        <Animated.View
          style={[
            styles.messageContainer,
            {
              opacity: fadeAnim,
            },
          ]}
        >
          <LinearGradient colors={["#FFFFFF", "#F8FAFF"]} style={styles.messageCard}>
            <View style={styles.messageContent}>
              <Text style={[styles.message, { fontSize: isTablet ? 18 : 16 }]}>{loadingMessage}</Text>

              {/* Animated dots */}
              <View style={styles.dotsContainer}>
                <AnimatedDot delay={0} color="#6366F1" />
                <AnimatedDot delay={200} color="#8B5CF6" />
                <AnimatedDot delay={400} color="#A855F7" />
              </View>
            </View>
          </LinearGradient>
        </Animated.View>
      </Animated.View>

      {/* Bottom decorative element */}
      <View style={styles.bottomDecoration}>
        <LinearGradient
          colors={["rgba(99, 102, 241, 0.3)", "rgba(139, 92, 246, 0.3)"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={styles.decorativeLine}
        />
      </View>

      {/* Fun tip at the bottom */}
      <Animated.View style={[styles.tipContainer, { opacity: fadeAnim }]}>
        <View style={styles.tipIconContainer}>
          <Ionicons name="bulb-outline" size={16} color="#F59E0B" />
        </View>
        <Text style={styles.tipText}>
          Did you know? Saving just a little money every day adds up to a lot over time!
        </Text>
      </Animated.View>
    </LinearGradient>
  )
}

// Simplified animated dot component using only native driver
const AnimatedDot = ({ delay = 0, color = "#6366F1" }) => {
  const dotAnim = useRef(new Animated.Value(0.3)).current

  useEffect(() => {
    // Only use native driver animations
    const animation = Animated.loop(
      Animated.sequence([
        Animated.timing(dotAnim, {
          toValue: 1,
          duration: 600,
          delay,
          useNativeDriver: true,
        }),
        Animated.timing(dotAnim, {
          toValue: 0.3,
          duration: 600,
          useNativeDriver: true,
        }),
      ]),
    )

    animation.start()

    return () => {
      animation.stop()
    }
  }, [delay])

  return (
    <Animated.View
      style={[
        styles.dot,
        {
          backgroundColor: color,
          opacity: dotAnim,
          transform: [
            {
              scale: dotAnim,
            },
          ],
        },
      ]}
    />
  )
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    position: "relative",
    minHeight: height,
    paddingHorizontal: 20,
  },
  backgroundElements: {
    position: "absolute",
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    overflow: "hidden",
  },
  decorativeCircle1: {
    position: "absolute",
    top: height * 0.1,
    right: -width * 0.2,
    width: width * 0.6,
    height: width * 0.6,
    borderRadius: width * 0.3,
    backgroundColor: "rgba(99, 102, 241, 0.08)",
  },
  decorativeCircle2: {
    position: "absolute",
    bottom: height * 0.2,
    left: -width * 0.3,
    width: width * 0.8,
    height: width * 0.8,
    borderRadius: width * 0.4,
    backgroundColor: "rgba(245, 158, 11, 0.06)",
  },
  decorativeCircle3: {
    position: "absolute",
    top: height * 0.4,
    left: width * 0.6,
    width: width * 0.4,
    height: width * 0.4,
    borderRadius: width * 0.2,
    backgroundColor: "rgba(139, 92, 246, 0.07)",
  },
  floatingCoin1: {
    position: "absolute",
    top: height * 0.25,
    left: width * 0.15,
    zIndex: 2,
  },
  floatingCoin2: {
    position: "absolute",
    bottom: height * 0.3,
    right: width * 0.2,
    zIndex: 2,
  },
  coinGradient: {
    width: 40,
    height: 40,
    borderRadius: 20,
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.15,
    shadowRadius: 8,
    elevation: 5,
  },
  coinText: {
    fontSize: 20,
    fontWeight: "bold",
    color: "white",
    textShadowColor: "rgba(0, 0, 0, 0.2)",
    textShadowOffset: { width: 1, height: 1 },
    textShadowRadius: 2,
  },
  contentContainer: {
    alignItems: "center",
    justifyContent: "center",
    zIndex: 1,
  },
  animationContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 24,
  },
  animationBackground: {
    alignItems: "center",
    justifyContent: "center",
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 8 },
    shadowOpacity: 0.15,
    shadowRadius: 20,
    elevation: 8,
  },
  animationInnerCircle: {
    alignItems: "center",
    justifyContent: "center",
  },
  messageContainer: {
    alignItems: "center",
    justifyContent: "center",
    paddingHorizontal: 20,
    width: "100%",
    maxWidth: 400,
  },
  messageCard: {
    width: "100%",
    borderRadius: 16,
    padding: 4,
    shadowColor: "#6366F1",
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.1,
    shadowRadius: 12,
    elevation: 4,
  },
  messageContent: {
    backgroundColor: "rgba(255, 255, 255, 0.8)",
    borderRadius: 14,
    paddingVertical: 16,
    paddingHorizontal: 20,
    alignItems: "center",
  },
  message: {
    color: "#374151",
    fontWeight: "600",
    textAlign: "center",
    letterSpacing: isIOS ? -0.2 : 0,
    marginBottom: 16,
    lineHeight: isIOS ? 24 : 22,
  },
  dotsContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "center",
    gap: 8,
  },
  dot: {
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  bottomDecoration: {
    position: "absolute",
    bottom: 100,
    left: 0,
    right: 0,
    alignItems: "center",
    zIndex: 1,
  },
  decorativeLine: {
    width: 80,
    height: 4,
    borderRadius: 2,
  },
  tipContainer: {
    position: "absolute",
    bottom: 40,
    left: 20,
    right: 20,
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "rgba(255, 255, 255, 0.9)",
    borderRadius: 12,
    padding: 12,
    shadowColor: "#000",
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  tipIconContainer: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: "rgba(245, 158, 11, 0.1)",
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  tipText: {
    flex: 1,
    fontSize: 12,
    color: "#6B7280",
    lineHeight: 16,
  },
})

export default Loading
