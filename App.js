import React, { useState, useEffect } from "react";
import { View, TouchableOpacity, Text, StyleSheet } from "react-native";
import { CameraView, useCameraPermissions } from "expo-camera";
import { Audio } from "expo-av";

export default function App() {
  const [permission, requestPermission] = useCameraPermissions();
  const [sound, setSound] = useState(null);

  const playAudio = async () => {
    if (sound) {
      await sound.unloadAsync();
      setSound(null);
    }
    const { sound: newSound } = await Audio.Sound.createAsync(
      require("./assets/audio.mp3") // coloque um arquivo de áudio em assets
    );
    setSound(newSound);
    await newSound.playAsync();
  };

  useEffect(() => {
    return sound
      ? () => {
          sound.unloadAsync();
        }
      : undefined;
  }, [sound]);

  if (!permission) {
    // pedido inicial
    return <View />;
  }

  if (!permission.granted) {
    return (
      <View style={styles.center}>
        <Text>Precisamos da permissão da câmera</Text>
        <TouchableOpacity onPress={requestPermission} style={styles.button}>
          <Text style={styles.text}>Conceder permissão</Text>
        </TouchableOpacity>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      <CameraView style={styles.camera}>
        <TouchableOpacity style={styles.overlay} onPress={playAudio}>
          <Text style={styles.label}>🎵 Toque na imagem</Text>
        </TouchableOpacity>
      </CameraView>
    </View>
  );
}