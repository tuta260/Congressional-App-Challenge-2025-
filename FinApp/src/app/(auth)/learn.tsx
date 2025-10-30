import  React,{ View, Text, ScrollView, Dimensions, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { useSafeAreaInsets } from "react-native-safe-area-context"
import { LinearGradient } from "expo-linear-gradient"

const Learn = () => {
  const insets = useSafeAreaInsets()
  const { width } = Dimensions.get("window")

  // Determine if we're on iPad or larger screen
  const isTablet = width >= 768
  const isLargeTablet = width >= 1024

  // Dynamic sizing based on screen size
  const containerPadding = isTablet ? 48 : 24
  const iconSize = isTablet ? 100 : 70
  const iconContainerSize = isTablet ? 180 : 136
  const maxContentWidth = isLargeTablet ? 800 : isTablet ? 600 : 400

  const LearningCard = ({ icon, title, description, gradientColors, comingSoon = false }) => (
    <LinearGradient
      colors={gradientColors}
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 1 }}
      style={{
        borderRadius: 24,
        padding: 24,
        marginBottom: 16,
        width: "100%",
        shadowColor: "#000",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.1,
        shadowRadius: 8,
        elevation: 4,
        // iOS specific shadow fix
        ...(Platform.OS === "ios" && {
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 2 },
          shadowOpacity: 0.1,
          shadowRadius: 4,
        }),
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
        <Text style={{ fontSize: 32, marginRight: 16 }}>{icon}</Text>
        <View style={{ flex: 1 }}>
          <Text
            style={{
              color: "#1F2937",
              fontWeight: "bold",
              fontSize: isTablet ? 22 : 18,
            }}
          >
            {title}
          </Text>
          {comingSoon && (
            <View
              style={{
                backgroundColor: "#8B5CF6",
                borderRadius: 999,
                paddingHorizontal: 12,
                paddingVertical: 4,
                marginTop: 4,
                alignSelf: "flex-start",
              }}
            >
              <Text style={{ color: "white", fontSize: 12, fontWeight: "bold" }}>Coming Soon!</Text>
            </View>
          )}
        </View>
      </View>
      <Text
        style={{
          color: "#4B5563",
          fontWeight: "500",
          lineHeight: 24,
          fontSize: isTablet ? 16 : 14,
        }}
      >
        {description}
      </Text>
    </LinearGradient>
  )

  return (
    <LinearGradient
      colors={["#F8FAFF", "#F0F4FF"]}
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
          paddingVertical: isTablet ? 20 : 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {/* Header with Subtle Gradient */}
        <LinearGradient
          colors={["#6366F1", "#8B5CF6"]}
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
                  shadowColor: "#6366F1",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                }
              : {
                  elevation: 6,
                }),
          }}
        >
          <Text
            style={{
              fontSize: isTablet ? 36 : 28,
              fontWeight: "bold",
              color: "white",
              textShadowColor: "rgba(0, 0, 0, 0.1)",
              textShadowOffset: { width: 1, height: 1 },
              textShadowRadius: 2,
            }}
          >
            📚 Learning Adventure
          </Text>
          <Text
            style={{
              fontSize: isTablet ? 18 : 14,
              color: "#E0E7FF",
              marginTop: 4,
              fontWeight: "500",
            }}
          >
            Become a money master! 🎓
          </Text>
        </LinearGradient>

        <View style={{ maxWidth: maxContentWidth, width: "100%" }}>
          {/* Hero Section */}
          <View style={{ alignItems: "center", marginBottom: 32 }}>
            {/* Icon Container with Better Contrast */}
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
                      shadowColor: "#6366F1",
                      shadowOffset: { width: 0, height: 6 },
                      shadowOpacity: 0.2,
                      shadowRadius: 12,
                    }
                  : {
                      elevation: 8,
                    }),
              }}
            >
              <LinearGradient
                colors={["#6366F1", "#8B5CF6"]}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  width: "100%",
                  height: "100%",
                  borderRadius: iconContainerSize / 2,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Ionicons name="school" size={iconSize} color="#FFFFFF" />
                <Text style={{ fontSize: isTablet ? 32 : 24, marginTop: 5 }}>🌟</Text>
              </LinearGradient>
            </View>

            {/* Title with Better Contrast */}
            <Text
              style={{
                fontWeight: "bold",
                textAlign: "center",
                marginBottom: 12,
                color: "#1F2937",
                fontSize: isTablet ? 42 : 32,
                lineHeight: isTablet ? 50 : 38,
              }}
            >
              Get Ready to Learn! 🚀
            </Text>

            {/* Description with Good Readability */}
            <Text
              style={{
                textAlign: "center",
                marginBottom: 32,
                fontWeight: "500",
                lineHeight: isTablet ? 28 : 24,
                color: "#4B5563",
                fontSize: isTablet ? 20 : 16,
                maxWidth: isTablet ? 500 : 300,
              }}
            >
              Amazing learning adventures are coming your way! Get ready to become a{" "}
              <Text style={{ fontWeight: "bold", color: "#6366F1" }}>Money Master</Text>! 🎯
            </Text>
          </View>

          {/* Learning Modules Section */}
          <View
            style={{
              backgroundColor: "white",
              borderRadius: 24,
              padding: 24,
              marginBottom: 24,
              // iOS specific shadow fix
              ...(Platform.OS === "ios"
                ? {
                    shadowColor: "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.08,
                    shadowRadius: 12,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
                  }
                : {
                    elevation: 4,
                    borderWidth: 1,
                    borderColor: "#E5E7EB",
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
                  fontWeight: "bold",
                  textAlign: "center",
                  color: "#1F2937",
                  fontSize: isTablet ? 24 : 20,
                }}
              >
                🎉 Learning Modules Coming Soon!
              </Text>
            </View>

            {/* Learning Cards with Subtle Gradients */}
            <LearningCard
              icon="💰"
              title="Money Basics"
              description="Learn what money is, where it comes from, and why it's important in our daily lives!"
              gradientColors={["#FEF3C7", "#FDE68A"]}
              comingSoon={true}
            />

            <LearningCard
              icon="🏦"
              title="Banking for Kids"
              description="Discover how banks work, what savings accounts are, and how to keep your money safe!"
              gradientColors={["#D1FAE5", "#A7F3D0"]}
              comingSoon={true}
            />

            <LearningCard
              icon="🎯"
              title="Setting Goals"
              description="Learn how to set money goals and create a plan to achieve your dreams!"
              gradientColors={["#FECACA", "#FCA5A5"]}
              comingSoon={true}
            />

            <LearningCard
              icon="🛍️"
              title="Smart Spending"
              description="Understand the difference between needs and wants, and how to make smart choices!"
              gradientColors={["#DBEAFE", "#BFDBFE"]}
              comingSoon={true}
            />
          </View>

          {/* Progress Section with Better Contrast */}
          <LinearGradient
            colors={["#6366F1", "#8B5CF6"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 24,
              padding: 24,
              marginBottom: 24,
              // iOS specific shadow fix
              ...(Platform.OS === "ios"
                ? {
                    shadowColor: "#6366F1",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                  }
                : {
                    elevation: 6,
                  }),
            }}
          >
            <Text
              style={{
                textAlign: "center",
                color: "white",
                fontWeight: "bold",
                marginBottom: 16,
                fontSize: isTablet ? 20 : 18,
                textShadowColor: "rgba(0, 0, 0, 0.1)",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 2,
              }}
            >
              🏆 Your Learning Journey
            </Text>

            <View style={{ flexDirection: "row", justifyContent: "space-around", alignItems: "center" }}>
              <View style={{ alignItems: "center" }}>
                <View
                  style={{
                    backgroundColor: "#FBBF24",
                    borderRadius: 999,
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                    width: isTablet ? 64 : 56,
                    height: isTablet ? 64 : 56,
                    // iOS specific shadow fix
                    ...(Platform.OS === "ios"
                      ? {
                          shadowColor: "#F59E0B",
                          shadowOffset: { width: 0, height: 2 },
                          shadowOpacity: 0.3,
                          shadowRadius: 4,
                        }
                      : {
                          elevation: 3,
                        }),
                  }}
                >
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>🌱</Text>
                </View>
                <Text style={{ color: "white", fontSize: 12, fontWeight: "bold", textAlign: "center" }}>Beginner</Text>
              </View>

              <View style={{ alignItems: "center", opacity: 0.6 }}>
                <View
                  style={{
                    backgroundColor: "#D1D5DB",
                    borderRadius: 999,
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                    width: isTablet ? 64 : 56,
                    height: isTablet ? 64 : 56,
                  }}
                >
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>🌿</Text>
                </View>
                <Text style={{ color: "white", fontSize: 12, fontWeight: "bold", textAlign: "center" }}>Explorer</Text>
              </View>

              <View style={{ alignItems: "center", opacity: 0.6 }}>
                <View
                  style={{
                    backgroundColor: "#D1D5DB",
                    borderRadius: 999,
                    alignItems: "center",
                    justifyContent: "center",
                    marginBottom: 8,
                    width: isTablet ? 64 : 56,
                    height: isTablet ? 64 : 56,
                  }}
                >
                  <Text style={{ fontSize: isTablet ? 28 : 24 }}>🌳</Text>
                </View>
                <Text style={{ color: "white", fontSize: 12, fontWeight: "bold", textAlign: "center" }}>Master</Text>
              </View>
            </View>
          </LinearGradient>

          {/* Encouragement Card with Better Readability */}
          <LinearGradient
            colors={["#F59E0B", "#F97316"]}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 0 }}
            style={{
              borderRadius: 24,
              padding: 16,
              marginBottom: 30,
              // iOS specific shadow fix
              ...(Platform.OS === "ios"
                ? {
                    shadowColor: "#F59E0B",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                  }
                : {
                    elevation: 6,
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
                textShadowColor: "rgba(0, 0, 0, 0.1)",
                textShadowOffset: { width: 1, height: 1 },
                textShadowRadius: 2,
              }}
            >
              🎓 Learning is the best investment you can make! Keep exploring and growing! ⭐
            </Text>
          </LinearGradient>

          <View style={{ height: isTablet ? 48 : 32 }} />
        </View>
      </ScrollView>
    </LinearGradient>
  )
}

export default Learn
