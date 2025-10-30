import React, { useRef, useEffect, useState, useCallback, memo } from "react"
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
import { loginUser, getLoginErrorMessage } from "./utils/firebaseConfig"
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
    showClearButton = false,
    onClear,
  }) => {
  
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
        
        {showClearButton && value.length > 0 && (
          <TouchableOpacity
            onPress={onClear}
            activeOpacity={0.7}
            hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
            style={{
              width: 28,
              height: 28,
              borderRadius: 14,
              backgroundColor: 'rgba(107, 114, 128, 0.1)',
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 8,
            }}
          >
            <Ionicons name="close-circle" size={16} color="#6B7280" />
          </TouchableOpacity>
        )}
        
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

const Login = () => {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [showPassword, setShowPassword] = useState(false)
  const [isFocused, setIsFocused] = useState({ email: false, password: false })
  const [focusedField, setFocusedField] = useState(null)

  // Animation references
  const fadeAnim = useRef(new Animated.Value(0)).current
  const slideAnim = useRef(new Animated.Value(30)).current
  const buttonScaleAnim = useRef(new Animated.Value(1)).current
  const shakeAnim = useRef(new Animated.Value(0)).current
  const floatingAnim = useRef(new Animated.Value(0)).current

  // Input references for focus management
  const emailRef = useRef(null)
  const passwordRef = useRef(null)

  useEffect(() => {
    // Staggered entrance animations for a more polished feel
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
      ]),
    ).start()
  }, [])

  const handleLogin = useCallback(async () => {
    if (!email || !password) {
      showToast("Please fill in all fields 📝")
      animateShake()
      return
    }

    setIsLoading(true)
    animateButton()

    try {
      const result = await loginUser(email, password)
      if (!result.success) {
        showToast(getLoginErrorMessage(result.code))
        animateShake()
      }
    } catch (error) {
      showToast("An unexpected error occurred 😕")
      animateShake()
    } finally {
      setIsLoading(false)
    }
  }, [email, password])

  const showToast = useCallback((message) => {
    Toast.show(message, Toast.SHORT)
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

  const handleSignUp = useCallback(() => {
    router.push("signup")
  }, [])

  const handleForgotPassword = useCallback(() => {
    router.push("forgot-password")
  }, [])

  const handleEmailChange = useCallback((text) => setEmail(text), [])
  const handlePasswordChange = useCallback((text) => setPassword(text), [])

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword((prev) => !prev)
  }, [])

  const clearEmail = useCallback(() => setEmail(""), [])

  const handleFocus = useCallback((field) => {
    setIsFocused(prev => ({ ...prev, [field]: true }))
    setFocusedField(field)
  }, [])

  const handleBlur = useCallback((field) => {
    setIsFocused(prev => ({ ...prev, [field]: false }))
    setFocusedField(null)
  }, [])

  const renderFloatingEmojis = () => {
    const translateY = floatingAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -15],
    })

    const emojis = ["💰", "🎯", "⭐", "🚀", "🎮", "🏆"]

    return emojis.map((emoji, index) => (
      <Animated.Text
        key={index}
        style={{
          position: "absolute",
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
                paddingTop: isIOS ? 8 : 36,
                paddingBottom: 6,
              }}
            >
              <TouchableOpacity
                onPress={() => router.back()}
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
{/* 
              <LinearGradient
                colors={['#FFFFFF', '#F8FAFF']}
                style={{
                  borderRadius: 20,
                  padding: 12,
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 8,
                  elevation: 2,
                }}
              >
                <Image
                  source={require("./assets/logo.png")}
                  style={{
                    width: 160,
                    height: 54,
                  }}
                  resizeMode="contain"
                />
              </LinearGradient> */}

              <View style={{ width: 44 }} />
            </View>

            {/* Login Form */}
            <Animated.View
              style={{
                paddingHorizontal: isTablet ? 32 : 24,
                paddingTop: isTablet ? 30 : 22,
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
                  padding: isTablet ? 22 : 20,
                  marginBottom: 20,
                  shadowColor: '#6366F1',
                  shadowOffset: { width: 0, height: 8 },
                  shadowOpacity: 0.25,
                  shadowRadius: 16,
                  elevation: 8,
                }}
              >
                <View style={{ alignItems: 'center' }}>
                  <Text style={{ fontSize: 48, marginBottom: 4 }}>👋</Text>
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
                    Welcome Back, Explorer!
                  </Text>
                
                </View>
              </LinearGradient>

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
                  isFocused={isFocused.email}
                  onFocus={() => handleFocus('email')}
                  onBlur={() => handleBlur('email')}
                  returnKeyType="next"
                  onSubmitEditing={() => passwordRef.current?.focus()}
                  inputRef={emailRef}
                  keyboardType="email-address"
                  textContentType="emailAddress"
                  editable={!isLoading}
                  showClearButton={true}
                  onClear={clearEmail}
                />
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
                  Your secret password 🔐
                </Text>
                <FormInput
                  icon="lock-closed-outline"
                  placeholder="Enter your password"
                  value={password}
                  onChangeText={handlePasswordChange}
                  secureTextEntry={!showPassword}
                  isFocused={isFocused.password}
                  onFocus={() => handleFocus('password')}
                  onBlur={() => handleBlur('password')}
                  returnKeyType="done"
                  onSubmitEditing={handleLogin}
                  inputRef={passwordRef}
                  textContentType="password"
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
                    Your password should be at least 8 characters long for super security!
                  </Text>
                </LinearGradient>
              </View>

              {/* Forgot Password */}
              <TouchableOpacity
                onPress={handleForgotPassword}
                disabled={isLoading}
                activeOpacity={0.7}
                hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
                style={{
                  alignSelf: "flex-end",
                  marginBottom: 32,
                  marginTop: 12,
                }}
              >
                <LinearGradient
                  colors={['#EEF2FF', '#E0E7FF']}
                  style={{
                    paddingVertical: 12,
                    paddingHorizontal: 16,
                    borderRadius: 16,
                    flexDirection: 'row',
                    alignItems: 'center',
                    shadowColor: "#6366F1",
                    shadowOffset: { width: 0, height: 2 },
                    shadowOpacity: 0.1,
                    shadowRadius: 4,
                    elevation: 2,
                  }}
                >
                  <Text style={{ fontSize: 16, marginRight: 6 }}>🤔</Text>
                  <Text
                    style={{
                      color: "#6366F1",
                      fontWeight: "bold",
                      fontSize: isTablet ? 16 : 15,
                    }}
                  >
                    Forgot Password?
                  </Text>
                </LinearGradient>
              </TouchableOpacity>

              {/* Login Button */}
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
                  onPress={handleLogin}
                  disabled={isLoading}
                  activeOpacity={0.8}
                  style={{
                    opacity: isLoading ? 0.8 : 1,
                  }}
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
                          Starting your adventure...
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
                          Continue My Adventure!
                        </Text>
                      </View>
                    )}
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>

              {/* Sign Up Link */}
              <LinearGradient
                colors={['#FFFFFF', '#F8FAFF']}
                style={{
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 32,
                  alignItems: 'center',
                  shadowColor: "#000",
                  shadowOffset: { width: 0, height: 2 },
                  shadowOpacity: 0.05,
                  shadowRadius: 8,
                  elevation: 2,
                }}
              >
                <View style={{ flexDirection: "row", alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, marginRight: 8 }}>🌟</Text>
                  <Text
                    style={{
                      color: "#6B7280",
                      fontSize: isTablet ? 16 : 15,
                      fontWeight: '500',
                    }}
                  >
                    New to Coin Curious?{" "}
                  </Text>
                  <TouchableOpacity
                    onPress={handleSignUp}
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
                      Join the Fun! 🎉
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

export default Login