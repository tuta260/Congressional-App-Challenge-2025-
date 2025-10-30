import React, { useState } from 'react';
import { 
  TouchableOpacity, 
  Text, 
  View, 
  Modal, 
  TextInput,
  Dimensions,
  Platform,
  ActivityIndicator
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window");
const isIOS = Platform.OS === "ios";
const isTablet = width >= 768;

interface LogoutButtonProps {
  handleLogout: () => void;
  handleDeleteAccount: (password: string) => Promise<void>;
}

const LogoutButton = ({ handleLogout, handleDeleteAccount }: LogoutButtonProps) => {
  const [isConfirmationModalVisible, setIsConfirmationModalVisible] = useState(false);
  const [isPasswordModalVisible, setIsPasswordModalVisible] = useState(false);
  const [deletePassword, setDeletePassword] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const handleDeletePress = () => {
    setIsConfirmationModalVisible(true);
  };

  const handleConfirmDelete = () => {
    setIsConfirmationModalVisible(false);
    setIsPasswordModalVisible(true);
  };

  const handleCancelDelete = () => {
    setIsConfirmationModalVisible(false);
    setIsPasswordModalVisible(false);
    setDeletePassword('');
    setShowPassword(false);
  };

  const confirmDeleteAccount = async () => {
    if (!deletePassword.trim()) return;

    setIsDeleting(true);
    try {
      await handleDeleteAccount(deletePassword);
    } finally {
      setIsDeleting(false);
      setIsPasswordModalVisible(false);
      setDeletePassword('');
      setShowPassword(false);
    }
  };

  return (
    <View style={{ marginBottom: 40 }}>
      {/* Confirmation Modal */}
      <Modal
        visible={isConfirmationModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          paddingHorizontal: 16,
        }}>
          <LinearGradient
            colors={['#FFFFFF', '#F8FAFF']}
            style={{
              padding: 24,
              borderRadius: 20,
              width: '100%',
              maxWidth: 400,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <View style={{ alignItems: 'center', marginBottom: 20 }}>
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: '#FEE2E2',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}>
                <Text style={{ fontSize: 24 }}>⚠️</Text>
              </View>
              
              <Text style={{
                fontSize: isTablet ? 22 : 20,
                fontWeight: 'bold',
                color: '#1F2937',
                textAlign: 'center',
                marginBottom: 8,
              }}>
                Delete Your Account?
              </Text>
              
              <Text style={{
                fontSize: isTablet ? 16 : 14,
                color: '#6B7280',
                textAlign: 'center',
                lineHeight: 20,
              }}>
                Are you sure you want to delete your account? This will remove all your progress and data forever! 😢
              </Text>
            </View>
            
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={handleCancelDelete}
                activeOpacity={0.7}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={['#F3F4F6', '#E5E7EB']}
                  style={{
                    paddingVertical: 14,
                    borderRadius: 16,
                    alignItems: 'center',
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, marginRight: 6 }}>🙅‍♀️</Text>
                    <Text style={{
                      color: '#6B7280',
                      fontWeight: 'bold',
                      fontSize: isTablet ? 16 : 14,
                    }}>
                      Cancel
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={handleConfirmDelete}
                activeOpacity={0.7}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={['#EF4444', '#DC2626']}
                  style={{
                    paddingVertical: 14,
                    borderRadius: 16,
                    alignItems: 'center',
                    shadowColor: '#EF4444',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                    elevation: 4,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, marginRight: 6 }}>⚠️</Text>
                    <Text style={{
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: isTablet ? 16 : 14,
                    }}>
                      Continue
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </Modal>

      {/* Password Confirmation Modal */}
      <Modal
        visible={isPasswordModalVisible}
        transparent={true}
        animationType="fade"
        onRequestClose={handleCancelDelete}
      >
        <View style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(0, 0, 0, 0.7)',
          paddingHorizontal: 16,
        }}>
          <LinearGradient
            colors={['#FFFFFF', '#F8FAFF']}
            style={{
              padding: 24,
              borderRadius: 20,
              width: '100%',
              maxWidth: 400,
              shadowColor: "#000",
              shadowOffset: { width: 0, height: 10 },
              shadowOpacity: 0.25,
              shadowRadius: 20,
              elevation: 10,
            }}
          >
            <View style={{ alignItems: 'center', marginBottom: 20 }}>
              <View style={{
                width: 60,
                height: 60,
                borderRadius: 30,
                backgroundColor: '#FEF3C7',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 16,
              }}>
                <Text style={{ fontSize: 24 }}>🔐</Text>
              </View>
              
              <Text style={{
                fontSize: isTablet ? 22 : 20,
                fontWeight: 'bold',
                color: '#1F2937',
                textAlign: 'center',
                marginBottom: 8,
              }}>
                Confirm Your Password
              </Text>
              
              <Text style={{
                fontSize: isTablet ? 16 : 14,
                color: '#6B7280',
                textAlign: 'center',
                lineHeight: 20,
              }}>
                To delete your account, please enter your current password for security.
              </Text>
            </View>
            
            {/* Password Input */}
            <View style={{ marginBottom: 20 }}>
              <LinearGradient
                colors={['#FFFFFF', '#F9FAFB']}
                style={{
                  flexDirection: "row",
                  alignItems: "center",
                  borderRadius: 14,
                  paddingHorizontal: 12,
                  height: 48,
                  borderWidth: 2,
                  borderColor: "rgba(239, 68, 68, 0.2)",
                }}
              >
                <View style={{
                  width: 28,
                  height: 28,
                  borderRadius: 14,
                  backgroundColor: '#FEE2E2',
                  alignItems: 'center',
                  justifyContent: 'center',
                  marginRight: 10,
                }}>
                  <Ionicons name="lock-closed-outline" size={14} color="#EF4444" />
                </View>
                
                <TextInput
                  style={{
                    flex: 1,
                    fontSize: 14,
                    color: "#1F2937",
                    fontWeight: '500',
                  }}
                  secureTextEntry={!showPassword}
                  placeholder="Enter your current password"
                  placeholderTextColor="#9CA3AF"
                  value={deletePassword}
                  onChangeText={setDeletePassword}
                  autoFocus
                  editable={!isDeleting}
                  selectionColor="#EF4444"
                />
                
                <TouchableOpacity
                  onPress={() => setShowPassword(!showPassword)}
                  activeOpacity={0.7}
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
            
            <View style={{ flexDirection: 'row', gap: 12 }}>
              <TouchableOpacity
                onPress={handleCancelDelete}
                disabled={isDeleting}
                activeOpacity={0.7}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={['#F3F4F6', '#E5E7EB']}
                  style={{
                    paddingVertical: 14,
                    borderRadius: 16,
                    alignItems: 'center',
                    opacity: isDeleting ? 0.6 : 1,
                  }}
                >
                  <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                    <Text style={{ fontSize: 16, marginRight: 6 }}>❌</Text>
                    <Text style={{
                      color: '#6B7280',
                      fontWeight: 'bold',
                      fontSize: isTablet ? 16 : 14,
                    }}>
                      Cancel
                    </Text>
                  </View>
                </LinearGradient>
              </TouchableOpacity>
              
              <TouchableOpacity
                onPress={confirmDeleteAccount}
                disabled={isDeleting || !deletePassword.trim()}
                activeOpacity={0.7}
                style={{ flex: 1 }}
              >
                <LinearGradient
                  colors={isDeleting || !deletePassword.trim() ? ['#FCA5A5', '#F87171'] : ['#EF4444', '#DC2626']}
                  style={{
                    paddingVertical: 14,
                    borderRadius: 16,
                    alignItems: 'center',
                    shadowColor: '#EF4444',
                    shadowOffset: { width: 0, height: 4 },
                    shadowOpacity: 0.2,
                    shadowRadius: 8,
                    elevation: 4,
                  }}
                >
                  {isDeleting ? (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <ActivityIndicator size="small" color="white" />
                      <Text style={{
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: isTablet ? 16 : 14,
                        marginLeft: 8,
                      }}>
                        Deleting...
                      </Text>
                    </View>
                  ) : (
                    <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                      <Text style={{ fontSize: 16, marginRight: 6 }}>🗑️</Text>
                      <Text style={{
                        color: 'white',
                        fontWeight: 'bold',
                        fontSize: isTablet ? 16 : 14,
                      }}>
                        Delete Account
                      </Text>
                    </View>
                  )}
                </LinearGradient>
              </TouchableOpacity>
            </View>
          </LinearGradient>
        </View>
      </Modal>

      {/* Main Action Buttons */}
      <LinearGradient
        colors={['#FFFFFF', '#F8FAFF']}
        style={{
          borderRadius: 20,
          padding: isTablet ? 24 : 20,
          shadowColor: "#000",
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
          marginBottom: 15 
        }}>
          <LinearGradient
            colors={['#EF4444', '#DC2626']}
            style={{
              width: 26,
              height: 26,
              borderRadius: 18,
              alignItems: 'center',
              justifyContent: 'center',
              marginRight: 12,
            }}
          >
            <Ionicons name="exit-outline" size={16} color="white" />
          </LinearGradient>
          <Text
            style={{
              fontSize: isTablet ? 18 : 16,
              fontWeight: "bold",
              color: "#1F2937",
            }}
          >
            Account Actions 🚪
          </Text>
        </View>

        {/* Side-by-side buttons */}
        <View style={{ flexDirection: 'row', gap: 12 }}>
          {/* Logout Button */}
          <TouchableOpacity
            onPress={handleLogout}
            activeOpacity={0.7}
            style={{ flex: 1 }}
          >
            <LinearGradient
              colors={['#FFFFFF', '#F9FAFB']}
              style={{
                paddingVertical: isTablet ? 16 : 14,
                borderRadius: 16,
                alignItems: 'center',
                borderWidth: 2,
                borderColor: 'rgba(239, 68, 68, 0.2)',
                shadowColor: "#EF4444",
                shadowOffset: { width: 0, height: 2 },
                shadowOpacity: 0.1,
                shadowRadius: 4,
                elevation: 2,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, marginRight: 6 }}>👋</Text>
                <Text
                  style={{
                    color: "#EF4444",
                    fontWeight: "bold",
                    fontSize: isTablet ? 16 : 14,
                  }}
                >
                  Log Out
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
          
          {/* Delete Account Button */}
          <TouchableOpacity
            onPress={handleDeletePress}
            activeOpacity={0.7}
            style={{ flex: 1 }}
          >
            <LinearGradient
              colors={['#EF4444', '#DC2626']}
              style={{
                paddingVertical: isTablet ? 16 : 14,
                borderRadius: 16,
                alignItems: 'center',
                shadowColor: '#EF4444',
                shadowOffset: { width: 0, height: 4 },
                shadowOpacity: 0.2,
                shadowRadius: 8,
                elevation: 4,
              }}
            >
              <View style={{ flexDirection: 'row', alignItems: 'center' }}>
                <Text style={{ fontSize: 16, marginRight: 6 }}>🗑️</Text>
                <Text
                  style={{
                    color: "white",
                    fontWeight: "bold",
                    fontSize: isTablet ? 16 : 14,
                  }}
                >
                  Delete Account
                </Text>
              </View>
            </LinearGradient>
          </TouchableOpacity>
        </View>

        {/* Warning Note */}
        <LinearGradient
          colors={['#FEE2E2', '#FECACA']}
          style={{
            borderRadius: 12,
            padding: 12,
            marginTop: 16,
            flexDirection: 'row',
            alignItems: 'center',
          }}
        >
          <Text style={{ fontSize: 16, marginRight: 8 }}>⚠️</Text>
          <Text
            style={{
              fontSize: isTablet ? 13 : 12,
              color: "#991B1B",
              fontWeight: '500',
              flex: 1,
            }}
          >
            Deleting your account will remove all your progress!
          </Text>
        </LinearGradient>
      </LinearGradient>
    </View>
  );
};

export default LogoutButton;