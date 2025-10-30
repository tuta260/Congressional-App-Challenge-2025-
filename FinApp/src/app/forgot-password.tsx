import React, { useState, useRef, useEffect } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  KeyboardAvoidingView, 
  Platform, 
  ScrollView,
  Animated,
  Dimensions,
  StatusBar,
  SafeAreaView
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';
import { router } from 'expo-router';
import { sendPasswordReset, getPasswordResetErrorMessage } from './utils/firebaseConfig';
import Toast from 'react-native-simple-toast';

const { width, height } = Dimensions.get("window");
const isIOS = Platform.OS === "ios";
const isTablet = width >= 768;

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isFocused, setIsFocused] = useState(false);
  
  // Animation values
  const fadeAnim = useRef(new Animated.Value(0)).current;
  const slideAnim = useRef(new Animated.Value(30)).current;
  const buttonScaleAnim = useRef(new Animated.Value(1)).current;
  const floatingAnim = useRef(new Animated.Value(0)).current;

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
    ]).start();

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
    ).start();
  }, []);

  const animateButton = () => {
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
    ]).start();
  };

  const handleResetPassword = async () => {
    if (!email) {
      Toast.show('Please enter your email address', Toast.SHORT);
      return;
    }

    animateButton();
    setIsLoading(true);
    try {
      const result = await sendPasswordReset(email);
      if (result.success) {
        Toast.show('Email Sent, A password reset link has been sent to your email address. Please check your inbox.', Toast.LONG);
        setTimeout(() => router.back(), 3000); 
      } else {
        Toast.show(getPasswordResetErrorMessage(result.code), Toast.SHORT);
      }
    } catch (error) {
      Toast.show('An unexpected error occurred', Toast.SHORT);
    } finally {
      setIsLoading(false);
    }
  };

  // Floating emojis animation
  const renderFloatingEmojis = () => {
    const translateY = floatingAnim.interpolate({
      inputRange: [0, 1],
      outputRange: [0, -15],
    });

    const emojis = ['🔑', '📧', '🔒', '✉️', '🛡️', '🚀'];
    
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
    ));
  };

  return (
    <LinearGradient
      colors={['#F8FAFF', '#F0F4FF']}
      style={{ flex: 1 }}
    >
      <SafeAreaView style={{ flex: 1 }}>
        <StatusBar barStyle="dark-content" backgroundColor="#F8FAFF" />
        
        {/* Floating Background Emojis */}
        {renderFloatingEmojis()}
        
        <KeyboardAvoidingView
          behavior={isIOS ? 'padding' : 'height'}
          style={{ flex: 1 }}
        >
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

              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <LinearGradient
                  colors={['#6366F1', '#8B5CF6']}
                  style={{
                    width: 40,
                    height: 40,
                    borderRadius: 20,
                    alignItems: 'center',
                    justifyContent: 'center',
                    marginRight: 12,
                    shadowColor: "#6366F1",
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                    elevation: 4,
                  }}
                >
                  <Ionicons name="lock-open-outline" size={20} color="white" />
                </LinearGradient>
                <Text style={{
                  fontSize: isTablet ? 24 : 20,
                  fontWeight: 'bold',
                  color: '#1F2937'
                }}>
                  Coin<Text style={{ color: '#6366F1' }}>{" "}Curious</Text>
                </Text>
              </View>
              
              <View style={{ width: 44 }} />
            </View>
            
            {/* Main Content */}
            <Animated.View
              style={{
                paddingHorizontal: isTablet ? 32 : 24,
                paddingTop: 24,
                flex: 1,
                opacity: fadeAnim,
                transform: [{ translateY: slideAnim }],
              }}
            >
              {/* Title Card */}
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
                  <Text style={{ fontSize: 48, marginBottom: 8 }}>🔑</Text>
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
                    Forgot Your Password?
                  </Text>
                  <Text
                    style={{
                      fontSize: isTablet ? 18 : 16,
                      color: "rgba(255, 255, 255, 0.9)",
                      textAlign: 'center',
                      lineHeight: isTablet ? 24 : 22,
                    }}
                  >
                    Don't worry! We'll help you get back to your money adventure! 🚀
                  </Text>
                </View>
              </LinearGradient>
              
              {/* Email Input */}
              <View style={{ marginBottom: 24 }}>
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
                    <Ionicons name="mail-outline" size={18} color="white" />
                  </LinearGradient>
                  
                  <TextInput
                    style={{
                      flex: 1,
                      fontSize: isTablet ? 18 : 16,
                      color: "#1F2937",
                      fontWeight: '500',
                    }}
                    placeholder="Enter your email address"
                    placeholderTextColor="#9CA3AF"
                    keyboardType="email-address"
                    autoCapitalize="none"
                    value={email}
                    onChangeText={setEmail}
                    onFocus={() => setIsFocused(true)}
                    onBlur={() => setIsFocused(false)}
                    autoFocus
                  />
                </LinearGradient>
              </View>
              
              {/* Instruction Card */}
              <LinearGradient
                colors={['#FEF3C7', '#FDE68A']}
                style={{
                  borderRadius: 16,
                  padding: 16,
                  marginBottom: 32,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 24, marginRight: 12 }}>💡</Text>
                <Text
                  style={{
                    fontSize: isTablet ? 15 : 14,
                    color: "#92400E",
                    lineHeight: isTablet ? 22 : 20,
                    fontWeight: '500',
                    flex: 1,
                  }}
                >
                  We'll send a magic link to your email that will help you create a new password!
                </Text>
              </LinearGradient>
              
              {/* Reset Password Button */}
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
                  onPress={handleResetPassword}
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
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 20, marginRight: 8 }}>✉️</Text>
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
                        {isLoading ? 'Sending Magic Link...' : 'Send Magic Reset Link'}
                      </Text>
                    </View>
                  </LinearGradient>
                </TouchableOpacity>
              </Animated.View>
              
              {/* Back to Login Link */}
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
                  <Text style={{ fontSize: 16, marginRight: 8 }}>🔐</Text>
                  <Text
                    style={{
                      color: "#6B7280",
                      fontSize: isTablet ? 16 : 15,
                      fontWeight: '500',
                    }}
                  >
                    Remember your password?{" "}
                  </Text>
                  <TouchableOpacity
                    onPress={() => router.back()}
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
                      Back to Sign In!
                    </Text>
                  </TouchableOpacity>
                </View>
              </LinearGradient>
            </Animated.View>
            
           
          </ScrollView>
        </KeyboardAvoidingView>
      </SafeAreaView>
    </LinearGradient>
  );
};

export default ForgotPassword;