import React, { useState, memo, useCallback } from 'react';
import { 
  View, 
  Text, 
  TouchableOpacity, 
  TextInput, 
  ActivityIndicator,
  Dimensions,
  Platform 
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window");
const isIOS = Platform.OS === "ios";
const isTablet = width >= 768;

// Memoized password input component with kid-friendly design
type PasswordInputProps = {
  label: string;
  value: string;
  onChangeText: (text: string) => void;
  placeholder?: string;
  icon?: any;
};

const PasswordInput = memo(({ 
  label, 
  value, 
  onChangeText, 
  placeholder,
  icon = "lock-closed-outline"
}: PasswordInputProps) => {
  const [isFocused, setIsFocused] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const togglePasswordVisibility = useCallback(() => {
    setShowPassword(prev => !prev);
  }, []);

  return (
    <View style={{ marginBottom: 20 }}>
      <Text
        style={{
          fontSize: isTablet ? 16 : 14,
          fontWeight: "bold",
          color: "#374151",
          marginBottom: 8,
          marginLeft: 4,
        }}
      >
        {label}
      </Text>
      
      <LinearGradient
        colors={isFocused ? ['#FFFFFF', '#F8FAFF'] : ['#FFFFFF', '#F9FAFB']}
        style={{
          flexDirection: "row",
          alignItems: "center",
          borderRadius: isTablet ? 16 : 14,
          paddingHorizontal: 12,
          height: isTablet ? 56 : 48,
          borderWidth: 2,
          borderColor: isFocused ? "#6366F1" : "rgba(99, 102, 241, 0.1)",
          shadowColor: isFocused ? "#6366F1" : "#000",
          shadowOffset: { width: 0, height: isFocused ? 4 : 2 },
          shadowOpacity: isFocused ? 0.12 : 0.05,
          shadowRadius: isFocused ? 8 : 4,
          elevation: isFocused ? 3 : 1,
        }}
      >
        <LinearGradient
          colors={isFocused ? ['#6366F1', '#8B5CF6'] : ['#E5E7EB', '#D1D5DB']}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 10,
          }}
        >
          <Ionicons name={icon} size={14} color="white" />
        </LinearGradient>
        
        <TextInput
          style={{
            flex: 1,
            fontSize: isTablet ? 16 : 14,
            color: "#1F2937",
            fontWeight: '500',
          }}
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          secureTextEntry={!showPassword}
          value={value}
          onChangeText={onChangeText}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          selectionColor="#6366F1"
        />
        
        <TouchableOpacity
          onPress={togglePasswordVisibility}
          activeOpacity={0.7}
          hitSlop={{ top: 10, right: 10, bottom: 10, left: 10 }}
          style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: 'rgba(107, 114, 128, 0.1)',
            alignItems: 'center',
            justifyContent: 'center',
          }}
        >
          <Ionicons 
            name={showPassword ? "eye-off-outline" : "eye-outline"} 
            size={14} 
            color="#6B7280" 
          />
        </TouchableOpacity>
      </LinearGradient>
    </View>
  );
});

const PasswordSection = ({
  isPasswordEditing,
  isUpdating,
  currentPassword,
  newPassword,
  confirmPassword,
  setCurrentPassword,
  setNewPassword,
  setConfirmPassword,
  setIsPasswordEditing,
  handleUpdatePassword
}) => {
  return (
    <LinearGradient
      colors={['#FFFFFF', '#F8FAFF']}
      style={{
        borderRadius: 20,
        padding: isTablet ? 24 : 20,
        marginBottom: 24,
        shadowColor: "#6366F1",
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.08,
        shadowRadius: 12,
        elevation: 4,
      }}
    >
      {/* Header */}
      <View style={{ 
        flexDirection: 'row', 
        alignItems: 'center', 
        marginBottom: 24 
      }}>
        <LinearGradient
          colors={['#F59E0B', '#D97706']}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}
        >
          <Ionicons name="shield-checkmark" size={18} color="white" />
        </LinearGradient>
        <Text
          style={{
            fontSize: isTablet ? 20 : 18,
            fontWeight: "bold",
            color: "#1F2937",
          }}
        >
          Password Security 🔐
        </Text>
      </View>
      
      {isPasswordEditing ? (
        <>
          <PasswordInput
            label="Current password 🔑"
            value={currentPassword}
            onChangeText={setCurrentPassword}
            placeholder="Enter your current password"
            icon="key-outline"
          />

          <PasswordInput
            label="New super secret password 🆕"
            value={newPassword}
            onChangeText={setNewPassword}
            placeholder="Create a new strong password"
            icon="lock-closed-outline"
          />

          <PasswordInput
            label="Confirm your new password ✅"
            value={confirmPassword}
            onChangeText={setConfirmPassword}
            placeholder="Type your new password again"
            icon="checkmark-circle-outline"
          />

          {/* Password Requirements */}
          <LinearGradient
            colors={['#FEF3C7', '#FDE68A']}
            style={{
              borderRadius: 12,
              padding: 12,
              marginBottom: 20,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, marginRight: 8 }}>💡</Text>
            <Text
              style={{
                fontSize: isTablet ? 13 : 12,
                color: "#92400E",
                fontWeight: '500',
                flex: 1,
              }}
            >
              Add atleast 8 letters long and super secure!
            </Text>
          </LinearGradient>

          {/* Action Buttons */}
          <View style={{ 
            flexDirection: "row", 
            gap: 12,
            marginTop: 8
          }}>
            <TouchableOpacity
              onPress={() => setIsPasswordEditing(false)}
              disabled={isUpdating}
              activeOpacity={0.7}
              style={{ flex: 1 }}
            >
              <LinearGradient
                colors={['#F3F4F6', '#E5E7EB']}
                style={{
                  paddingVertical: isTablet ? 16 : 14,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: isUpdating ? 0.6 : 1,
                }}
              >
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, marginRight: 6 }}>❌</Text>
                  <Text
                    style={{
                      color: "#6B7280",
                      fontWeight: "bold",
                      fontSize: isTablet ? 16 : 14,
                    }}
                  >
                    Cancel
                  </Text>
                </View>
              </LinearGradient>
            </TouchableOpacity>
            
            <TouchableOpacity
              onPress={handleUpdatePassword}
              disabled={isUpdating}
              activeOpacity={0.7}
              style={{ flex: 1 }}
            >
              <LinearGradient
                colors={['#F59E0B', '#D97706']}
                style={{
                  paddingVertical: isTablet ? 16 : 14,
                  borderRadius: 16,
                  alignItems: "center",
                  justifyContent: "center",
                  shadowColor: "#F59E0B",
                  shadowOffset: { width: 0, height: 4 },
                  shadowOpacity: 0.2,
                  shadowRadius: 8,
                  elevation: 4,
                  opacity: isUpdating ? 0.8 : 1,
                }}
              >
                {isUpdating ? (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <ActivityIndicator size="small" color="white" />
                    <Text
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: isTablet ? 16 : 14,
                        marginLeft: 8,
                      }}
                    >
                      Updating...
                    </Text>
                  </View>
                ) : (
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, marginRight: 6 }}>🔄</Text>
                    <Text
                      style={{
                        color: "white",
                        fontWeight: "bold",
                        fontSize: isTablet ? 16 : 14,
                      }}
                    >
                      Update Password
                    </Text>
                  </View>
                )}
              </LinearGradient>
            </TouchableOpacity>
          </View>
        </>
      ) : (
        <>
          {/* Password Display */}
          <View style={{ marginBottom: 20 }}>
            <Text
              style={{
                fontSize: isTablet ? 16 : 14,
                fontWeight: "bold",
                color: "#374151",
                marginBottom: 8,
                marginLeft: 4,
              }}
            >
              Your password 🔒
            </Text>
            
            <LinearGradient
              colors={['#F9FAFB', '#F3F4F6']}
              style={{
                flexDirection: "row",
                alignItems: "center",
                borderRadius: 14,
                paddingHorizontal: 12,
                height: 48,
                borderWidth: 1,
                borderColor: "rgba(209, 213, 219, 0.3)",
              }}
            >
              <View
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: '#E5E7EB',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10,
                }}
              >
                <Ionicons name="lock-closed-outline" size={14} color="#9CA3AF" />
              </View>
              
              <Text
                style={{
                  flex: 1,
                  fontSize: isTablet ? 16 : 14,
                  color: "#6B7280",
                  fontWeight: '500',
                  letterSpacing: 2,
                }}
              >
                ••••••••••••
              </Text>
            </LinearGradient>
          </View>

          {/* Change Password Button */}
          <TouchableOpacity
            onPress={() => setIsPasswordEditing(true)}
            activeOpacity={0.7}
            style={{ marginTop: 8 }}
          >
            <LinearGradient
              colors={['#F59E0B', '#D97706']}
              style={{
                paddingVertical: isTablet ? 16 : 14,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#F59E0B",
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, marginRight: 8 }}>🔧</Text>
                <Text
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    fontSize: isTablet ? 16 : 14,
                  }}
                >
                  Change My Password
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>

          {/* Security Tip */}
          <LinearGradient
            colors={['#DBEAFE', '#BFDBFE']}
            style={{
              borderRadius: 12,
              padding: 12,
              marginTop: 16,
              flexDirection: 'row',
              alignItems: 'center',
            }}
          >
            <Text style={{ fontSize: 16, marginRight: 8 }}>🛡️</Text>
            <Text
              style={{
                fontSize: isTablet ? 13 : 12,
                color: "#1E40AF",
                fontWeight: '500',
                flex: 1,
              }}
            >
              Keep your password safe, its super secret
            </Text>
          </LinearGradient>
        </>
      )}
    </LinearGradient>
  );
};

export default PasswordSection;