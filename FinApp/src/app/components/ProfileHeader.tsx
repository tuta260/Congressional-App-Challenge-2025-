import React from 'react';
import { View, Text } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { TouchableOpacity } from 'react-native';
import { router } from 'expo-router';

const ProfileHeader = ({ name, email}) => {
  return (
    <LinearGradient
      colors={['#6366F1', '#8B5CF6']}
      className="px-6 pt-4 pb-4"
      start={{ x: 0, y: 0 }}
      end={{ x: 1, y: 0 }}
    >
      <View className="flex-row items-center justify-between mb-2">
        <TouchableOpacity onPress={() => router.back()}>
          <Ionicons name="arrow-back" size={24} color="white" />
        </TouchableOpacity>
        <Text className="text-xl font-bold text-white">Profile Settings</Text>
        <View className="w-6" />
      </View>

      <View className="items-center">
        <View className="w-20 h-20 rounded-full bg-white bg-opacity-20 items-center justify-center mb-1 border-2 border-white border-opacity-30">
          <Ionicons name="person" size={40} color="indigo" />
        </View>
      </View>
    </LinearGradient>
  );
};

export default ProfileHeader;