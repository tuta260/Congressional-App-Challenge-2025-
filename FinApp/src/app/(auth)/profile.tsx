import React, { useState, useEffect } from 'react';
import { View, ScrollView } from 'react-native';
import { router } from 'expo-router';
import { auth, getPasswordUpdateErrorMessage } from '../utils/firebaseConfig';
import { getUserData, updateUserData, updateAuthProfile, logoutUser, updateUserPassword } from '../utils/firebaseConfig';
import Loading from '../components/Loading';
import ProfileHeader from '../components/ProfileHeader';
import ProfileInfoSection from '../components/ProfileInfoSection';
import PasswordSection from '../components/PasswordSection';
import LogoutButton from '../components/LogoutButton';
//import { uploadProfileImage, pickImage } from '../utils/firebaseStorage';
import { updateProfile } from 'firebase/auth';
import Toast from 'react-native-simple-toast';
import { deleteUserAccount } from '../utils/firebaseConfig';


const Profile = () => {
  const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [isPasswordEditing, setIsPasswordEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isUpdating, setIsUpdating] = useState(false);


  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const user = auth.currentUser;
        if (!user) {
          router.replace('/login');
          return;
        }

        setEmail(user.email || '');
        setName(user.displayName || '');

        const result = await getUserData(user.uid);
        if (result.success) {
          setRole(result.data?.role || '');
          setName(prev => result.data?.name || prev);
        } else {
          Toast.show("Failed to load profile data", Toast.SHORT);

        }
      } catch (error) {
        Toast.show("Error, Failed to load profile data!", Toast.SHORT);

      } finally {
        setIsLoading(false);
      }
    };

    fetchUserData();
  }, []);

  // const handleImageUpload = async () => {
  //   try {
  //     const user = auth.currentUser;
  //     if (!user) {
  //       router.replace('/login');
  //       return;
  //     }

  //     // Pick an image
  //     const pickResult = await pickImage();
  //     if (!pickResult.success) {
  //       if (pickResult.error !== 'No image selected') {
  //         Toast.show("Error selecting image ...", Toast.SHORT);
  //       }
  //       return;
  //     }

  //     setIsUpdating(true);

  //     // Upload the image
  //     const uploadResult = await uploadProfileImage(user.uid, pickResult.uri);
  //     if (!uploadResult.success) {
  //       throw new Error(uploadResult.error);
  //     }

  //     // Update user data with the new image URL
  //     const updateResult = await updateUserData(user.uid, {
  //       profileImage: uploadResult.url
  //     });
  //     if (!updateResult.success) {
  //       throw new Error(updateResult.error);
  //     }

  //     // Update auth profile with the photoURL
  //     await updateProfile(user, { photoURL: uploadResult.url });

      
  //     Toast.show("Profile image updated...", Toast.SHORT);

  //   } catch (error: any) {
  //     console.error(error)
  //   } finally {
  //     setIsUpdating(false);
  //   }
  // };

  const handleUpdateProfile = async () => {
    if (!name.trim()) {
      Toast.show('Name cannot be empty', Toast.SHORT);
      return;
    }

    setIsUpdating(true);
    try {
      const user = auth.currentUser;
      if (!user) {
        router.replace('/login');
        return;
      }

      const authResult = await updateAuthProfile(user, name);
      if (!authResult.success) throw new Error(authResult.error);

      const firestoreResult = await updateUserData(user.uid, { name, role });
      if (!firestoreResult.success) throw new Error(firestoreResult.error);

      Toast.show('Profile updated successfully', Toast.SHORT);
      setIsEditing(false);
    } catch (error: any) {
      console.error(error)
      Toast.show('Failed to update profile', Toast.SHORT);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleUpdatePassword = async () => {
    if (newPassword !== confirmPassword) {
      Toast.show('Passwords do not match', Toast.SHORT);
      return;
    }

    if (newPassword.length < 6) {
      Toast.show('Password should be at least 6 characters', Toast.SHORT);
      return;
    }

    setIsUpdating(true);
    try {
      const result = await updateUserPassword(currentPassword, newPassword);

      if (result.success) {
        Toast.show('Password updated successfully', Toast.SHORT);
        setIsPasswordEditing(false);
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        Toast.show(getPasswordUpdateErrorMessage(result.code), Toast.SHORT);
      }
    } catch (error: any) {
      Toast.show('Failed to update password', Toast.SHORT);
    } finally {
      setIsUpdating(false);
    }
  };

  const handleLogout = async () => {
    setIsLoading(true);
    try {
      await logoutUser();
      router.replace('/login');
    } catch (error) {
      Toast.show('Failed to logout', Toast.SHORT);
      setIsLoading(false);
    }
  };

  const handleDeleteAccount = async (currentPassword: string) => {
    setIsLoading(true);
    try {
      const result = await deleteUserAccount(currentPassword);
      if (result.success) {
        Toast.show('Account deleted successfully', Toast.SHORT);
        router.replace('/login');
      } else {
        Toast.show(getPasswordUpdateErrorMessage(result.code), Toast.SHORT);
      }
    } catch (error: any) {
      Toast.show('Failed to delete account: ' + error.message, Toast.SHORT);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <View className="flex-1 items-center justify-center bg-gray-50">
        <Loading message="Loading Profile..." size={100} />
      </View>
    );
  }

  return (
    <ScrollView className="flex-1 bg-gray-50">
  
      <View className="px-6 py-6 -mt-6">
        <ProfileInfoSection
          name={name}
          role={role}
          email={email}
          isEditing={isEditing}
          isUpdating={isUpdating}
          setName={setName}
          setRole={setRole}
          setIsEditing={setIsEditing}
          handleUpdateProfile={handleUpdateProfile}
        />

        <PasswordSection
          isPasswordEditing={isPasswordEditing}
          isUpdating={isUpdating}
          currentPassword={currentPassword}
          newPassword={newPassword}
          confirmPassword={confirmPassword}
          setCurrentPassword={setCurrentPassword}
          setNewPassword={setNewPassword}
          setConfirmPassword={setConfirmPassword}
          setIsPasswordEditing={setIsPasswordEditing}
          handleUpdatePassword={handleUpdatePassword}
        />

        <LogoutButton
          handleLogout={handleLogout}
          handleDeleteAccount={handleDeleteAccount}
        />
      </View>
    </ScrollView>
  );
};

export default Profile;