import React, { useRef, useState } from 'react';
import { Button, Image, ScrollView, StyleSheet, Text } from 'react-native';
import { canSavePhotos, savePhoto } from './photoLibrary';

function PhotoPreview({ uri }) {
  const saving = useRef(false);
  const [status, setStatus] = useState('idle');

  async function save() {
    if (saving.current) return;
    saving.current = true;
    setStatus('saving');
    try {
      setStatus(await savePhoto(uri) ? 'saved' : 'denied');
    } catch {
      setStatus('error');
    } finally {
      saving.current = false;
    }
  }

  return (
    <>
      <Image accessibilityLabel="Captured photo" style={styles.image} source={{ uri }} resizeMode="contain" />
      {canSavePhotos && <Button title="Save to photos" onPress={save} disabled={status === 'saving' || status === 'saved'} />}
      {status === 'saved' && <Text accessibilityLiveRegion="polite">Saved to photos.</Text>}
      {status === 'denied' && <Text accessibilityRole="alert">Photo library access was not granted. Your preview is still here.</Text>}
      {status === 'error' && <Text accessibilityRole="alert">Could not save the photo. Try again.</Text>}
    </>
  );
}

export default function LinksScreen({ route }) {
  const uri = route?.params?.uri;
  return (
    <ScrollView contentContainerStyle={styles.content}>
      {uri ? <PhotoPreview key={uri} uri={uri} /> : <Text>Take a photo on the Camera tab to see it here.</Text>}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  content: { padding: 16, gap: 12 },
  image: { width: '100%', height: 360, backgroundColor: '#eee' },
});
