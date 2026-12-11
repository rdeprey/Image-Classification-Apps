import { Asset, requestPermissionsAsync } from 'expo-media-library';
import { Platform } from 'react-native';
import { savePhoto } from '../screens/photoLibrary.native';

jest.mock('react-native', () => ({ Platform: { OS: 'android', Version: 36 } }));
jest.mock('expo-media-library', () => ({
  Asset: { create: jest.fn() },
  requestPermissionsAsync: jest.fn(),
}));

const uri = 'file:///cache/fern.jpg';

beforeEach(() => {
  jest.resetAllMocks();
  Platform.OS = 'android';
  Platform.Version = 36;
  Asset.create.mockResolvedValue({ id: 'photo-id' });
});

test('modern Android inserts a new photo without asking to read the library', async () => {
  await expect(savePhoto(uri)).resolves.toBe(true);
  expect(requestPermissionsAsync).not.toHaveBeenCalled();
  expect(Asset.create).toHaveBeenCalledWith(uri);
});

test('iOS requests add-only access and does not save when it is denied', async () => {
  Platform.OS = 'ios';
  requestPermissionsAsync.mockResolvedValue({ granted: false });
  await expect(savePhoto(uri)).resolves.toBe(false);
  expect(requestPermissionsAsync).toHaveBeenCalledWith(true, ['photo']);
  expect(Asset.create).not.toHaveBeenCalled();
});
