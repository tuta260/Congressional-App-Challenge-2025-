import React from "react"
import { useState, useRef, useEffect, useCallback } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  Dimensions,
  StatusBar,
  Animated,
  FlatList,
  SafeAreaView,
  Platform,
} from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { router } from "expo-router"

const { width, height } = Dimensions.get("window")
const isIOS = Platform.OS === "ios"
const isTablet = width >= 768

const AnimatedLinearGradient = Animated.createAnimatedComponent(LinearGradient)
const AnimatedFlatList = Animated.createAnimatedComponent(FlatList)

const OnboardingScreen = () => {
  const [currentIndex, setCurrentIndex] = useState(0)
  const flatListRef = useRef(null)
  const scrollX = useRef(new Animated.Value(0)).current
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const buttonScaleAnim = useRef(new Animated.Value(1)).current
  const floatingAnim = useRef(new Animated.Value(0)).current

  const onboardingData = [
    {
      id: "1",
      title: "Welcome to\nCoin Curious! 🚀",
      description: "Join us on an exciting journey to become a money master! Learn cool financial tricks that will help you save and spend wisely.",
      icon: "rocket",
      emoji: "🚀",
      color: ["#FF9A8B", "#A8E6CF"],
      accentColor: "#FF6B95",
      bgEmojis: ["💰", "🎯", "⭐"],
    },
    {
      id: "2",
      title: "Play & Learn\nMoney Games! 🎮",
      description: "Discover awesome games that teach you about saving, spending, and earning money. Learning has never been this fun!",
      icon: "game-controller",
      emoji: "🎮",
      color: ["#A8E6CF", "#FFD93D"],
      accentColor: "#10B981",
      bgEmojis: ["🎲", "🏆", "🎪"],
    },
    {
      id: "3",
      title: "Watch Your\nMoney Grow! 📈",
      description: "See your savings grow like a magic tree! Track your progress and celebrate every milestone on your money journey.",
      icon: "trending-up",
      emoji: "📈",
      color: ["#FFD93D", "#FF9A8B"],
      accentColor: "#F59E0B",
      bgEmojis: ["🌱", "🌳", "💎"],
    },
    {
      id: "4",
      title: "Become a\nMoney Hero! 🦸‍♀️",
      description: "Join thousands of kids who are already money heroes! Share tips, earn badges, and help friends learn too.",
      icon: "people",
      emoji: "🦸‍♀️",
      color: ["#A8E6CF", "#C2E9FB"],
      accentColor: "#6366F1",
      bgEmojis: ["🏅", "👑", "🌟"],
    },
  ]

  useEffect(() => {
    // Entrance animation
    Animated.parallel([
      Animated.timing(fadeAnim, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(slideAnim, {
        toValue: 0,
        friction: 8,
        tension: 40,
        useNativeDriver: true,
      }),
    ]).start()

    // Floating animation for background elements
    Animated.loop(
      Animated.sequence([
        Animated.timing(floatingAnim, {
          toValue: 1,
          duration: 3000,
          useNativeDriver: true,
        }),
        Animated.timing(floatingAnim, {
          toValue: 0,
          duration: 3000,
          useNativeDriver: true,
        }),
      ])
    ).start()
  }, [])

  const handleNext = useCallback(() => {
    // Button press animation
    Animated.sequence([
      Animated.timing(buttonScaleAnim, {
        toValue: 0.95,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(buttonScaleAnim, {
        toValue: 1,
        duration: 100,
        useNativeDriver: true,
      }),
    ]).start()

    if (currentIndex < onboardingData.length - 1) {
      flatListRef.current?.scrollToIndex({
        index: currentIndex + 1,
        animated: true,
      })
    } else {
      router.push("login")
    }
  }, [currentIndex])

  const handleSkip = useCallback(() => {
    router.push("login")
  }, [])

  const handleScroll = Animated.event([{ nativeEvent: { contentOffset: { x: scrollX } } }], {
    useNativeDriver: false,
  })

  const handleMomentumScrollEnd = useCallback((event) => {
    const newIndex = Math.round(event.nativeEvent.contentOffset.x / width)
    setCurrentIndex(newIndex)
  }, [])

  const renderFloatingEmojis = (emojis) => {
    const translateY = floatingAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -10],
    })

    return emojis.map((emoji, index) => (
      <Animated.Text
        key={index}
        style={{
          position: 'absolute',
          fontSize: isTablet ? 32 : 24,
          opacity: 0.3,
          transform: [{ translateY }],
          top: (index + 1) * (height * 0.15),
          left: index % 2 === 0 ? width * 0.1 : width * 0.8,
        }}
      >
        {emoji}
      </Animated.Text>
    ))
  }

  const renderItem = ({ item, index }) => {
    const inputRange = [(index - 1) * width, index * width, (index + 1) * width]

    const scale = scrollX.interpolate({
      inputRange,
      outputRange: [0.8, 1, 0.8],
      extrapolate: "clamp",
    })

    const opacity = scrollX.interpolate({
      inputRange,
      outputRange: [0.3, 1, 0.3],
      extrapolate: "clamp",
    })

    return (
      <Animated.View
        style={{
          width,
          paddingHorizontal: isTablet ? 48 : 32,
          alignItems: "center",
          justifyContent: "center",
          paddingTop: height * 0.1,
          opacity,
          transform: [{ scale }],
        }}
      >
        {/* Floating Background Emojis */}
        {renderFloatingEmojis(item.bgEmojis)}

        {/* Icon Container with Fun Design */}
        <View
          style={{
            marginBottom: isTablet ? 80 : 60,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <LinearGradient
            colors={item.color}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={{
              width: isTablet ? 180 : 160,
              height: isTablet ? 180 : 160,
              borderRadius: isTablet ? 40 : 35,
              alignItems: "center",
              justifyContent: "center",
              ...(isIOS && {
                shadowColor: item.accentColor,
                shadowOffset: { width: 0, height: 12 },
                shadowOpacity: 0.4,
                shadowRadius: 24,
              }),
              elevation: isIOS ? 0 : 12,
            }}
          >
            {/* Inner glow effect */}
            <View
              style={{
                width: isTablet ? 160 : 140,
                height: isTablet ? 160 : 140,
                borderRadius: isTablet ? 35 : 30,
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                alignItems: "center",
                justifyContent: "center",
                borderWidth: 2,
                borderColor: "rgba(255, 255, 255, 0.3)",
              }}
            >
              <Ionicons name={item.icon} size={isTablet ? 80 : 70} color="white" />
              <Text style={{ fontSize: isTablet ? 40 : 32, marginTop: 8 }}>
                {item.emoji}
              </Text>
            </View>
          </LinearGradient>

          {/* Fun decorative elements */}
          <View
            style={{
              position: "absolute",
              top: -15,
              right: -15,
              width: isTablet ? 32 : 28,
              height: isTablet ? 32 : 28,
              borderRadius: isTablet ? 16 : 14,
              backgroundColor: item.accentColor,
              opacity: 0.9,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: isTablet ? 16 : 14 }}>⭐</Text>
          </View>
          
          <View
            style={{
              position: "absolute",
              bottom: -12,
              left: -12,
              width: isTablet ? 24 : 20,
              height: isTablet ? 24 : 20,
              borderRadius: isTablet ? 12 : 10,
              backgroundColor: item.accentColor,
              opacity: 0.7,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: isTablet ? 12 : 10 }}>💫</Text>
          </View>

          <View
            style={{
              position: "absolute",
              top: isTablet ? 40 : 30,
              left: -20,
              width: isTablet ? 20 : 16,
              height: isTablet ? 20 : 16,
              borderRadius: isTablet ? 10 : 8,
              backgroundColor: item.accentColor,
              opacity: 0.6,
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Text style={{ fontSize: isTablet ? 10 : 8 }}>✨</Text>
          </View>
        </View>

        {/* Title with Kid-Friendly Styling */}
        <Text
          style={{
            fontSize: isTablet ? 38 : 32,
            fontWeight: isIOS ? "800" : "bold",
            textAlign: "center",
            marginBottom: isTablet ? 24 : 20,
            color: "#1F2937",
            letterSpacing: isIOS ? -0.8 : 0,
            lineHeight: isTablet ? 44 : 38,
            textShadowColor: 'rgba(0, 0, 0, 0.1)',
            textShadowOffset: { width: 1, height: 1 },
            textShadowRadius: 2,
          }}
        >
          {item.title}
        </Text>

        {/* Description with Better Readability */}
        <Text
          style={{
            fontSize: isTablet ? 20 : 18,
            textAlign: "center",
            color: "#4B5563",
            paddingHorizontal: isTablet ? 40 : 20,
            lineHeight: isTablet ? 30 : 26,
            letterSpacing: isIOS ? -0.2 : 0,
            fontWeight: isIOS ? "500" : "normal",
          }}
        >
          {item.description}
        </Text>
      </Animated.View>
    )
  }

  const renderDotIndicators = () => {
    return (
      <View
        style={{
          flexDirection: "row",
          justifyContent: "center",
          alignItems: "center",
          marginBottom: isTablet ? 40 : 32,
          height: 24,
        }}
      >
        {onboardingData.map((_, index) => {
          const inputRange = [(index - 1) * width, index * width, (index + 1) * width]

          const dotWidth = scrollX.interpolate({
            inputRange,
            outputRange: [12, 32, 12],
            extrapolate: "clamp",
          })

          const opacity = scrollX.interpolate({
            inputRange,
            outputRange: [0.4, 1, 0.4],
            extrapolate: "clamp",
          })

          return (
            <Animated.View
              key={index}
              style={{
                height: 12,
                borderRadius: 6,
                backgroundColor: onboardingData[currentIndex].accentColor,
                marginHorizontal: 6,
                width: dotWidth,
                opacity,
                shadowColor: onboardingData[currentIndex].accentColor,
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.3,
                shadowRadius: 4,
                elevation: 3,
              }}
            />
          )
        })}
      </View>
    )
  }

  return (
    <LinearGradient
      colors={['#F8FAFF', '#F0F4FF']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFF" />

        {/* Header with Skip Button */}
        <Animated.View
          style={{
            paddingHorizontal: isTablet ? 32 : 24,
            paddingTop: isIOS ? 12 : 20,
            paddingBottom: 16,
            alignItems: "flex-end",
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          <TouchableOpacity
            onPress={handleSkip}
            activeOpacity={isIOS ? 0.6 : 0.7}
            style={{
              paddingHorizontal: 20,
              paddingVertical: 10,
              borderRadius: 25,
              backgroundColor: "rgba(255, 255, 255, 0.8)",
              borderWidth: 1,
              borderColor: "rgba(107, 114, 128, 0.2)",
              shadowColor: '#000',
              shadowOffset: { width: 0, height: 2 },
              shadowOpacity: 0.1,
              shadowRadius: 4,
              elevation: 2,
            }}
            hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
          >
            <Text
              style={{
                color: "#6B7280",
                fontSize: isTablet ? 18 : 16,
                fontWeight: isIOS ? "600" : "500",
              }}
            >
              Skip
            </Text>
          </TouchableOpacity>
        </Animated.View>

        {/* Onboarding Slides */}
        <Animated.View
          style={{
            flex: 1,
            opacity: fadeAnim,
          }}
        >
          <AnimatedFlatList
            ref={flatListRef}
            data={onboardingData}
            renderItem={renderItem}
            keyExtractor={(item) => item.id}
            horizontal
            pagingEnabled
            showsHorizontalScrollIndicator={false}
            onScroll={handleScroll}
            onMomentumScrollEnd={handleMomentumScrollEnd}
            scrollEventThrottle={16}
            bounces={isIOS}
            decelerationRate={isIOS ? "normal" : 0.98}
          />
        </Animated.View>

        {/* Bottom Navigation */}
        <Animated.View
          style={{
            paddingHorizontal: isTablet ? 32 : 24,
            paddingBottom: isIOS ? 40 : 32,
            opacity: fadeAnim,
            transform: [{ translateY: slideAnim }],
          }}
        >
          {renderDotIndicators()}

          {/* Continue/Get Started Button */}
          <Animated.View
            style={{
              borderRadius: isTablet ? 20 : 18,
              overflow: "hidden",
              transform: [{ scale: buttonScaleAnim }],
              ...(isIOS && {
                shadowColor: onboardingData[currentIndex].accentColor,
                shadowOffset: { width: 0, height: 8 },
                shadowOpacity: 0.3,
                shadowRadius: 20,
              }),
              elevation: isIOS ? 0 : 8,
            }}
          >
            <TouchableOpacity onPress={handleNext} activeOpacity={isIOS ? 0.8 : 0.9}>
              <LinearGradient
                colors={onboardingData[currentIndex].color}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  paddingVertical: isTablet ? 22 : 20,
                  borderRadius: isTablet ? 20 : 18,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <View
                  style={{
                    flexDirection: "row",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Text
                    style={{
                      color: "white",
                      fontSize: isTablet ? 20 : 18,
                      fontWeight: isIOS ? "700" : "bold",
                      letterSpacing: isIOS ? 0.3 : 0,
                      textShadowColor: 'rgba(0, 0, 0, 0.2)',
                      textShadowOffset: { width: 1, height: 1 },
                      textShadowRadius: 2,
                    }}
                  >
                    {currentIndex === onboardingData.length - 1 ? "Start My Adventure! 🚀" : "Next Adventure! ➡️"}
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
          </Animated.View>

          {/* Progress Text with Fun Styling */}
          <View className="flex-row items-center justify-center mt-4">
            <View className="bg-white rounded-full px-4 py-2 shadow-sm">
              <Text
                style={{
                  textAlign: "center",
                  color: onboardingData[currentIndex].accentColor,
                  fontSize: isTablet ? 16 : 14,
                  fontWeight: isIOS ? "600" : "500",
                  letterSpacing: isIOS ? 0.2 : 0,
                }}
              >
                Adventure {currentIndex + 1} of {onboardingData.length} 🗺️
              </Text>
            </View>
          </View>
        </Animated.View>
      </SafeAreaView>
    </LinearGradient>
  )
}

export default OnboardingScreen