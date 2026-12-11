import React from 'react';
import { fireEvent, render, screen, waitFor } from '@testing-library/react-native';
import { useCameraPermissions, CameraView } from 'expo-camera';
import HomeScreen from '../screens/HomeScreen';
import LinksScreen from '../screens/LinksScreen';
import { savePhoto } from '../screens/photoLibrary';

jest.mock('@react-navigation/native', () => ({ useIsFocused: () => true }));
jest.mock('expo-camera', () => {
  const React = require('react');
  const { View } = require('react-native');
  const capture = jest.fn();
  const CameraView = React.forwardRef((props, ref) => {
    React.useImperativeHandle(ref, () => ({ takePictureAsync: capture }));
    return <View testID="camera" {...props} />;
  });
  CameraView.mockCapture = capture;
  return { CameraView, useCameraPermissions: jest.fn() };
});
jest.mock('../screens/photoLibrary', () => ({ canSavePhotos: true, savePhoto: jest.fn() }));

beforeEach(() => {
  jest.resetAllMocks();
});

test('requests camera access only after the user chooses to allow it', async () => {
  const request = jest.fn().mockResolvedValue({ granted: false });
  useCameraPermissions.mockReturnValue([{ granted: false, canAskAgain: true }, request]);

  await render(<HomeScreen navigation={{ navigate: jest.fn() }} />);

  expect(screen.queryByTestId('camera')).toBeNull();
  expect(request).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: 'Allow camera' }));
  expect(request).toHaveBeenCalledTimes(1);
});

test('waits for camera readiness and opens the cache-backed photo preview', async () => {
  useCameraPermissions.mockReturnValue([{ granted: true }, jest.fn()]);
  CameraView.mockCapture.mockResolvedValue({ uri: 'file:///cache/fern.jpg' });
  const navigate = jest.fn();
  await render(<HomeScreen navigation={{ navigate }} />);

  expect(screen.getByRole('button', { name: 'Take photo' })).toBeDisabled();
  await fireEvent(screen.getByTestId('camera'), 'cameraReady');
  expect(screen.getByRole('button', { name: 'Take photo' })).toBeEnabled();
  await fireEvent.press(screen.getByRole('button', { name: 'Take photo' }));

  await waitFor(() => expect(navigate).toHaveBeenCalledWith('Photo', { uri: 'file:///cache/fern.jpg' }));
  expect(CameraView.mockCapture).toHaveBeenCalledTimes(1);
  expect(savePhoto).not.toHaveBeenCalled();
});

test('keeps the camera available when capture fails', async () => {
  useCameraPermissions.mockReturnValue([{ granted: true }, jest.fn()]);
  CameraView.mockCapture.mockRejectedValue(new Error('capture failed'));
  const navigate = jest.fn();
  await render(<HomeScreen navigation={{ navigate }} />);
  await fireEvent(screen.getByTestId('camera'), 'cameraReady');
  await fireEvent.press(screen.getByRole('button', { name: 'Take photo' }));

  expect(await screen.findByText('Could not take a photo. Try again.')).toBeOnTheScreen();
  expect(screen.getByRole('button', { name: 'Take photo' })).toBeEnabled();
  expect(navigate).not.toHaveBeenCalled();
});

test('can open the photo tab before a capture', async () => {
  await render(<LinksScreen route={{}} />);
  expect(screen.getByText('Take a photo on the Camera tab to see it here.')).toBeOnTheScreen();
  expect(screen.queryByRole('button', { name: 'Save to photos' })).toBeNull();
});

test('a denied library save does not discard the preview', async () => {
  savePhoto.mockResolvedValue(false);
  await render(<LinksScreen route={{ params: { uri: 'file:///cache/fern.jpg' } }} />);
  expect(screen.getByLabelText('Captured photo')).toHaveProp('source', { uri: 'file:///cache/fern.jpg' });
  expect(savePhoto).not.toHaveBeenCalled();
  await fireEvent.press(screen.getByRole('button', { name: 'Save to photos' }));

  expect(await screen.findByText('Photo library access was not granted. Your preview is still here.')).toBeOnTheScreen();
  expect(screen.getByLabelText('Captured photo')).toBeOnTheScreen();
  expect(savePhoto).toHaveBeenCalledWith('file:///cache/fern.jpg');
});
