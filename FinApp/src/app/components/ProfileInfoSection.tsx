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
import { Picker } from '@react-native-picker/picker';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window");
const isIOS = Platform.OS === "ios";
const isTablet = width >= 768;

// Memoized input component with kid-friendly design
const FormInput = memo(({ 
  label, 
  value, 
  onChangeText, 
  editable = true, 
  icon,
  placeholder 
}) => {
  const [isFocused, setIsFocused] = useState(false);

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
      
      {editable ? (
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
            value={value}
            onChangeText={onChangeText}
            onFocus={() => setIsFocused(true)}
            onBlur={() => setIsFocused(false)}
            selectionColor="#6366F1"
          />
        </LinearGradient>
      ) : (
        <LinearGradient
          colors={['#F9FAFB', '#F3F4F6']}
          style={{
            flexDirection: "row",
            alignItems: "center",
            borderRadius: isTablet ? 16 : 14,
            paddingHorizontal: 12,
            height: isTablet ? 56 : 48,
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
            <Ionicons name={icon} size={14} color="#9CA3AF" />
          </View>
          
          <Text
            style={{
              flex: 1,
              fontSize: isTablet ? 16 : 14,
              color: "#6B7280",
              fontWeight: '500',
            }}
          >
            {value || 'Not specified'}
          </Text>
        </LinearGradient>
      )}
    </View>
  );
});

// Custom iOS-style picker component
const RolePicker = memo(({ selectedValue, onValueChange, enabled }) => {
  const [showPicker, setShowPicker] = useState(false);
  const [isFocused, setIsFocused] = useState(false);

  const handlePress = useCallback(() => {
    if (enabled) {
      setShowPicker(true);
      setIsFocused(true);
    }
  }, [enabled]);

  const handleValueChange = useCallback((value) => {
    onValueChange(value);
    setShowPicker(false);
    setIsFocused(false);
  }, [onValueChange]);

  const getDisplayText = () => {
    switch (selectedValue) {
      case "student":
        return "🎓 Student";
      case "teacher":
        return "👩‍🏫 Teacher";
      default:
        return "Choose your role! 🎭";
    }
  };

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
            <Ionicons name="briefcase-outline" size={14} color="white" />
          </LinearGradient>
          
          <Text
            style={{
              flex: 1,
              fontSize: isTablet ? 16 : 14,
              color: selectedValue ? "#1F2937" : "#9CA3AF",
              fontWeight: '500',
            }}
          >
            {getDisplayText()}
          </Text>
          
          <View style={{
            width: 28,
            height: 28,
            borderRadius: 14,
            backgroundColor: 'rgba(107, 114, 128, 0.1)',
            alignItems: 'center',
            justifyContent: 'center',
          }}>
            <Ionicons name="chevron-down" size={14} color="#6B7280" />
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
              borderRadius: 20,
              margin: 20,
              padding: 20,
              width: width - 40,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <Text
              style={{
                fontSize: isTablet ? 20 : 18,
                fontWeight: "bold",
                color: "#1F2937",
                textAlign: "center",
                marginBottom: 20,
              }}
            >
              Choose Your Role! 🎭
            </Text>

            <TouchableOpacity
              onPress={() => handleValueChange("student")}
              style={{
                marginBottom: 10,
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={selectedValue === "student" ? ['#A7F3D0', '#059669'] : ['#F9FAFB', '#F3F4F6']}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 20, marginRight: 10 }}>🎓</Text>
                <Text
                  style={{
                    fontSize: isTablet ? 16 : 14,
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
                marginBottom: 20,
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={selectedValue === "teacher" ? ['#BFDBFE', '#3B82F6'] : ['#F9FAFB', '#F3F4F6']}
                style={{
                  paddingVertical: 12,
                  paddingHorizontal: 16,
                  flexDirection: 'row',
                  alignItems: 'center',
                }}
              >
                <Text style={{ fontSize: 20, marginRight: 10 }}>👩‍🏫</Text>
                <Text
                  style={{
                    fontSize: isTablet ? 16 : 14,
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
                borderRadius: 12,
                overflow: 'hidden',
              }}
            >
              <LinearGradient
                colors={['#F3F4F6', '#E5E7EB']}
                style={{
                  paddingVertical: 10,
                  paddingHorizontal: 16,
                  alignItems: "center",
                }}
              >
                <Text
                  style={{
                    fontSize: isTablet ? 14 : 13,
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
  );
});

const ProfileInfoSection = ({
  name,
  role,
  email,
  isEditing,
  isUpdating,
  setName,
  setRole,
  setIsEditing,
  handleUpdateProfile
}) => {
  return (
    <LinearGradient
      colors={['#FFFFFF', '#F8FAFF']}
      style={{
        borderRadius: 20,
        padding: isTablet ? 24 : 20,
        marginBottom: 24,
        marginTop: 12,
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
        marginBottom: 18
      }}>
        <LinearGradient
          colors={['#6366F1', '#8B5CF6']}
          style={{
            width: 36,
            height: 36,
            borderRadius: 18,
            alignItems: 'center',
            justifyContent: 'center',
            marginRight: 12,
          }}
        >
          <Ionicons name="person" size={18} color="white" />
        </LinearGradient>
        <Text
          style={{
            fontSize: isTablet ? 20 : 18,
            fontWeight: "bold",
            color: "#1F2937",
          }}
        >
          Profile Information 👤
        </Text>
      </View>

      {/* Name Field */}
      <FormInput
        label="Your awesome name! 🌟"
        value={name}
        onChangeText={setName}
        editable={isEditing}
        icon="person-outline"
        placeholder="Enter your name"
      />

      {/* Email Field */}
      <FormInput
        label="Your email address 📧"
        value={email}
        editable={false}
        icon="mail-outline"
      />

      {/* Role Field */}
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
          Your adventure role! 🎭
        </Text>
        
        {isEditing ? (
          isIOS ? (
            <RolePicker
              selectedValue={role}
              onValueChange={setRole}
              enabled={!isUpdating}
            />
          ) : (
            <LinearGradient
              colors={['#FFFFFF', '#F9FAFB']}
              style={{
                borderRadius: 14,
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
                  height: 48,
                  color: "#374151",
                }}
                selectedValue={role}
                onValueChange={setRole}
                dropdownIconColor="#6B7280"
                enabled={!isUpdating}
              >
                <Picker.Item label="Choose your role! 🎭" value="" />
                <Picker.Item label="🎓 Student - Ready to learn!" value="student" />
                <Picker.Item label="👩‍🏫 Teacher - Ready to guide!" value="teacher" />
              </Picker>
            </LinearGradient>
          )
        ) : (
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
              <Ionicons name="briefcase-outline" size={14} color="#9CA3AF" />
            </View>
            
            <Text
              style={{
                flex: 1,
                fontSize: isTablet ? 16 : 14,
                color: "#6B7280",
                fontWeight: '500',
              }}
            >
              {role === 'student' ? '🎓 Student' : role === 'teacher' ? '👩‍🏫 Teacher' : 'Not specified'}
            </Text>
          </LinearGradient>
        )}
      </View>

      {/* Action Buttons */}
      {isEditing ? (
        <View style={{ 
          flexDirection: "row", 
          gap: 12,
          marginTop: 8
        }}>
          <TouchableOpacity
            onPress={() => setIsEditing(false)}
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
            onPress={handleUpdateProfile}
            disabled={isUpdating}
            activeOpacity={0.7}
            style={{ flex: 1 }}
          >
            <LinearGradient
              colors={['#6366F1', '#8B5CF6']}
              style={{
                paddingVertical: isTablet ? 16 : 14,
                borderRadius: 16,
                alignItems: "center",
                justifyContent: "center",
                shadowColor: "#6366F1",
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
                    Saving...
                  </Text>
                </View>
              ) : (
                <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                  <Text style={{ fontSize: 16, marginRight: 6 }}>💾</Text>
                  <Text
                    style={{
                      color: "white",
                      fontWeight: "bold",
                      fontSize: isTablet ? 16 : 14,
                    }}
                  >
                    Save Changes
                  </Text>
                </View>
              )}
            </LinearGradient>
          </TouchableOpacity>
        </View>
      ) : (
        <TouchableOpacity
          onPress={() => setIsEditing(true)}
          activeOpacity={0.7}
          style={{ marginTop: 8 }}
        >
          <LinearGradient
            colors={['#6366F1', '#8B5CF6']}
            style={{
              paddingVertical: isTablet ? 16 : 14,
              borderRadius: 16,
              alignItems: "center",
              justifyContent: "center",
              shadowColor: "#6366F1",
              shadowOffset: { width: 0, height: 4 },
              shadowOpacity: 0.2,
              shadowRadius: 8,
              elevation: 4,
            }}
          >
            <View style={{ flexDirection: 'row', alignItems: 'center' }}>
              <Text style={{ fontSize: 16, marginRight: 8 }}>✏️</Text>
              <Text
                style={{
                  color: "white",
                  fontWeight: "bold",
                  fontSize: isTablet ? 16 : 14,
                }}
              >
                Edit My Profile
              </Text>
            </View>
          </LinearGradient>
        </TouchableOpacity>
      )}

      {/* Fun Tip */}
      <LinearGradient
        colors={['#FEF3C7', '#FDE68A']}
        style={{
          borderRadius: 12,
          padding: 12,
          marginTop: 16,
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
          Keep your profile updated always! A great start for quality learning
        </Text>
      </LinearGradient>
    </LinearGradient>
  );
};

export default ProfileInfoSection;