import React, { useRef, useEffect } from 'react';
import { 
  View, 
  TouchableOpacity, 
  Text, 
  Animated, 
  Dimensions, 
  Platform,
  StyleSheet
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useRouter, usePathname } from 'expo-router';
import { LinearGradient } from 'expo-linear-gradient';

const { width } = Dimensions.get("window");
const isIOS = Platform.OS === "ios";
const isTablet = width >= 768;

export default function BottomTabs() {
  const router = useRouter();
  const pathname = usePathname();

  const tabs = [
    { 
      id: 'home', 
      icon: 'home-outline', 
      activeIcon: 'home', 
      route: '/(auth)/dashboard', 
      title: 'Home',
      emoji: '🏠',
      gradient: ['#6366F1', '#8B5CF6']
    },
    { 
      id: 'learn', 
      icon: 'book-outline', 
      activeIcon: 'book', 
      route: '/(auth)/learn', 
      title: 'Learn',
      emoji: '📚',
      gradient: ['#F59E0B', '#D97706']
    },
    { 
      id: 'finance-insights', 
      icon: 'analytics-outline', 
      activeIcon: 'analytics', 
      route: '/(auth)/finance', 
      title: 'Insights',
      emoji: '📊',
      gradient: ['#10B981', '#059669']
    },
    { 
      id: 'profile', 
      icon: 'person-outline', 
      activeIcon: 'person', 
      route: '/(auth)/profile', 
      title: 'Profile',
      emoji: '👤',
      gradient: ['#EC4899', '#DB2777']
    },
  ];

  const isActive = (route) => pathname === route;

  return (
    <View style={styles.container}>
      {tabs.map((tab) => {
        const active = isActive(tab.route);
        
        return (
          <TabButton 
            key={tab.id}
            tab={tab}
            active={active}
            onPress={() => router.push(tab.route)}
          />
        );
      })}
    </View>
  );
}

const TabButton = ({ tab, active, onPress }) => {
  const scaleAnim = useRef(new Animated.Value(1)).current;
  
  const handlePress = () => {
    Animated.sequence([
      Animated.timing(scaleAnim, {
        toValue: 0.85,
        duration: 100,
        useNativeDriver: true,
      }),
      Animated.timing(scaleAnim, {
        toValue: 1,
        duration: 150,
        useNativeDriver: true,
      }),
    ]).start();
    
    onPress();
  };
  
  return (
    <TouchableOpacity 
      style={styles.tabButton} 
      onPress={handlePress}
      activeOpacity={0.7}
    >
      <Animated.View style={[
        styles.tabContent,
        { transform: [{ scale: scaleAnim }] }
      ]}>
        {active ? (
          <LinearGradient
            colors={tab.gradient}
            start={{ x: 0, y: 0 }}
            end={{ x: 1, y: 1 }}
            style={styles.activeIconContainer}
          >
            <Ionicons 
              name={tab.activeIcon} 
              size={isTablet ? 24 : 20} 
              color="white" 
            />
          </LinearGradient>
        ) : (
          <View style={styles.inactiveIconContainer}>
            <Ionicons 
              name={tab.icon} 
              size={isTablet ? 24 : 20} 
              color="#6B7280" 
            />
          </View>
        )}
        
        <Text style={[
          styles.tabLabel,
          active && styles.activeTabLabel
        ]}>
          {tab.title}
        </Text>
        
        {active && (
          <View style={styles.indicator} />
        )}
      </Animated.View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    backgroundColor: 'white',
    flexDirection: 'row',
    paddingBottom: isIOS ? 12 : 8,
    paddingTop: 2,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: -2 },
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 8,
  },
  tabButton: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabContent: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  activeIconContainer: {
    width: isTablet ? 48 : 42,
    height: isTablet ? 48 : 42,
    borderRadius: isTablet ? 16 : 14,
    alignItems: 'center',
    justifyContent: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
    elevation: 2,
  },
  inactiveIconContainer: {
    width: isTablet ? 48 : 42,
    height: isTablet ? 48 : 42,
    borderRadius: isTablet ? 16 : 14,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: '#F9FAFB',
  },
  tabLabel: {
    fontSize: isTablet ? 12 : 11,
    fontWeight: '500',
    color: '#6B7280',
    marginTop: 6,
  },
  activeTabLabel: {
    fontWeight: '600',
    color: '#4B5563',
  },
  indicator: {
    width: 4,
    height: 4,
    borderRadius: 2,
    backgroundColor: '#6366F1',
    marginTop: 4,
  }
});