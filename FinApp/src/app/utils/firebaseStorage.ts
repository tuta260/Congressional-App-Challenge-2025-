// import { storage } from './firebaseConfig'
// import { getDownloadURL, ref, uploadBytes } from 'firebase/storage';
// import * as ImagePicker from 'expo-image-picker';

// export const uploadProfileImage = async (userId: string, uri: string) => {
//   try {
//     // Fetch the image from the URI
//     const response = await fetch(uri);
//     const blob = await response.blob();
    
//     // Create a reference to the storage location
//     const storageRef = ref(storage, `profileImages/${userId}`);
    
//     // Upload the file
//     const snapshot = await uploadBytes(storageRef, blob);
    
//     // Get the download URL
//     const downloadURL = await getDownloadURL(snapshot.ref);
    
//     return { success: true, url: downloadURL };
//   } catch (error: any) {
//     console.error("Error uploading profile image:", error);
//     return { success: false, error: error.message };
//   }
// };

// export const pickImage = async () => {
//   try {
//     // Request permission to access the media library
//     const { status } = await ImagePicker.requestMediaLibraryPermissionsAsync();
//     if (status !== 'granted') {
//       return { success: false, error: 'Permission denied' };
//     }

//     // Launch the image picker
//     const result = await ImagePicker.launchImageLibraryAsync({
//       mediaTypes: ImagePicker.MediaTypeOptions.Images,
//       allowsEditing: true,
//       aspect: [1, 1],
//       quality: 0.5,
//     });

//     if (!result.canceled && result.assets && result.assets.length > 0) {
//       return { success: true, uri: result.assets[0].uri };
//     }
//     return { success: false, error: 'No image selected' };
//   } catch (error: any) {
//     console.error("Error picking image:", error);
//     return { success: false, error: error.message };
//   }
// };