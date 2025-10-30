import React,{ useState, useEffect } from "react"
import { View, Text, TouchableOpacity, ScrollView, StatusBar, FlatList, Dimensions, Platform } from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { router } from "expo-router"
import { onAuthStateChanged } from "firebase/auth"
import { collection, doc, getDoc, getDocs } from "firebase/firestore"
import { auth, db } from "../utils/firebaseConfig"
import Loading from "../components/Loading"
import { LinearGradient } from "expo-linear-gradient"

const Dashboard = () => {
  const [resources, setResources] = useState({
    common: [],
    roleSpecific: [],
  })

  const [userData, setUserData] = useState(null)
  const [loading, setLoading] = useState(true)
  const { width } = Dimensions.get("window")
  const isTablet = width >= 768

  // Category icons and colors mapping
  const categoryIcons = {
    Saving: { icon: "wallet", color: ["#A7F3D0", "#059669"] },
    Spending: { icon: "card", color: ["#BFDBFE", "#3B82F6"] },
    Investing: { icon: "trending-up", color: ["#FDE68A", "#D97706"] },
    Budgeting: { icon: "calculator", color: ["#DDD6FE", "#7C3AED"] },
    default: { icon: "book", color: ["#FCA5A5", "#DC2626"] },
  }

  // Get icon and color based on category
  const getCategoryStyle = (category) => {
    const categoryLower = category?.toLowerCase() || ""

    for (const [key, value] of Object.entries(categoryIcons)) {
      if (categoryLower.includes(key.toLowerCase())) {
        return value
      }
    }
    return categoryIcons.default
  }

  useEffect(() => {
    const fetchResources = async (role) => {
      try {
        // Fetch common resources
        const commonSnapshot = await getDocs(collection(db, "commonResources"))
        const commonResources = commonSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        // Fetch role-specific resources
        const roleCollection = role === "teacher" ? "teacherResources" : "studentResources"
        const roleSnapshot = await getDocs(collection(db, roleCollection))
        const roleResources = roleSnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }))

        setResources({
          common: commonResources,
          roleSpecific: roleResources,
        })
      } catch (error) {
        console.error("Error fetching resources:", error)
      }
    }

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        try {
          const userDoc = await getDoc(doc(db, "userInfo", user.uid))
          if (userDoc.exists()) {
            const userData = userDoc.data()
            setUserData(userData)
            await fetchResources(userData.role)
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

  const renderActivityItem = ({ item }) => {
    const categoryStyle = getCategoryStyle(item.category)

    return (
      <TouchableOpacity
        onPress={() =>
          router.push({
            pathname: "/(auth)/GenericWebView",
            params: {
              url: item?.link,
              title: item?.title,
            },
          })
        }
        style={{
          marginBottom: 16,
          // iOS specific shadow fix
          ...(Platform.OS === "ios"
            ? {
                shadowColor: categoryStyle.color[1],
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.15,
                shadowRadius: 8,
              }
            : {
                elevation: 4,
              }),
        }}
      >
        <LinearGradient
          colors={["#FFFFFF", "#F9FAFB"]}
          style={{
            borderRadius: 16,
            padding: 16,
            borderWidth: 1,
            borderColor: "#F3F4F6",
          }}
        >
          <View style={{ flexDirection: "row", alignItems: "center" }}>
            <LinearGradient
              colors={categoryStyle.color}
              style={{
                width: 56,
                height: 56,
                borderRadius: 12,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 16,
              }}
            >
              <Ionicons name={categoryStyle.icon} size={28} color="#FFFFFF" />
            </LinearGradient>

            <View style={{ flex: 1 }}>
              <Text
                style={{
                  color: "#111827",
                  fontWeight: "bold",
                  marginBottom: 4,
                  fontSize: isTablet ? 18 : 16,
                }}
                numberOfLines={1}
              >
                {item.title}
              </Text>

              <View style={{ flexDirection: "row", alignItems: "center" }}>
                <View
                  style={{
                    backgroundColor: "#F3F4F6",
                    borderRadius: 999,
                    paddingHorizontal: 8,
                    paddingVertical: 4,
                    marginRight: 8,
                  }}
                >
                  <Text style={{ fontSize: 12, fontWeight: "500", color: "#4B5563" }}>{item.category}</Text>
                </View>

                <View style={{ flexDirection: "row", alignItems: "center" }}>
                  <Ionicons name="time-outline" size={12} color="#9CA3AF" />
                  <Text style={{ fontSize: 12, color: "#6B7280", marginLeft: 4 }}>{item.time}</Text>
                </View>
              </View>
            </View>

            <View
              style={{
                backgroundColor: "#EEF2FF",
                width: 32,
                height: 32,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="chevron-forward" size={18} color="#6366F1" />
            </View>
          </View>
        </LinearGradient>
      </TouchableOpacity>
    )
  }

  const renderSectionHeader = (title, count, viewAllAction) => (
    <View
      style={{
        flexDirection: "row",
        alignItems: "center",
        justifyContent: "space-between",
        marginBottom: 16,
      }}
    >
      <View style={{ flexDirection: "row", alignItems: "center" }}>
        <LinearGradient
          colors={["#6366F1", "#8B5CF6"]}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            alignItems: "center",
            justifyContent: "center",
            marginRight: 8,
          }}
        >
          <Text style={{ color: "white", fontWeight: "bold" }}>{count}</Text>
        </LinearGradient>
        <Text
          style={{
            fontWeight: "bold",
            color: "#1F2937",
            fontSize: isTablet ? 20 : 18,
          }}
        >
          {title}
        </Text>
      </View>
    </View>
  )

  if (loading) {
    return (
      <LinearGradient
        colors={["#F8FAFF", "#F0F4FF"]}
        style={{
          flex: 1,
          justifyContent: "center",
          alignItems: "center",
        }}
      >
        <Loading message="Loading your adventure..." size={100} />
      </LinearGradient>
    )
  }

  return (
    <LinearGradient colors={["#F8FAFF", "#F0F4FF"]} style={{ flex: 1 }}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        style={{ flex: 1 }}
        contentContainerStyle={{ padding: isTablet ? 24 : 16 }}
        showsVerticalScrollIndicator={false}
      >
        {/* Welcome Header */}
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
                  shadowOffset: { width: 0, height: 6 },
                  shadowOpacity: 0.25,
                  shadowRadius: 12,
                }
              : {
                  elevation: 8,
                }),
          }}
        >
          <View style={{ flexDirection: "row", justifyContent: "space-between", alignItems: "center" }}>
            <View>
              <Text
                style={{
                  color: "white",
                  fontWeight: "bold",
                  marginBottom: 4,
                  fontSize: isTablet ? 28 : 24,
                }}
              >
                Hi, {userData?.name?.split(" ")[0] || "Explorer"}! 👋
              </Text>
              <Text
                style={{
                  color: "#E0E7FF",
                  fontSize: isTablet ? 16 : 14,
                }}
              >
                Ready to learn about money today?
              </Text>
            </View>

            <View
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                padding: 8,
                borderRadius: 999,
              }}
            >
              <Ionicons name="person" size={isTablet ? 32 : 24} color="#FFFFFF" />
            </View>
          </View>

          {/* Stats Cards */}
          <View style={{ flexDirection: "row", justifyContent: "space-between", marginTop: 24 }}>
            <LinearGradient
              colors={["rgba(255,255,255,0.2)", "rgba(255,255,255,0.1)"]}
              style={{
                width: "48%",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <Text style={{ color: "white", fontWeight: "500" }}>Resources</Text>
                <View
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons name="book" size={16} color="#FFFFFF" />
                </View>
              </View>
              <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>{resources?.common?.length || 0}</Text>
              <Text style={{ color: "#E0E7FF", fontSize: 12, marginTop: 4 }}>For everyone</Text>
            </LinearGradient>

            <LinearGradient
              colors={["rgba(255,255,255,0.2)", "rgba(255,255,255,0.1)"]}
              style={{
                width: "48%",
                borderRadius: 12,
                padding: 16,
              }}
            >
              <View
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  justifyContent: "space-between",
                  marginBottom: 8,
                }}
              >
                <Text style={{ color: "white", fontWeight: "500" }}>Special</Text>
                <View
                  style={{
                    backgroundColor: "rgba(255, 255, 255, 0.2)",
                    width: 32,
                    height: 32,
                    borderRadius: 16,
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <Ionicons name="star" size={16} color="#FFFFFF" />
                </View>
              </View>
              <Text style={{ color: "white", fontSize: 24, fontWeight: "bold" }}>
                {resources?.roleSpecific?.length || 0}
              </Text>
              <Text
                style={{
                  color: "#E0E7FF",
                  fontSize: 12,
                  marginTop: 4,
                  textTransform: "capitalize",
                }}
              >
                For {userData?.role || "you"}
              </Text>
            </LinearGradient>
          </View>
        </LinearGradient>

        {/* Common Resources */}
        <View style={{ marginBottom: 24 }}>
          {renderSectionHeader("Learning Resources", resources?.common?.length || 0, () => router.push("/activity"))}

          {resources?.common?.length > 0 ? (
            <FlatList
              data={resources?.common}
              renderItem={renderActivityItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 24,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="book" size={40} color="#D1D5DB" />
              <Text style={{ color: "#9CA3AF", marginTop: 8 }}>No resources yet</Text>
            </View>
          )}
        </View>

        {/* Role-specific Resources */}
        <View style={{ marginBottom: 24 }}>
          {renderSectionHeader(
            `${userData?.role === "teacher" ? "Teacher" : "Student"} Resources`,
            resources?.roleSpecific?.length || 0,
            () => router.push("/activity"),
          )}

          {resources?.roleSpecific?.length > 0 ? (
            <FlatList
              data={resources?.roleSpecific}
              renderItem={renderActivityItem}
              keyExtractor={(item) => item.id}
              scrollEnabled={false}
            />
          ) : (
            <View
              style={{
                backgroundColor: "white",
                borderRadius: 16,
                padding: 24,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Ionicons name="star" size={40} color="#D1D5DB" />
              <Text style={{ color: "#9CA3AF", marginTop: 8 }}>No special resources yet</Text>
            </View>
          )}
        </View>

        {/* Fun Fact Card */}
        <LinearGradient
          colors={["#F59E0B", "#F97316"]}
          style={{
            borderRadius: 24,
            padding: 24,
            marginBottom: 48,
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
          <View style={{ flexDirection: "row", alignItems: "center", marginBottom: 12 }}>
            <View
              style={{
                backgroundColor: "rgba(255, 255, 255, 0.2)",
                width: 40,
                height: 40,
                borderRadius: 20,
                alignItems: "center",
                justifyContent: "center",
                marginRight: 12,
              }}
            >
              <Ionicons name="bulb" size={20} color="#FFFFFF" />
            </View>
            <Text style={{ color: "white", fontWeight: "bold", fontSize: isTablet ? 18 : 16 }}>Fun Money Fact</Text>
          </View>

          <Text
            style={{
              color: "white",
              lineHeight: 24,
              fontSize: isTablet ? 15 : 14,
            }}
          >
            Did you know? If you save $1 every day, you'll have $365 in a year! That's enough to buy a new bike or
            gaming console! 💰
          </Text>
        </LinearGradient>

        <View style={{ height: 20 }} />
      </ScrollView>
    </LinearGradient>
  )
}

export default Dashboard
