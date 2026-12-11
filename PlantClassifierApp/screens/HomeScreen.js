import React, { useEffect, useRef, useState } from 'react';
import { useIsFocused } from '@react-navigation/native';
import { CameraView, useCameraPermissions } from 'expo-camera';
import { Button, Linking, StyleSheet, Text, View } from 'react-native';

export default function HomeScreen({ navigation }) {
  const focused = useIsFocused();
  const camera = useRef(null);
  const inFlight = useRef(false);
  const generation = useRef(0);
  const [permission, requestPermission] = useCameraPermissions();
  const [facing, setFacing] = useState('back');
  const [ready, setReady] = useState(false);
  const [capturing, setCapturing] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!focused) setReady(false);
    return () => { generation.current += 1; };
  }, [focused]);

  async function allowCamera() {
    setError(null);
    try {
      await requestPermission();
    } catch {
      setError('Could not request camera access.');
    }
  }

  async function capture() {
    if (!camera.current || !ready || inFlight.current) return;
    inFlight.current = true;
    const attempt = generation.current;
    setCapturing(true);
    setError(null);
    try {
      const photo = await camera.current.takePictureAsync({ quality: 0.85 });
      if (generation.current !== attempt) return;
      if (!photo?.uri) throw new Error('Photo URI unavailable');
      navigation.navigate('Photo', { uri: photo.uri });
    } catch {
      if (generation.current === attempt) setError('Could not take a photo. Try again.');
    } finally {
      inFlight.current = false;
      setCapturing(false);
    }
  }

  if (!permission) {
    return <View style={styles.message}><Text>Checking camera access…</Text></View>;
  }
  if (!permission.granted) {
    return (
      <View style={styles.message}>
        <Text>Allow camera access to take a photo.</Text>
        {permission.canAskAgain
          ? <Button title="Allow camera" onPress={allowCamera} />
          : <Button title="Open settings" onPress={() => Linking.openSettings().catch(() => setError('Open your device settings to allow camera access.'))} />}
        {error && <Text accessibilityRole="alert">{error}</Text>}
      </View>
    );
  }
  if (!focused) return null;

  return (
    <View style={styles.container}>
      <CameraView
        key={facing}
        ref={camera}
        facing={facing}
        mode="picture"
        style={styles.camera}
        onCameraReady={() => setReady(true)}
        onMountError={() => {
          setReady(false);
          setError('Could not start the camera.');
        }}
      />
      <View style={styles.controls}>
        {error && <Text accessibilityRole="alert">{error}</Text>}
        <Button
          title="Flip camera"
          disabled={capturing}
          onPress={() => {
            setReady(false);
            setError(null);
            setFacing(facing === 'back' ? 'front' : 'back');
          }}
        />
        <Button title={capturing ? 'Taking photo…' : 'Take photo'} disabled={!ready || capturing} onPress={capture} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  camera: { flex: 1 },
  controls: { padding: 12, gap: 8, backgroundColor: '#fff' },
  message: { flex: 1, padding: 24, gap: 12, justifyContent: 'center' },
});
