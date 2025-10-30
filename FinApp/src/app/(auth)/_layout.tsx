import * as React from 'react';
import { Stack } from 'expo-router';
import { View, Text } from 'react-native';
import CustomHeader from '../components/CustomHeader';
import BottomTabs from '../components/BottomTabs';
import { useAuth } from '../auth-context';


export default function AuthLayout() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
        <Text>Loading...</Text>
      </View>
    );
  }

  return (
    <>
      <Stack
        screenOptions={{
          header: () => <CustomHeader />,
        }}
      />
      <BottomTabs />
    </>
  );
}