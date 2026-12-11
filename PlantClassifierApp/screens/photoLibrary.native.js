import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { Platform } from 'react-native';

export const canSavePhotos = true;

export async function savePhoto(uri) {
  // Modern Android lets the app add its own photo through MediaStore without
  // requesting access to read other photos.
  if (Platform.OS !== 'android' || Number(Platform.Version) < 30) {
    const permission = await requestPermissionsAsync(true, ['photo']);
    if (!permission.granted) return false;
  }
  await Asset.create(uri);
  return true;
}
