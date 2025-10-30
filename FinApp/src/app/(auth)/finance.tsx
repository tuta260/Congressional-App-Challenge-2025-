import React,{ View, Text, ScrollView, Dimensions, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { LinearGradient } from "expo-linear-gradient"

const FinancialInsights = () => {
  const insets = useSafeAreaInsets()
  const { width, height } = Dimensions.get("window")

  // Determine if we're on iPad or larger screen
  const isTablet = width >= 768
  const isLargeTablet = width >= 1024

  // Dynamic sizing based on screen size
  const containerPadding = isTablet ? 48 : 24
  const iconSize = isTablet ? 100 : 70
  const iconContainerSize = isTablet ? 180 : 136
  const maxContentWidth = isLargeTablet ? 800 : isTablet ? 600 : 400

  const FeatureCard = ({ icon, title, gradientColors, textColor }) => (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
      style={{
        flexDirection: "row",
        alignItems: "center",
        paddingHorizontal: 16,
        paddingVertical: 16,
        borderRadius: 16,
        marginBottom: 12,
        // iOS specific shadow fix
        ...(Platform.OS === "ios"
          ? {
              shadowColor: gradientColors[1],
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.3,
              shadowRadius: 10,
            }
          : {
              elevation: 5,
            }),
      }}
    >
      <Text style={{ fontSize: 24, marginRight: 16 }}>{icon}</Text>
      <Text
        style={{
          fontSize: isTablet ? 18 : 16,
          fontWeight: "bold",
          color: getTextColor(textColor),
          flex: 1,
        }}
      >
        {title}
      </Text>
    </LinearGradient>
  )

  // Helper function to convert text color classes to actual colors
  const getTextColor = (textColor) => {
    const colorMap = {
      "text-green-800": "#166534",
      "text-blue-800": "#1e40af",
      "text-red-800": "#991b1b",
      "text-indigo-800": "#3730a3",
    }
    return colorMap[textColor] || "#1f2937"
  }

  return (
    <LinearGradient
      colors={["#FFD4E5", "#FFF9C4"]}
      start={{ x: 0, y: 0 }}
      end={{ x: 0, y: 1 }}
      style={{
        flex: 1,
        paddingTop: insets.top,
      }}
    >
      {/* Scrollable Content */}
      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{
          alignItems: "center",
          paddingHorizontal: containerPadding,
          paddingVertical: isTablet ? 48 : 32,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Fun Header with Gradient */}
        <LinearGradient
          colors={["#FF9FF3", "#FEC3A6"]}
          start={{ x: 0, y: 0 }}
          end={{ x: 1, y: 0 }}
          style={{
            width: "100%",
            paddingHorizontal: 24,
            paddingVertical: 24,
            borderRadius: 24,
            marginBottom: 32,
            // iOS specific shadow fix
            ...(Platform.OS === "ios"
              ? {
                  shadowColor: "#FF9FF3",
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.3,
                  shadowRadius: 12,
                }
              : {
                  elevation: 8,
                }),
          }}
        >
          <Text
            style={{
              fontSize: isTablet ? 36 : 28,
              fontWeight: "bold",
              color: "white",
              textShadowColor: "rgba(0, 0, 0, 0.2)",
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 3,
            }}
          >
            💰 Money Detective
          </Text>
          <Text
            style={{
              fontSize: isTablet ? 18 : 14,
              color: "white",
              marginTop: 4,
              fontWeight: "500",
            }}
          >
            Discover your money secrets! 🔍
          </Text>
        </LinearGradient>

        <View style={{ maxWidth: maxContentWidth, width: "100%" }}>
          {/* Hero Section */}
          <View style={{ alignItems: "center", marginBottom: 32 }}>
            {/* Fun Icon Container with Gradient */}
            <View
              style={{
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 24,
                width: iconContainerSize,
                height: iconContainerSize,
                borderRadius: iconContainerSize / 2,
                backgroundColor: "white",
                padding: 8,
                // iOS specific shadow fix
                ...(Platform.OS === "ios"
                  ? {
                      shadowColor: "#FF9A8B",
                      shadowOffset: { width: 0, height: 8 },
                      shadowOpacity: 0.4,
                      shadowRadius: 24,
                    }
                  : {
                      elevation: 12,
                    }),
              }}
            >
              <LinearGradient
                colors={["#FF9A8B", "#FF6B95"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  alignItems: "center",
                  justifyContent: "center",
                  width: "100%",
                  height: "100%",
                  borderRadius: iconContainerSize / 2,
                }}
              >
                <Ionicons name="rocket" size={iconSize} color="#FFFFFF" />
                <Text style={{ fontSize: isTablet ? 32 : 24, marginTop: 5 }}>💫</Text>
              </LinearGradient>
            </View>

            {/* Title with Fun Style */}
            <Text
              style={{
                fontSize: isTablet ? 42 : 32,
                lineHeight: isTablet ? 50 : 38,
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 12,
                color: "#FF6B95",
                textShadowColor: "rgba(255, 107, 149, 0.3)",
                textShadowOffset: { width: 2, height: 2 },
                textShadowRadius: 4,
              }}
            >
              Almost Ready! 🚀
            </Text>

            {/* Description with Fun Style */}
            <Text
              style={{
                textAlign: "center",
                marginBottom: 32,
                fontWeight: "500",
                lineHeight: isTablet ? 28 : 24,
                fontSize: isTablet ? 20 : 16,
                maxWidth: isTablet ? 500 : 300,
                color: "#5B5F97",
              }}
            >
              Get ready to become a <Text style={{ fontWeight: "bold", color: "#FF6B95" }}>Money Detective</Text>! We're
              building super cool tools to help you learn about money! 🎯
            </Text>
          </View>

          {/* Features Section with Gradient Background */}
          <LinearGradient
            colors={["#FFFFFF", "#F8F7FF"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 0, y: 1 }}
            style={{
              borderRadius: 24,
              padding: 24,
              marginBottom: 24,
              borderWidth: 2,
              borderColor: "#F0F0FF",
              // iOS specific shadow fix
              ...(Platform.OS === "ios"
                ? {
                    shadowColor: "#5B5F97",
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: 0.15,
                    shadowRadius: 16,
                  }
                : {
                    elevation: 6,
                  }),
            }}
          >
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                marginBottom: 24,
              }}
            >
              <Text
                style={{
                  fontSize: isTablet ? 24 : 20,
                  fontWeight: "bold",
                  textAlign: "center",
                  color: "#5B5F97",
                }}
              >
                🎉 Cool Features Coming Soon!
              </Text>
            </View>

            {/* Feature Grid for larger screens */}
            {isTablet ? (
              <View style={{ flexDirection: "row", flexWrap: "wrap", justifyContent: "space-between" }}>
                <View style={{ width: "48%" }}>
                  <FeatureCard
                    icon="📊"
                    title="Money Tracker Charts"
                    gradientColors={["#A1FFCE", "#FAFFD1"]}
                    textColor="text-green-800"
                  />
                  <FeatureCard
                    icon="🏆"
                    title="Smart Spending Tips"
                    gradientColors={["#FFAFBD", "#FFC3A0"]}
                    textColor="text-red-800"
                  />
                </View>
                <View style={{ width: "48%" }}>
                  <FeatureCard
                    icon="🎯"
                    title="Savings Goal Progress"
                    gradientColors={["#96E6FF", "#AFF1DA"]}
                    textColor="text-blue-800"
                  />
                  <FeatureCard
                    icon="🎮"
                    title="Money Learning Games"
                    gradientColors={["#C2E9FB", "#A1C4FD"]}
                    textColor="text-indigo-800"
                  />
                </View>
              </View>
            ) : (
              <View>
                <FeatureCard
                  icon="📊"
                  title="Money Tracker Charts"
                  gradientColors={["#A1FFCE", "#FAFFD1"]}
                  textColor="text-green-800"
                />
                <FeatureCard
                  icon="🎯"
                  title="Savings Goal Progress"
                  gradientColors={["#96E6FF", "#AFF1DA"]}
                  textColor="text-blue-800"
                />
                <FeatureCard
                  icon="🏆"
                  title="Smart Spending Tips"
                  gradientColors={["#FFAFBD", "#FFC3A0"]}
                  textColor="text-red-800"
                />
                <FeatureCard
                  icon="🎮"
                  title="Money Learning Games"
                  gradientColors={["#C2E9FB", "#A1C4FD"]}
                  textColor="text-indigo-800"
                />
              </View>
            )}
          </LinearGradient>

          {/* Encouragement Card with Fun Gradient */}
          <LinearGradient
            colors={["#FF9A8B", "#FF6B95", "#FF8E53"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 24,
              padding: 24,
              marginBottom: 12,
              // iOS specific shadow fix
              ...(Platform.OS === "ios"
                ? {
                    shadowColor: "#FF6B95",
                    shadowOffset: { width: 0, height: 8 },
                    shadowOpacity: 0.3,
                    shadowRadius: 16,
                  }
                : {
                    elevation: 8,
                  }),
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "white",
                fontWeight: "bold",
                lineHeight: 24,
                fontSize: isTablet ? 18 : 16,
                textShadowColor: "rgba(0, 0, 0, 0.2)",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 2,
              }}
            >
              💡 Keep saving and learning! You're going to be amazing with money! ⭐
            </Text>
          </LinearGradient>

          {/* Extra Fun Element - Floating Coins */}
          <View
            style={{
              flexDirection: "row",
              justifyContent: "center",
              marginTop: 24,
              marginBottom: 16,
            }}
          >
            <View style={{ alignItems: "center", marginHorizontal: 8 }}>
              <LinearGradient
                colors={["#FFD700", "#FFA500"]}
                style={{
                  borderRadius: 24,
                  width: 48,
                  height: 48,
                  alignItems: "center",
                  justifyContent: "center",
                  transform: [{ rotate: "15deg" }],
                }}
              >
                <Text style={{ fontSize: 20 }}>💰</Text>
              </LinearGradient>
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 4,
                  fontWeight: "500",
                  color: "#7C3AED",
                }}
              >
                Save
              </Text>
            </View>
            <View style={{ alignItems: "center", marginHorizontal: 8 }}>
              <LinearGradient
                colors={["#FFD700", "#FFA500"]}
                style={{
                  borderRadius: 24,
                  width: 48,
                  height: 48,
                  alignItems: "center",
                  justifyContent: "center",
                  transform: [{ rotate: "-10deg" }],
                }}
              >
                <Text style={{ fontSize: 20 }}>🧠</Text>
              </LinearGradient>
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 4,
                  fontWeight: "500",
                  color: "#7C3AED",
                }}
              >
                Learn
              </Text>
            </View>
            <View style={{ alignItems: "center", marginHorizontal: 8 }}>
              <LinearGradient
                colors={["#FFD700", "#FFA500"]}
                style={{
                  borderRadius: 24,
                  width: 48,
                  height: 48,
                  alignItems: "center",
                  justifyContent: "center",
                  transform: [{ rotate: "5deg" }],
                }}
              >
                <Text style={{ fontSize: 20 }}>🚀</Text>
              </LinearGradient>
              <Text
                style={{
                  fontSize: 12,
                  marginTop: 4,
                  fontWeight: "500",
                  color: "#7C3AED",
                }}
              >
                Grow
              </Text>
            </View>
          </View>

          <View style={{ height: isTablet ? 48 : 32 }} />
        </View>
      </ScrollView>
    </LinearGradient>
  )
}

export default FinancialInsights
