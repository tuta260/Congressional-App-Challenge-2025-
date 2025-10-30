import React from "react"
import { useRef, useEffect, useState, useCallback, memo } from "react"
import {
  View,
  Text,
  TouchableOpacity,
  TextInput,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  Animated,
  StatusBar,
  ActivityIndicator,
  Image,
  SafeAreaView,
  Dimensions,
} from "react-native"
import { Ionicons } from "@expo/vector-icons"
import { LinearGradient } from "expo-linear-gradient"
import { router } from "expo-router"
import { Picker } from "@react-native-picker/picker"
import { getAuthErrorMessage, registerUser } from "./utils/firebaseConfig"
import Toast from "react-native-simple-toast"

const { width, height } = Dimensions.get("window")
const isIOS = Platform.OS === "ios"
const isTablet = width >= 768

// Memoized input component with kid-friendly design
const FormInput = memo(
  ({
    icon,
    placeholder,
    value,
    onChangeText,
    secureTextEntry,
    isFocused,
    onFocus,
    onBlur,
    keyboardType,
    autoCapitalize,
    textContentType,
    inputRef,
    rightIcon,
    onRightIconPress,
    editable = true,
    returnKeyType,
    onSubmitEditing,
  }:any) => {
  
    return (
      <LinearGradient
        colors={isFocused ? ['#FFFFFF', '#F8FAFF'] : ['#FFFFFF', '#F9FAFB']}
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderRadius: isTablet ? 20 : 18,
          paddingHorizontal: 16,
          height: isTablet ? 64 : 56,
          borderWidth: 2,
          borderColor: isFocused ? "#6366F1" : "rgba(99, 102, 241, 0.1)",
          shadowColor: isFocused ? "#6366F1" : "#000",
          shadowOffset: { width: 0, height: isFocused ? 6 : 2 },
          shadowOpacity: isFocused ? 0.15 : 0.05,
          shadowRadius: isFocused ? 12 : 4,
          elevation: isFocused ? 4 : 2,
        }}
      >
        <LinearGradient
          colors={isFocused ? ['#6366F1', '#8B5CF6'] : ['#E5E7EB', '#D1D5DB']}
          style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}
        >
          <Ionicons name={icon} size={18} color="white" />
        </LinearGradient>
        
        <TextInput
          ref={inputRef}
          style={{
            flex: 1,
            fontSize: isTablet ? 18 : 16,
            color: "#1F2937",
            fontWeight: '500',
          }}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={secureTextEntry}
          autoCapitalize={autoCapitalize || "none"}
          autoCorrect={false}
          textContentType={textContentType}
          value={value}
          onChangeText={onChangeText}
          onFocus={onFocus}
          onBlur={onBlur}
          selectionColor="#6366F1"
          editable={editable}
          keyboardType={keyboardType || "default"}
          returnKeyType={returnKeyType}
          onSubmitEditing={onSubmitEditing}
        />
        {rightIcon && (
          <TouchableOpacity
            onPress={onRightIconPress}
            activeOpacity={0.7}
            hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              backgroundColor: 'rgba(107, 114, 128, 0.1)',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <Ionicons name={rightIcon} size={18} color="#6B7280" />
          </TouchableOpacity>
        )}
      </LinearGradient>
    )
  },
)

// Custom iOS-style picker component with kid-friendly design
const IOSStylePicker = memo(({ selectedValue, onValueChange, enabled, isFocused }:any) => {
  const [showPicker, setShowPicker] = useState(false)

  const handlePress = useCallback(() => {
    if (enabled) {
      setShowPicker(true)
    }
  }, [enabled])

  const handleValueChange = useCallback(
    (value) => {
      onValueChange(value)
      setShowPicker(false)
    },
    [onValueChange],
  )

  const getDisplayText = () => {
    switch (selectedValue) {
      case "student":
        return "🎓 Student"
      case "teacher":
        return "👩‍🏫 Teacher"
      default:
        return "Choose your adventure role! 🚀"
    }
  }

  return (
    <>
      <TouchableOpacity
        onPress={handlePress}
        activeOpacity={0.7}
      >
        <LinearGradient
          colors={isFocused ? ['#FFFFFF', '#F8FAFF'] : ['#FFFFFF', '#F9FAFB']}
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderRadius: isTablet ? 20 : 18,
            paddingHorizontal: 16,
            height: isTablet ? 64 : 56,
            borderWidth: 2,
            borderColor: isFocused ? "#6366F1" : "rgba(99, 102, 241, 0.1)",
            shadowColor: isFocused ? "#6366F1" : "#000",
            shadowOffset: { width: 0, height: isFocused ? 6 : 2 },
            shadowOpacity: isFocused ? 0.15 : 0.05,
            shadowRadius: isFocused ? 12 : 4,
            elevation: isFocused ? 4 : 2,
          }}
        >
          <LinearGradient
            colors={isFocused ? ['#6366F1', '#8B5CF6'] : ['#E5E7EB', '#D1D5DB']}
            style={{
              width: 32,
              height: 32,
              borderRadius: 16,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}
          >
            <Ionicons name="briefcase-outline" size={18} color="white" />
          </LinearGradient>
          
          <Text
            style={{
              flex: 1,
              fontSize: isTablet ? 18 : 16,
              color: selectedValue ? "#1F2937" : "#9CA3AF",
              fontWeight: '500',
            }}
          >
            {getDisplayText()}
          </Text>
          
          <View style={{
            width: 32,
            height: 32,
            borderRadius: 16,
            backgroundColor: 'rgba(107, 114, 128, 0.1)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="chevron-down" size={18} color="#6B7280" />
          </View>
        </LinearGradient>
      </TouchableOpacity>

      {showPicker && (
        <View
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: "rgba(0, 0, 0, 0.5)",
            justifyContent: "center",
            alignItems: "center",
            zIndex: 1000,
          }}
        >
          <LinearGradient
            colors={['#FFFFFF', '#F8FAFF']}
            style={{
              borderRadius: 24,
              margin: 20,
              padding: 24,
              width: width - 40,
              maxHeight: height * 0.6,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 12 },
              shadowOpacity: 0.25,
              shadowRadius: 24,
              elevation: 12,
            }}
          >
            <Text
              style={{
                fontSize: isTablet ? 24 : 20,
                fontWeight: "bold",
                color: "#1F2937",
                textAlign: "center",
                marginBottom: 24,
              }}
            >
              Choose Your Role! 🎭
            </Text>

            <TouchableOpacity
              onPress={() => handleValueChange("student")}
              style={{
                marginBottom: 12,
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={selectedValue === "student" ? ['#A7F3D0', '#059669'] : ['#F9FAFB', '#F3F4F6']}
                style={{
                  paddingVertical: 16,
                  paddingHorizontal: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>🎓</Text>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    color: selectedValue === "student" ? "white" : "#374151",
                    fontWeight: selectedValue === "student" ? "bold" : "500",
                  }}
                >
                  Student - Ready to learn!
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => handleValueChange("teacher")}
              style={{
                marginBottom: 24,
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={selectedValue === "teacher" ? ['#BFDBFE', '#3B82F6'] : ['#F9FAFB', '#F3F4F6']}
                style={{
                  paddingVertical: 16,
                  paddingHorizontal: 20,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>👩‍🏫</Text>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    color: selectedValue === "teacher" ? "white" : "#374151",
                    fontWeight: selectedValue === "teacher" ? "bold" : "500",
                  }}
                >
                  Teacher - Ready to guide!
                </Text>
              </LinearGradient>
            </TouchableOpacity>

            <TouchableOpacity
              onPress={() => setShowPicker(false)}
              style={{
                borderRadius: 16,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={['#F3F4F6', '#E5E7EB']}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 20,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: isTablet ? 16 : 15,
                    color: "#6B7280",
                    fontWeight: "500",
                  }}
                >
                  Cancel
                </Text>
              </LinearGradient>
            </TouchableOpacity>
          </LinearGradient>
        </View>
      )}
    </>
  )
})

const Signup = () => {
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const buttonScaleAnim = useRef(new Animated.Value(1)).current
  const shakeAnim = useRef(new Animated.Value(0)).current
  const floatingAnim = useRef(new Animated.Value(0)).current
  const [focusedField, setFocusedField] = useState(null); 
  
  // Form state
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [role, setRole] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [termsAccepted, setTermsAccepted] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [focusedInput, setFocusedInput] = useState(null)

  // Input refs
  const nameRef = useRef(null)
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  useEffect(() => {
    // Start animations when component mounts
    Animated.stagger(100, [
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

    // Floating animation for decorative elements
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

  // Memoized handlers
  const handleNameChange = useCallback((text) => setName(text), [])
  const handleEmailChange = useCallback((text) => setEmail(text), [])
  const handlePasswordChange = useCallback((text) => setPassword(text), [])
  const handleRoleChange = useCallback((value) => setRole(value), [])

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev)
  }, [])

  const toggleTermsAccepted = useCallback(() => {
    setTermsAccepted((prev) => !prev)
  }, [])

  const handleFocus = useCallback((inputName) => {
    setFocusedInput(inputName)
  }, [])

  const handleBlur = useCallback(() => {
    setFocusedInput(null)
  }, [])

  const animateButton = useCallback(() => {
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
  }, [buttonScaleAnim])

  const animateShake = useCallback(() => {
    Animated.sequence([
      Animated.timing(shakeAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: -10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 10, duration: 100, useNativeDriver: true }),
      Animated.timing(shakeAnim, { toValue: 0, duration: 100, useNativeDriver: true }),
    ]).start()
  }, [shakeAnim])

  const showToast = useCallback((message) => {
    Toast.show(message, Toast.SHORT)
  }, [])

  const handleSignUp = useCallback(async () => {
    // Basic validation
    if (!name.trim()) {
      showToast("Please enter your name")
      animateShake()
      return
    }

    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("Please enter a valid email address")
      animateShake()
      return
    }

    if (!role) {
      showToast("Please select your role")
      animateShake()
      return
    }

    if (!password || password.length < 8) {
      showToast("Password must be at least 8 characters long")
      animateShake()
      return
    }

    if (!termsAccepted) {
      showToast("You must accept the terms and conditions")
      animateShake()
      return
    }

    setIsLoading(true)
    animateButton()

    try {
      const result = await registerUser(email, password, name, role)

      if (result.success) {
        console.log("User registered with ID:", result.userId)
        router.push("login")
      } else {
        showToast(getAuthErrorMessage(result.code))
        animateShake()
      }
    } catch (error) {
      console.error("Signup error:", error)
      showToast("An unexpected error occurred. Please try again.")
      animateShake()
    } finally {
      setIsLoading(false)
    }
  }, [name, email, role, password, termsAccepted, showToast, animateShake, animateButton])

  const handleLogin = useCallback(() => {
    if (!isLoading) {
      router.push("login")
    }
  }, [isLoading])

  // Floating emojis animation
  const renderFloatingEmojis = () => {
    const translateY = floatingAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -15],
    })

    const emojis = ['💰', '🎯', '⭐', '🚀', '🎮', '🏆']
    
    return emojis.map((emoji, index) => (
      <Animated.Text
        key={index}
        style={{
          position: 'absolute',
          fontSize: isTablet ? 32 : 24,
          opacity: 0.2,
          transform: [{ translateY }],
          top: (index + 1) * (height * 0.12),
          left: index % 2 === 0 ? width * 0.05 : width * 0.85,
        }}
      >
        {emoji}
      </Animated.Text>
    ))
  }

  return (
    <LinearGradient
      colors={['#F8FAFF', '#F0F4FF']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <KeyboardAvoidingView
          behavior={isIOS ? "padding" : "height"}
          style={{ flex: 1 }}
          keyboardVerticalOffset={isIOS ? 0 : 0}
        >
          <StatusBar barStyle="dark-content" backgroundColor="#F8FAFF" />

          {/* Floating Background Emojis */}
          {renderFloatingEmojis()}

          {/* Decorative Elements */}
          <View
            style={{
              position: "absolute",
              right: -width * 0.15,
              top: -width * 0.15,
              width: width * 0.4,
              height: width * 0.4,
              borderRadius: width * 0.2,
              backgroundColor: "rgba(99, 102, 241, 0.08)",
              opacity: 0.8,
            }}
          />

          <View
            style={{
              position: "absolute",
              left: -width * 0.08,
              bottom: height * 0.35,
              width: width * 0.25,
              height: width * 0.25,
              borderRadius: width * 0.125,
              backgroundColor: "rgba(245, 158, 11, 0.06)",
              opacity: 0.6,
            }}
          />

          <ScrollView
            style={{ flex: 1 }}
            contentContainerStyle={{ flexGrow: 1 }}
            showsVerticalScrollIndicator={false}
            keyboardShouldPersistTaps="handled"
            bounces={isIOS}
            alwaysBounceVertical={isIOS}
          >
            {/* Header with Back Button */}
            <View
              style={{
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "space-between",
                paddingHorizontal: isTablet ? 32 : 24,
                paddingTop: isIOS ? 12 : 56,
                paddingBottom: 16,
              }}
            >
              <TouchableOpacity
                onPress={() => !isLoading && router.back()}
                disabled={isLoading}
                activeOpacity={0.7}
                hitSlop={{ top: 12, right: 12, bottom: 12, left: 12 }}
              >
                <LinearGradient
                  colors={['#FFFFFF', '#F8FAFF']}
                  style={{
                    width: 44,
                    height: 44,
                    borderRadius: 22,
                    alignItems: "center",
                    justifyContent: "center",
                    shadowColor: "#6366F1",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.1,
                    shadowRadius: 8,
                    elevation: 4,
                  }}
                >
                  <Ionicons name={isIOS ? "chevron-back" : "arrow-back"} size={24} color="#6366F1" />
                </LinearGradient>
              </TouchableOpacity>


              <View style={{ width: 44 }} />
            </View>

            {/* Signup Form */}
            <Animated.View
              style={{
                paddingHorizontal: isTablet ? 32 : 24,
                paddingTop: 24,
                flex: 1,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }, { translateX: shakeAnim }],
              }}
            >
              {/* Welcome Header Card */}
              <LinearGradient
                colors={['#6366F1', '#8B5CF6']}
                start={{ x: 0, y: 0 }}
                end={{ x: 1, y: 1 }}
                style={{
                  borderRadius: 24,
                  padding: isTablet ? 32 : 24,
                  marginBottom: 32,
                  shadowColor: '#6366F1',
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.25,
                  shadowRadius: 16,
                  elevation: 8,
                }}
              >
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ fontSize: 48, marginBottom: 8 }}>🚀</Text>
                  <Text
                    style={{
                      fontSize: isTablet ? 28 : 24,
                      fontWeight: "bold",
                      color: "white",
                      textAlign: 'center',
                      marginBottom: 8,
                      textShadowColor: 'rgba(0, 0, 0, 0.2)',
                      textShadowOffset: { width: 1, height: 1 },
                      textShadowRadius: 2,
                    }}
                  >
                    Join the Money Adventure! 
                  </Text>
                  <Text
                    style={{
                      fontSize: isTablet ? 18 : 16,
                      color: "rgba(255, 255, 255, 0.9)",
                      textAlign: 'center',
                      lineHeight: isTablet ? 24 : 22,
                    }}
                  >
                    Create your account and start learning about money in the most fun way! 💰
                  </Text>
                </View>
              </LinearGradient>

              {/* Name Input */}
              <View style={{ marginBottom: 20 }}>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    fontWeight: "bold",
                    color: "#374151",
                    marginBottom: 12,
                    marginLeft: 4,
                  }}
                >
                  What's your name? 👋
                </Text>
                <FormInput
                  icon="person-outline"
                  placeholder="Enter your awesome name!"
                  value={name}
                  onChangeText={handleNameChange}
                  isFocused={focusedInput === "name"}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  returnKeyType="next"
                  onSubmitEditing={() => emailRef.current?.focus()}
                  inputRef={nameRef}
                  textContentType="name"
                  autoCapitalize="words"
                  editable={!isLoading}
                />
              </View>

              {/* Email Input */}
              <View style={{ marginBottom: 20 }}>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    fontWeight: "bold",
                    color: "#374151",
                    marginBottom: 12,
                    marginLeft: 4,
                  }}
                >
                  Your email address 📧
                </Text>
                <FormInput
                  icon="mail-outline"
                  placeholder="Enter your email address"
                  value={email}
                  onChangeText={handleEmailChange}
                  isFocused={focusedInput === "email"}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  inputRef={emailRef}
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  editable={!isLoading}
                />
              </View>

              {/* Role Select Input */}
              <View style={{ marginBottom: 20 }}>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    fontWeight: "bold",
                    color: "#374151",
                    marginBottom: 12,
                    marginLeft: 4,
                  }}
                >
                  Choose your adventure role! 🎭
                </Text>
                {isIOS ? (
                  <IOSStylePicker
                    selectedValue={role}
                    onValueChange={handleRoleChange}
                    enabled={!isLoading}
                    isFocused={focusedInput === "role"}
                  />
                ) : (
                  <LinearGradient
                    colors={['#FFFFFF', '#F9FAFB']}
                    style={{
                      borderRadius: 18,
                      borderWidth: 2,
                      borderColor: "rgba(99, 102, 241, 0.1)",
                      overflow: "hidden",
                      shadowColor: "#000",
                      shadowOffset: { width: 0, height: 2 },
                      shadowOpacity: 0.05,
                      shadowRadius: 4,
                      elevation: 2,
                    }}
                  >
                    <Picker
                      mode="dropdown"
                      style={{
                        height: 56,
                        color: "#374151",
                      }}
                      selectedValue={role}
                      onValueChange={handleRoleChange}
                      dropdownIconColor="#6B7280"
                      enabled={!isLoading}
                    >
                      <Picker.Item label="Choose your adventure role! 🚀" value="" />
                      <Picker.Item label="🎓 Student - Ready to learn!" value="student" />
                      <Picker.Item label="👩‍🏫 Teacher - Ready to guide!" value="teacher" />
                    </Picker>
                  </LinearGradient>
                )}
              </View>

              {/* Password Input */}
              <View style={{ marginBottom: 12 }}>
                <Text
                  style={{
                    fontSize: isTablet ? 18 : 16,
                    fontWeight: "bold",
                    color: "#374151",
                    marginBottom: 12,
                    marginLeft: 4,
                  }}
                >
                  Create a super secret password! 🔐
                </Text>
                <FormInput
                  icon="lock-closed-outline"
                  placeholder="Make it strong and secure!"
                  value={password}
                  onChangeText={handlePasswordChange}
                  secureTextEntry={!showPassword}
                  isFocused={focusedInput === "password"}
                  onFocus={() => setFocusedField('password')}
                  onBlur={() => setFocusedField(null)}
                  returnKeyType="done"
                  onSubmitEditing={handleSignUp}
                  inputRef={passwordRef}
                  textContentType="newPassword"
                  rightIcon={showPassword ? "eye-off-outline" : "eye-outline"}
                  onRightIconPress={togglePasswordVisibility}
                  editable={!isLoading}
                />
                
                <LinearGradient
                  colors={['#FEF3C7', '#FDE68A']}
                  style={{
                    borderRadius: 12,
                    padding: 12,
                    marginTop: 12,
                    flexDirection: 'row',
                    alignItems: 'center',
                  }}
                >
                  <Text style={{ fontSize: 16, marginRight: 8 }}>💡</Text>
                  <Text
                    style={{
                      fontSize: isTablet ? 14 : 13,
                      color: "#92400E",
                      fontWeight: '500',
                      flex: 1,
                    }}
                  >
                    Make it at least 8 characters long for super security!
                  </Text>
                </LinearGradient>
              </View>

              {/* Terms and Conditions */}
              <TouchableOpacity
                style={{
                  marginBottom: 28,
                  paddingVertical: 8,
                }}
                onPress={toggleTermsAccepted}
                disabled={isLoading}
                activeOpacity={0.7}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
              >
                <LinearGradient
                  colors={termsAccepted ? ['#A7F3D0', '#059669'] : ['#FFFFFF', '#F9FAFB']}
                  style={{
                    borderRadius: 16,
                    padding: 16,
                    flexDirection: "row",
                    alignItems: "flex-start",
                    borderWidth: 2,
                    borderColor: termsAccepted ? "#059669" : "rgba(99, 102, 241, 0.1)",
                    shadowColor: termsAccepted ? "#059669" : "#000",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: termsAccepted ? 0.15 : 0.05,
                    shadowRadius: 8,
                    elevation: termsAccepted ? 4 : 2,
                  }}
                >
                  <View
                    style={{
                      width: 24,
                      height: 24,
                      borderRadius: 12,
                      backgroundColor: termsAccepted ? "white" : "transparent",
                      borderWidth: 2,
                      borderColor: termsAccepted ? "white" : "#D1D5DB",
                      marginRight: 12,
                      marginTop: 2,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {termsAccepted && <Ionicons name="checkmark" size={16} color="#059669" />}
                  </View>
                  <View style={{ flex: 1 }}>
                    <Text
                      style={{
                        fontSize: isTablet ? 16 : 15,
                        color: termsAccepted ? "white" : "#6B7280",
                        lineHeight: isTablet ? 24 : 22,
                        fontWeight: '500',
                      }}
                    >
                      I agree to the{" "}
                      <Text style={{ 
                        color: termsAccepted ? "white" : "#6366F1", 
                        fontWeight: "bold",
                        textDecorationLine: 'underline'
                      }}>
                        Terms of Service
                      </Text>{" "}
                      and{" "}
                      <Text style={{ 
                        color: termsAccepted ? "white" : "#6366F1", 
                        fontWeight: "bold",
                        textDecorationLine: 'underline'
                      }}>
                        Privacy Policy
                      </Text>
                    </Text>
                    <Text
                      style={{
                        fontSize: isTablet ? 14 : 13,
                        color: termsAccepted ? "rgba(255, 255, 255, 0.8)" : "#9CA3AF",
                        marginTop: 4,
                      }}
                    >
                      We promise to keep your data safe! 🛡️
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>

              {/* Signup Button */}
              <Animated.View
                style={{
                  marginBottom: 24,
                  borderRadius: 20,
                  overflow: "hidden",
                  transform: [{ scale: buttonScaleAnim }],
                  shadowColor: "#6366F1",
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.25,
                  shadowRadius: 16,
                  elevation: 8,
                }}
              >
                <TouchableOpacity
                  onPress={handleSignUp}
                  style={{
                    opacity: termsAccepted ? (isLoading ? 0.8 : 1) : 0.6,
                  }}
                  disabled={!termsAccepted || isLoading}
                  activeOpacity={0.8}
                >
                  <LinearGradient
                    colors={['#6366F1', '#8B5CF6', '#A855F7']}
                    start={{ x: 0, y: 0 }}
                    end={{ x: 1, y: 1 }}
                    style={{
                      paddingVertical: isTablet ? 20 : 18,
                      borderRadius: 20,
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    {isLoading ? (
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <ActivityIndicator size="small" color="white" />
                        <Text
                          style={{
                            color: "white",
                            fontWeight: "bold",
                            fontSize: isTablet ? 18 : 16,
                            marginLeft: 12,
                          }}
                        >
                          Creating your adventure...
                        </Text>
                      </View>
                    ) : (
                      <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                        <Text style={{ fontSize: 20, marginRight: 8 }}>🚀</Text>
                        <Text
                          style={{
                            color: "white",
                            fontWeight: "bold",
                            fontSize: isTablet ? 18 : 16,
                            textShadowColor: 'rgba(0, 0, 0, 0.2)',
                            textShadowOffset: { width: 1, height: 1 },
                            textShadowRadius: 2,
                          }}
                        >
                          Start My Money Adventure!
                        </Text>
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              {/* Login Link */}
              <LinearGradient
                colors={['#FFFFFF', '#F8FAFF']}
                style={{
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 24,
                  alignItems: 'center',
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 8,
                  elevation: 2,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>👋</Text>
                  <Text
                    style={{
                      color: "#6B7280",
                      fontSize: isTablet ? 16 : 15,
                      fontWeight: '500',
                    }}
                  >
                    Already Money Adventurer?{" "}
                  </Text>
                  <TouchableOpacity
                    onPress={handleLogin}
                    disabled={isLoading}
                    activeOpacity={0.7}
                    hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                  >
                    <Text
                      style={{
                        color: "#6366F1",
                        fontWeight: "bold",
                        fontSize: isTablet ? 16 : 15,
                        opacity: isLoading ? 0.5 : 1,
                        textDecorationLine: 'underline',
                      }}
                    >
                      Sign In Here!
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>

          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  )
}

export default Signup